import React from 'react';

const Loader = () => {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-slate-900/20 backdrop-blur-md">
      <div className="relative flex items-center justify-center">
        {/* Outer Ring - Background Track */}
        <div className="h-20 w-20 rounded-full border-4 border-slate-200/30"></div>
        
        {/* Inner Ring - The Animated Spinner with Gradient */}
        <div className="absolute h-20 w-20 animate-spin rounded-full border-4 border-transparent border-t-indigo-600 border-r-indigo-400"></div>
        
        {/* Central Pulsing Dot */}
        <div className="absolute h-3 w-3 rounded-full bg-indigo-600 animate-pulse shadow-[0_0_15px_rgba(79,70,229,0.5)]"></div>
      </div>

      {/* Modern Typography */}
      <div className="mt-8 flex flex-col items-center gap-2">
        <span className="text-sm font-bold tracking-[0.2em] text-slate-800 uppercase">
          Processing
        </span>
        <div className="flex gap-1">
          <div className="h-1 w-1 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
          <div className="h-1 w-1 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
          <div className="h-1 w-1 bg-indigo-600 rounded-full animate-bounce"></div>
        </div>
      </div>
    </div>
  );
};

export default Loader;