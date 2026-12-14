export type Language = 'en' | 'hi';
export type Currency = 'INR' | 'USD';

export type PageRoute = 
  | 'home' 
  | 'about' 
  | 'services' 
  | 'vichar' 
  | 'vichar-detail' 
  | 'book' 
  | 'faq' 
  | 'contact' 
  | 'kundli-tool' 
  | 'admin';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  titleHi: string;
  duration: string;
  priceInr: number;
  priceUsd: number;
  shortDesc: string;
  shortDescHi: string;
  fullDesc: string;
  fullDescHi: string;
  whoItsFor: string[];
  whoItsForHi: string[];
  whatToPrepare: string[];
  whatToPrepareHi: string[];
  modes: ('video' | 'whatsapp' | 'phone')[];
}

export interface VicharArticle {
  id: string;
  slug: string;
  title: string;
  titleHi: string;
  category: string;
  categoryHi: string;
  issueNumber: string;
  readTime: string;
  publishedDate: string;
  summary: string;
  summaryHi: string;
  content: string[];
  contentHi: string[];
  pullQuote?: string;
  pullQuoteHi?: string;
  isPublished: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  quoteHi: string;
  author: string;
  city: string;
  service: string;
}

export interface FAQItem {
  id: string;
  category: 'consultation' | 'booking' | 'birth-details' | 'ethics';
  categoryLabel: string;
  categoryLabelHi: string;
  question: string;
  questionHi: string;
  answer: string;
  answerHi: string;
}

export interface BookingSubmission {
  id: string;
  createdAt: string;
  serviceId: string;
  serviceTitle: string;
  date: string;
  timeSlot: string;
  name: string;
  email: string;
  phone: string;
  birthDate: string;
  birthTime: string;
  birthTimeUnknown: boolean;
  birthPlace: string;
  question: string;
  mode: 'video' | 'whatsapp' | 'phone';
  fee: number;
  currency: Currency;
  status: 'confirmed' | 'pending' | 'completed';
}

export interface GrahaPeriod {
  name: string;
  nameHi: string;
  sanskrit: string;
  years: number;
  symbol: string;
  archetype: string;
  archetypeHi: string;
  nature: string;
  natureHi: string;
}
