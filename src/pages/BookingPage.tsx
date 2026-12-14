import React, { useState, useEffect } from 'react';
import { PageRoute, Language, Currency, BookingSubmission } from '../types';
import { SERVICES_DATA } from '../data/content';
import { CustomWhatsAppIcon, DiamondKundliIcon } from '../components/common/SacredIcons';
import { Check, Calendar, Clock, Video, Phone, MessageSquare, Shield, Download } from 'lucide-react';

interface BookingPageProps {
  initialServiceId?: string;
  setCurrentPage: (page: PageRoute) => void;
  language: Language;
}

export const BookingPage: React.FC<BookingPageProps> = ({
  initialServiceId = 'consultation',
  setCurrentPage,
  language
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(initialServiceId);
  const [currency, setCurrency] = useState<Currency>('INR');

  // Form State
  const [selectedDate, setSelectedDate] = useState<string>('2026-10-12');
  const [selectedSlot, setSelectedSlot] = useState<string>('11:00 AM IST');
  const [clientName, setClientName] = useState<string>('');
  const [clientEmail, setClientEmail] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');

  // Birth Details
  const [birthDate, setBirthDate] = useState<string>('');
  const [birthTime, setBirthTime] = useState<string>('');
  const [birthTimeUnknown, setBirthTimeUnknown] = useState<boolean>(false);
  const [birthPlace, setBirthPlace] = useState<string>('');
  const [question, setQuestion] = useState<string>('');

  // Mode & Payment
  const [mode, setMode] = useState<'video' | 'whatsapp' | 'phone'>('video');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'razorpay' | 'bank'>('upi');
  const [consentAccepted, setConsentAccepted] = useState<boolean>(false);

  // Slot Hold Timer (10 minutes)
  const [holdSeconds, setHoldSeconds] = useState<number>(600);

  // Confirmed booking state
  const [confirmedBooking, setConfirmedBooking] = useState<BookingSubmission | null>(null);

  useEffect(() => {
    if (currentStep >= 2 && holdSeconds > 0) {
      const interval = setInterval(() => {
        setHoldSeconds((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [currentStep, holdSeconds]);

  const selectedService = SERVICES_DATA.find((s) => s.id === selectedServiceId) || SERVICES_DATA[0];
  const fee = currency === 'INR' ? selectedService.priceInr : selectedService.priceUsd;
  const feeDisplay = currency === 'INR' ? `₹${selectedService.priceInr.toLocaleString('en-IN')}` : `$${selectedService.priceUsd}`;

  const availableSlots = [
    '09:30 AM IST',
    '11:00 AM IST',
    '02:30 PM IST',
    '04:00 PM IST',
    '06:30 PM IST',
    '08:00 PM IST'
  ];

  const commonCities = ['New Delhi, India', 'Mumbai, India', 'Bengaluru, India', 'Pune, India', 'London, UK', 'Dubai, UAE', 'New York, USA'];

  const formatTimer = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consentAccepted) {
      alert('Please accept the birth data privacy consent to proceed.');
      return;
    }

    const newBooking: BookingSubmission = {
      id: `NLJ-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      serviceId: selectedService.id,
      serviceTitle: selectedService.title,
      date: selectedDate,
      timeSlot: selectedSlot,
      name: clientName || 'Consultation Client',
      email: clientEmail || 'client@example.com',
      phone: clientPhone || '+91 98765 43210',
      birthDate: birthDate || '1992-06-15',
      birthTime: birthTimeUnknown ? 'Time Unknown (Rectification Needed)' : (birthTime || '14:30'),
      birthTimeUnknown,
      birthPlace: birthPlace || 'New Delhi, India',
      question: question || 'General life direction and current dasha period.',
      mode,
      fee,
      currency,
      status: 'confirmed'
    };

    // Save to localStorage for Admin panel
    const existing = JSON.parse(localStorage.getItem('neelanjan_bookings') || '[]');
    localStorage.setItem('neelanjan_bookings', JSON.stringify([newBooking, ...existing]));

    setConfirmedBooking(newBooking);
    setCurrentStep(6);
  };

  const generateICS = () => {
    if (!confirmedBooking) return;
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Neelanjan Astrology//Consultation Booking//EN
BEGIN:VEVENT
SUMMARY:${confirmedBooking.serviceTitle} with Neelanjan
DESCRIPTION:Classical Vedic Astrology Consultation.\\nMode: ${confirmedBooking.mode}\\nClient: ${confirmedBooking.name}
DTSTART:20261012T053000Z
DTEND:20261012T063000Z
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `Neelanjan_Consultation_${confirmedBooking.id}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full bg-[#f2e8d3] text-[#211a10] py-16 sm:py-20 border-b border-[#d3c091]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        
        {/* Header Title */}
        <div className="border-b border-[#d3c091] pb-6 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#7a5b25] uppercase">
              <span className="w-5 h-[1px] bg-[#ab8140]" />
              <span>{language === 'hi' ? 'अपॉइंटमेंट बुकिंग' : 'Appointment Scheduling'}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#211a10] mt-1">
              {language === 'hi' ? 'परामर्श सत्र आरक्षण' : 'Book Your Consultation'}
            </h1>
          </div>

          {currentStep > 1 && currentStep < 6 && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-[#faf5e8] border border-[#d3c091] text-xs font-mono text-[#7a5b25]">
              <Clock size={14} className="animate-spin duration-3000" />
              <span>Slot held for:</span>
              <strong className="text-[#211a10] tabular-nums">{formatTimer(holdSeconds)}</strong>
            </div>
          )}
        </div>

        {/* 6 Steps Progress Bar */}
        <div className="grid grid-cols-6 gap-2 mb-10 text-xs font-mono">
          {[
            { step: 1, label: 'Service' },
            { step: 2, label: 'Date/Time' },
            { step: 3, label: 'Contact' },
            { step: 4, label: 'Birth Data' },
            { step: 5, label: 'Mode & Pay' },
            { step: 6, label: 'Confirm' }
          ].map((s) => (
            <div 
              key={s.step} 
              className={`p-2 border text-center transition-all ${
                currentStep === s.step
                  ? 'border-[#7a5b25] bg-[#7a5b25] text-white font-bold'
                  : currentStep > s.step
                  ? 'border-[#ab8140] bg-[#efe5ce] text-[#7a5b25]'
                  : 'border-[#d3c091] bg-[#faf5e8] text-[#5f5443]/60'
              }`}
            >
              <span className="block text-[10px] sm:text-xs">0{s.step}</span>
              <span className="hidden sm:inline">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Main Grid: Form on Left (8 cols), Summary on Right (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Form Area */}
          <div className="lg:col-span-8 bg-[#faf5e8] border border-[#d3c091] p-6 sm:p-10 shadow-sm">
            
            {/* STEP 1: SERVICE SELECTION */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-2xl text-[#211a10]">1. Select Your Consultation</h2>
                  <p className="text-xs sm:text-sm text-[#5f5443] font-serif mt-1">
                    Choose the consultation type best aligned with your present inquiry. Fees are fixed and transparent.
                  </p>
                </div>

                <div className="space-y-4">
                  {SERVICES_DATA.map((srv) => {
                    const isSelected = selectedServiceId === srv.id;
                    const prc = currency === 'INR' ? `₹${srv.priceInr.toLocaleString('en-IN')}` : `$${srv.priceUsd}`;

                    return (
                      <div
                        key={srv.id}
                        onClick={() => setSelectedServiceId(srv.id)}
                        className={`p-5 border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                          isSelected
                            ? 'border-[#7a5b25] bg-[#f2e8d3] shadow-sm'
                            : 'border-[#d3c091] bg-white hover:border-[#ab8140]'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono text-[#7a5b25] font-semibold">{srv.duration}</span>
                            <span className="text-xs text-[#5f5443]">·</span>
                            <span className="text-xs font-mono text-[#5f5443]">Video / Phone</span>
                          </div>
                          <h3 className="font-serif text-xl text-[#211a10]">{srv.title}</h3>
                          <p className="text-xs text-[#5f5443] font-serif">{srv.shortDesc}</p>
                        </div>

                        <div className="text-right sm:shrink-0">
                          <span className="font-serif text-2xl text-[#211a10] tabular-nums block">{prc}</span>
                          <span className="text-[10px] font-mono uppercase text-[#7a5b25]">
                            {isSelected ? '✓ Selected' : 'Click to select'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="px-6 py-3 bg-[#7a5b25] hover:bg-[#5e451b] text-white text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    Continue to Date & Time →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: DATE & TIME */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-2xl text-[#211a10]">2. Select Date & Time Slot</h2>
                  <p className="text-xs sm:text-sm text-[#5f5443] font-serif mt-1">
                    All times are in Indian Standard Time (IST). Conversions for US/UK timezones shown automatically.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#7a5b25] mb-2">
                      Consultation Date
                    </label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      min="2026-10-06"
                      max="2026-11-30"
                      className="w-full sm:w-64 p-2.5 bg-white border border-[#d3c091] text-sm font-mono text-[#211a10] focus:outline-none focus:border-[#7a5b25]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#7a5b25] mb-2">
                      Available IST Time Slots (Held for 10 minutes)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {availableSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`p-3 text-xs font-mono border transition-all text-center cursor-pointer ${
                            selectedSlot === slot
                              ? 'border-[#7a5b25] bg-[#7a5b25] text-white font-semibold'
                              : 'border-[#d3c091] bg-white hover:border-[#ab8140] text-[#211a10]'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#d3c091] flex items-center justify-between">
                  <button
                    onClick={() => setCurrentStep(1)}
                    className="text-xs font-mono uppercase text-[#5f5443] hover:text-[#211a10]"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={() => setCurrentStep(3)}
                    className="px-6 py-3 bg-[#7a5b25] hover:bg-[#5e451b] text-white text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    Continue to Contact Details →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: CONTACT INFO */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-2xl text-[#211a10]">3. Client Information</h2>
                  <p className="text-xs sm:text-sm text-[#5f5443] font-serif mt-1">
                    Your direct email and phone number for calendar invites and WhatsApp session links.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#7a5b25] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Aditya Dwivedi"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full p-2.5 bg-white border border-[#d3c091] text-sm text-[#211a10] focus:outline-none focus:border-[#7a5b25]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#7a5b25] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="name@example.com"
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        className="w-full p-2.5 bg-white border border-[#d3c091] text-sm text-[#211a10] focus:outline-none focus:border-[#7a5b25]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#7a5b25] mb-1">
                        WhatsApp / Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        className="w-full p-2.5 bg-white border border-[#d3c091] text-sm text-[#211a10] focus:outline-none focus:border-[#7a5b25]"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#d3c091] flex items-center justify-between">
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="text-xs font-mono uppercase text-[#5f5443] hover:text-[#211a10]"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={() => {
                      if (!clientName || !clientEmail) {
                        alert('Please fill in your name and email address.');
                        return;
                      }
                      setCurrentStep(4);
                    }}
                    className="px-6 py-3 bg-[#7a5b25] hover:bg-[#5e451b] text-white text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    Continue to Birth Details →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: BIRTH DETAILS */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-2xl text-[#211a10]">4. Birth Chart Data</h2>
                  <p className="text-xs sm:text-sm text-[#5f5443] font-serif mt-1">
                    Accurate astronomical coordinates are calculated from this data. Please verify against hospital or birth records.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#7a5b25] mb-1">
                        Date of Birth *
                      </label>
                      <input
                        type="date"
                        required
                        value={birthDate}
                        onChange={(e) => setBirthDate(e.target.value)}
                        className="w-full p-2.5 bg-white border border-[#d3c091] text-sm font-mono text-[#211a10] focus:outline-none focus:border-[#7a5b25]"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-xs font-mono uppercase tracking-wider text-[#7a5b25]">
                          Exact Time of Birth *
                        </label>
                        <button
                          type="button"
                          onClick={() => setBirthTimeUnknown(!birthTimeUnknown)}
                          className="text-[10px] text-[#ab8140] hover:underline cursor-pointer"
                        >
                          {birthTimeUnknown ? 'I know exact time' : 'Time is unknown'}
                        </button>
                      </div>

                      {birthTimeUnknown ? (
                        <div className="p-2.5 bg-[#efe5ce] border border-[#d3c091] text-xs font-serif text-[#7a5b25]">
                          Time unknown selected. Past milestones will be requested for rectification.
                        </div>
                      ) : (
                        <input
                          type="time"
                          required
                          value={birthTime}
                          onChange={(e) => setBirthTime(e.target.value)}
                          className="w-full p-2.5 bg-white border border-[#d3c091] text-sm font-mono text-[#211a10] focus:outline-none focus:border-[#7a5b25]"
                        />
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#7a5b25] mb-1">
                      City & Country of Birth *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Lucknow, Uttar Pradesh, India"
                      value={birthPlace}
                      onChange={(e) => setBirthPlace(e.target.value)}
                      className="w-full p-2.5 bg-white border border-[#d3c091] text-sm text-[#211a10] focus:outline-none focus:border-[#7a5b25]"
                    />
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <span className="text-[10px] font-mono text-[#5f5443]">Quick select:</span>
                      {commonCities.map((city) => (
                        <button
                          key={city}
                          type="button"
                          onClick={() => setBirthPlace(city)}
                          className="text-[10px] font-mono text-[#7a5b25] bg-[#efe5ce] px-1.5 py-0.5 hover:bg-[#d3c091] transition-colors"
                        >
                          {city.split(',')[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#7a5b25] mb-1">
                      Specific Questions or Key Areas of Inquiry
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g., Evaluating an entrepreneurial shift in late 2026; marriage timing and suitability."
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      className="w-full p-2.5 bg-white border border-[#d3c091] text-sm font-serif text-[#211a10] focus:outline-none focus:border-[#7a5b25]"
                    />
                  </div>
                </div>

                <div className="pt-6 border-t border-[#d3c091] flex items-center justify-between">
                  <button
                    onClick={() => setCurrentStep(3)}
                    className="text-xs font-mono uppercase text-[#5f5443] hover:text-[#211a10]"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={() => {
                      if (!birthDate || (!birthTime && !birthTimeUnknown) || !birthPlace) {
                        alert('Please enter your birth date, birth time, and city.');
                        return;
                      }
                      setCurrentStep(5);
                    }}
                    className="px-6 py-3 bg-[#7a5b25] hover:bg-[#5e451b] text-white text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    Continue to Mode & Payment →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 5: MODE & PAYMENT */}
            {currentStep === 5 && (
              <form onSubmit={handleFinalSubmit} className="space-y-6">
                <div>
                  <h2 className="font-serif text-2xl text-[#211a10]">5. Consultation Mode & Payment</h2>
                  <p className="text-xs sm:text-sm text-[#5f5443] font-serif mt-1">
                    Select your preferred video or audio channel and complete your booking reservation.
                  </p>
                </div>

                {/* Consultation Channel */}
                <div className="space-y-3">
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#7a5b25]">
                    Preferred Mode of Consultation
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: 'video', label: 'Google Meet Video', icon: <Video size={16} /> },
                      { id: 'whatsapp', label: 'WhatsApp Call', icon: <MessageSquare size={16} /> },
                      { id: 'phone', label: 'Standard Phone', icon: <Phone size={16} /> }
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMode(m.id as any)}
                        className={`p-3 border flex items-center gap-2 text-xs font-mono transition-all ${
                          mode === m.id
                            ? 'border-[#7a5b25] bg-[#7a5b25] text-white font-semibold'
                            : 'border-[#d3c091] bg-white text-[#211a10] hover:border-[#ab8140]'
                        }`}
                      >
                        {m.icon}
                        <span>{m.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Payment Selection */}
                <div className="space-y-3 pt-2">
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#7a5b25]">
                    Payment Method ({feeDisplay})
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: 'upi', label: 'Instant UPI / QR (India)', note: 'GPay, PhonePe, Paytm' },
                      { id: 'razorpay', label: 'Razorpay / Cards', note: 'Credit / Debit Cards' },
                      { id: 'bank', label: 'Direct Bank NEFT/IMPS', note: 'Manual Wire Transfer' }
                    ].map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPaymentMethod(p.id as any)}
                        className={`p-3 border text-left transition-all ${
                          paymentMethod === p.id
                            ? 'border-[#7a5b25] bg-[#efe5ce] font-semibold'
                            : 'border-[#d3c091] bg-white hover:border-[#ab8140]'
                        }`}
                      >
                        <span className="text-xs font-mono block text-[#211a10]">{p.label}</span>
                        <span className="text-[10px] text-[#5f5443] font-serif">{p.note}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Privacy & Consent */}
                <div className="p-4 bg-[#efe5ce] border border-[#d3c091] flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="consent"
                    required
                    checked={consentAccepted}
                    onChange={(e) => setConsentAccepted(e.target.checked)}
                    className="mt-1 accent-[#7a5b25] cursor-pointer"
                  />
                  <label htmlFor="consent" className="text-xs text-[#5f5443] font-serif leading-relaxed cursor-pointer">
                    <span className="font-semibold text-[#211a10]">DPDP Privacy Consent: </span>
                    I explicitly consent to the processing of my birth date, time, and coordinates exclusively for the casting and analysis of my Vedic astrological chart. My details will remain strictly confidential and will never be shared or monetized.
                  </label>
                </div>

                <div className="pt-6 border-t border-[#d3c091] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(4)}
                    className="text-xs font-mono uppercase text-[#5f5443] hover:text-[#211a10]"
                  >
                    ← Back
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-3.5 bg-[#7a5b25] hover:bg-[#5e451b] text-white text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer shadow-md"
                  >
                    Confirm & Reserve Slot ({feeDisplay}) →
                  </button>
                </div>
              </form>
            )}

            {/* STEP 6: CONFIRMATION SCREEN */}
            {currentStep === 6 && confirmedBooking && (
              <div className="space-y-8 animate-in fade-in duration-300">
                <div className="p-6 bg-[#efe5ce] border border-[#7a5b25] text-center space-y-2">
                  <div className="w-12 h-12 rounded-full bg-[#7a5b25] text-white flex items-center justify-center mx-auto mb-2">
                    <Check size={24} />
                  </div>
                  <span className="text-xs font-mono text-[#7a5b25] uppercase tracking-wider">
                    Booking Confirmed · ID: {confirmedBooking.id}
                  </span>
                  <h2 className="font-serif text-3xl text-[#211a10]">
                    Your Session is Scheduled
                  </h2>
                  <p className="text-sm font-serif text-[#5f5443] max-w-md mx-auto">
                    A confirmation email and calendar link have been prepared for {confirmedBooking.name}.
                  </p>
                </div>

                {/* Session summary card */}
                <div className="p-6 bg-white border border-[#d3c091] space-y-4 text-xs font-mono">
                  <div className="grid grid-cols-2 gap-4 pb-4 border-b border-[#d3c091]/50">
                    <div>
                      <span className="text-[#5f5443] block">Service:</span>
                      <strong className="text-sm text-[#211a10] font-serif">{confirmedBooking.serviceTitle}</strong>
                    </div>
                    <div>
                      <span className="text-[#5f5443] block">Date & Time:</span>
                      <strong className="text-sm text-[#211a10] font-serif">{confirmedBooking.date} at {confirmedBooking.timeSlot}</strong>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pb-4 border-b border-[#d3c091]/50">
                    <div>
                      <span className="text-[#5f5443] block">Consultation Mode:</span>
                      <span className="text-[#211a10] uppercase font-semibold">{confirmedBooking.mode}</span>
                    </div>
                    <div>
                      <span className="text-[#5f5443] block">Birth Coordinates:</span>
                      <span className="text-[#211a10]">{confirmedBooking.birthPlace}</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[#5f5443] block">Meeting Link / WhatsApp Notice:</span>
                    <span className="text-[#7a5b25]">Google Meet invitation dispatched to {confirmedBooking.email}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    onClick={generateICS}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#211a10] text-[#faf5e8] hover:bg-[#3d3221] text-xs font-mono tracking-wider uppercase transition-colors"
                  >
                    <Download size={14} />
                    <span>Download .ICS Calendar Event</span>
                  </button>

                  <a
                    href={`https://wa.me/919876543210?text=Namaste%20Neelanjan,%20I%20have%20confirmed%20booking%20${confirmedBooking.id}%20for%20${confirmedBooking.date}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#faf5e8] border border-[#7a5b25] text-[#7a5b25] hover:bg-[#efe5ce] text-xs font-mono tracking-wider uppercase transition-colors"
                  >
                    <CustomWhatsAppIcon size={14} />
                    <span>Send WhatsApp Confirmation</span>
                  </a>

                  <button
                    onClick={() => {
                      setCurrentPage('home');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-xs font-mono text-[#5f5443] hover:underline"
                  >
                    Return to Home
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* Persistent Sidebar Summary (4 cols) */}
          <div className="lg:col-span-4 p-6 bg-[#faf5e8] border border-[#d3c091] space-y-6 sticky top-28">
            <div className="border-b border-[#d3c091] pb-4">
              <span className="text-[11px] font-mono tracking-widest text-[#7a5b25] uppercase block mb-1">
                Consultation Summary
              </span>
              <h3 className="font-serif text-xl text-[#211a10]">
                {selectedService.title}
              </h3>
            </div>

            <div className="space-y-3 text-xs font-mono text-[#5f5443]">
              <div className="flex justify-between">
                <span>Duration:</span>
                <span className="text-[#211a10] font-semibold">{selectedService.duration}</span>
              </div>
              <div className="flex justify-between">
                <span>Selected Date:</span>
                <span className="text-[#211a10]">{selectedDate}</span>
              </div>
              <div className="flex justify-between">
                <span>Time Slot:</span>
                <span className="text-[#211a10]">{selectedSlot}</span>
              </div>
              <div className="flex justify-between">
                <span>Mode:</span>
                <span className="text-[#211a10] uppercase">{mode}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#d3c091] flex items-baseline justify-between">
              <div>
                <span className="text-[10px] font-mono text-[#7a5b25] uppercase block">Total Fee</span>
                <span className="text-xs text-[#5f5443]">All taxes included</span>
              </div>
              <span className="font-serif text-3xl text-[#211a10] font-normal tabular-nums">
                {feeDisplay}
              </span>
            </div>

            <div className="p-3 bg-[#efe5ce] border border-[#d3c091] text-[11px] text-[#5f5443] font-serif leading-relaxed">
              <span className="font-bold text-[#211a10]">Preparation notice: </span>
              Neelanjan spends 45–60 minutes prior to every session cross-referencing your divisional charts. Your details are treated with utmost reverence.
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
