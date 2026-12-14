import React, { useState, useEffect, useRef } from 'react';
import { DiamondLoader } from './SacredIcons';

interface LazySectionProps {
  children: React.ReactNode;
  fallbackHeight?: string | number;
  rootMargin?: string;
  className?: string;
  placeholderText?: string;
  showHairline?: boolean;
}

export const LazySection: React.FC<LazySectionProps> = ({
  children,
  fallbackHeight = '320px',
  rootMargin = '250px',
  className = '',
  placeholderText,
  showHairline = true
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isFullySettled, setIsFullySettled] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      setIsFullySettled(true);
      return;
    }

    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      setIsFullySettled(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Wait for smooth slow animation to settle
          const timer = setTimeout(() => {
            setIsFullySettled(true);
          }, 1300);
          observer.disconnect();
          return () => clearTimeout(timer);
        }
      },
      { rootMargin, threshold: 0.02 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      style={{
        minHeight: !isVisible ? (typeof fallbackHeight === 'number' ? `${fallbackHeight}px` : fallbackHeight) : undefined,
        contentVisibility: 'auto'
      }}
    >
      {/* Self-drawing hairline at top of section on viewport entrance */}
      {showHairline && (
        <div 
          className="w-full h-[1px] bg-[#d3c091] origin-left transition-transform duration-1200 ease-[cubic-bezier(0.16,1,0.3,1)] mb-0.5"
          style={{ transform: isVisible ? 'scaleX(1)' : 'scaleX(0)' }}
          aria-hidden="true"
        />
      )}

      {isVisible ? (
        <div
          className="transition-all duration-1200 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0px)' : 'translateY(24px)',
            filter: isFullySettled ? 'none' : (isVisible ? 'blur(0px)' : 'blur(8px)'),
            willChange: isFullySettled ? 'auto' : 'opacity, transform, filter'
          }}
        >
          {children}
        </div>
      ) : (
        /* Paper-toned tranquil placeholder with sacred diamond loader */
        <div
          className="w-full flex flex-col items-center justify-center bg-[#faf5e8]/80 border border-[#d3c091]/30 p-12 select-none transition-opacity duration-700"
          style={{ height: typeof fallbackHeight === 'number' ? `${fallbackHeight}px` : fallbackHeight }}
          aria-hidden="true"
        >
          <div className="relative mb-3">
            <DiamondLoader size={34} />
          </div>
          {placeholderText && (
            <span className="font-serif italic text-xs text-[#7a5b25]/75 tracking-wider">
              {placeholderText}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
