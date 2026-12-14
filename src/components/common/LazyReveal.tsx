import React, { useEffect, useRef, useState } from 'react';

interface LazyRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  threshold?: number;
  rootMargin?: string;
  direction?: 'up' | 'fade';
}

export const LazyReveal: React.FC<LazyRevealProps> = ({
  children,
  delay = 0,
  duration = 1100,
  className = '',
  threshold = 0.08,
  rootMargin = '50px',
  direction = 'up'
}) => {
  const [revealed, setRevealed] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    // Check reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(true);
      return;
    }

    if (!('IntersectionObserver' in window)) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  const transformStyle = direction === 'up' 
    ? (revealed ? 'translateY(0px)' : 'translateY(22px)')
    : 'none';

  return (
    <div
      ref={elementRef}
      className={`transition-all ${className}`}
      style={{
        opacity: revealed ? 1 : 0,
        filter: revealed ? 'blur(0px)' : 'blur(4px)',
        transform: transformStyle,
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: 'opacity, transform, filter'
      }}
    >
      {children}
    </div>
  );
};
