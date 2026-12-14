import React from 'react';
import { DiamondLoader } from './SacredIcons';

export const PageSkeleton: React.FC<{ title?: string }> = ({ title = 'Loading...' }) => {
  return (
    <div 
      className="w-full min-h-[75vh] flex flex-col items-center justify-center bg-[#f2e8d3] p-8 select-none transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] animate-in fade-in"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="relative flex flex-col items-center space-y-4">
        {/* Subtle Sacred Halo */}
        <div className="absolute w-28 h-28 rounded-full bg-[#ab8140]/10 blur-xl animate-pulse pointer-events-none" />

        <DiamondLoader size={46} />
        
        <div className="text-center space-y-1">
          <span className="font-deva text-xl text-[#7a5b25] tracking-wider block font-normal">
            नीलांजन
          </span>
          <span className="font-serif italic text-xs text-[#5f5443] tracking-widest uppercase">
            {title}
          </span>
        </div>

        <div className="w-16 h-[1px] bg-[#d3c091] mt-2" />
      </div>
    </div>
  );
};
