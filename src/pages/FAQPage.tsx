import React, { useState } from 'react';
import { PageRoute, Language } from '../types';
import { FAQ_DATA } from '../data/content';
import { Search, ChevronDown, ChevronUp } from 'lucide-react';
import { CustomWhatsAppIcon } from '../components/common/SacredIcons';

interface FAQPageProps {
  setCurrentPage: (page: PageRoute) => void;
  language: Language;
}

export const FAQPage: React.FC<FAQPageProps> = ({ setCurrentPage, language }) => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    'faq-1': true,
    'faq-2': true
  });

  const categories = [
    { id: 'all', label: 'All Inquiries' },
    { id: 'consultation', label: 'Consultation & Approach' },
    { id: 'booking', label: 'Booking & Fees' },
    { id: 'birth-details', label: 'Birth Details' },
    { id: 'ethics', label: 'Privacy & Ethics' }
  ];

  const filteredFaqs = FAQ_DATA.filter((faq) => {
    const matchesCat = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch = 
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase()) ||
      faq.questionHi.includes(search);
    return matchesCat && matchesSearch;
  });

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="w-full bg-[#f2e8d3] text-[#211a10] py-16 sm:py-24 border-b border-[#d3c091]">
      <div className="max-w-[960px] mx-auto px-5 sm:px-8 space-y-12">
        
        {/* Header */}
        <div className="border-b border-[#d3c091] pb-8 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#7a5b25] uppercase">
            <span className="w-5 h-[1px] bg-[#ab8140]" />
            <span>{language === 'hi' ? 'जिज्ञासा एवं समाधान' : 'Clarifications'}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#211a10]">
            {language === 'hi' ? 'सामान्य प्रश्नोत्तरी' : 'Frequently Asked Questions'}
          </h1>
          <p className="font-serif text-sm sm:text-base text-[#5f5443]">
            Comprehensive clarity on consultation formats, birth time accuracy, fees, and ethical boundaries.
          </p>

          {/* Search + Category Filter */}
          <div className="pt-6 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 py-1.5 border border-[#d3c091] transition-colors cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-[#7a5b25] text-white font-semibold'
                      : 'bg-[#faf5e8] text-[#5f5443] hover:text-[#211a10]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-64">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7a5b25]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search questions..."
                className="w-full pl-9 pr-3 py-1.5 bg-[#faf5e8] border border-[#d3c091] text-xs font-mono text-[#211a10] focus:outline-none focus:border-[#7a5b25]"
              />
            </div>
          </div>
        </div>

        {/* FAQs Accordion */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = !!openItems[faq.id];
            return (
              <div 
                key={faq.id} 
                className="bg-[#faf5e8] border border-[#d3c091] overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleItem(faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#efe5ce]/50 transition-colors"
                  aria-expanded={isOpen}
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-[#7a5b25] uppercase tracking-wider block">
                      {language === 'hi' ? faq.categoryLabelHi : faq.categoryLabel}
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl text-[#211a10]">
                      {language === 'hi' ? faq.questionHi : faq.question}
                    </h3>
                  </div>

                  <span className={`text-[#7a5b25] shrink-0 font-mono text-2xl transition-transform duration-300 ease-out ${
                    isOpen ? 'rotate-45' : 'rotate-0'
                  }`}>
                    +
                  </span>
                </button>

                <div className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}>
                  <div className="overflow-hidden">
                    <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-[#d3c091]/50 text-sm text-[#5f5443] font-serif leading-relaxed">
                      <p>{language === 'hi' ? faq.answerHi : faq.answer}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* WhatsApp Help Box */}
        <div className="p-8 bg-[#efe5ce] border border-[#d3c091] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-serif text-xl text-[#211a10]">Have an inquiry not answered above?</h4>
            <p className="text-xs text-[#5f5443] font-serif">
              You are welcome to send an unhurried message directly to Neelanjan’s desk.
            </p>
          </div>

          <a
            href="https://wa.me/919876543210?text=Namaste%20Neelanjan,%20I%20have%20a%20question%20before%20booking%20a%20reading."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#7a5b25] hover:bg-[#5e451b] text-[#faf5e8] text-xs font-mono tracking-wider uppercase transition-all whitespace-nowrap"
          >
            <CustomWhatsAppIcon size={16} />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

      </div>
    </div>
  );
};
