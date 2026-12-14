import React, { useState } from 'react';
import { PageRoute, Language } from '../types';
import { KundliDiamondChart } from '../components/kundli/KundliDiamondChart';
import { DiamondKundliIcon } from '../components/common/SacredIcons';

interface KundliToolPageProps {
  setCurrentPage: (page: PageRoute) => void;
  language: Language;
  onOpenBooking: () => void;
}

export const KundliToolPage: React.FC<KundliToolPageProps> = ({
  setCurrentPage,
  language,
  onOpenBooking
}) => {
  const [selectedHouse, setSelectedHouse] = useState<number>(1);

  const houseCategories = [
    { name: 'Kendra Houses (Pillars of Life)', houses: '1, 4, 7, 10', desc: 'Confer stability, structural strength, and worldly impact. The cornerstone of the chart.' },
    { name: 'Trikona Houses (Dharma & Grace)', houses: '1, 5, 9', desc: 'Represent accumulated auspicious karma (Purva Punya), wisdom, and divine fortune.' },
    { name: 'Dusthana Houses (Transformation & Trials)', houses: '6, 8, 12', desc: 'Points of friction, psychological shadow, and spiritual distillation.' },
    { name: 'Upachaya Houses (Growth Through Effort)', houses: '3, 6, 10, 11', desc: 'Houses that improve with time and deliberate human effort (Purushartha).' }
  ];

  return (
    <div className="w-full bg-[#f2e8d3] text-[#211a10] py-16 sm:py-24 border-b border-[#d3c091]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-16">
        
        {/* Header */}
        <div className="border-b border-[#d3c091] pb-8 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#7a5b25] uppercase">
            <span className="w-5 h-[1px] bg-[#ab8140]" />
            <span>Interactive Chart Architecture</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#211a10]">
            The North Indian Kundli Explorer
          </h1>
          <p className="font-serif text-sm sm:text-base text-[#5f5443] max-w-2xl">
            Click on any of the 12 Bhavas (houses) in the sacred diamond matrix below to inspect its anatomical, psychological, and karmic significations in classical Jyotish.
          </p>
        </div>

        {/* Chart + Inspector Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Chart View (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <KundliDiamondChart
              size={440}
              highlightHouse={selectedHouse}
              onHouseClick={(h) => setSelectedHouse(h)}
              language={language}
            />
            <span className="text-[11px] font-mono text-[#7a5b25] mt-4">
              Tip: Click any triangle or diamond within the chart to inspect that Bhava.
            </span>
          </div>

          {/* Educational Sidebar (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 bg-[#faf5e8] border border-[#d3c091] space-y-4">
              <h3 className="font-serif text-2xl text-[#211a10]">
                House Classifications in Parashara
              </h3>
              <div className="space-y-4">
                {houseCategories.map((cat, i) => (
                  <div key={i} className="text-xs font-mono space-y-1 border-b border-[#d3c091]/40 pb-3 last:border-b-0">
                    <div className="flex justify-between text-[#7a5b25] font-semibold">
                      <span>{cat.name}</span>
                      <span>[{cat.houses}]</span>
                    </div>
                    <p className="font-serif text-[#5f5443] text-xs leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-[#efe5ce] border border-[#d3c091] space-y-3">
              <h4 className="font-serif text-lg text-[#211a10]">
                Want your personal chart cast & read?
              </h4>
              <p className="text-xs text-[#5f5443] font-serif leading-relaxed">
                In a consultation, we analyze your exact planetary degrees, divisional charts (Navamsha D9), and active Vimshottari Dasha period.
              </p>
              <button
                onClick={onOpenBooking}
                className="w-full py-2.5 bg-[#7a5b25] hover:bg-[#5e451b] text-white text-xs font-semibold tracking-wider uppercase transition-colors"
              >
                Schedule Personal Reading
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
