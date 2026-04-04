import React from 'react';

const Loader = () => {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-slate-50/70 backdrop-blur-[2px]">
      <div className="relative flex items-center justify-center">
        {/* Outer Ring - Static track */}
        <div className="h-16 w-16 rounded-full border-4 border-slate-200"></div>
        
        {/* Inner Ring - Animated spinner */}
        <div className="absolute h-16 w-16 animate-spin rounded-full border-4 border-transparent border-t-blue-600 border-l-blue-600"></div>
        
        {/* Center Glow (Optional) */}
        <div className="absolute h-2 w-2 rounded-full bg-blue-600 animate-pulse"></div>
      </div>

      {/* Professional Typography */}
      <span className="mt-5 text-sm font-semibold tracking-wide text-slate-700 uppercase">
        Processing
      </span>
    </div>
  );
};

export default Loader;