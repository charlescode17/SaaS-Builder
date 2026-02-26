import React, { useState, useRef, useEffect } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  className?: string;
}

export function BeforeAfterSlider({ beforeImage, afterImage, className = "" }: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (event: React.MouseEvent | React.TouchEvent | React.ChangeEvent<HTMLInputElement>) => {
    if (!containerRef.current) return;
    
    // For range input
    if ('target' in event && (event.target as HTMLInputElement).value !== undefined) {
      setSliderPosition(Number((event.target as HTMLInputElement).value));
      return;
    }
  };

  return (
    <div 
      ref={containerRef}
      className={`relative w-full overflow-hidden rounded-2xl bg-card border border-white/10 ${className}`}
      style={{ aspectRatio: "4/3" }}
    >
      {/* After Image (Background) */}
      <img 
        src={afterImage} 
        alt="After" 
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
      
      {/* Before Image (Foreground, clipped) */}
      <img 
        src={beforeImage} 
        alt="Before" 
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      />
      
      {/* Invisible Range Slider for accessible/touch interaction */}
      <input 
        type="range" 
        min="0" 
        max="100" 
        value={sliderPosition}
        onChange={handleMove}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20 m-0"
        aria-label="Image comparison slider"
      />
      
      {/* Custom Slider Handle */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white/80 shadow-[0_0_10px_rgba(0,0,0,0.5)] z-10 pointer-events-none flex items-center justify-center transition-all duration-75"
        style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
      >
        <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/40 shadow-xl flex items-center justify-center text-white">
          <MoveHorizontal className="w-5 h-5" />
        </div>
      </div>
      
      {/* Labels */}
      <div className="absolute top-4 left-4 px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-xs font-medium text-white/80 border border-white/10 z-10 pointer-events-none">
        Original
      </div>
      <div className="absolute top-4 right-4 px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-xs font-medium text-primary border border-primary/30 z-10 pointer-events-none">
        Enhanced
      </div>
    </div>
  );
}
