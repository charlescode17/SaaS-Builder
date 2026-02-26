import express, { type Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";
import multer from "multer";

const upload = multer({ dest: "uploads/" });

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup auth BEFORE registering other routes
  await setupAuth(app);
  registerAuthRoutes(app);

  // Profile Routes
  app.get(api.profile.get.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    let profile = await storage.getProfile(userId);
    if (!profile) {
      profile = await storage.createProfile({ userId, role: "free", generationsCount: 0 });
    }
    res.json(profile);
  });

  app.patch(api.profile.update.path, isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const input = api.profile.update.input.parse(req.body);
      const profile = await storage.updateProfile(userId, input);
      res.json(profile);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Internal Server Error" });
    }
  });

  app.post(api.profile.upgrade.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    let profile = await storage.getProfile(userId);
    if (!profile) {
      profile = await storage.createProfile({ userId, role: "free", generationsCount: 0 });
    }
    const updatedProfile = await storage.updateProfile(userId, { role: "pro" });
    res.json(updatedProfile);
  });

  // Image Routes
  app.get(api.images.list.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const userImages = await storage.getImages(userId);
    res.json(userImages);
  });

  app.get(api.images.get.path, isAuthenticated, async (req: any, res) => {
    const image = await storage.getImage(Number(req.params.id));
    if (!image) {
      return res.status(404).json({ message: "Image not found" });
    }
    if (image.userId !== req.user.claims.sub) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    res.json(image);
  });

  app.delete(api.images.delete.path, isAuthenticated, async (req: any, res) => {
    const image = await storage.getImage(Number(req.params.id));
    if (!image) {
      return res.status(404).json({ message: "Image not found" });
    }
    if (image.userId !== req.user.claims.sub) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    await storage.deleteImage(image.id);
    res.status(204).end();
  });

  app.post(api.images.create.path, isAuthenticated, upload.single("file"), async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const style = req.body.style || "Black Luxury Studio";

      let profile = await storage.getProfile(userId);
      if (!profile) {
        profile = await storage.createProfile({ userId, role: "free", generationsCount: 0 });
      }

      if (profile.role === "free" && profile.generationsCount >= 3) {
        return res.status(429).json({ message: "Free generation limit reached" });
      }

      await storage.updateProfile(userId, { generationsCount: profile.generationsCount + 1 });

      const image = await storage.createImage({
        userId,
        originalUrl: req.file ? `/uploads/${req.file.filename}` : "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1080",
        processedUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1080", // Mock processed image
        style,
        status: "completed",
      });

      res.status(201).json(image);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Failed to process image" });
    }
  });

  // Serve uploads dir statically
  app.use("/uploads", express.static("uploads"));

  return httpServer;
}
