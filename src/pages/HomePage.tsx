import React, { useState } from 'react';
import { PageRoute, Language, Currency } from '../types';
import { SERVICES_DATA, VICHAR_ARTICLES, TESTIMONIALS_DATA, FAQ_DATA } from '../data/content';

import { GrahaMarquee } from '../components/home/GrahaMarquee';
import { DashaRibbon } from '../components/home/DashaRibbon';
import { CustomWhatsAppIcon, DiamondKundliIcon, YantraLogo } from '../components/common/SacredIcons';
import { LazySection } from '../components/common/LazySection';
import { LazyReveal } from '../components/common/LazyReveal';

interface HomePageProps {
  setCurrentPage: (page: PageRoute) => void;
  language: Language;
  onSelectServiceToBook: (serviceId: string) => void;
  onReadArticle: (slug: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  setCurrentPage,
  language,
  onSelectServiceToBook,
  onReadArticle
}) => {
  const [currency, setCurrency] = useState<Currency>('INR');
  const [activeFaq, setActiveFaq] = useState<string | null>(null);

  return (
    <div className="w-full bg-[#F3E9D4] text-[#211a10] overflow-hidden">
      
      {/* ========================================================================= */}
      {/* 1. HERO SECTION: The Blue Lotus on the Water                              */}
      {/* ========================================================================= */}
      <section 
        id="home"
        className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 border-b border-[#d3c091] scroll-mt-20 overflow-hidden bg-[#1b2220]"
      >
        {/* Background Video */}
        <video
          src="/refFinal.mp4"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover brightness-95 saturate-[0.95] pointer-events-none select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/15 to-black/30 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.10)_0%,rgba(0,0,0,0.28)_100%)] pointer-events-none" />

        <div className="max-w-[960px] mx-auto px-5 sm:px-8 w-full relative z-10 flex flex-col items-center text-center space-y-6">
          
          {/* Kicker + Devanagari Line */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs tracking-widest uppercase text-[#e8cf88] font-mono drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)]">
            <span className="w-8 h-[1px] bg-[#e8cf88]/60" />
            <span>
              {language === 'hi' ? '०१ · आचार्य नीलांजन' : '01 · The Practitioner'}
            </span>
            <span className="font-deva text-xs text-[#f3e9d4]/90 normal-case tracking-normal ml-1">
              विचार · समय · दिशा
            </span>
            <span className="w-8 h-[1px] bg-[#e8cf88]/60" />
          </div>

          {/* Main Headline with Italic Gold Emphasis */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[64px] text-white leading-[1.08] tracking-tight font-normal text-balance drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
            {language === 'hi' ? (
              <>
                <span className="font-deva block">शास्त्रोक्त वैदिक ज्योतिष</span>
                <span className="font-deva text-3xl sm:text-4xl lg:text-5xl text-[#f3e9d4]/90 font-normal block mt-2">
                  द्वारा जीवन में स्पष्टता एवं विवेक
                </span>
              </>
            ) : (
              <>
                Clarity through <em className="italic text-[#f2da79] font-normal">classical</em>
                <br className="hidden sm:block" /> Vedic astrology.
              </>
            )}
          </h1>

          {/* Calm, Grounded Brand Copy */}
          <p className="text-base sm:text-lg text-white/90 font-serif leading-relaxed max-w-xl mx-auto drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
            {language === 'hi'
              ? 'दैनिक भविष्यवाणियों अथवा अंधविश्वास-प्रेरित उपायों के स्थान पर जन्म कुंडली का निष्पक्ष, शास्त्रीय अध्ययन। महर्षि पराशर परंपरा पर आधारित समय और कर्म की प्रामाणिक समझ।'
              : 'Not daily horoscopes or fatalistic claims. Personal birth charts read in their full context, grounded in the Parashara tradition, without exaggerated promises or fear-inducing rituals.'}
          </p>

          {/* CTA Row */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onSelectServiceToBook('consultation')}
              className="shimmer-btn px-7 py-3.5 bg-[#8a6523] hover:bg-[#72521b] text-white text-xs font-semibold tracking-wider uppercase shadow-[0_10px_28px_rgba(0,0,0,0.45)] cursor-pointer transition-all"
            >
              {language === 'hi' ? 'परामर्श सत्र बुक करें' : 'Book a Consultation'}
            </button>

            <button
              onClick={() => {
                setCurrentPage('vichar');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-7 py-3.5 bg-[#222927]/75 hover:bg-[#222927]/90 backdrop-blur-md border border-white/20 text-xs font-mono tracking-widest uppercase text-white transition-all cursor-pointer shadow-[0_10px_28px_rgba(0,0,0,0.4)]"
            >
              {language === 'hi' ? 'विचार लेख पढ़ें →' : 'Explore Vichar Essays →'}
            </button>
          </div>

          {/* Glassmorphic Meta Credential Strip */}
          <div className="pt-4 w-full flex justify-center">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-12 bg-[#1e2422]/70 backdrop-blur-md border border-white/15 rounded-2xl px-8 py-4 sm:px-12 shadow-[0_20px_50px_rgba(0,0,0,0.45)] text-xs font-mono text-white/80">
              <div>
                <span className="block text-[#e8cf88] text-[10px] uppercase tracking-wider mb-0.5">Tradition</span>
                <span className="font-serif text-sm text-white">Parashara Jyotish</span>
              </div>
              <div>
                <span className="block text-[#e8cf88] text-[10px] uppercase tracking-wider mb-0.5">Lineage</span>
                <span className="font-serif text-sm text-white">CVA Curriculum</span>
              </div>
              <div>
                <span className="block text-[#e8cf88] text-[10px] uppercase tracking-wider mb-0.5">Consultations</span>
                <span className="font-serif text-sm text-white">Worldwide (IST)</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. MARQUEE STRIP: The Nine Grahas                                         */}
      {/* ========================================================================= */}
      <GrahaMarquee />

      {/* ========================================================================= */}
      {/* 3. ABOUT SECTION: Lineage, Ethics, Mentorship & 4 Core Principles        */}
      {/* ========================================================================= */}
      <section id="about" className="py-24 sm:py-32 bg-[#161c31] text-[#efe3c6] border-b border-[#d3c091]/30 relative overflow-hidden scroll-mt-20">
        {/* Ambient Cosmic Background Aura */}
        <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#ab8140]/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 relative z-10 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left: Scholarly Arch Portrait Artwork */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <LazyReveal delay={80} duration={1200}>
                <div className="relative w-full max-w-[360px] aspect-[3/4] arch-portrait bg-[#0d1122]/90 border border-[#d9bd79]/40 overflow-hidden flex flex-col items-center justify-center p-8 text-center shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-md transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(217,189,121,0.25)] hover:border-[#d9bd79] group">
                  {/* Archival Symbolic Portrait composition */}
                  <div className="w-28 h-28 rounded-full border border-[#d9bd79]/60 flex items-center justify-center mb-6 bg-gradient-to-b from-[#161c31] to-[#0d1122] shadow-inner transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12">
                    <YantraLogo size={72} className="text-[#d9bd79]" />
                  </div>
                  <h4 className="font-serif text-3xl text-[#faf5e8] mb-1 group-hover:text-[#d9bd79] transition-colors">Neelanjan</h4>
                  <p className="font-deva text-base text-[#d9bd79] mb-3">नीलांजन</p>
                  <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#d9bd79] to-transparent my-3 group-hover:w-28 transition-all duration-500" />
                  <p className="text-xs font-serif italic text-[#efe3c6]/85 max-w-xs leading-relaxed">
                    “Jyotish is not fortune-telling; it is the study of cosmic light reflecting upon human karma.”
                  </p>
                </div>
              </LazyReveal>
            </div>

            {/* Right: Narrative & Glassmorphic Odometer Cards */}
            <div className="lg:col-span-7 space-y-6">
              <LazyReveal delay={160} duration={1200}>
                <div className="flex items-center gap-3 text-xs font-mono tracking-widest text-[#d9bd79] uppercase">
                  <span className="w-6 h-[1.5px] bg-[#d9bd79]" />
                  <span>02 — Lineage & Mentorship</span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#faf5e8] leading-[1.18] font-normal tracking-tight mt-2">
                  {language === 'hi' ? (
                    <>
                      परंपरागत अध्ययन एवं <em className="italic text-[#d9bd79]">मानवीय विवेक</em> का संगम
                    </>
                  ) : (
                    <>
                      Rooted in <em className="italic text-[#d9bd79]">classical lineage</em> & Council of Vedic Astrology (CVA) curriculum.
                    </>
                  )}
                </h2>

                <p className="text-base sm:text-lg text-[#efe3c6]/80 font-serif leading-relaxed mt-4">
                  {language === 'hi'
                    ? 'रोलैंड डी लूफ (Roeland de Loof) के सानिध्य में गहन प्रशिक्षण और महर्षि पराशर के मूल ग्रंथों का वर्षों का निरंतर स्वाध्याय। हमारा उद्देश्य आपको किसी भ्रम में डालना नहीं, अपितु आपके जीवन के महत्वपूर्ण मोड़ों पर सच्चा संबल देना है।'
                    : 'Mentored under renowned astrologer Roeland de Loof and grounded in classical Parashari Jyotish. Over fourteen years of continuous practice across India and international clients have reinforced a single core conviction: a chart reading should foster inner dignity, calm discernment, and sovereign self-responsibility.'}
                </p>

                {/* Glassmorphic Odometer Metric Cards */}
                <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#d3c091]/20 mt-8">
                  <div className="p-5 rounded-2xl bg-[#0d1122]/80 border border-[#d3c091]/30 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#d9bd79] hover:shadow-[0_10px_25px_rgba(217,189,121,0.2)] group/card">
                    <span className="font-serif text-4xl text-[#d9bd79] block font-normal group-hover/card:scale-105 transition-transform origin-left">
                      14+
                    </span>
                    <span className="text-xs font-mono text-[#efe3c6]/70 uppercase tracking-wider mt-1 block">
                      Years of Practice
                    </span>
                  </div>
                  <div className="p-5 rounded-2xl bg-[#0d1122]/80 border border-[#d3c091]/30 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#d9bd79] hover:shadow-[0_10px_25px_rgba(217,189,121,0.2)] group/card">
                    <span className="font-serif text-4xl text-[#d9bd79] block font-normal group-hover/card:scale-105 transition-transform origin-left">
                      3,200+
                    </span>
                    <span className="text-xs font-mono text-[#efe3c6]/70 uppercase tracking-wider mt-1 block">
                      Charts Examined
                    </span>
                  </div>
                  <div className="p-5 rounded-2xl bg-[#0d1122]/80 border border-[#d3c091]/30 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#d9bd79] hover:shadow-[0_10px_25px_rgba(217,189,121,0.2)] group/card">
                    <span className="font-serif text-4xl text-[#d9bd79] block font-normal group-hover/card:scale-105 transition-transform origin-left">
                      100%
                    </span>
                    <span className="text-xs font-mono text-[#efe3c6]/70 uppercase tracking-wider mt-1 block">
                      Fear-Free Ethics
                    </span>
                  </div>
                </div>

              </LazyReveal>
            </div>

          </div>

          {/* Core Principles of Practice Sub-Section */}
          <div className="pt-12 border-t border-[#d3c091]/20 space-y-8">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <span className="text-xs font-mono tracking-widest text-[#d9bd79] uppercase block">
                Foundational Ethics
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#faf5e8]">
                {language === 'hi' ? 'कार्यपद्धति के चार मूल स्तंभ' : 'The Four Principles of Practice'}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: '1. Context over Fatalism',
                  titleHi: '१. परिस्थितिजन्य बोध (अंधविश्वास-मुक्ति)',
                  desc: 'No planet acts in a vacuum. A reading must incorporate your education, cultural environment, and present psychological life stage without fatalistic doom-saying.'
                },
                {
                  title: '2. Parashara Foundation',
                  titleHi: '२. पराशरी परंपरा की निष्ठा',
                  desc: 'Strict reliance on Brihat Parashara Hora Shastra, Shadbala planetary strengths, and divisional varga charts, avoiding pseudo-modern commercial shortcuts.'
                },
                {
                  title: '3. Remedial Discernment',
                  titleHi: '३. विवेकपूर्ण उपाय (संयम एवं साधना)',
                  desc: 'Focusing on internal agency, mantra recitation, and self-observation over expensive gemstone sales or fear-inducing ritual mandates.'
                },
                {
                  title: '4. Sovereign Confidentiality',
                  titleHi: '४. पूर्ण गोपनीयता एवं प्रामाणिकता',
                  desc: '100% private, sovereign chart examination. Your personal birth data and session recordings are kept in absolute confidence.'
                }
              ].map((item, idx) => (
                <div 
                  key={idx}
                  className="p-6 rounded-2xl bg-[#0d1122]/90 border border-[#d3c091]/25 transition-all duration-300 hover:-translate-y-1 hover:border-[#d9bd79] hover:shadow-[0_12px_30px_rgba(217,189,121,0.15)] group"
                >
                  <h4 className="font-serif text-lg text-[#faf5e8] group-hover:text-[#d9bd79] transition-colors mb-2">
                    {language === 'hi' ? item.titleHi : item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#efe3c6]/75 font-serif leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. SERVICES WITH VISIBLE FEES (INR / USD Toggle)                          */}
      {/* ========================================================================= */}
      <section id="services" className="py-20 sm:py-28 bg-[#efe5ce] border-b border-[#d3c091] scroll-mt-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          
          {/* Section Header + Currency Switcher */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12 border-b border-[#d3c091]">
            <div>
              <span className="text-xs font-mono tracking-wider text-[#7a5b25] uppercase block mb-1">
                03 — Consultations & Upfront Fees
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#211a10]">
                {language === 'hi' ? 'शास्त्रीय परामर्श सेवाएं' : 'Transparent Consultations'}
              </h2>
            </div>

            {/* Currency Switcher */}
            <div className="flex items-center gap-2 text-xs font-mono border border-[#d3c091] px-2 py-1 bg-[#faf5e8]">
              <span className="text-[#5f5443] uppercase">Display Fee:</span>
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

          {/* Three Services - Asymmetric Hairline Rows */}
          <div className="divide-y divide-[#d3c091]">
            {SERVICES_DATA.map((service, idx) => {
              const displayPrice = currency === 'INR' 
                ? `₹${service.priceInr.toLocaleString('en-IN')}` 
                : `$${service.priceUsd}`;

              return (
                <LazyReveal key={service.id} delay={idx * 160} duration={1200}>
                  <div className="service-row-jawdrop group py-10 px-4 sm:px-6 cursor-pointer">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                      
                      {/* Number & Title (5 cols) */}
                      <div className="lg:col-span-5 flex items-start gap-4">
                        <span className="font-serif text-3xl sm:text-4xl text-[#ab8140]/60 font-light select-none transition-all duration-500 group-hover:text-[#7a5b25] group-hover:scale-125 origin-left">
                          {service.number}
                        </span>
                        <div>
                          <h3 className="font-serif text-2xl text-[#211a10] group-hover:text-[#7a5b25] transition-colors">
                            {language === 'hi' ? service.titleHi : service.title}
                          </h3>
                          <div className="flex items-center gap-3 text-xs font-mono text-[#5f5443] mt-1">
                            <span>Duration: {service.duration}</span>
                            <span>·</span>
                            <span>Modes: Video / WhatsApp / Phone</span>
                          </div>
                        </div>
                      </div>

                      {/* Short Description (4 cols) */}
                      <div className="lg:col-span-4 text-sm text-[#5f5443] font-serif leading-relaxed">
                        {language === 'hi' ? service.shortDescHi : service.shortDesc}
                      </div>

                      {/* Fee & Action (3 cols) */}
                      <div className="lg:col-span-3 flex sm:flex-col lg:items-end justify-between items-center gap-3">
                        <div className="text-right">
                          <span className="font-serif text-2xl sm:text-3xl text-[#211a10] font-normal block tabular-nums group-hover:text-[#7a5b25] transition-colors">
                            {displayPrice}
                          </span>
                          <span className="text-[11px] font-mono text-[#7a5b25] uppercase">
                            One-time fee
                          </span>
                        </div>

                        <button
                          onClick={() => onSelectServiceToBook(service.id)}
                          className="shimmer-btn px-4 py-2 bg-[#7a5b25] hover:bg-[#5e451b] text-[#faf5e8] text-xs font-semibold tracking-wider uppercase whitespace-nowrap cursor-pointer"
                        >
                          {language === 'hi' ? 'बुक करें →' : 'Book This →'}
                        </button>
                      </div>

                    </div>
                  </div>
                </LazyReveal>
              );
            })}
          </div>

          {/* Consultation Note */}
          <div className="mt-8 pt-6 border-t border-[#d3c091] flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-[#5f5443] font-mono gap-4">
            <p>✓ All sessions are recorded (audio provided upon request). Verified birth details required.</p>
            <button
              onClick={() => {
                setCurrentPage('services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-[#7a5b25] hover:underline cursor-pointer"
            >
              Compare all services & policies →
            </button>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. METHOD (NAVY SECTION): The 120-Year Vimshottari Dasha Ribbon           */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#161c31] border-b border-[#d3c091]/30">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <LazySection fallbackHeight={440} placeholderText="Loading the 120-Year Vimshottari Dasha Ribbon...">
            <DashaRibbon language={language} />
          </LazySection>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. PROCESS (4 STEPS): Classical Four-Fold Methodology                     */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#faf5e8] border-b border-[#d3c091]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-mono tracking-widest text-[#7a5b25] uppercase block">
              06 — Systematic Method
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#211a10]">
              {language === 'hi' ? 'परामर्श की चार चरणबद्ध प्रक्रिया' : 'The Four Steps of Consultation'}
            </h2>
            <p className="text-sm text-[#5f5443] font-serif">
              Meticulous preparation before we speak, followed by focused clarity during the dialogue.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {[
              {
                step: '01',
                title: 'Data Verification',
                titleHi: 'समय एवं कुंडली शुद्धि',
                desc: 'Precise ephemeris calculation of your birth coordinates and verification against past life benchmarks.'
              },
              {
                step: '02',
                title: 'Dasha & Transits',
                titleHi: 'दशा एवं गोचर विश्लेषण',
                desc: 'Mapping your current Vimshottari Mahadasha-Antardasha against major planetary transits (Gochara).'
              },
              {
                step: '03',
                title: 'Thematic Synthesis',
                titleHi: 'मूल विषयों का समन्वय',
                desc: 'Cross-referencing Rashi, Navamsha, and relevant varga charts for root causes, not just surface symptoms.'
              },
              {
                step: '04',
                title: 'Live Dialogue',
                titleHi: 'प्रत्यक्ष परामर्श संवाद',
                desc: '60 to 90 minutes of calm, unhurried examination with practical questions and sovereign guidance.'
              }
            ].map((p, idx) => (
              <LazyReveal key={idx} delay={idx * 140} duration={1100}>
                <div className="relative p-6 bg-[#f2e8d3] border border-[#d3c091] space-y-3 h-full transition-all duration-400 ease-out hover:-translate-y-2 hover:border-[#ab8140] hover:shadow-[0_14px_30px_-5px_rgba(171,129,64,0.25)] group">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#7a5b25] font-semibold group-hover:scale-110 transition-transform">{p.step}</span>
                    <DiamondKundliIcon size={20} className="text-[#ab8140] group-hover:rotate-45 transition-transform duration-500" />
                  </div>
                  <h4 className="font-serif text-lg text-[#211a10] group-hover:text-[#7a5b25] transition-colors">
                    {language === 'hi' ? p.titleHi : p.title}
                  </h4>
                  <p className="text-xs text-[#5f5443] font-serif leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </LazyReveal>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. TESTIMONIALS: Editorial Pull-Quotes                                    */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#f2e8d3] border-b border-[#d3c091]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-mono tracking-widest text-[#7a5b25] uppercase block mb-1">
                07 — Client Experiences
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#211a10]">
                {language === 'hi' ? 'परामर्शार्थियों के अनुभव' : 'Reflections from Consultations'}
              </h2>
            </div>
            <span className="text-xs font-mono text-[#5f5443]">
              Clients across India, the UK, and North America
            </span>
          </div>

          <LazySection fallbackHeight={320} placeholderText="Loading reflections...">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {TESTIMONIALS_DATA.map((t) => (
                <div 
                  key={t.id}
                  className="p-8 bg-[#faf5e8] border border-[#d3c091] space-y-4 shadow-[4px_4px_0px_0px_rgba(171,129,64,0.1)] transition-all duration-400 hover:-translate-y-2 hover:shadow-[10px_16px_30px_rgba(171,129,64,0.2)] hover:border-[#ab8140] group"
                >
                  <p className="font-serif italic text-base sm:text-lg text-[#211a10] leading-relaxed group-hover:text-[#7a5b25] transition-colors">
                    “{language === 'hi' ? t.quoteHi : t.quote}”
                  </p>
                  <div className="pt-4 border-t border-[#d3c091] flex items-center justify-between text-xs font-mono text-[#5f5443]">
                    <span className="font-semibold text-[#211a10]">{t.author} · {t.city}</span>
                    <span className="text-[#7a5b25]">{t.service}</span>
                  </div>
                </div>
              ))}
            </div>
          </LazySection>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. VICHAR LATEST ESSAYS                                                   */}
      {/* ========================================================================= */}
      <section id="vichar" className="py-20 sm:py-28 bg-[#161c31] text-[#efe3c6] border-b border-[#d3c091]/30 scroll-mt-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12 border-b border-[#d3c091]/25">
            <div>
              <span className="text-xs font-mono tracking-widest text-[#d9bd79] uppercase block mb-1">
                08 — Vichar Journal
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#faf5e8]">
                {language === 'hi' ? 'विचार: शास्त्रीय ज्योतिषीय शोध' : 'Recent Vichar Essays'}
              </h2>
            </div>

            <button
              onClick={() => {
                setCurrentPage('vichar');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xs font-mono tracking-wider uppercase text-[#d9bd79] hover:text-[#faf5e8] py-2 border-b border-[#d9bd79] cursor-pointer"
            >
              {language === 'hi' ? 'सभी लेख पढ़ें →' : 'View All Essays →'}
            </button>
          </div>

          {/* Asymmetric 3-Article Grid */}
          <LazySection fallbackHeight={360} placeholderText="Loading recent essays...">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-10">
              {VICHAR_ARTICLES.slice(0, 3).map((article, idx) => {
                // Col 1 is larger (6 cols), other two are 3 cols each
                const colSpan = idx === 0 ? 'md:col-span-6' : 'md:col-span-3';

                return (
                  <div 
                    key={article.id}
                    onClick={() => onReadArticle(article.slug)}
                    className={`${colSpan} group cursor-pointer p-6 bg-[#0d1122] border border-[#d3c091]/25 hover:border-[#d9bd79] transition-all duration-400 hover:-translate-y-2 hover:shadow-[0_15px_35px_rgba(217,189,121,0.2)] flex flex-col justify-between`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-[11px] font-mono text-[#d9bd79]">
                        <span>{language === 'hi' ? article.categoryHi : article.category}</span>
                        <span>{article.readTime}</span>
                      </div>

                      <h3 className="font-serif text-xl sm:text-2xl text-[#faf5e8] group-hover:text-[#d9bd79] transition-colors leading-snug">
                        {language === 'hi' ? article.titleHi : article.title}
                      </h3>

                      <p className="text-xs text-[#efe3c6]/75 font-serif line-clamp-3 leading-relaxed">
                        {language === 'hi' ? article.summaryHi : article.summary}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-[#d3c091]/15 flex items-center justify-between text-xs font-mono text-[#d9bd79]/80">
                      <span>Issue {article.issueNumber}</span>
                      <span className="group-hover:translate-x-2 transition-transform duration-300 font-semibold text-[#d9bd79]">Read Essay →</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </LazySection>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 9. SHORT FAQ: Native Details                                              */}
      {/* ========================================================================= */}
      <section id="faq" className="py-20 sm:py-24 bg-[#faf5e8] border-b border-[#d3c091] scroll-mt-20">
        <div className="max-w-[900px] mx-auto px-5 sm:px-8">
          
          <div className="text-center mb-12 space-y-2">
            <span className="text-xs font-mono tracking-widest text-[#7a5b25] uppercase block">
              09 — Clarifications
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#211a10]">
              {language === 'hi' ? 'सामान्य प्रश्न' : 'Frequently Asked Questions'}
            </h2>
          </div>

          <LazySection fallbackHeight={280}>
            <div className="divide-y divide-[#d3c091] border-y border-[#d3c091]">
              {FAQ_DATA.slice(0, 4).map((faq) => {
                const isOpen = activeFaq === faq.id;
                return (
                  <div key={faq.id} className="py-5">
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                      className="w-full flex items-center justify-between text-left font-serif text-lg text-[#211a10] hover:text-[#7a5b25] transition-colors cursor-pointer group"
                      aria-expanded={isOpen}
                    >
                      <span className="pr-4">{language === 'hi' ? faq.questionHi : faq.question}</span>
                      <span className={`font-mono text-xl text-[#7a5b25] ml-4 shrink-0 transition-transform duration-300 ease-out ${isOpen ? 'rotate-45' : 'rotate-0'}`}>
                        +
                      </span>
                    </button>
                    <div className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}>
                      <div className="overflow-hidden">
                        <div className="pt-3 text-sm text-[#5f5443] font-serif leading-relaxed">
                          {language === 'hi' ? faq.answerHi : faq.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </LazySection>

          <div className="text-center mt-8">
            <button
              onClick={() => {
                setCurrentPage('faq');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xs font-mono tracking-widest uppercase text-[#7a5b25] hover:underline cursor-pointer"
            >
              View Full FAQ Directory (Privacy & Booking Policies) →
            </button>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 10. CONTACT CTA BANNER: Sun-Gold with WhatsApp                            */}
      {/* ========================================================================= */}
      <section id="contact" className="py-20 sm:py-24 bg-[#e7d2a1] border-b border-[#d3c091] scroll-mt-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 text-center space-y-6">
          <span className="text-xs font-mono tracking-widest text-[#7a5b25] uppercase block">
            10 — Direct Dialogue
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#211a10] max-w-2xl mx-auto leading-tight">
            {language === 'hi'
              ? 'क्या आपके मन में कोई प्रश्न अथवा संशय है?'
              : 'Begin with an unhurried, grounded conversation.'}
          </h2>
          <p className="text-sm sm:text-base text-[#5f5443] font-serif max-w-xl mx-auto leading-relaxed">
            {language === 'hi'
              ? 'सत्र से पूर्व अपने प्रश्न पूछें अथवा सीधे व्हाट्सएप संदेश भेजकर तत्काल पुष्टि प्राप्त करें।'
              : 'Feel free to send a message on WhatsApp with your query, or schedule your consultation online with instant calendar confirmation.'}
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onSelectServiceToBook('consultation')}
              className="shimmer-btn px-6 py-3.5 bg-[#211a10] hover:bg-[#3d3221] text-[#faf5e8] text-xs font-semibold tracking-wider uppercase cursor-pointer shadow-md"
            >
              {language === 'hi' ? 'ऑनलाइन सत्र बुक करें' : 'Book Consultation Now'}
            </button>

            <a
              href="https://wa.me/919876543210?text=Namaste%20Neelanjan,%20I%20have%20a%20question%20regarding%20a%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              className="shimmer-btn inline-flex items-center gap-2 px-6 py-3.5 bg-[#faf5e8] border border-[#ab8140] text-[#7a5b25] hover:text-[#211a10] text-xs font-semibold tracking-wider uppercase shadow-sm"
            >
              <CustomWhatsAppIcon size={16} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
