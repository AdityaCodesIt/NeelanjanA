import React, { useState } from 'react';
import { PageRoute, Language } from '../../types';
import { YantraLogo } from '../common/SacredIcons';

interface HeaderProps {
  currentPage: PageRoute;
  setCurrentPage: (page: PageRoute) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  onOpenBooking: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  setCurrentPage,
  language,
  setLanguage,
  onOpenBooking
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredPage, setHoveredPage] = useState<PageRoute | null>(null);

  const navItems: { 
    page: PageRoute; 
    labelEn: string; 
    labelHi: string; 
  }[] = [
    { page: 'home', labelEn: 'Home', labelHi: 'मुख्य' },
    { page: 'about', labelEn: 'About', labelHi: 'परिचय' },
    { page: 'services', labelEn: 'Services', labelHi: 'सेवाएं' },
    { page: 'vichar', labelEn: 'Vichar', labelHi: 'विचार' },
    { page: 'faq', labelEn: 'FAQ', labelHi: 'प्रश्नोत्तरी' },
    { page: 'contact', labelEn: 'Contact', labelHi: 'संपर्क' }
  ];

  const [activeSection, setActiveSection] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  React.useEffect(() => {
    const sectionIds = ['home', 'about', 'services', 'vichar', 'faq', 'contact'];
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
      const scrollPosition = window.scrollY + 120;
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isOverHero = currentPage === 'home' && !isScrolled;

  const handleNavClick = (page: PageRoute) => {
    const targetElement = document.getElementById(page);
    if (targetElement) {
      setActiveSection(page);
      if (currentPage !== 'home') {
        setCurrentPage('home');
        setTimeout(() => {
          document.getElementById(page)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`${
        currentPage === 'home' ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
      } z-50 w-full transition-all duration-300 ${
        isOverHero
          ? 'bg-transparent border-b border-transparent'
          : 'bg-[#161c31]/90 backdrop-blur-md border-b border-[#d9bd79]/25 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.35)]'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        
        {/* ========================================================================= */}
        {/* Brand Logo & Title - Harmonious Ink & Warm Gold                           */}
        {/* ========================================================================= */}
        <button
          onClick={() => handleNavClick('home')}
          className="group relative flex items-center gap-3 text-left cursor-pointer py-1 px-2 -ml-2 rounded-xl transition-all duration-300 hover:bg-white/10"
          aria-label="Neelanjan Astrology Home"
        >
          {/* Sacred Yantra Badge */}
          <div
            className={`relative flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-500 ${
              isOverHero
                ? 'bg-[#222826]/65 backdrop-blur-md border-white/25 group-hover:border-[#e8cf88]'
                : 'bg-[#0d1122]/80 border-[#d9bd79]/40 group-hover:border-[#d9bd79] group-hover:shadow-[0_0_15px_rgba(217,189,121,0.3)]'
            }`}
          >
            <YantraLogo 
              size={24} 
              className="text-[#e8cf88] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-180 group-hover:scale-110" 
            />
            <span className="absolute w-1.5 h-1.5 rounded-full bg-[#ab8140] opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-300" />
          </div>

          <div className="flex flex-col">
            <span
              className={`font-serif text-xl sm:text-2xl font-normal tracking-tight transition-colors duration-300 ${
                isOverHero
                  ? 'text-white drop-shadow-sm group-hover:text-[#e8cf88]'
                  : 'text-[#faf5e8] group-hover:text-[#e8cf88]'
              }`}
            >
              {language === 'hi' ? 'नीलांजन' : 'Neelanjan'}
            </span>
            <span
              className={`text-[9px] tracking-[0.22em] uppercase group-hover:tracking-[0.28em] font-mono -mt-0.5 transition-all duration-300 ${
                isOverHero
                  ? 'text-white/75 group-hover:text-[#e8cf88]'
                  : 'text-[#e8cf88]/80 group-hover:text-[#e8cf88]'
              }`}
            >
              Vedic Astrology
            </span>
          </div>
        </button>

        {/* ========================================================================= */}
        {/* Desktop Navigation Bar - Dark Glass or Midnight Blue Pill                 */}
        {/* ========================================================================= */}
        <nav 
          className={`hidden md:flex items-center gap-1 p-1.5 rounded-full border relative transition-all duration-300 ${
            isOverHero
              ? 'bg-[#222826]/65 backdrop-blur-md border-white/15 shadow-[0_8px_24px_rgba(0,0,0,0.2)]'
              : 'bg-[#0d1122]/65 border-[#d9bd79]/30 shadow-inner'
          }`}
          onMouseLeave={() => setHoveredPage(null)}
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.page || (currentPage === item.page && currentPage !== 'home');
            const isHovered = hoveredPage === item.page;

            return (
              <button
                key={item.page}
                onClick={() => handleNavClick(item.page)}
                onMouseEnter={() => setHoveredPage(item.page)}
                className={`relative px-4 py-1.5 text-xs font-semibold tracking-wider uppercase transition-all duration-300 rounded-full cursor-pointer select-none ${
                  isActive
                    ? 'text-[#faf5e8] font-bold bg-[#7a5b25] shadow-[0_2px_10px_rgba(122,91,37,0.3)]'
                    : isOverHero
                    ? isHovered
                      ? 'text-white bg-white/15'
                      : 'text-white/85 hover:text-white'
                    : isHovered
                    ? 'text-white bg-white/10'
                    : 'text-[#efe3c6]/80 hover:text-white'
                }`}
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  {language === 'hi' ? item.labelHi : item.labelEn}
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#ffd885] animate-pulse" />}
                </span>
              </button>
            );
          })}
        </nav>

        {/* ========================================================================= */}
        {/* Actions Zone: Language Switcher & Warm Gold CTA                           */}
        {/* ========================================================================= */}
        <div className="flex items-center gap-3 sm:gap-4">
          
          {/* Language Switcher Pill */}
          <div
            className={`flex items-center text-[11px] font-mono border p-0.5 rounded-full shadow-xs transition-all duration-300 ${
              isOverHero
                ? 'bg-[#222826]/65 backdrop-blur-md border-white/15'
                : 'border-[#d9bd79]/30 bg-[#0d1122]/65'
            }`}
          >
            <button
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1 rounded-full tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                language === 'en'
                  ? 'bg-[#7a5b25] text-[#faf5e8] font-bold shadow-xs'
                  : isOverHero
                  ? 'text-white/80 hover:text-white hover:bg-white/10'
                  : 'text-[#efe3c6]/80 hover:text-white hover:bg-white/10'
              }`}
              title="Switch to English"
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('hi')}
              className={`px-2.5 py-1 rounded-full transition-all duration-300 cursor-pointer font-deva ${
                language === 'hi'
                  ? 'bg-[#7a5b25] text-[#faf5e8] font-bold shadow-xs'
                  : isOverHero
                  ? 'text-white/80 hover:text-white hover:bg-white/10'
                  : 'text-[#efe3c6]/80 hover:text-white hover:bg-white/10'
              }`}
              title="हिंदी में पढ़ें"
            >
              हिन्दी
            </button>
          </div>

          {/* Primary Action Button */}
          <button
            onClick={onOpenBooking}
            className="group relative hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wider uppercase bg-[#7a5b25] hover:bg-[#5e451b] text-[#faf5e8] rounded-full transition-all duration-300 shadow-[0_4px_12px_rgba(122,91,37,0.25)] hover:shadow-[0_6px_18px_rgba(122,91,37,0.35)] hover:-translate-y-0.5 cursor-pointer whitespace-nowrap overflow-hidden border border-[#ab8140]/40"
          >
            {/* Shimmer Light Sweep */}
            <span 
              className="absolute inset-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" 
            />

            {/* Text & Icon */}
            <span className="relative z-10 flex items-center gap-1.5">
              <span>{language === 'hi' ? 'परामर्श बुक करें' : 'Book Consultation'}</span>
              <span className="text-[12px] text-[#ffd885] transition-transform duration-300 group-hover:translate-x-1 group-hover:rotate-45">
                ✦
              </span>
            </span>
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-full transition-all cursor-pointer text-white hover:bg-white/15"
            aria-label="Toggle Navigation Menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileMenuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" strokeLinejoin="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#d9bd79]/30 bg-[#161c31]/95 backdrop-blur-lg px-6 py-6 space-y-4 shadow-xl animate-in slide-in-from-top-2 duration-300">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleNavClick(item.page);
                }}
                className={`text-left text-sm font-semibold tracking-wide py-2.5 px-4 rounded-xl transition-all flex items-center justify-between ${
                  activeSection === item.page 
                    ? 'text-[#faf5e8] bg-[#7a5b25] font-bold shadow-sm' 
                    : 'text-[#efe3c6] hover:text-white hover:bg-white/10'
                }`}
              >
                <span>{language === 'hi' ? item.labelHi : item.labelEn}</span>
                {activeSection === item.page && <span className="text-[#ffd885]">✦</span>}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-[#d9bd79]/25 flex flex-col gap-3">
            <button
              onClick={() => {
                onOpenBooking();
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 text-center text-xs font-semibold tracking-wider uppercase bg-[#7a5b25] text-[#faf5e8] rounded-full shadow-md hover:bg-[#5e451b] transition-all"
            >
              {language === 'hi' ? 'परामर्श बुक करें' : 'Book Consultation'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
