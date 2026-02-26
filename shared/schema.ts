import { pgTable, text, varchar, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { users } from "./models/auth";

export * from "./models/auth";

export const profiles = pgTable("profiles", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id),
  role: varchar("role").notNull().default("free"), // 'free' or 'pro'
  generationsCount: integer("generations_count").notNull().default(0),
  lastGenerationDate: timestamp("last_generation_date"),
  brandColor: varchar("brand_color").default("#0f0f0f"),
  watermarkLogo: varchar("watermark_logo"),
  defaultStyle: varchar("default_style").default("Black Luxury Studio"),
});

export const images = pgTable("images", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id),
  originalUrl: text("original_url").notNull(),
  processedUrl: text("processed_url"),
  style: varchar("style").notNull(),
  status: varchar("status").notNull().default("pending"), // pending, processing, completed, failed
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertProfileSchema = createInsertSchema(profiles).omit({ id: true });
export const insertImageSchema = createInsertSchema(images).omit({ id: true, createdAt: true });

export type Profile = typeof profiles.$inferSelect;
export type InsertProfile = z.infer<typeof insertProfileSchema>;

export type Image = typeof images.$inferSelect;
export type InsertImage = z.infer<typeof insertImageSchema>;
