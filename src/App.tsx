import React, { useState, useEffect, Suspense } from 'react';
import { PageRoute, Language } from './types';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { IntroSequence } from './components/intro/IntroSequence';
import { EasterEggKundli } from './components/common/EasterEggModal';
import { PageSkeleton } from './components/common/PageSkeleton';

// Instant render for Home page
import { HomePage } from './pages/HomePage';

// Code-split & Lazy load all subpages to achieve minimum initial bundle size
const AboutPage = React.lazy(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })));
const ServicesPage = React.lazy(() => import('./pages/ServicesPage').then(m => ({ default: m.ServicesPage })));
const VicharPage = React.lazy(() => import('./pages/VicharPage').then(m => ({ default: m.VicharPage })));
const ArticleDetailPage = React.lazy(() => import('./pages/ArticleDetailPage').then(m => ({ default: m.ArticleDetailPage })));
const BookingPage = React.lazy(() => import('./pages/BookingPage').then(m => ({ default: m.BookingPage })));
const FAQPage = React.lazy(() => import('./pages/FAQPage').then(m => ({ default: m.FAQPage })));
const ContactPage = React.lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));
const KundliToolPage = React.lazy(() => import('./pages/KundliToolPage').then(m => ({ default: m.KundliToolPage })));
const AdminPage = React.lazy(() => import('./pages/AdminPage').then(m => ({ default: m.AdminPage })));

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [language, setLanguage] = useState<Language>('en');
  const [activeArticleSlug, setActiveArticleSlug] = useState<string>('architecture-of-vimshottari-dasha');
  const [bookingServiceId, setBookingServiceId] = useState<string>('consultation');
  const [showIntro, setShowIntro] = useState<boolean>(true);

  // Custom Cursor (Desktop only)
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  useEffect(() => {
    // Only track cursor if device has pointer (mouse)
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!hasFinePointer) return;

    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });

      // Check if hovering interactive element
      const target = e.target as HTMLElement;
      if (target) {
        const interactive = target.closest('button, a, input, select, textarea, [role="button"]');
        setIsHoveringInteractive(!!interactive);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleOpenBooking = (serviceId?: string) => {
    if (serviceId) setBookingServiceId(serviceId);
    setCurrentPage('book');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReadArticle = (slug: string) => {
    setActiveArticleSlug(slug);
    setCurrentPage('vichar-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F3E9D4] text-[#211a10] font-sans selection:bg-[#ab8140]/25 selection:text-[#211a10] flex flex-col relative">
      
      {/* Intro Sequence (Runs once per session unless skipped or reduced-motion) */}
      {showIntro && <IntroSequence onComplete={() => setShowIntro(false)} />}

      {/* Easter Egg Listener for 'kundli' keystroke */}
      <EasterEggKundli />

      {/* Subtle Desktop Custom Cursor Bindu */}
      <div
        className={`fixed top-0 left-0 pointer-events-none z-50 rounded-full transition-transform duration-100 ease-out hidden md:block ${
          isHoveringInteractive
            ? 'w-7 h-7 -translate-x-1/2 -translate-y-1/2 border border-[#ab8140] bg-[#3f68c9]/15'
            : 'w-2 h-2 -translate-x-1/2 -translate-y-1/2 bg-[#7a5b25]'
        }`}
        style={{
          transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0) translate(-50%, -50%)`
        }}
      />

      {/* Main Top Header with Jaw-Dropping Hover Animations */}
      {!showIntro && (
        <Header
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          language={language}
          setLanguage={setLanguage}
          onOpenBooking={() => handleOpenBooking()}
        />
      )}

      {/* Page Routing Switcher with Suspense Lazy Loading */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            setCurrentPage={setCurrentPage}
            language={language}
            onSelectServiceToBook={(id) => handleOpenBooking(id)}
            onReadArticle={handleReadArticle}
          />
        )}

        {currentPage === 'about' && (
          <Suspense fallback={<PageSkeleton title="About Neelanjan" />}>
            <AboutPage
              setCurrentPage={setCurrentPage}
              language={language}
              onOpenBooking={() => handleOpenBooking()}
            />
          </Suspense>
        )}

        {currentPage === 'services' && (
          <Suspense fallback={<PageSkeleton title="Consultation Services" />}>
            <ServicesPage
              setCurrentPage={setCurrentPage}
              language={language}
              onSelectServiceToBook={(id) => handleOpenBooking(id)}
            />
          </Suspense>
        )}

        {currentPage === 'vichar' && (
          <Suspense fallback={<PageSkeleton title="Vichar Journal" />}>
            <VicharPage
              setCurrentPage={setCurrentPage}
              language={language}
              onReadArticle={handleReadArticle}
            />
          </Suspense>
        )}

        {currentPage === 'vichar-detail' && (
          <Suspense fallback={<PageSkeleton title="Scholarly Essay" />}>
            <ArticleDetailPage
              slug={activeArticleSlug}
              setCurrentPage={setCurrentPage}
              language={language}
              onOpenBooking={() => handleOpenBooking()}
            />
          </Suspense>
        )}

        {currentPage === 'book' && (
          <Suspense fallback={<PageSkeleton title="Scheduling System" />}>
            <BookingPage
              initialServiceId={bookingServiceId}
              setCurrentPage={setCurrentPage}
              language={language}
            />
          </Suspense>
        )}

        {currentPage === 'faq' && (
          <Suspense fallback={<PageSkeleton title="Frequently Asked Questions" />}>
            <FAQPage
              setCurrentPage={setCurrentPage}
              language={language}
            />
          </Suspense>
        )}

        {currentPage === 'contact' && (
          <Suspense fallback={<PageSkeleton title="Direct Communications" />}>
            <ContactPage
              setCurrentPage={setCurrentPage}
              language={language}
              onOpenBooking={() => handleOpenBooking()}
            />
          </Suspense>
        )}

        {currentPage === 'kundli-tool' && (
          <Suspense fallback={<PageSkeleton title="North Indian Kundli Explorer" />}>
            <KundliToolPage
              setCurrentPage={setCurrentPage}
              language={language}
              onOpenBooking={() => handleOpenBooking()}
            />
          </Suspense>
        )}

        {currentPage === 'admin' && (
          <Suspense fallback={<PageSkeleton title="Practitioner Admin" />}>
            <AdminPage
              setCurrentPage={setCurrentPage}
              language={language}
            />
          </Suspense>
        )}
      </main>

      {/* Editorial Footer with Reflected Wordmark & Dhyāna Verse */}
      <Footer
        setCurrentPage={setCurrentPage}
        language={language}
      />

    </div>
  );
}
