import React, { useState } from 'react';

// --- 1. ORDER MATCHING (All 3 lanes active by default, flicker-free SVG routing) ---

const ORDER_LANES = [
  {
    id: 'spot',
    label: 'Spot',
    path: 'M 100 32 C 162 32, 168 84, 216 84',
    y: 32,
    pulseClass: 'mg-pulse-1',
  },
  {
    id: 'margin',
    label: 'Margin',
    path: 'M 100 84 L 216 84',
    y: 84,
    pulseClass: 'mg-pulse-2',
  },
  {
    id: 'swap',
    label: 'Swap',
    path: 'M 100 136 C 162 136, 168 84, 216 84',
    y: 136,
    pulseClass: 'mg-pulse-3',
  },
] as const;

const OrderRoutingVisual: React.FC = () => {
  return (
    <div className="relative w-full flex flex-col gap-4 select-none">
      {/* Diagram */}
      <div className="relative w-full h-44 rounded-lg border border-white/[0.06] bg-white/[0.015] flex items-center justify-center px-3 overflow-hidden">
        <svg className="w-full max-w-[460px] h-full" viewBox="0 0 460 168" fill="none">
          {/* Base hairlines */}
          {ORDER_LANES.map((lane) => (
            <path
              key={lane.id}
              d={lane.path}
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1.1"
            />
          ))}
          <path d="M 304 84 L 368 84" stroke="rgba(255,255,255,0.22)" strokeWidth="1.25" />

          {/* Seamless flicker-free traveling pulses on all 3 lanes */}
          {ORDER_LANES.map((lane) => (
            <path
              key={`${lane.id}-pulse`}
              d={lane.path}
              pathLength={100}
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="18 100"
              className={lane.pulseClass}
            />
          ))}
          <path
            d="M 304 84 L 368 84"
            pathLength={100}
            stroke="rgba(255,255,255,0.9)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeDasharray="24 100"
            className="mg-pulse-out"
          />

          {/* Left Nodes */}
          {ORDER_LANES.map((lane) => (
            <g key={lane.id}>
              <rect
                x="16"
                y={lane.y - 16}
                width="84"
                height="32"
                rx="6"
                fill="#111111"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="1"
              />
              <circle cx="32" cy={lane.y} r="2.5" fill="rgba(255,255,255,0.75)" />
              <text
                x="64"
                y={lane.y + 4}
                textAnchor="middle"
                fill="rgba(255,255,255,0.85)"
                fontSize="11.5"
                fontFamily="Inter, sans-serif"
                fontWeight="500"
              >
                {lane.label}
              </text>
            </g>
          ))}

          {/* Center Matcher Node */}
          <rect
            x="216"
            y="58"
            width="88"
            height="52"
            rx="8"
            fill="#141414"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1"
          />
          <text
            x="260"
            y="81"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="12"
            fontFamily="Inter, sans-serif"
            fontWeight="600"
          >
            Matcher
          </text>
          <text
            x="260"
            y="98"
            textAnchor="middle"
            fill="rgba(255,255,255,0.45)"
            fontSize="9.5"
            fontFamily="IBM Plex Mono, monospace"
          >
            0.4 ms
          </text>

          {/* Output Node */}
          <rect
            x="368"
            y="64"
            width="76"
            height="40"
            rx="6"
            fill="#0e0e0e"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1"
          />
          <text
            x="406"
            y="88"
            textAnchor="middle"
            fill="rgba(255,255,255,0.9)"
            fontSize="11.5"
            fontFamily="Inter, sans-serif"
            fontWeight="500"
          >
            Filled
          </text>
        </svg>
      </div>

      {/* Status strip (no selector buttons) */}
      <div className="flex items-center justify-between px-1">
        <span className="font-editorial text-[12px] text-white/45">
          All order lanes running in parallel
        </span>
        <span className="font-plexmono text-[11px] tabular-nums text-white/50">
          Fill rate <span className="text-white/90">99.98%</span>
        </span>
      </div>
    </div>
  );
};

// --- 2. FAST SETTLEMENT (Interactive stage timeline, zero flicker) ---

const SETTLE_STEPS = [
  { label: 'Match', time: '0 ms', note: 'Order paired deterministically in memory.' },
  { label: 'Verify', time: '9 ms', note: 'Signature & balance checks confirmed.' },
  { label: 'Settle', time: '18 ms', note: 'Final state committed directly on-ledger.' },
] as const;

const SettlementTimelineVisual: React.FC = () => {
  const [stepIndex, setStepIndex] = useState(2);
  const progress = stepIndex / (SETTLE_STEPS.length - 1);

  return (
    <div className="relative w-full flex flex-col gap-4 select-none">
      <div className="w-full h-44 rounded-lg border border-white/[0.06] bg-white/[0.015] flex flex-col justify-center px-6 md:px-7">
        {/* Stage buttons */}
        <div className="flex justify-between items-center mb-5">
          {SETTLE_STEPS.map((step, i) => {
            const active = i <= stepIndex;
            const current = i === stepIndex;
            return (
              <button
                key={step.label}
                type="button"
                onClick={() => setStepIndex(i)}
                className={`text-[11px] font-plexmono transition-colors duration-200 cursor-pointer ${
                  current
                    ? 'text-white font-medium'
                    : active
                    ? 'text-white/65 hover:text-white'
                    : 'text-white/30 hover:text-white/60'
                }`}
              >
                {step.label}
              </button>
            );
          })}
        </div>

        {/* Track */}
        <div className="relative h-[2px] w-full bg-white/[0.1] rounded-full">
          {/* Active filled bar */}
          <div
            className="absolute inset-y-0 left-0 w-full bg-white/80 rounded-full origin-left transition-transform duration-500 ease-out"
            style={{ transform: `scaleX(${progress})` }}
          />
          {/* Subtle moving sheen dot inside track (pure transform, never snaps) */}
          <div className="absolute top-1/2 -translate-y-1/2 w-full overflow-hidden h-3 pointer-events-none">
            <div className="h-full w-full mg-track-sheen">
              <span className="block w-1.5 h-1.5 mt-[3px] rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.85)]" />
            </div>
          </div>

          {/* Clickable dots */}
          {SETTLE_STEPS.map((step, i) => {
            const left = `${(i / (SETTLE_STEPS.length - 1)) * 100}%`;
            const active = i <= stepIndex;
            return (
              <button
                key={step.label}
                type="button"
                onClick={() => setStepIndex(i)}
                aria-label={`Inspect ${step.label} stage`}
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center cursor-pointer"
                style={{ left }}
              >
                <span
                  className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ring-4 ring-[#0d0d0d] ${
                    active ? 'bg-white' : 'bg-white/25'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Timing row */}
        <div className="flex justify-between items-center mt-5">
          {SETTLE_STEPS.map((step, i) => (
            <span
              key={step.time}
              className={`font-plexmono text-[11px] tabular-nums transition-colors duration-200 ${
                i === stepIndex ? 'text-white' : 'text-white/35'
              }`}
            >
              {step.time}
            </span>
          ))}
        </div>
      </div>

      {/* Selected stage detail */}
      <div className="px-1 flex items-center justify-between gap-3">
        <p className="font-editorial text-[12px] text-white/60 truncate">
          {SETTLE_STEPS[stepIndex].note}
        </p>
        <span className="font-plexmono text-[11px] text-white/40 shrink-0 tabular-nums">
          {SETTLE_STEPS[stepIndex].time}
        </span>
      </div>
    </div>
  );
};

// --- 3. UNIFIED LIQUIDITY (Working pair switcher + smooth order-book depth) ---

const MARKET_BOOKS = {
  BTC: {
    pair: 'BTC / USD',
    spread: '0.01%',
    rows: [
      { price: '64,234', bid: 0.34, ask: 0.72 },
      { price: '64,232', bid: 0.56, ask: 0.54 },
      { price: '64,231', bid: 0.88, ask: 0.42 },
      { price: '64,229', bid: 0.62, ask: 0.82 },
      { price: '64,227', bid: 0.44, ask: 0.64 },
    ],
  },
  ETH: {
    pair: 'ETH / USD',
    spread: '0.02%',
    rows: [
      { price: '3,418', bid: 0.46, ask: 0.66 },
      { price: '3,416', bid: 0.74, ask: 0.48 },
      { price: '3,415', bid: 0.92, ask: 0.36 },
      { price: '3,413', bid: 0.58, ask: 0.78 },
      { price: '3,411', bid: 0.28, ask: 0.88 },
    ],
  },
  SOL: {
    pair: 'SOL / USD',
    spread: '0.03%',
    rows: [
      { price: '142.8', bid: 0.52, ask: 0.58 },
      { price: '142.6', bid: 0.68, ask: 0.44 },
      { price: '142.4', bid: 0.84, ask: 0.62 },
      { price: '142.2', bid: 0.48, ask: 0.86 },
      { price: '142.0', bid: 0.32, ask: 0.72 },
    ],
  },
} as const;

type MarketKey = keyof typeof MARKET_BOOKS;

const LiquidityDepthVisual: React.FC = () => {
  const [market, setMarket] = useState<MarketKey>('BTC');
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const book = MARKET_BOOKS[market];

  return (
    <div className="relative w-full flex flex-col gap-4 select-none">
      <div className="w-full min-h-[176px] rounded-lg border border-white/[0.06] bg-white/[0.015] px-5 py-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[11px] font-plexmono text-white/40 pb-2 border-b border-white/[0.06]">
          <span className="text-white/75">{book.pair}</span>
          <span className="tabular-nums">Spread {book.spread}</span>
        </div>

        <div className="space-y-1.5 pt-2.5">
          {book.rows.map((row, idx) => {
            const isHovered = hoveredRow === idx;
            return (
              <div
                key={idx}
                onMouseEnter={() => setHoveredRow(idx)}
                onMouseLeave={() => setHoveredRow(null)}
                className={`grid grid-cols-[1fr_58px_1fr] items-center gap-2.5 rounded px-1 py-0.5 transition-colors duration-150 ${
                  isHovered ? 'bg-white/[0.05]' : ''
                }`}
              >
                {/* Bid bar - GPU scaleX (zero flicker) */}
                <div className="h-[5px] w-full bg-white/[0.03] rounded-[1px] overflow-hidden">
                  <div
                    className={`h-full w-full origin-right rounded-[1px] transition-transform duration-500 ease-out ${
                      isHovered ? 'bg-white/75' : 'bg-white/35'
                    }`}
                    style={{ transform: `scaleX(${row.bid})` }}
                  />
                </div>
                <span
                  className={`font-plexmono text-[10.5px] text-center tabular-nums transition-colors duration-150 ${
                    isHovered ? 'text-white' : 'text-white/55'
                  }`}
                >
                  {row.price}
                </span>
                {/* Ask bar - GPU scaleX (zero flicker) */}
                <div className="h-[5px] w-full bg-white/[0.03] rounded-[1px] overflow-hidden">
                  <div
                    className={`h-full w-full origin-left rounded-[1px] transition-transform duration-500 ease-out ${
                      isHovered ? 'bg-white/50' : 'bg-white/18'
                    }`}
                    style={{ transform: `scaleX(${row.ask})` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pair switcher */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-1.5">
          {(Object.keys(MARKET_BOOKS) as MarketKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setMarket(key)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-plexmono transition-colors duration-200 ${
                market === key
                  ? 'bg-white text-black font-medium'
                  : 'bg-white/[0.04] text-white/50 hover:text-white/80 hover:bg-white/[0.08]'
              }`}
            >
              {key}
            </button>
          ))}
        </div>
        <span className="font-plexmono text-[11px] text-white/40">Live depth</span>
      </div>
    </div>
  );
};

// --- 4. MPC CUSTODY (Interactive 2-of-3 quorum key shares) ---

const KEY_SHARES = [
  { id: 'A', label: 'Key Share A', region: 'EU Enclave', path: 'M 0 18 C 52 18, 52 54, 104 54' },
  { id: 'B', label: 'Key Share B', region: 'US Enclave', path: 'M 0 54 L 104 54' },
  { id: 'C', label: 'Key Share C', region: 'APAC Enclave', path: 'M 0 90 C 52 90, 52 54, 104 54' },
] as const;

const CustodyShardsVisual: React.FC = () => {
  const [signed, setSigned] = useState<Record<string, boolean>>({
    A: true,
    B: true,
    C: false,
  });

  const signedCount = Object.values(signed).filter(Boolean).length;
  const approved = signedCount >= 2;

  const toggleShare = (id: string) => {
    setSigned((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="relative w-full flex flex-col gap-4 select-none">
      <div className="w-full min-h-[176px] rounded-lg border border-white/[0.06] bg-white/[0.015] flex items-center justify-center px-3.5 py-5 sm:px-6 md:px-8 overflow-hidden">
        <div className="w-full max-w-[440px] flex items-center justify-center gap-0">
          {/* Interactive key share buttons */}
          <div className="flex flex-col gap-2 shrink-0">
            {KEY_SHARES.map((share) => {
              const isOn = signed[share.id];
              return (
                <button
                  key={share.id}
                  type="button"
                  onClick={() => toggleShare(share.id)}
                  className={`flex items-center gap-2 sm:gap-2.5 px-2.5 sm:px-3 py-1.5 rounded-md border text-left whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                    isOn
                      ? 'border-white/30 bg-white/[0.07] text-white'
                      : 'border-white/[0.08] bg-white/[0.015] text-white/40 hover:border-white/20 hover:text-white/70'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors duration-200 ${
                      isOn ? 'bg-white' : 'bg-white/20'
                    }`}
                  />
                  <span className="font-plexmono text-[10.5px] sm:text-[11px]">
                    <span className="sm:hidden">Share {share.id}</span>
                    <span className="hidden sm:inline">{share.label}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Hairline SVG links (flush edge-to-edge between boxes and seal) */}
          <svg
            className="flex-1 min-w-[40px] max-w-[120px] h-[108px]"
            viewBox="0 0 104 108"
            fill="none"
            preserveAspectRatio="none"
          >
            {KEY_SHARES.map((share) => {
              const isOn = signed[share.id];
              return (
                <path
                  key={share.id}
                  d={share.path}
                  stroke={isOn ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.1)'}
                  strokeWidth={isOn ? 1.25 : 1}
                  vectorEffect="non-scaling-stroke"
                  strokeDasharray={isOn ? undefined : '3 4'}
                  className="transition-[stroke,stroke-width] duration-300"
                />
              );
            })}
          </svg>

          {/* Quorum seal */}
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 flex items-center justify-center">
            <svg
              className="absolute inset-0 w-full h-full mg-slow-spin will-change-transform"
              viewBox="0 0 96 96"
              fill="none"
            >
              <circle
                cx="48"
                cy="48"
                r="44"
                stroke={approved ? 'rgba(255,255,255,0.32)' : 'rgba(255,255,255,0.12)'}
                strokeWidth="1"
                strokeDasharray="4 6"
                className="transition-colors duration-300"
              />
            </svg>
            <div
              className={`w-[60px] h-[60px] sm:w-[72px] sm:h-[72px] rounded-full border flex flex-col items-center justify-center transition-colors duration-300 ${
                approved
                  ? 'border-white/40 bg-white/[0.08]'
                  : 'border-white/12 bg-[#0d0d0d]'
              }`}
            >
              <span className="font-editorial text-[13px] sm:text-sm font-semibold text-white tabular-nums leading-none">
                {signedCount} / 3
              </span>
              <span className="font-plexmono text-[8.5px] sm:text-[9px] text-white/50 mt-1">
                {approved ? 'Unlocked' : 'Locked'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Helper status */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="font-editorial text-[12px] text-white/45">
          Tap shares to test 2-of-3 quorum
        </span>
        <span
          className={`font-plexmono text-[11px] whitespace-nowrap transition-colors duration-200 ${
            approved ? 'text-white/90' : 'text-white/35'
          }`}
        >
          {approved ? 'Signing ready' : 'Needs ' + (2 - signedCount) + ' more'}
        </span>
      </div>
    </div>
  );
};

// --- 5. MINIMAL BENTO CARD (No numbering labels, no fade-in-up lag, no cursor blur) ---

interface CardProps {
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  colSpan: string;
  visual: React.ReactNode;
}

const BentoCard: React.FC<CardProps> = ({
  title,
  description,
  metric,
  metricLabel,
  colSpan,
  visual,
}) => {
  return (
    <article
      className={`${colSpan} bg-[#0a0a0a] rounded-xl border border-white/[0.09] hover:border-white/[0.18] transition-colors duration-300 p-5 sm:p-7 md:p-8 flex flex-col justify-between gap-6`}
    >
      {/* Top: clean title only (no 01 · Execution badge) */}
      <h3 className="font-editorial text-2xl md:text-[26px] font-semibold text-white tracking-[-0.025em] leading-tight">
        {title}
      </h3>

      {/* Middle: interactive flicker-free visual */}
      <div>{visual}</div>

      {/* Bottom: description + metric */}
      <div className="border-t border-white/[0.07] pt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <p className="font-editorial text-[14px] leading-relaxed text-white/50 max-w-sm">
          {description}
        </p>
        <div className="sm:text-right shrink-0">
          <div className="font-editorial font-semibold text-3xl md:text-[34px] text-white tracking-[-0.03em] tabular-nums leading-none">
            {metric}
          </div>
          <div className="font-plexmono text-[10px] uppercase tracking-[0.1em] text-white/35 mt-1.5">
            {metricLabel}
          </div>
        </div>
      </div>
    </article>
  );
};

// --- 6. SECTION (No Architecture eyebrow label above heading) ---

const MonolithGrid: React.FC = () => {
  return (
    <section className="relative w-full bg-[#050505] py-28 md:py-36 px-4 md:px-8 font-editorial">
      <div className="max-w-[1320px] mx-auto">
        {/* Heading without Architecture label */}
        <header className="max-w-2xl mb-14 md:mb-16">
          <h2 className="font-editorial text-4xl md:text-6xl font-semibold text-white tracking-[-0.035em] leading-[1.04]">
            Engine architecture,
            <span className="text-white/40 block">built for real volume.</span>
          </h2>
        </header>

        {/* Minimal Working Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
          <BentoCard
            title="Order Matching"
            description="Routes spot, margin, and swap orders through a deterministic low-latency pipeline built for peak market volatility."
            metric="4.2M"
            metricLabel="Orders / sec"
            colSpan="md:col-span-7"
            visual={<OrderRoutingVisual />}
          />
          <BentoCard
            title="Fast Settlement"
            description="Parallel clearing confirms every trade directly on-ledger with predictable timing and no queue backlog."
            metric="<20ms"
            metricLabel="Avg. finality"
            colSpan="md:col-span-5"
            visual={<SettlementTimelineVisual />}
          />
          <BentoCard
            title="Unified Liquidity"
            description="Combines live depth from over 100 institutional venues to keep spreads tight across major pairs."
            metric="$80B+"
            metricLabel="24h volume"
            colSpan="md:col-span-5"
            visual={<LiquidityDepthVisual />}
          />
          <BentoCard
            title="MPC Custody"
            description="Splits signing keys across isolated hardware enclaves so no single node ever holds full access."
            metric="FIPS 140-3"
            metricLabel="Standard"
            colSpan="md:col-span-7"
            visual={<CustodyShardsVisual />}
          />
        </div>
      </div>

      {/* Seamless, flicker-free GPU-only animations */}
      <style>{`
        .mg-pulse-1 {
          stroke-dashoffset: 18;
          animation: mgPulseIn 2.2s linear infinite;
        }
        .mg-pulse-2 {
          stroke-dashoffset: 18;
          animation: mgPulseIn 2.2s linear infinite 0.7s;
        }
        .mg-pulse-3 {
          stroke-dashoffset: 18;
          animation: mgPulseIn 2.2s linear infinite 1.4s;
        }
        @keyframes mgPulseIn {
          0% { stroke-dashoffset: 18; opacity: 0; }
          12% { opacity: 1; }
          85% { opacity: 1; }
          100% { stroke-dashoffset: -100; opacity: 0; }
        }
        .mg-pulse-out {
          stroke-dashoffset: 24;
          animation: mgPulseOut 2.2s linear infinite 0.9s;
        }
        @keyframes mgPulseOut {
          0% { stroke-dashoffset: 24; opacity: 0; }
          15% { opacity: 1; }
          85% { opacity: 1; }
          100% { stroke-dashoffset: -100; opacity: 0; }
        }
        .mg-track-sheen {
          animation: mgSheen 2.8s ease-in-out infinite;
        }
        @keyframes mgSheen {
          0% { transform: translateX(0%); opacity: 0; }
          15% { opacity: 0.9; }
          85% { opacity: 0.9; }
          100% { transform: translateX(100%); opacity: 0; }
        }
        .mg-slow-spin {
          animation: mgSpin 32s linear infinite;
        }
        @keyframes mgSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default MonolithGrid;
