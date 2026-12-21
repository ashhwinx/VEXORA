import React from 'react';
import { motion } from 'framer-motion';

// --- ANIMATION CONFIG ---
const smoothTransition = {
  duration: 0.7,
  ease: [0.22, 1, 0.36, 1] as const,
};

// --- STRETCH TEXT COMPONENT (GPU transform instead of layout-thrashing marginRight) ---
const StretchText: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  const chars = text.split('');
  const center = (chars.length - 1) / 2;

  return (
    <motion.div
      initial="initial"
      whileHover="hovered"
      className={`flex justify-center cursor-pointer select-none overflow-visible ${className}`}
    >
      {chars.map((char, i) => (
        <motion.span
          key={i}
          variants={{
            initial: {
              x: 0,
            },
            hovered: {
              x: (i - center) * 10,
              transition: {
                type: 'spring',
                stiffness: 220,
                damping: 18,
                mass: 0.7,
                delay: i * 0.03,
              },
            },
          }}
          className="inline-block origin-center will-change-transform"
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </motion.div>
  );
};

// ==========================================
// MAIN HERO CONTENT
// ==========================================
const HeroContent: React.FC<{ isReady?: boolean }> = ({ isReady = true }) => {
  return (
    <div className="relative flex flex-col items-center justify-center text-center w-full h-full pointer-events-auto z-20 pb-40 select-none overflow-hidden">
      {/* AMBIENT ORBS */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isReady ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1.2 }}
        className="absolute top-1/2 -translate-y-1/2 left-0 md:left-10 lg:left-20 w-[500px] h-[500px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 70%)',
          willChange: 'opacity',
        }}
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={isReady ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1.2, delay: isReady ? 0.1 : 0 }}
        className="absolute top-1/2 -translate-y-1/2 right-0 md:right-10 lg:right-20 w-[500px] h-[500px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 70%)',
          willChange: 'opacity',
        }}
      />

      {/* TEXT CONTENT */}
      <div className="relative z-30 flex flex-col items-center">
        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={isReady ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.94, y: 24 }}
          transition={{ ...smoothTransition }}
          style={{ willChange: 'transform, opacity' }}
          className="flex flex-col items-center leading-[0.85] tracking-tighter mb-16"
        >
          {/* TOP LINE: TRADE */}
          <div className="font-display font-bold text-6xl md:text-[7.5rem] text-white uppercase">
            <StretchText text="TRADE" />
          </div>

          {/* BOTTOM LINE: LIMITLESS */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ ...smoothTransition, delay: isReady ? 0.1 : 0 }}
            className="font-display font-bold text-6xl md:text-[7.5rem] uppercase opacity-90 text-gray-200"
          >
            <StretchText text="LIMITLESS" />
          </motion.div>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ ...smoothTransition, delay: isReady ? 0.18 : 0 }}
          style={{ willChange: 'transform, opacity' }}
          className="flex flex-col sm:flex-row mt-12 mb-8 items-center gap-6"
        >
          <button className="group relative h-12 px-10 overflow-hidden bg-white text-black font-display font-bold text-sm tracking-widest uppercase transition-[transform,box-shadow] duration-200 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.5)] flex items-center justify-center rounded-sm">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-white translate-y-full group-hover:translate-y-0 transition-transform duration-200 ease-out" />
            <span className="relative z-10 flex items-center gap-3">
              START TRADING
              <svg
                width="12"
                height="12"
                viewBox="0 0 10 10"
                fill="none"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                <path
                  d="M1 5H9M9 5L5 1M9 5L5 9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroContent;
