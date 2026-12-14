import React, { useEffect, useState } from 'react';

interface IntroSequenceProps {
  onComplete: () => void;
}

export const IntroSequence: React.FC<IntroSequenceProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState<number>(0);
  const [canSkip, setCanSkip] = useState<boolean>(false);
  const [isDone, setIsDone] = useState<boolean>(false);

  useEffect(() => {
    // Check if user already saw intro in this session or prefers reduced motion
    const hasSeenIntro = sessionStorage.getItem('neelanjan_intro_seen');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (hasSeenIntro || prefersReducedMotion) {
      onComplete();
      return;
    }

    setCanSkip(true);

    // Smooth 0 to 100% Counter Progress over ~2.8 seconds
    const duration = 2800; // ms
    const startTime = performance.now();

    const animateProgress = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 100) {
        requestAnimationFrame(animateProgress);
      } else {
        // Once 100% is reached, wait 400ms then transition out
        setTimeout(() => {
          setIsDone(true);
          setTimeout(() => {
            sessionStorage.setItem('neelanjan_intro_seen', 'true');
            onComplete();
          }, 600);
        }, 300);
      }
    };

    const animId = requestAnimationFrame(animateProgress);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onComplete]);

  const handleSkip = () => {
    sessionStorage.setItem('neelanjan_intro_seen', 'true');
    setProgress(100);
    setIsDone(true);
    setTimeout(onComplete, 400);
  };

  return (
    <div 
      className={`fixed inset-0 z-50 pointer-events-auto flex flex-col items-center justify-center bg-[#faf5e8] text-[#211a10] transition-opacity duration-700 ease-in-out ${
        isDone ? 'opacity-0 pointer-events-none scale-105' : 'opacity-100 scale-100'
      }`}
      aria-live="polite"
      role="dialog"
      aria-label="Welcome to Neelanjan"
    >
      {/* Background paper texture */}
      <div className="absolute inset-0 paper-grain pointer-events-none opacity-60" />

      {/* Skip Button */}
      {canSkip && (
        <button
          onClick={handleSkip}
          className="absolute top-6 right-8 text-xs font-mono tracking-widest text-[#7a5b25] hover:text-[#211a10] uppercase transition-all py-1.5 px-4 rounded-full border border-[#d3c091] bg-[#faf5e8]/80 backdrop-blur-xs z-30 cursor-pointer shadow-xs"
        >
          Skip Intro [ESC]
        </button>
      )}

      {/* Central Content */}
      <div className="relative flex flex-col items-center justify-center p-8 max-w-md text-center z-20 space-y-6">
        
        {/* Spinning Gold Sri Yantra Geometry Disc */}
        <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full overflow-hidden border border-[#ab8140]/60 shadow-[0_12px_40px_rgba(171,129,64,0.25)] bg-[#faf5e8]">
          <img 
            src="/sri_yantra_gold.jpg" 
            alt="Sri Yantra Sacred Geometry"
            className="w-full h-full object-cover animate-[spin_25s_linear_infinite]"
          />
          {/* Subtle Golden Radial Glow */}
          <div className="absolute inset-0 bg-radial from-transparent via-transparent to-[#faf5e8]/40 pointer-events-none" />
        </div>

        {/* Sanskrit Title & Transliteration */}
        <div className="space-y-1">
          <h1 className="font-deva text-2xl text-[#211a10] font-normal tracking-wide">
            श्री यंत्र
          </h1>
          <p className="font-mono text-xs text-[#7a5b25] tracking-widest uppercase">
            [ śrīyantra ]
          </p>
        </div>

        {/* 0-100% Loading Progress Bar & Percentage Counter */}
        <div className="w-56 space-y-2 pt-2">
          {/* Golden Progress Bar */}
          <div className="w-full h-1 bg-[#d3c091]/60 rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#7a5b25] transition-all duration-75 ease-out rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* 0-100% Counter */}
          <div className="flex items-center justify-between text-xs font-mono text-[#5f5443]">
            <span className="text-[10px] tracking-wider uppercase text-[#7a5b25]">
              {progress < 100 ? 'Awakening Geometry...' : 'Initiated'}
            </span>
            <span className="font-bold text-[#7a5b25] text-sm tabular-nums">
              {progress}%
            </span>
          </div>
        </div>

        {/* Minimal Subtitle Footnote */}
        <p className="text-[11px] font-mono tracking-wider text-[#7a5b25]/70 uppercase pt-2">
          Sri Yantra · Sacred Instrument
        </p>

      </div>
    </div>
  );
};
