"use client";

import { useEffect, useRef, useState } from "react";

export function HeroBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      // Calculate percentage position of mouse
      const x = (clientX / innerWidth) * 100;
      const y = (clientY / innerHeight) * 100;

      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div 
        ref={containerRef} 
        className="absolute inset-0 -z-10 h-full w-full overflow-hidden bg-slate-50 dark:bg-slate-950"
    >
        {/* Base Grid - More visible now */}
        <div 
            className="absolute inset-0 w-full h-full bg-[linear-gradient(to_right,#80808025_1px,transparent_1px),linear-gradient(to_bottom,#80808025_1px,transparent_1px)] bg-[size:40px_40px] dark:bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)]"
        ></div>
        
        {/* Zoomed Out Grid Layer (The "Lens") */}
        {/* This grid is smaller (zoomed out) and only visible where the mouse is */}
        <div 
            className="absolute inset-0 w-full h-full bg-[linear-gradient(to_right,#10b98140_1px,transparent_1px),linear-gradient(to_bottom,#10b98140_1px,transparent_1px)] bg-[size:20px_20px] dark:bg-[linear-gradient(to_right,#10b98130_1px,transparent_1px),linear-gradient(to_bottom,#10b98130_1px,transparent_1px)] transition-opacity duration-500"
            style={{
                maskImage: `radial-gradient(circle 150px at ${mousePos.x}% ${mousePos.y}%, black 0%, transparent 100%)`,
                WebkitMaskImage: `radial-gradient(circle 150px at ${mousePos.x}% ${mousePos.y}%, black 0%, transparent 100%)`,
            }}
        ></div>

        {/* Glow effect at mouse position */}
        <div 
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{
                background: `radial-gradient(circle 200px at ${mousePos.x}% ${mousePos.y}%, rgba(16, 185, 129, 0.08), transparent 100%)`,
            }}
        ></div>
        
        {/* Radial Fade Mask (Global) */}
        <div className="absolute inset-0 bg-slate-50 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,transparent_0%,black_100%)] dark:bg-slate-950 pointer-events-none"></div>
    </div>
  );
}