import React, { useState } from 'react';
import { Language } from '../../types';

interface KundliDiamondChartProps {
  language?: Language;
  size?: number;
  highlightHouse?: number;
  onHouseClick?: (houseNum: number) => void;
}

export const KundliDiamondChart: React.FC<KundliDiamondChartProps> = ({
  language = 'en',
  size = 460,
  highlightHouse,
  onHouseClick
}) => {
  const [selectedHouse, setSelectedHouse] = useState<number>(highlightHouse || 1);

  // Houses 1 to 12 in classical North Indian Kundli geometry
  const housesInfo = [
    { num: 1, name: 'Tanu Bhava', nameHi: 'तनु भाव (लग्न)', label: 'Self, Vitality & Appearance', sign: 'Mesha (Aries)', planets: ['Lag', 'Su'] },
    { num: 2, name: 'Dhana Bhava', nameHi: 'धन भाव', label: 'Wealth, Speech & Family', sign: 'Vrishabha (Taurus)', planets: ['Ju'] },
    { num: 3, name: 'Sahaja Bhava', nameHi: 'सहज भाव', label: 'Siblings, Courage & Initiative', sign: 'Mithuna (Gemini)', planets: ['Me'] },
    { num: 4, name: 'Sukha Bhava', nameHi: 'सुख भाव', label: 'Mother, Home, Land & Peace', sign: 'Karka (Cancer)', planets: ['Mo'] },
    { num: 5, name: 'Putra Bhava', nameHi: 'पुत्र भाव', label: 'Intelligence, Purvapunya & Children', sign: 'Simha (Leo)', planets: [] },
    { num: 6, name: 'Ari Bhava', nameHi: 'अरि भाव', label: 'Debts, Diseases, Service & Rivals', sign: 'Kanya (Virgo)', planets: ['Ke'] },
    { num: 7, name: 'Yuvati Bhava', nameHi: 'युवति भाव', label: 'Spouse, Partnership & Trade', sign: 'Tula (Libra)', planets: ['Ve'] },
    { num: 8, name: 'Randhra Bhava', nameHi: 'रन्ध्र भाव', label: 'Longevity, Transformation & Esoteric', sign: 'Vrishchika (Scorpio)', planets: ['Ma'] },
    { num: 9, name: 'Dharma Bhava', nameHi: 'धर्म भाव', label: 'Higher Wisdom, Guru & Destiny', sign: 'Dhanu (Sagittarius)', planets: [] },
    { num: 10, name: 'Karma Bhava', nameHi: 'कर्म भाव', label: 'Career, Authority & Public Status', sign: 'Makara (Capricorn)', planets: ['Sa'] },
    { num: 11, name: 'Labha Bhava', nameHi: 'लाभ भाव', label: 'Gains, Aspirations & Community', sign: 'Kumbha (Aquarius)', planets: [] },
    { num: 12, name: 'Vyaya Bhava', nameHi: 'व्यय भाव', label: 'Dissolution, Foreign Lands & Moksha', sign: 'Meena (Pisces)', planets: ['Ra'] }
  ];

  const currentHouse = housesInfo.find(h => h.num === selectedHouse) || housesInfo[0];

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Visual Chart SVG */}
      <div 
        className="relative bg-[#faf5e8] p-2 border border-[#d3c091] shadow-[8px_8px_0px_0px_rgba(171,129,64,0.18)] select-none"
        style={{ width: `${size}px`, height: `${size}px`, maxWidth: '100%' }}
      >
        <svg 
          viewBox="0 0 400 400" 
          className="w-full h-full text-[#7a5b25]" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1.25"
        >
          {/* Outer Boundary */}
          <rect x="10" y="10" width="380" height="380" stroke="#7a5b25" strokeWidth="2" />
          
          {/* Main Diagonal Cross Lines */}
          <line x1="10" y1="10" x2="390" y2="390" stroke="#ab8140" strokeWidth="1.25" />
          <line x1="390" y1="10" x2="10" y2="390" stroke="#ab8140" strokeWidth="1.25" />
          
          {/* Central Diamond (Connecting midpoints: top 200,10; right 390,200; bottom 200,390; left 10,200) */}
          <polygon points="200,10 390,200 200,390 10,200" stroke="#ab8140" strokeWidth="1.5" />

          {/* Interactive House Hit Areas and Text */}
          {/* House 1 (Top Center Diamond) */}
          <g 
            onClick={() => { setSelectedHouse(1); onHouseClick?.(1); }} 
            className="cursor-pointer group"
          >
            <polygon points="200,10 295,105 200,200 105,105" fill={selectedHouse === 1 ? 'rgba(63, 104, 201, 0.15)' : 'transparent'} />
            <text x="200" y="85" textAnchor="middle" fill="#7a5b25" fontSize="13" fontWeight="bold" fontFamily="serif">1 (लग्न)</text>
            <text x="200" y="115" textAnchor="middle" fill="#23307a" fontSize="12" fontWeight="600" fontFamily="sans-serif">Lag · Su</text>
          </g>

          {/* House 2 (Top Left Triangle) */}
          <g onClick={() => { setSelectedHouse(2); onHouseClick?.(2); }} className="cursor-pointer">
            <polygon points="10,10 200,10 105,105" fill={selectedHouse === 2 ? 'rgba(63, 104, 201, 0.15)' : 'transparent'} />
            <text x="105" y="45" textAnchor="middle" fill="#7a5b25" fontSize="12" fontFamily="serif">2</text>
            <text x="105" y="65" textAnchor="middle" fill="#23307a" fontSize="11" fontWeight="600">Ju</text>
          </g>

          {/* House 3 (Left Top Triangle) */}
          <g onClick={() => { setSelectedHouse(3); onHouseClick?.(3); }} className="cursor-pointer">
            <polygon points="10,10 105,105 10,200" fill={selectedHouse === 3 ? 'rgba(63, 104, 201, 0.15)' : 'transparent'} />
            <text x="45" y="105" textAnchor="middle" fill="#7a5b25" fontSize="12" fontFamily="serif">3</text>
            <text x="50" y="125" textAnchor="middle" fill="#23307a" fontSize="11" fontWeight="600">Me</text>
          </g>

          {/* House 4 (Left Center Diamond) */}
          <g onClick={() => { setSelectedHouse(4); onHouseClick?.(4); }} className="cursor-pointer">
            <polygon points="10,200 105,105 200,200 105,295" fill={selectedHouse === 4 ? 'rgba(63, 104, 201, 0.15)' : 'transparent'} />
            <text x="105" y="195" textAnchor="middle" fill="#7a5b25" fontSize="13" fontWeight="bold" fontFamily="serif">4 (सुख)</text>
            <text x="105" y="220" textAnchor="middle" fill="#23307a" fontSize="12" fontWeight="600">Mo</text>
          </g>

          {/* House 5 (Left Bottom Triangle) */}
          <g onClick={() => { setSelectedHouse(5); onHouseClick?.(5); }} className="cursor-pointer">
            <polygon points="10,200 105,295 10,390" fill={selectedHouse === 5 ? 'rgba(63, 104, 201, 0.15)' : 'transparent'} />
            <text x="45" y="295" textAnchor="middle" fill="#7a5b25" fontSize="12" fontFamily="serif">5</text>
          </g>

          {/* House 6 (Bottom Left Triangle) */}
          <g onClick={() => { setSelectedHouse(6); onHouseClick?.(6); }} className="cursor-pointer">
            <polygon points="10,390 105,295 200,390" fill={selectedHouse === 6 ? 'rgba(63, 104, 201, 0.15)' : 'transparent'} />
            <text x="105" y="355" textAnchor="middle" fill="#7a5b25" fontSize="12" fontFamily="serif">6</text>
            <text x="105" y="375" textAnchor="middle" fill="#23307a" fontSize="11" fontWeight="600">Ke</text>
          </g>

          {/* House 7 (Bottom Center Diamond) */}
          <g onClick={() => { setSelectedHouse(7); onHouseClick?.(7); }} className="cursor-pointer">
            <polygon points="200,200 105,295 200,390 295,295" fill={selectedHouse === 7 ? 'rgba(63, 104, 201, 0.15)' : 'transparent'} />
            <text x="200" y="295" textAnchor="middle" fill="#7a5b25" fontSize="13" fontWeight="bold" fontFamily="serif">7 (युवति)</text>
            <text x="200" y="320" textAnchor="middle" fill="#23307a" fontSize="12" fontWeight="600">Ve</text>
          </g>

          {/* House 8 (Bottom Right Triangle) */}
          <g onClick={() => { setSelectedHouse(8); onHouseClick?.(8); }} className="cursor-pointer">
            <polygon points="200,390 295,295 390,390" fill={selectedHouse === 8 ? 'rgba(63, 104, 201, 0.15)' : 'transparent'} />
            <text x="295" y="355" textAnchor="middle" fill="#7a5b25" fontSize="12" fontFamily="serif">8</text>
            <text x="295" y="375" textAnchor="middle" fill="#23307a" fontSize="11" fontWeight="600">Ma</text>
          </g>

          {/* House 9 (Right Bottom Triangle) */}
          <g onClick={() => { setSelectedHouse(9); onHouseClick?.(9); }} className="cursor-pointer">
            <polygon points="390,200 295,295 390,390" fill={selectedHouse === 9 ? 'rgba(63, 104, 201, 0.15)' : 'transparent'} />
            <text x="355" y="295" textAnchor="middle" fill="#7a5b25" fontSize="12" fontFamily="serif">9</text>
          </g>

          {/* House 10 (Right Center Diamond) */}
          <g onClick={() => { setSelectedHouse(10); onHouseClick?.(10); }} className="cursor-pointer">
            <polygon points="200,200 295,105 390,200 295,295" fill={selectedHouse === 10 ? 'rgba(63, 104, 201, 0.15)' : 'transparent'} />
            <text x="295" y="195" textAnchor="middle" fill="#7a5b25" fontSize="13" fontWeight="bold" fontFamily="serif">10 (कर्म)</text>
            <text x="295" y="220" textAnchor="middle" fill="#23307a" fontSize="12" fontWeight="600">Sa</text>
          </g>

          {/* House 11 (Right Top Triangle) */}
          <g onClick={() => { setSelectedHouse(11); onHouseClick?.(11); }} className="cursor-pointer">
            <polygon points="390,10 295,105 390,200" fill={selectedHouse === 11 ? 'rgba(63, 104, 201, 0.15)' : 'transparent'} />
            <text x="355" y="105" textAnchor="middle" fill="#7a5b25" fontSize="12" fontFamily="serif">11</text>
          </g>

          {/* House 12 (Top Right Triangle) */}
          <g onClick={() => { setSelectedHouse(12); onHouseClick?.(12); }} className="cursor-pointer">
            <polygon points="200,10 295,105 390,10" fill={selectedHouse === 12 ? 'rgba(63, 104, 201, 0.15)' : 'transparent'} />
            <text x="295" y="45" textAnchor="middle" fill="#7a5b25" fontSize="12" fontFamily="serif">12</text>
            <text x="295" y="65" textAnchor="middle" fill="#23307a" fontSize="11" fontWeight="600">Ra</text>
          </g>
        </svg>
      </div>

      {/* House Inspector Details */}
      <div className="w-full max-w-md p-5 bg-[#faf5e8] border border-[#d3c091] space-y-2">
        <div className="flex items-center justify-between border-b border-[#d3c091]/50 pb-2">
          <span className="text-[11px] font-mono tracking-widest text-[#7a5b25] uppercase">
            House {currentHouse.num} · {currentHouse.name}
          </span>
          <span className="font-deva text-xs text-[#211a10] font-normal">
            {currentHouse.nameHi}
          </span>
        </div>
        <p className="text-sm font-serif text-[#211a10]">
          {currentHouse.label}
        </p>
        <div className="flex items-center justify-between text-xs text-[#5f5443] font-mono pt-1">
          <span>Sign: {currentHouse.sign}</span>
          <span>Placed: {currentHouse.planets.join(', ') || 'None'}</span>
        </div>
      </div>
    </div>
  );
};
