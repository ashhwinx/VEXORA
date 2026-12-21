import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// --- ANIMATION CONFIG ---
const smoothTransition = {
  duration: 0.7,
  ease: [0.22, 1, 0.36, 1] as const,
};

interface HeroCoinData {
  price: string;
  change: string;
  positive: boolean;
  meta: string;
  spark: string;
}

const COINGECKO_HERO_URL =
  'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,solana&sparkline=true&price_change_percentage=24h';

const DEFAULT_BTC: HeroCoinData = {
  price: '$64,231.40',
  change: '+2.45%',
  positive: true,
  meta: 'Vol $28.4B',
  spark: 'M0 24 L12 20 L24 21 L36 14 L48 16 L60 8 L74 5',
};

const DEFAULT_SOL: HeroCoinData = {
  price: '$142.65',
  change: '+5.12%',
  positive: true,
  meta: 'Vol $3.8B',
  spark: 'M0 26 L14 23 L26 17 L38 20 L52 10 L62 12 L74 4',
};

const formatHeroPrice = (price: number): string =>
  '$' +
  price.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const formatHeroVolume = (vol: number): string => {
  if (vol >= 1e9) return `Vol $${(vol / 1e9).toFixed(1)}B`;
  if (vol >= 1e6) return `Vol $${(vol / 1e6).toFixed(1)}M`;
  return `Vol $${vol.toLocaleString('en-US')}`;
};

const formatHeroChange = (change: number): string =>
  `${change >= 0 ? '+' : '−'}${Math.abs(change).toFixed(2)}%`;

const buildHeroSpark = (points: number[]): string => {
  if (!points || points.length < 2) return 'M0 15 L74 15';
  const step = Math.max(1, Math.floor(points.length / 24));
  const sampled = points.filter((_, i) => i % step === 0 || i === points.length - 1);
  const min = Math.min(...sampled);
  const max = Math.max(...sampled);
  const range = max - min || 1;
  return sampled
    .map((val, i) => {
      const x = (i / (sampled.length - 1)) * 74;
      const y = 3 + (1 - (val - min) / range) * 22;
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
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
// 1. MINIMAL BITCOIN CARD (Matches Hero sphere & VEXORA monochrome language)
// ==========================================
const BitcoinCard: React.FC<{ className?: string; isReady: boolean; data: HeroCoinData }> = ({
  className,
  isReady,
  data,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, rotate: 2 }}
      animate={isReady ? { opacity: 1, y: 0, rotate: 2 } : { opacity: 0, y: 18, rotate: 2 }}
      transition={{ ...smoothTransition, delay: isReady ? 0.18 : 0 }}
      style={{ willChange: 'transform, opacity' }}
      className={`absolute hidden md:flex flex-col w-[264px] z-10 font-editorial text-left ${className}`}
    >
      <div className="w-full rounded-xl bg-[#0a0a0a]/95 border border-white/[0.12] hover:border-white/25 transition-colors duration-200 p-4">
        {/* Top Row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full border border-white/15 bg-white/[0.06] flex items-center justify-center text-[11px] font-semibold text-white">
              ₿
            </span>
            <div>
              <div className="text-[12px] font-medium text-white leading-none">Bitcoin</div>
              <div className="text-[10.5px] text-white/40 mt-0.5 leading-none">BTC / USD</div>
            </div>
          </div>
          <span
            className={`text-[11px] font-medium tabular-nums ${
              data.positive ? 'text-white/85' : 'text-white/45'
            }`}
          >
            {data.change}
          </span>
        </div>

        {/* Price */}
        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <div className="text-[20px] font-semibold text-white tracking-[-0.025em] tabular-nums leading-none">
              {data.price}
            </div>
            <div className="text-[10.5px] text-white/35 mt-1.5 tabular-nums">{data.meta}</div>
          </div>

          {/* Crisp Monochrome Sparkline */}
          <svg className="w-[74px] h-[30px] shrink-0" viewBox="0 0 74 30" fill="none">
            <defs>
              <linearGradient id="hero-btc-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={`${data.spark} L74 30 L0 30 Z`} fill="url(#hero-btc-fill)" />
            <path
              d={data.spark}
              stroke={data.positive ? 'rgba(255,255,255,0.88)' : 'rgba(255,255,255,0.45)'}
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </motion.div>
  );
};

// ==========================================
// 2. MINIMAL SOLANA CARD (Matches Hero sphere & VEXORA monochrome language)
// ==========================================
const SolanaCard: React.FC<{ className?: string; isReady: boolean; data: HeroCoinData }> = ({
  className,
  isReady,
  data,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, rotate: -2 }}
      animate={isReady ? { opacity: 1, y: 0, rotate: -2 } : { opacity: 0, y: 18, rotate: -2 }}
      transition={{ ...smoothTransition, delay: isReady ? 0.28 : 0 }}
      style={{ willChange: 'transform, opacity' }}
      className={`absolute hidden md:flex flex-col w-[264px] z-10 font-editorial text-left ${className}`}
    >
      <div className="w-full rounded-xl bg-[#0a0a0a]/95 border border-white/[0.12] hover:border-white/25 transition-colors duration-200 p-4">
        {/* Top Row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full border border-white/15 bg-white/[0.06] flex items-center justify-center">
              <svg width="11" height="10" viewBox="0 0 12 10" fill="none" className="text-white">
                <path d="M1.5 1.8H10.5L9.2 3.2H0.2L1.5 1.8Z" fill="currentColor" />
                <path d="M0.2 4.3H9.2L10.5 5.7H1.5L0.2 4.3Z" fill="currentColor" />
                <path d="M1.5 6.8H10.5L9.2 8.2H0.2L1.5 6.8Z" fill="currentColor" />
              </svg>
            </span>
            <div>
              <div className="text-[12px] font-medium text-white leading-none">Solana</div>
              <div className="text-[10.5px] text-white/40 mt-0.5 leading-none">SOL / USD</div>
            </div>
          </div>
          <span
            className={`text-[11px] font-medium tabular-nums ${
              data.positive ? 'text-white/85' : 'text-white/45'
            }`}
          >
            {data.change}
          </span>
        </div>

        {/* Price */}
        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <div className="text-[20px] font-semibold text-white tracking-[-0.025em] tabular-nums leading-none">
              {data.price}
            </div>
            <div className="text-[10.5px] text-white/35 mt-1.5 tabular-nums">{data.meta}</div>
          </div>

          {/* Crisp Monochrome Sparkline */}
          <svg className="w-[74px] h-[30px] shrink-0" viewBox="0 0 74 30" fill="none">
            <defs>
              <linearGradient id="hero-sol-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={`${data.spark} L74 30 L0 30 Z`} fill="url(#hero-sol-fill)" />
            <path
              d={data.spark}
              stroke={data.positive ? 'rgba(255,255,255,0.88)' : 'rgba(255,255,255,0.45)'}
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </motion.div>
  );
};

// ==========================================
// 3. MAIN HERO CONTENT
// ==========================================
const HeroContent: React.FC<{ isReady?: boolean }> = ({ isReady = true }) => {
  const [btcData, setBtcData] = useState<HeroCoinData>(DEFAULT_BTC);
  const [solData, setSolData] = useState<HeroCoinData>(DEFAULT_SOL);

  useEffect(() => {
    let active = true;

    const fetchHeroPrices = async () => {
      try {
        const res = await fetch(COINGECKO_HERO_URL);
        if (!res.ok) return;
        const list = await res.json();
        if (!active || !Array.isArray(list)) return;

        for (const coin of list) {
          if (typeof coin.current_price !== 'number') continue;
          const changeNum =
            typeof coin.price_change_percentage_24h === 'number'
              ? coin.price_change_percentage_24h
              : 0;
          const next: HeroCoinData = {
            price: formatHeroPrice(coin.current_price),
            change: formatHeroChange(changeNum),
            positive: changeNum >= 0,
            meta:
              typeof coin.total_volume === 'number'
                ? formatHeroVolume(coin.total_volume)
                : coin.id === 'bitcoin'
                ? DEFAULT_BTC.meta
                : DEFAULT_SOL.meta,
            spark:
              coin.sparkline_in_7d?.price?.length > 2
                ? buildHeroSpark(coin.sparkline_in_7d.price)
                : coin.id === 'bitcoin'
                ? DEFAULT_BTC.spark
                : DEFAULT_SOL.spark,
          };
          if (coin.id === 'bitcoin') setBtcData(next);
          if (coin.id === 'solana') setSolData(next);
        }
      } catch {
        // Keep clean fallback values when offline or rate-limited
      }
    };

    fetchHeroPrices();
    const interval = window.setInterval(fetchHeroPrices, 60000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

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

      {/* MINIMAL LIVE CARDS */}
      <BitcoinCard className="top-[6%] right-[5%]" isReady={isReady} data={btcData} />
      <SolanaCard className="bottom-[22%] left-[5%]" isReady={isReady} data={solData} />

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
