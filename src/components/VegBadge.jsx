import React from 'react';

// Standard green vegetarian mark — every dish at Sri Padmavati Restaurant is pure veg.
export default function VegBadge({ className = '' }) {
  return (
    <div
      className={`inline-flex items-center ${className}`}
      title="100% Pure Vegetarian"
      aria-label="Pure vegetarian"
    >
      <div className="w-4 h-4 border-[1.5px] border-[#15803d] rounded-[4px] p-[2px] flex items-center justify-center bg-white shadow-xs shrink-0">
        <div className="w-2 h-2 rounded-full bg-[#15803d]" />
      </div>
    </div>
  );
}
