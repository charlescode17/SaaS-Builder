import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useImages } from "@/hooks/use-images";
import { Download, Trash2, Image as ImageIcon } from "lucide-react";

export default function Gallery() {
  const { data: images, isLoading } = useImages();

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2">Your Gallery</h1>
        <p className="text-muted-foreground">View and download your past AI generations.</p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="aspect-square bg-white/5 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : images && images.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((img) => (
            <div key={img.id} className="group relative aspect-square rounded-2xl overflow-hidden bg-card border border-white/10 hover:border-white/30 transition-colors">
              <img 
                src={img.processedUrl || img.originalUrl} 
                alt="Generated product" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3 backdrop-blur-sm">
                <span className="text-xs text-white/70 bg-black/50 px-2 py-1 rounded-md">{img.style}</span>
                <div className="flex gap-2">
                  <button className="p-2 bg-white/20 hover:bg-white/30 rounded-lg text-white transition-colors">
                    <Download className="w-5 h-5" />
                  </button>
                  <button className="p-2 bg-destructive/20 hover:bg-destructive/40 rounded-lg text-destructive transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-panel rounded-2xl p-12 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
            <ImageIcon className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-medium text-white mb-2">No images yet</h3>
          <p className="text-muted-foreground max-w-sm">
            You haven't generated any product photos yet. Head over to the Studio to create your first masterpiece.
          </p>
        </div>
      )}
    </DashboardLayout>
  );
}
