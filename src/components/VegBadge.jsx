import React from 'react';

export default function VegBadge({ isJain = false, className = '' }) {
  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`}>
      {/* Pure Veg Green Icon */}
      <div 
        className="w-4 h-4 border-[1.5px] border-emerald-600 rounded-[3px] p-[2px] flex items-center justify-center bg-white shadow-xs" 
        title="100% Pure Vegetarian"
      >
        <div className="w-2 h-2 rounded-full bg-emerald-600"></div>
      </div>
      
      {isJain && (
        <span className="px-1.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase bg-amber-100 text-amber-900 rounded border border-amber-300">
          Jain Friendly
        </span>
      )}
    </div>
  );
}
