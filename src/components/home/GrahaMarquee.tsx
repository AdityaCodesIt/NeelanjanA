import React from 'react';

export const GrahaMarquee: React.FC = () => {
  const grahas = [
    { dev: 'सूर्य', rom: 'Sūrya', sym: '☉' },
    { dev: 'चन्द्र', rom: 'Candra', sym: '☽' },
    { dev: 'मङ्गल', rom: 'Maṅgala', sym: '♂' },
    { dev: 'बुध', rom: 'Budha', sym: '☿' },
    { dev: 'गुरु', rom: 'Guru', sym: '♃' },
    { dev: 'शुक्र', rom: 'Śukra', sym: '♀' },
    { dev: 'शनि', rom: 'Śani', sym: '♄' },
    { dev: 'राहु', rom: 'Rāhu', sym: '☊' },
    { dev: 'केतु', rom: 'Ketu', sym: '☋' }
  ];

  // Repeat for continuous marquee
  const items = [...grahas, ...grahas, ...grahas];

  return (
    <div className="w-full bg-[#161c31] text-[#d9bd79] border-y border-[#d3c091]/30 py-3 overflow-hidden select-none">
      <div className="flex w-max animate-[marquee_45s_linear_infinite] hover:[animation-play-state:paused] items-center gap-10">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3 shrink-0 text-xs sm:text-sm tracking-widest font-mono">
            <span className="text-[#3f68c9] font-serif text-base">{item.sym}</span>
            <span className="font-deva text-[#efe3c6] text-sm font-normal">{item.dev}</span>
            <span className="text-[#ab8140]/60">({item.rom})</span>
            <span className="text-[#d3c091]/40 ml-4 font-serif">✦</span>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
      `}</style>
    </div>
  );
};
