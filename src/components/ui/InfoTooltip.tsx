"use client";

import { useState } from "react";
import { Info } from "lucide-react";

interface InfoTooltipProps {
  content: string;
}

export function InfoTooltip({ content }: InfoTooltipProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div 
      className="relative inline-flex items-center ml-1.5"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onClick={() => setIsVisible(!isVisible)} // Mobile tap support
    >
      <button 
        type="button"
        className="text-slate-400 hover:text-emerald-500 transition-colors focus:outline-none focus:text-emerald-500"
        aria-label="More information"
      >
        <Info className="w-4 h-4" />
      </button>

      {/* Tooltip Content */}
      <div 
        className={`
          absolute z-[100] w-64 p-3 
          bg-slate-900 text-white text-xs rounded-lg shadow-xl 
          border border-slate-700 pointer-events-none 
          transition-all duration-200
          left-1/2 -translate-x-1/2 mt-2 top-full
          ${isVisible ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-1"}
        `}
      >
        {/* Arrow (pointing up now) */}
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 border-4 border-transparent border-b-slate-900"></div>
        {content}
      </div>
    </div>
  );
}