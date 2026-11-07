import React from 'react';

export default function VegBadge({ isJain = false, showLabel = false, className = '' }) {
  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`}>
      {/* 100% Pure Vegetarian Green Icon */}
      <div 
        className="w-4 h-4 border-2 border-emerald-600 rounded-[4px] p-[2px] flex items-center justify-center bg-white shadow-xs shrink-0" 
        title="100% Pure Vegetarian"
      >
        <div className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></div>
      </div>

      {showLabel && (
        <span className="text-[11px] font-bold text-emerald-800 tracking-wide uppercase">
          100% Pure Veg
        </span>
      )}
      
      {isJain && (
        <span className="px-1.5 py-0.5 text-[9px] font-extrabold tracking-wider uppercase bg-amber-100 text-amber-900 rounded border border-amber-300 shadow-2xs">
          Jain Friendly
        </span>
      )}
    </div>
  );
}
