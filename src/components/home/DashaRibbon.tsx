import React, { useState } from 'react';
import { GRAHA_PERIODS } from '../../data/content';
import { Language } from '../../types';
import { GrahaGlyph } from '../common/SacredIcons';

interface DashaRibbonProps {
  language: Language;
}

export const DashaRibbon: React.FC<DashaRibbonProps> = ({ language }) => {
  const [activeGrahaIndex, setActiveGrahaIndex] = useState<number>(6); // Default: Jupiter or Saturn
  const [scrubberAge, setScrubberAge] = useState<number>(36);

  // Total 120 years
  const totalYears = 120;
  const activeGraha = GRAHA_PERIODS[activeGrahaIndex];

  return (
    <div className="w-full bg-[#161c31] text-[#efe3c6] p-6 sm:p-10 border border-[#d3c091]/25">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#d3c091]/20">
        <div>
          <span className="text-[11px] font-mono tracking-widest text-[#d9bd79] uppercase block mb-1">
            {language === 'hi' ? '05 — शास्त्रीय काल चक्र' : '05 — The Planetary Spiral'}
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#faf5e8]">
            {language === 'hi' ? 'विंशोत्तरी महादशा (१२० वर्ष विधान)' : 'The 120-Year Vimshottari Timeline'}
          </h3>
        </div>
        <p className="text-xs text-[#efe3c6]/70 max-w-md font-serif italic">
          {language === 'hi'
            ? 'दशा कोई आकस्मिक भाग्य नहीं, अपितु चेतना का क्रमिक विकास है। किसी भी ग्रह पर क्लिक करके उसकी काल-अवधि और प्रकृति देखें।'
            : 'Click any planetary period below to inspect its duration, ruling archetype, and karmic refinement.'}
        </p>
      </div>

      {/* The Interactive Ribbon Bar */}
      <div className="py-8">
        <div className="text-xs font-mono text-[#d9bd79] flex justify-between pb-2">
          <span>0 Years (Janma)</span>
          <span>120 Years (Purna Ayu)</span>
        </div>

        {/* 120-year Segmented Strip */}
        <div className="flex h-12 w-full border border-[#d3c091]/40 overflow-hidden bg-[#0d1122]">
          {GRAHA_PERIODS.map((graha, idx) => {
            const widthPct = (graha.years / totalYears) * 100;
            const isSelected = activeGrahaIndex === idx;

            return (
              <button
                key={graha.name}
                onClick={() => setActiveGrahaIndex(idx)}
                style={{ width: `${widthPct}%` }}
                className={`relative h-full flex flex-col items-center justify-center border-r last:border-r-0 border-[#d3c091]/25 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#3f68c9]/40 text-[#faf5e8]'
                    : 'hover:bg-[#d9bd79]/10 text-[#efe3c6]/75'
                }`}
                title={`${graha.name}: ${graha.years} Years`}
              >
                {/* Active marker indicator */}
                {isSelected && (
                  <div className="absolute -top-1 left-0 right-0 h-1 bg-[#d9bd79]" />
                )}
                
                <span className="font-serif text-xs font-semibold">
                  {graha.symbol}
                </span>
                <span className="text-[10px] font-mono tracking-tighter opacity-80 hidden sm:inline">
                  {graha.years}y
                </span>
              </button>
            );
          })}
        </div>

        {/* Labels under the strip */}
        <div className="flex w-full pt-2 overflow-x-auto text-[10px] text-[#efe3c6]/60 font-mono">
          {GRAHA_PERIODS.map((graha, idx) => {
            const widthPct = (graha.years / totalYears) * 100;
            return (
              <div 
                key={graha.name} 
                style={{ width: `${widthPct}%` }} 
                className="text-center truncate px-0.5"
              >
                {language === 'hi' ? graha.nameHi : graha.name}
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Graha Card (Detailed Insight) */}
      <div className="mt-4 p-6 bg-[#0d1122]/90 border border-[#d3c091]/30 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-4 flex items-center gap-4 border-b md:border-b-0 md:border-r border-[#d3c091]/20 pb-4 md:pb-0 md:pr-6">
          <div className="w-14 h-14 bg-[#161c31] border border-[#d9bd79]/40 flex items-center justify-center shrink-0">
            <GrahaGlyph name={activeGraha.name} size={28} className="text-[#d9bd79]" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-[#ab8140] uppercase tracking-wider block">
              Mahadasha · {activeGraha.years} Years
            </span>
            <h4 className="font-serif text-xl text-[#faf5e8]">
              {language === 'hi' ? activeGraha.sanskrit : `${activeGraha.name} Mahadasha`}
            </h4>
            <span className="text-xs text-[#d9bd79] font-serif italic">
              {language === 'hi' ? activeGraha.archetypeHi : activeGraha.archetype}
            </span>
          </div>
        </div>

        <div className="md:col-span-8 space-y-2">
          <p className="text-sm text-[#efe3c6] leading-relaxed font-serif">
            {language === 'hi' ? activeGraha.natureHi : activeGraha.nature}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#d9bd79]/80 pt-1">
            <span>Cycle Share: {((activeGraha.years / 120) * 100).toFixed(1)}%</span>
            <span>·</span>
            <span>Sub-periods: 9 Antardashas</span>
            <span>·</span>
            <span className="text-[#9dbbe8]">Parashara System</span>
          </div>
        </div>
      </div>
    </div>
  );
};
