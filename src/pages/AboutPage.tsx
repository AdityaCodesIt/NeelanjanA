import React from 'react';
import { PageRoute, Language } from '../types';
import { YantraLogo } from '../components/common/SacredIcons';

interface AboutPageProps {
  setCurrentPage: (page: PageRoute) => void;
  language: Language;
  onOpenBooking: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  setCurrentPage,
  language,
  onOpenBooking
}) => {
  return (
    <div className="w-full bg-[#f2e8d3] text-[#211a10] py-16 sm:py-24 border-b border-[#d3c091]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-16">
        
        {/* Page Header */}
        <div className="border-b border-[#d3c091] pb-8 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#7a5b25] uppercase">
            <span className="w-5 h-[1px] bg-[#ab8140]" />
            <span>{language === 'hi' ? 'आचार्य परिचय एवं परंपरा' : 'Lineage & Orientation'}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#211a10]">
            {language === 'hi' ? 'नीलांजन: शास्त्रीय दृष्टि' : 'About Neelanjan'}
          </h1>
          <p className="font-serif italic text-base text-[#5f5443] max-w-2xl">
            {language === 'hi'
              ? '“ज्योतिष केवल भविष्य जानने का साधन नहीं, अपितु प्रारब्ध और आत्म-बोध का दर्पण है।”'
              : '“Jyotish is not an instrument of fatalism; it is the study of cosmic light reflecting upon human conscience.”'}
          </p>
        </div>

        {/* Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left: Arch Artwork & Credentials Box (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="w-full aspect-[3/4] arch-portrait bg-[#efe5ce] border border-[#d3c091] p-8 flex flex-col items-center justify-center text-center shadow-lg">
              <div className="w-24 h-24 rounded-full border border-[#ab8140] flex items-center justify-center mb-6 bg-[#faf5e8]">
                <YantraLogo size={60} className="text-[#7a5b25]" />
              </div>
              <h3 className="font-serif text-2xl text-[#211a10]">Neelanjan</h3>
              <p className="font-deva text-sm text-[#7a5b25]">नीलांजन ज्योतिषी</p>
              <div className="w-16 h-[1px] bg-[#ab8140] my-4" />
              <div className="text-xs font-mono text-[#5f5443] space-y-1">
                <p>CVA Certified Practitioner</p>
                <p>Mentored by Roeland de Loof</p>
                <p>14+ Years Active Practice</p>
              </div>
            </div>

            {/* Lineage Citation Box */}
            <div className="p-6 bg-[#faf5e8] border border-[#d3c091] space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#7a5b25]">
                Educational Pedagogy
              </h4>
              <p className="text-xs text-[#5f5443] font-serif leading-relaxed">
                The training follows the rigorous curriculum of the <strong>Council of Vedic Astrology (CVA)</strong> alongside direct individual study under senior European Jyotish teacher <strong>Roeland de Loof</strong>, focusing on the synthesis of classical Sanskrit sutras with modern psychological realities.
              </p>
            </div>
          </div>

          {/* Right: Detailed Story & Principles (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            <div className="space-y-4 text-base text-[#5f5443] font-serif leading-relaxed">
              <p>
                {language === 'hi'
                  ? 'आधुनिक युग में ज्योतिष प्रायः दो अतिवादी धाराओं में बंट गया है: एक ओर अंधविश्वासी डर और रत्नों-अनुष्ठानों का व्यापार, और दूसरी ओर बिना किसी दार्शनिक आधार के सतही भविष्यवाणियां। नीलांजन का प्रयास इन दोनों से मुक्त होकर महर्षि पराशर और जैमिनी के मूल स्रोतों की ओर लौटना है।'
                  : 'In the modern landscape, Vedic astrology is frequently reduced to superstition, fear-inducing ritual remedies, or generic newspaper horoscopes. Neelanjan’s work represents a deliberate return to the contemplative, grounded foundations of Maharishi Parashara and Sage Jaimini.'}
              </p>
              <p>
                {language === 'hi'
                  ? 'कुंडली किसी बंधे हुए भाग्य का पत्र नहीं है। यह मनुष्य की पूर्व संचित प्रवृत्तियों (संस्कारों) और काल के प्रवाह का मानचित्र है। सही समय पर सही समझ व्यक्ति को भयभीत करने के बजाय उसके भीतर आंतरिक शक्ति और स्पष्टता जागृत करती है।'
                  : 'A birth chart is not a prison sentence of inescapable fate. It is an astronomical snapshot of accumulated karmic impressions (samskaras) intersecting with the objective planetary cycles of time. When illuminated properly, it restores dignity, calm, and agency.'}
              </p>
            </div>

            {/* The Four Core Principles */}
            <div className="space-y-6 pt-4 border-t border-[#d3c091]">
              <h3 className="font-serif text-2xl text-[#211a10]">
                {language === 'hi' ? 'कार्यपद्धति के चार मूल स्तंभ' : 'The Four Principles of Practice'}
              </h3>

              <div className="space-y-4">
                {[
                  {
                    title: '1. Context over Fatalism',
                    titleHi: '१. परिस्थितिजन्य बोध (अंधविश्वास-मुक्ति)',
                    desc: 'No planet acts in a vacuum. A reading must incorporate your education, cultural environment, and present psychological life stage.'
                  },
                  {
                    title: '2. Parashara Foundation',
                    titleHi: '२. पराशरी परंपरा की निष्ठा',
                    desc: 'Strict reliance on the Brihat Parashara Hora Shastra, Shadbala planetary strengths, and divisional charts (Vargas), avoiding pseudo-modern inventions.'
                  },
                  {
                    title: '3. Precision of Timing (Muhurat)',
                    titleHi: '३. काल-शुद्धि एवं मुहूर्त विज्ञान',
                    desc: 'Harmonizing human endeavors with natural celestial tides, recognizing that swimming with the river saves immense spiritual energy.'
                  },
                  {
                    title: '4. Respect for Free Will (Purushartha)',
                    titleHi: '४. पुरुषार्थ और मानवीय विवेक का सम्मान',
                    desc: 'The goal of consultation is not to foster dependency on an astrologer, but to give you clear sight so you can steer your own ship.'
                  }
                ].map((principle, idx) => (
                  <div key={idx} className="p-4 bg-[#faf5e8] border border-[#d3c091]">
                    <h4 className="font-serif text-lg text-[#211a10] mb-1">
                      {language === 'hi' ? principle.titleHi : principle.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#5f5443] font-serif leading-relaxed">
                      {principle.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Disclaimer & Action */}
            <div className="pt-6 border-t border-[#d3c091] flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto px-6 py-3.5 bg-[#7a5b25] hover:bg-[#5e451b] text-[#faf5e8] text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer"
              >
                {language === 'hi' ? 'परामर्श सत्र बुक करें' : 'Schedule a Reading'}
              </button>

              <button
                onClick={() => {
                  setCurrentPage('services');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-xs font-mono tracking-widest uppercase text-[#7a5b25] hover:underline cursor-pointer"
              >
                Explore Services & Visible Fees →
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
