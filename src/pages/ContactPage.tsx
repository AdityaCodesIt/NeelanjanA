import React, { useState } from 'react';
import { PageRoute, Language } from '../types';
import { CustomWhatsAppIcon, ConsultationIcon } from '../components/common/SacredIcons';
import { Mail, Clock, MapPin, Check } from 'lucide-react';

interface ContactPageProps {
  setCurrentPage: (page: PageRoute) => void;
  language: Language;
  onOpenBooking: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  setCurrentPage,
  language,
  onOpenBooking
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Consultation Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full bg-[#f2e8d3] text-[#211a10] py-16 sm:py-24 border-b border-[#d3c091]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-16">
        
        {/* Page Header */}
        <div className="border-b border-[#d3c091] pb-8 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#7a5b25] uppercase">
            <span className="w-5 h-[1px] bg-[#ab8140]" />
            <span>{language === 'hi' ? 'सीधा संपर्क एवं परामर्श' : 'Direct Communication'}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#211a10]">
            {language === 'hi' ? 'संपर्क एवं संवाद' : 'Contact Neelanjan'}
          </h1>
          <p className="font-serif text-sm sm:text-base text-[#5f5443] max-w-xl">
            Whether inquiring about chart eligibility, scheduling international timezones, or clarifying questions before booking.
          </p>
        </div>

        {/* Two-Column Grid: Form (7 cols) & Channels (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Contact Form */}
          <div className="lg:col-span-7 bg-[#faf5e8] border border-[#d3c091] p-6 sm:p-10 shadow-sm">
            {submitted ? (
              <div className="py-12 text-center space-y-4 animate-in fade-in">
                <div className="w-12 h-12 rounded-full bg-[#7a5b25] text-white flex items-center justify-center mx-auto">
                  <Check size={24} />
                </div>
                <h3 className="font-serif text-2xl text-[#211a10]">Message Dispatched</h3>
                <p className="text-xs sm:text-sm text-[#5f5443] font-serif max-w-sm mx-auto">
                  Thank you, {name}. Your inquiry has been received. Neelanjan will review your note and respond within 24 hours.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-mono uppercase text-[#7a5b25] hover:underline"
                  >
                    Send Another Note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#7a5b25] mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Aditya Dwivedi"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full p-2.5 bg-white border border-[#d3c091] text-sm text-[#211a10] focus:outline-none focus:border-[#7a5b25]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#7a5b25] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full p-2.5 bg-white border border-[#d3c091] text-sm text-[#211a10] focus:outline-none focus:border-[#7a5b25]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#7a5b25] mb-1">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full p-2.5 bg-white border border-[#d3c091] text-sm text-[#211a10] focus:outline-none focus:border-[#7a5b25]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#7a5b25] mb-1">
                      Subject
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full p-2.5 bg-white border border-[#d3c091] text-sm text-[#211a10] focus:outline-none focus:border-[#7a5b25]"
                    >
                      <option value="Consultation Inquiry">Consultation Inquiry</option>
                      <option value="Birth Time Rectification">Birth Time Rectification</option>
                      <option value="Muhurat Timing Inquiry">Muhurat Timing Inquiry</option>
                      <option value="Vichar Essay Discussion">Vichar Essay Discussion</option>
                      <option value="Other">Other Matter</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#7a5b25] mb-1">
                    Your Message or Query *
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Write your inquiry clearly..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-2.5 bg-white border border-[#d3c091] text-sm font-serif text-[#211a10] focus:outline-none focus:border-[#7a5b25]"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 bg-[#7a5b25] hover:bg-[#5e451b] text-white text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
                >
                  Send Inquiry Note →
                </button>
              </form>
            )}
          </div>

          {/* Right: Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* WhatsApp Direct Highlight Box */}
            <div className="p-6 bg-[#efe5ce] border border-[#d3c091] space-y-4">
              <span className="text-[10px] font-mono text-[#7a5b25] uppercase tracking-wider block">
                Instant Messaging
              </span>
              <h3 className="font-serif text-2xl text-[#211a10]">Direct WhatsApp Channel</h3>
              <p className="text-xs text-[#5f5443] font-serif leading-relaxed">
                For rapid replies on schedule openings, payment confirmation, or brief questions regarding consultation readiness.
              </p>
              <div>
                <a
                  href="https://wa.me/919876543210?text=Namaste%20Neelanjan,%20I%20would%20like%20to%20inquire%20about%20a%20reading."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#3f68c9] hover:bg-[#2b4fa5] text-white text-xs font-semibold tracking-wider uppercase transition-colors"
                >
                  <CustomWhatsAppIcon size={16} />
                  <span>Open WhatsApp (+91 98765 43210)</span>
                </a>
              </div>
            </div>

            {/* Practical Meta Info */}
            <div className="p-6 bg-[#faf5e8] border border-[#d3c091] space-y-4 text-xs font-mono text-[#5f5443]">
              <div className="flex items-start gap-3">
                <Clock size={16} className="text-[#7a5b25] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#211a10] block">Operating Hours</strong>
                  <span>Monday – Saturday: 09:30 – 19:30 IST</span>
                  <span className="block text-[10px] text-[#7a5b25]">Sunday: Reserved for research & writing</span>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2 border-t border-[#d3c091]/50">
                <Mail size={16} className="text-[#7a5b25] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#211a10] block">Direct Email</strong>
                  <span>consultations@neelanjan-astrology.com</span>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2 border-t border-[#d3c091]/50">
                <MapPin size={16} className="text-[#7a5b25] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#211a10] block">Consultation Base</strong>
                  <span>New Delhi & Worldwide via Google Meet</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
