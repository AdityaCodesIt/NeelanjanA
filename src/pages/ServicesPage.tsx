import React, { useState } from 'react';
import { PageRoute, Language, Currency } from '../types';
import { SERVICES_DATA } from '../data/content';
import { Video, Phone, MessageSquare, Check, ArrowRight } from 'lucide-react';

interface ServicesPageProps {
  setCurrentPage: (page: PageRoute) => void;
  language: Language;
  onSelectServiceToBook: (serviceId: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  setCurrentPage,
  language,
  onSelectServiceToBook
}) => {
  const [currency, setCurrency] = useState<Currency>('INR');

  return (
    <div className="w-full bg-[#f2e8d3] text-[#211a10] py-16 sm:py-24 border-b border-[#d3c091]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-16">
        
        {/* Page Header + Currency Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#d3c091] pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#7a5b25] uppercase">
              <span className="w-5 h-[1px] bg-[#ab8140]" />
              <span>{language === 'hi' ? 'सेवाएं एवं पारदर्शी शुल्क' : 'Services & Transparent Fees'}</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#211a10]">
              {language === 'hi' ? 'परामर्श सेवाएं' : 'Classical Consultations'}
            </h1>
            <p className="font-serif text-sm sm:text-base text-[#5f5443] max-w-xl">
              All consultations require accurate birth information. Fees are stated upfront without hidden costs or unrequested sales.
            </p>
          </div>

          {/* Currency Toggle */}
          <div className="flex items-center gap-2 text-xs font-mono border border-[#d3c091] px-3 py-1.5 bg-[#faf5e8] self-start md:self-auto">
            <span className="text-[#5f5443] uppercase">Currency:</span>
            <button
              onClick={() => setCurrency('INR')}
              className={`px-2 py-0.5 transition-colors cursor-pointer ${
                currency === 'INR' ? 'bg-[#7a5b25] text-white font-bold' : 'text-[#7a5b25]'
              }`}
            >
              ₹ INR
            </button>
            <button
              onClick={() => setCurrency('USD')}
              className={`px-2 py-0.5 transition-colors cursor-pointer ${
                currency === 'USD' ? 'bg-[#7a5b25] text-white font-bold' : 'text-[#7a5b25]'
              }`}
            >
              USD
            </button>
          </div>
        </div>

        {/* Detailed Service Cards */}
        <div className="space-y-12">
          {SERVICES_DATA.map((service) => {
            const price = currency === 'INR' 
              ? `₹${service.priceInr.toLocaleString('en-IN')}` 
              : `$${service.priceUsd}`;

            return (
              <div 
                key={service.id} 
                className="p-8 sm:p-10 bg-[#faf5e8] border border-[#d3c091] shadow-[6px_6px_0px_0px_rgba(171,129,64,0.12)] space-y-8"
              >
                {/* Header row */}
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-[#d3c091]">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-mono text-xs font-semibold text-[#7a5b25]">
                        SERVICE {service.number}
                      </span>
                      <span className="text-xs font-mono px-2 py-0.5 bg-[#efe5ce] text-[#211a10]">
                        {service.duration}
                      </span>
                    </div>
                    <h2 className="font-serif text-3xl text-[#211a10]">
                      {language === 'hi' ? service.titleHi : service.title}
                    </h2>
                  </div>

                  <div className="flex sm:flex-col items-baseline lg:items-end justify-between gap-2">
                    <span className="font-serif text-3xl sm:text-4xl text-[#211a10] font-normal tabular-nums">
                      {price}
                    </span>
                    <button
                      onClick={() => onSelectServiceToBook(service.id)}
                      className="px-5 py-2.5 bg-[#7a5b25] hover:bg-[#5e451b] text-[#faf5e8] text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer whitespace-nowrap"
                    >
                      {language === 'hi' ? 'यह सेवा बुक करें' : 'Book This Reading'}
                    </button>
                  </div>
                </div>

                {/* Description */}
                <p className="text-base text-[#5f5443] font-serif leading-relaxed max-w-3xl">
                  {language === 'hi' ? service.fullDescHi : service.fullDesc}
                </p>

                {/* Two Column Grid: Who it is for & What to prepare */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                  {/* Who it's for */}
                  <div className="p-5 bg-[#f2e8d3] border border-[#d3c091]/70 space-y-3">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#7a5b25] font-semibold">
                      Who This Reading is Best For:
                    </h4>
                    <ul className="space-y-2 text-xs sm:text-sm text-[#5f5443] font-serif">
                      {service.whoItsFor.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check size={14} className="text-[#ab8140] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* What to prepare */}
                  <div className="p-5 bg-[#f2e8d3] border border-[#d3c091]/70 space-y-3">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#7a5b25] font-semibold">
                      Required Preparation & Details:
                    </h4>
                    <ul className="space-y-2 text-xs sm:text-sm text-[#5f5443] font-serif">
                      {service.whatToPrepare.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#ab8140] font-mono text-xs mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer notes */}
                <div className="pt-4 border-t border-[#d3c091] flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#5f5443]">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5">
                      <Video size={14} className="text-[#7a5b25]" /> Google Meet
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MessageSquare size={14} className="text-[#7a5b25]" /> WhatsApp Call
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Phone size={14} className="text-[#7a5b25]" /> Voice Phone
                    </span>
                  </div>
                  <span>Held in Indian Standard Time (IST)</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Reschedule & Cancellation Policy */}
        <div className="p-6 bg-[#efe5ce] border border-[#d3c091] space-y-3">
          <h3 className="font-serif text-xl text-[#211a10]">
            Rescheduling & Ethical Policy
          </h3>
          <p className="text-xs sm:text-sm text-[#5f5443] font-serif leading-relaxed">
            Appointments may be rescheduled up to 24 hours prior to the session without penalty. Because extensive chart calculations and divisional rectifications are performed well before we meet, cancellations within 24 hours are subject to a 50% preparation retention. All discussions remain private and confidential.
          </p>
        </div>

      </div>
    </div>
  );
};
