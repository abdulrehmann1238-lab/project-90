import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BrandIntroLoaderProps {
  onComplete?: () => void;
}

export const BrandIntroLoader: React.FC<BrandIntroLoaderProps> = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Check if intro has already played in this session to avoid annoying user on re-nav
    const hasSeenIntro = sessionStorage.getItem('reanae_intro_seen');
    if (hasSeenIntro) {
      setIsVisible(false);
      onComplete?.();
      return;
    }

    const timer = setTimeout(() => {
      setIsVisible(false);
      sessionStorage.setItem('reanae_intro_seen', 'true');
      onComplete?.();
    }, 1400);

    return () => clearTimeout(timer);
  }, [onComplete]);

  const handleSkip = () => {
    setIsVisible(false);
    sessionStorage.setItem('reanae_intro_seen', 'true');
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-bg text-brand-navy px-6"
        >
          <div className="w-full max-w-sm flex flex-col items-center text-center">
            {/* Minimal Logo Mark */}
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="flex items-center space-x-3 mb-6"
            >
              <div className="w-10 h-10 bg-brand-navy flex items-center justify-center text-white font-extrabold text-xl tracking-tighter rounded-precise shadow-subtle">
                R
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-brand-navy">
                REANAE<span className="text-brand-blue font-light ml-1">LLC</span>
              </span>
            </motion.div>

            {/* Tagline Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.4 }}
              className="text-[11px] font-semibold tracking-widest text-brand-slate uppercase mb-8"
            >
              PROCUREMENT • SOURCING • DELIVERY
            </motion.div>

            {/* Subtle Progress Bar */}
            <div className="w-48 h-[2px] bg-brand-border relative overflow-hidden rounded-full mb-6">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
                className="w-full h-full bg-brand-blue"
              />
            </div>

            {/* Quick Skip button */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              whileHover={{ opacity: 1 }}
              onClick={handleSkip}
              className="text-[12px] text-brand-slate underline underline-offset-4 cursor-pointer mt-4"
            >
              Skip Intro
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
