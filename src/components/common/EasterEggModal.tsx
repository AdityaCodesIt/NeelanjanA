import React, { useEffect, useState } from 'react';
import { KundliDiamondChart } from '../kundli/KundliDiamondChart';

export const EasterEggKundli: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [buffer, setBuffer] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in an input or textarea
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        return;
      }

      const newBuffer = (buffer + e.key.toLowerCase()).slice(-6);
      setBuffer(newBuffer);

      if (newBuffer === 'kundli') {
        setIsOpen(true);
        setTimeout(() => {
          setIsOpen(false);
        }, 3200);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [buffer]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#161c31]/85 backdrop-blur-md p-4 animate-in fade-in duration-300">
      <div className="relative bg-[#f2e8d3] p-8 border border-[#ab8140] max-w-lg w-full text-center shadow-2xl">
        <span className="text-[10px] font-mono tracking-widest text-[#7a5b25] uppercase block mb-1">
          ✦ Astrological Easter Egg Activated ✦
        </span>
        <h3 className="font-serif text-2xl text-[#211a10] mb-4">
          Janma Kundli (North Indian Chakra)
        </h3>
        <KundliDiamondChart size={340} />
        <p className="font-serif italic text-xs text-[#5f5443] mt-4">
          “You discovered the secret glyph. Auto-closing in 3 seconds.”
        </p>
      </div>
    </div>
  );
};
