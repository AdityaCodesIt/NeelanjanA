import React from 'react';
import { PageRoute, Language } from '../../types';
import { YantraLogo, CustomWhatsAppIcon } from '../common/SacredIcons';

interface FooterProps {
  setCurrentPage: (page: PageRoute) => void;
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentPage, language }) => {
  return (
    <footer className="relative bg-[#0d1122] text-[#efe3c6] overflow-hidden pt-20 pb-12 border-t border-[#d3c091]/30">
      {/* Subtle Star points & water texture */}
      <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#9dbbe8_1px,transparent_1px)] [background-size:32px_32px]" />

      <div className="relative max-w-[1240px] mx-auto px-5 sm:px-8">
        
        {/* Top Editorial Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#d3c091]/20">
          
          {/* Col 1: Identity & Shani Dhyāna Verse (5 cols) */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <YantraLogo size={36} className="text-[#d9bd79]" />
              <div>
                <span className="font-serif text-2xl text-[#faf5e8] tracking-tight block">
                  {language === 'hi' ? 'नीलांजन ज्योतिषाश्रम' : 'Neelanjan'}
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#ab8140] font-sans">
                  Classical Vedic Astrology
                </span>
              </div>
            </div>

            {/* Classical Sanskrit Shani Dhyāna Verse */}
            <div className="pl-4 border-l border-[#ab8140]/40 py-1 space-y-1">
              <p className="font-deva text-xs text-[#d9bd79]/90 tracking-wide leading-relaxed">
                नीलाञ्जनसमाभासं रविपुत्रं यमाग्रजम् ।<br />
                छायामार्तण्डसम्भूतं तं नमामि शनैश्चरम् ॥
              </p>
              <p className="font-serif italic text-[11px] text-[#efe3c6]/60">
                “Luminous like the blue lotus; son of the Sun, elder brother of Yama.”
              </p>
            </div>

            <p className="text-xs text-[#efe3c6]/70 leading-relaxed max-w-sm">
              {language === 'hi'
                ? 'महर्षि पराशर की शास्त्रोक्त परंपरा पर आधारित प्रामाणिक जन्म कुंडली, दशा और मुहूर्त परामर्श।'
                : 'Introspective Vedic astrology grounded in the Parashara tradition. Consultations without exaggerated promises or superstitious fear.'}
            </p>
          </div>

          {/* Col 2: Navigation Links (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#d9bd79] font-mono">
              {language === 'hi' ? 'मार्गदर्शन' : 'Navigation'}
            </h4>
            <ul className="space-y-2 text-sm text-[#efe3c6]/80 font-serif">
              <li>
                <button 
                  onClick={() => {
                    const el = document.getElementById('home');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                    else { setCurrentPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }
                  }}
                  className="hover:text-[#d9bd79] transition-colors cursor-pointer"
                >
                  {language === 'hi' ? 'मुख्य पृष्ठ' : 'Home'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    const el = document.getElementById('about');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                    else { setCurrentPage('home'); setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), 100); }
                  }}
                  className="hover:text-[#d9bd79] transition-colors cursor-pointer"
                >
                  {language === 'hi' ? 'आचार्य परिचय' : 'About & Lineage'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    const el = document.getElementById('services');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                    else { setCurrentPage('home'); setTimeout(() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }), 100); }
                  }}
                  className="hover:text-[#d9bd79] transition-colors cursor-pointer"
                >
                  {language === 'hi' ? 'परामर्श सेवाएं' : 'Services & Fees'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    const el = document.getElementById('vichar');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                    else { setCurrentPage('home'); setTimeout(() => document.getElementById('vichar')?.scrollIntoView({ behavior: 'smooth' }), 100); }
                  }}
                  className="hover:text-[#d9bd79] transition-colors cursor-pointer"
                >
                  {language === 'hi' ? 'विचार लेख' : 'Vichar Essays'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    const el = document.getElementById('faq');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                    else { setCurrentPage('home'); setTimeout(() => document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' }), 100); }
                  }}
                  className="hover:text-[#d9bd79] transition-colors cursor-pointer"
                >
                  {language === 'hi' ? 'प्रश्नोत्तरी' : 'FAQ'}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Inquiries & WhatsApp (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#d9bd79] font-mono">
              {language === 'hi' ? 'सीधा संपर्क' : 'Direct Inquiries'}
            </h4>
            <p className="text-xs text-[#efe3c6]/75 leading-relaxed">
              {language === 'hi'
                ? 'सत्र पूर्व प्रश्न या अपॉइंटमेंट पुष्टि हेतु सीधे व्हाट्सएप अथवा ईमेल करें।'
                : 'For booking confirmations, slot holds, or inquiries before your reading:'}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href="https://wa.me/919876543210?text=Namaste%20Neelanjan,%20I%20would%20like%20to%20inquire%20about%20a%20Vedic%20astrology%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#3f68c9]/20 hover:bg-[#3f68c9]/35 border border-[#3f68c9]/60 text-[#cfe0fa] text-xs font-medium tracking-wide transition-all"
              >
                <CustomWhatsAppIcon size={16} className="text-[#9dbbe8]" />
                <span>WhatsApp Assistant</span>
              </a>

              <button
                onClick={() => { setCurrentPage('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="inline-flex items-center justify-center px-4 py-2.5 border border-[#d3c091]/40 hover:border-[#d9bd79] text-[#efe3c6] text-xs tracking-wide transition-colors cursor-pointer"
              >
                {language === 'hi' ? 'ईमेल फॉर्म' : 'Email Form'}
              </button>
            </div>

            <div className="pt-2 text-[11px] text-[#efe3c6]/50">
              <span>Standard Response: Within 24 hours (IST)</span>
            </div>
          </div>
        </div>

        {/* Ethical Disclaimer */}
        <div className="py-6 border-b border-[#d3c091]/15 text-[11px] text-[#efe3c6]/55 leading-relaxed max-w-3xl">
          <p>
            <strong>Ethical & Legal Disclaimer:</strong> Classical Vedic Astrology is an introspective contemplative practice for karmic clarity, self-awareness, and timing analysis. Consultations do not constitute medical, psychiatric, legal, or financial investment advice. Decisions made after a reading remain the sovereign responsibility of the client.
          </p>
        </div>

        {/* Water-Reflected Giant नीलांजन Wordmark (Section 6.12) */}
        <div className="pt-12 pb-6 flex flex-col items-center justify-center select-none overflow-hidden">
          <div className="group relative text-center">
            {/* Upper True Wordmark */}
            <span className="font-deva text-5xl sm:text-7xl md:text-8xl text-[#d9bd79]/25 tracking-wider transition-all duration-700 group-hover:text-[#d9bd79]/40 block">
              नीलांजन
            </span>
            {/* Mirrored Water Reflection with ripple blur */}
            <span 
              className="font-deva text-5xl sm:text-7xl md:text-8xl text-[#3f68c9]/20 tracking-wider block transform scale-y-[-0.75] opacity-50 blur-[1px] transition-all duration-700 group-hover:opacity-75 group-hover:blur-0"
              style={{
                maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 80%)',
                WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 80%)'
              }}
            >
              नीलांजन
            </span>
          </div>
        </div>

        {/* Bottom Baseline Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#efe3c6]/50 font-mono">
          <p>© {new Date().getFullYear()} Neelanjan. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button 
              onClick={() => { setCurrentPage('faq'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="hover:text-[#d9bd79] transition-colors cursor-pointer"
            >
              Privacy & DPDP
            </button>
            <span>·</span>
            <button 
              onClick={() => { setCurrentPage('admin'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="hover:text-[#d9bd79] transition-colors cursor-pointer text-[#ab8140]"
            >
              Practitioner Admin
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
