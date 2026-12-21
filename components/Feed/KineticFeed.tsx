import React, { useState } from 'react';

interface ActivityEntry {
  id: string;
  date: string;
  time: string;
  category: string;
  title: string;
  summary: string;
  details: string;
  scope: string;
  status: string;
  highlights: { label: string; value: string }[];
  graphic: React.ReactNode;
}

// --- BESPOKE CLEAN GRAPHICS (Tailored to each update, zero clutter, Inter font) ---

const GenesisGraphic: React.FC = () => (
  <div className="w-full h-full flex flex-col justify-between gap-5">
    <div className="flex items-baseline justify-between">
      <span className="text-[12px] font-medium text-white/45">Mainnet status</span>
      <span className="text-[12px] font-medium text-white">Online · v1.0</span>
    </div>
    <div className="space-y-3">
      {[
        { region: 'North America', slots: '100%' },
        { region: 'Europe', slots: '100%' },
        { region: 'Asia-Pacific', slots: '100%' },
        { region: 'Latin America', slots: '100%' },
      ].map((r) => (
        <div key={r.region} className="space-y-1.5">
          <div className="flex justify-between text-[12px]">
            <span className="text-white/75">{r.region}</span>
            <span className="text-white/50 tabular-nums">{r.slots} synced</span>
          </div>
          <div className="h-[5px] w-full rounded-full bg-white/[0.07] overflow-hidden">
            <div className="h-full w-full rounded-full bg-white/85" />
          </div>
        </div>
      ))}
    </div>
    <div className="pt-3 border-t border-white/[0.08] flex justify-between text-[12px]">
      <span className="text-white/40">Missed slots</span>
      <span className="text-white font-medium tabular-nums">0</span>
    </div>
  </div>
);

const TvlGraphic: React.FC = () => (
  <div className="w-full h-full flex flex-col justify-between gap-4">
    <div className="flex items-baseline justify-between">
      <span className="text-[12px] font-medium text-white/45">Total value locked</span>
      <span className="text-[22px] font-semibold text-white tracking-[-0.03em] tabular-nums">
        $500M+
      </span>
    </div>
    {/* Clean area chart */}
    <div className="w-full h-28">
      <svg className="w-full h-full" viewBox="0 0 280 100" fill="none" preserveAspectRatio="none">
        <defs>
          <linearGradient id="kf-tvl-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="0" y1="25" x2="280" y2="25" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        <line x1="0" y1="55" x2="280" y2="55" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        <line x1="0" y1="85" x2="280" y2="85" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        <path
          d="M0 84 L38 78 L76 70 L114 62 L152 46 L190 40 L228 24 L280 12 L280 100 L0 100 Z"
          fill="url(#kf-tvl-grad)"
        />
        <path
          d="M0 84 L38 78 L76 70 L114 62 L152 46 L190 40 L228 24 L280 12"
          stroke="#ffffff"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="280" cy="12" r="3.5" fill="#ffffff" />
      </svg>
    </div>
    <div className="pt-3 border-t border-white/[0.08] grid grid-cols-3 gap-2 text-[12px]">
      <div>
        <div className="text-white/35">BTC Pool</div>
        <div className="text-white font-medium tabular-nums mt-0.5">$240M</div>
      </div>
      <div>
        <div className="text-white/35">ETH Pool</div>
        <div className="text-white font-medium tabular-nums mt-0.5">$175M</div>
      </div>
      <div>
        <div className="text-white/35">SOL Pool</div>
        <div className="text-white font-medium tabular-nums mt-0.5">$85M</div>
      </div>
    </div>
  </div>
);

const AuditGraphic: React.FC = () => (
  <div className="w-full h-full flex flex-col justify-between gap-5">
    <div className="flex items-baseline justify-between">
      <span className="text-[12px] font-medium text-white/45">CertiK audit score</span>
      <span className="text-[28px] font-semibold text-white tracking-[-0.03em] tabular-nums leading-none">
        99<span className="text-white/35 text-[16px] font-normal"> / 100</span>
      </span>
    </div>
    <div className="h-2 w-full rounded-full bg-white/[0.08] overflow-hidden">
      <div className="h-full w-[99%] rounded-full bg-white" />
    </div>
    <div className="divide-y divide-white/[0.07] border-t border-white/[0.07] text-[13px]">
      {[
        { label: 'Critical findings', value: '0' },
        { label: 'High severity', value: '0' },
        { label: 'Informational', value: '2 patched' },
      ].map((item) => (
        <div key={item.label} className="py-2.5 flex justify-between">
          <span className="text-white/50">{item.label}</span>
          <span className="text-white font-medium tabular-nums">{item.value}</span>
        </div>
      ))}
    </div>
  </div>
);

const BridgeGraphic: React.FC = () => (
  <div className="w-full h-full flex flex-col justify-between gap-5">
    <div className="flex items-baseline justify-between">
      <span className="text-[12px] font-medium text-white/45">Settlement pipeline</span>
      <span className="text-[12px] font-medium text-white">API v3</span>
    </div>
    <div className="space-y-3 my-auto">
      {[
        { title: 'Partner desk', sub: 'Signed request submitted' },
        { title: 'Bridge validator', sub: 'Batched proof verified' },
        { title: 'Destination chain', sub: 'Webhook confirmed in 140 ms' },
      ].map((step, i) => (
        <div
          key={step.title}
          className="flex items-center gap-3.5 px-3.5 py-2.5 rounded-lg border border-white/[0.08] bg-white/[0.02]"
        >
          <span
            className={`w-6 h-6 rounded-full text-[11px] font-medium flex items-center justify-center shrink-0 tabular-nums ${
              i === 2 ? 'bg-white text-black' : 'bg-white/[0.08] text-white/80'
            }`}
          >
            {i + 1}
          </span>
          <div className="min-w-0">
            <div className="text-[13px] font-medium text-white">{step.title}</div>
            <div className="text-[11.5px] text-white/45">{step.sub}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const GovernanceGraphic: React.FC = () => (
  <div className="w-full h-full flex flex-col justify-between gap-5">
    <div className="flex items-baseline justify-between">
      <span className="text-[12px] font-medium text-white/45">Proposal 42 vote</span>
      <span className="text-[12px] font-medium text-white">Approved</span>
    </div>
    <div className="space-y-4 my-auto">
      <div className="space-y-1.5">
        <div className="flex justify-between text-[13px]">
          <span className="text-white font-medium">For</span>
          <span className="text-white font-medium tabular-nums">88%</span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
          <div className="h-full w-[88%] rounded-full bg-white" />
        </div>
      </div>
      <div className="space-y-1.5">
        <div className="flex justify-between text-[13px]">
          <span className="text-white/45">Against</span>
          <span className="text-white/45 tabular-nums">12%</span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
          <div className="h-full w-[12%] rounded-full bg-white/30" />
        </div>
      </div>
    </div>
    <div className="pt-3 border-t border-white/[0.08] flex justify-between text-[12px]">
      <span className="text-white/40">L2 execution fee impact</span>
      <span className="text-white font-medium tabular-nums">−15%</span>
    </div>
  </div>
);

const NetworkGraphic: React.FC = () => (
  <div className="w-full h-full flex flex-col justify-between gap-5">
    <div className="flex items-baseline justify-between">
      <span className="text-[12px] font-medium text-white/45">APAC confirmation latency</span>
      <span className="text-[12px] font-medium text-white tabular-nums">−39%</span>
    </div>
    <div className="space-y-4 my-auto">
      <div className="space-y-1.5">
        <div className="flex justify-between text-[13px]">
          <span className="text-white/45">Before expansion</span>
          <span className="text-white/50 tabular-nums">18 ms</span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
          <div className="h-full w-[90%] rounded-full bg-white/30" />
        </div>
      </div>
      <div className="space-y-1.5">
        <div className="flex justify-between text-[13px]">
          <span className="text-white font-medium">After expansion</span>
          <span className="text-white font-medium tabular-nums">11 ms</span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
          <div className="h-full w-[55%] rounded-full bg-white" />
        </div>
      </div>
    </div>
    <div className="pt-3 border-t border-white/[0.08] grid grid-cols-2 gap-3 text-[12px]">
      <div>
        <div className="text-white/35">Tokyo</div>
        <div className="text-white font-medium tabular-nums mt-0.5">+110 nodes</div>
      </div>
      <div>
        <div className="text-white/35">Singapore</div>
        <div className="text-white font-medium tabular-nums mt-0.5">+90 nodes</div>
      </div>
    </div>
  </div>
);

// --- DATA ---

const ACTIVITY_LOG: ActivityEntry[] = [
  {
    id: 'SYS-8821',
    date: 'Dec 31, 2025',
    time: '14:00 UTC',
    category: 'Protocol',
    title: 'Genesis core v1.0 deployed',
    summary: 'Initial validator set initialized with zero downtime.',
    details:
      'Production mainnet blocks began producing on schedule across all four validator regions. State verification and checkpoint syncing passed pre-flight checks with zero missed slots and full quorum stability.',
    scope: 'Mainnet · Core v1.0',
    status: 'Completed',
    highlights: [
      { label: 'Downtime', value: '0 min' },
      { label: 'Regions', value: '4 Live' },
    ],
    graphic: <GenesisGraphic />,
  },
  {
    id: 'LIQ-9942',
    date: 'Nov 15, 2025',
    time: '09:30 UTC',
    category: 'Market',
    title: 'Total value locked passed $500M',
    summary: 'Inflows accelerated after Asian session open.',
    details:
      'Combined spot and vault liquidity crossed the $500M threshold across BTC, ETH, and SOL pools while top-of-book spreads stayed tightly anchored between 0.01% and 0.03% throughout peak hours.',
    scope: 'Spot & Vault Pools',
    status: 'Verified',
    highlights: [
      { label: 'Top spread', value: '0.01%' },
      { label: 'Active pools', value: '18 Pairs' },
    ],
    graphic: <TvlGraphic />,
  },
  {
    id: 'SEC-1102',
    date: 'Oct 02, 2025',
    time: '11:15 UTC',
    category: 'Security',
    title: 'External CertiK audit completed',
    summary: 'Scored 99/100 with zero critical findings.',
    details:
      'Independent review covered settlement contracts, MPC custody signing flows, and cross-chain bridge validators. Two minor informational suggestions were resolved before mainnet freeze.',
    scope: 'Contracts · Custody',
    status: 'Passed',
    highlights: [
      { label: 'Score', value: '99 / 100' },
      { label: 'Critical bugs', value: '0 Found' },
    ],
    graphic: <AuditGraphic />,
  },
  {
    id: 'BRG-3391',
    date: 'Sep 14, 2025',
    time: '16:45 UTC',
    category: 'Protocol',
    title: 'Institutional bridge API v3 live',
    summary: 'Direct cross-chain settlement for custody partners.',
    details:
      'Introduced deterministic webhook confirmations, batched withdrawal proofs, and dedicated rate-limited endpoints built specifically for institutional market makers and treasury desks.',
    scope: 'Bridge · API v3',
    status: 'Live',
    highlights: [
      { label: 'Webhook avg.', value: '140 ms' },
      { label: 'Partners', value: '24 Live' },
    ],
    graphic: <BridgeGraphic />,
  },
  {
    id: 'GOV-4402',
    date: 'Aug 22, 2025',
    time: '08:00 UTC',
    category: 'Governance',
    title: 'Proposal 42 approved',
    summary: 'Layer 2 execution fees reduced by 15%.',
    details:
      'Following a seven-day on-chain voting window, token holders ratified lower base execution fees funded by improved parallel batch compression efficiency across all active markets.',
    scope: 'Fee Schedule · L2',
    status: 'Enacted',
    highlights: [
      { label: 'Vote share', value: '88% For' },
      { label: 'Fee change', value: '−15%' },
    ],
    graphic: <GovernanceGraphic />,
  },
  {
    id: 'NET-5519',
    date: 'Jul 10, 2025',
    time: '03:20 UTC',
    category: 'Network',
    title: '200 new APAC validators online',
    summary: 'Added Tokyo and Singapore capacity.',
    details:
      'Regional capacity expansion reduced median round-trip confirmation times across Asia-Pacific clients while raising geographic redundancy and failover resilience across the consensus mesh.',
    scope: 'Tokyo · Singapore',
    status: 'Active',
    highlights: [
      { label: 'New nodes', value: '+200' },
      { label: 'Latency', value: '11 ms' },
    ],
    graphic: <NetworkGraphic />,
  },
];

const KineticFeed: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const total = ACTIVITY_LOG.length;
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const activeEntry = ACTIVITY_LOG[activeIndex];
  const prevEntry = ACTIVITY_LOG[prevIndex];
  const nextEntry = ACTIVITY_LOG[nextIndex];

  const handlePrev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const handleNext = () => setActiveIndex((i) => (i + 1) % total);

  const handleCopyId = (id: string) => {
    navigator.clipboard?.writeText(id);
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 1500);
  };

  return (
    <section className="relative w-full bg-[#050505] py-28 md:py-36 font-editorial border-t border-white/[0.08] overflow-hidden">
      {/* Header */}
      <div className="max-w-[1320px] mx-auto px-5 md:px-10 mb-14 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="font-editorial text-5xl sm:text-6xl md:text-7xl font-semibold text-white tracking-[-0.04em] leading-[0.95]">
            Protocol activity.
          </h2>
          <p className="font-editorial text-[15px] text-white/50 mt-4 max-w-md leading-relaxed">
            Verified milestones across deployments, liquidity, security audits, and governance.
          </p>
        </div>

        <div className="flex items-center justify-between md:justify-end gap-4">
          <div className="text-[14px] text-white/45 tabular-nums">
            <span className="text-white font-medium">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>
            <span className="mx-1.5 text-white/25">/</span>
            <span>{String(total).padStart(2, '0')}</span>
          </div>

          {/* Mobile Arrows (Fixed spot above card — never shifts with card height) */}
          <div className="flex lg:hidden items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous activity"
              className="w-10 h-10 rounded-full border border-white/20 bg-transparent text-white/85 hover:bg-white hover:text-black hover:border-white transition-colors duration-150 flex items-center justify-center cursor-pointer"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5" />
                <path d="M11 6l-6 6 6 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next activity"
              className="w-10 h-10 rounded-full border border-white/20 bg-transparent text-white/85 hover:bg-white hover:text-black hover:border-white transition-colors duration-150 flex items-center justify-center cursor-pointer"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* --- DESKTOP STAGGERED 3-CARD STAGE (Instant switch, NO fade-in animation) --- */}
      <div className="relative w-full max-w-[1680px] mx-auto">
        <div className="relative flex items-center justify-center min-h-[480px] lg:min-h-[500px] px-5 lg:px-0">
          {/* LEFT SMALL CARD (Upper-left, peeking) */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label={`View previous update: ${prevEntry.title}`}
            className="hidden xl:flex flex-col justify-between text-left absolute left-[-3%] top-0 w-[260px] h-[220px] rounded-2xl border border-white/[0.08] bg-[#0a0a0a] p-6 opacity-55 hover:opacity-90 hover:border-white/25 transition-[opacity,border-color,transform] duration-200 hover:translate-x-2 cursor-pointer z-10"
          >
            <div className="flex items-center justify-between gap-2 text-[12px] text-white/45 w-full">
              <span>{prevEntry.category}</span>
              <span className="tabular-nums">{prevEntry.date}</span>
            </div>
            <div>
              <h3 className="text-[17px] font-medium text-white tracking-[-0.02em] leading-snug line-clamp-2">
                {prevEntry.title}
              </h3>
              <p className="text-[12.5px] text-white/40 mt-2 line-clamp-2">
                {prevEntry.summary}
              </p>
            </div>
          </button>

          {/* CENTER LARGE FEATURED CARD (Split: Info Left + Bespoke Graphic Right) */}
          <article className="relative z-20 w-full max-w-[920px] xl:max-w-[980px] rounded-2xl border border-white/[0.12] bg-[#0b0b0b] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
            {/* Left Info Panel */}
            <div className="lg:col-span-7 p-7 sm:p-10 md:p-11 flex flex-col justify-between gap-7">
              {/* Top meta */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-[13px] font-medium text-white/80">
                  <span>{activeEntry.category}</span>
                  <span className="w-1 h-1 rounded-full bg-white/25" />
                  <span className="font-normal text-white/45 tabular-nums">
                    {activeEntry.date} · {activeEntry.time}
                  </span>
                </div>
                <span className="text-[12.5px] text-white/50 font-medium">
                  {activeEntry.status}
                </span>
              </div>

              {/* Title + Detailed Description */}
              <div>
                <h3 className="text-2xl sm:text-3xl md:text-[34px] font-semibold text-white tracking-[-0.03em] leading-[1.12]">
                  {activeEntry.title}
                </h3>
                <p className="text-[14.5px] md:text-[15.5px] leading-[1.68] text-white/55 mt-4">
                  {activeEntry.details}
                </p>

                {/* Key highlight stats */}
                <div className="flex flex-wrap gap-8 mt-6 pt-5 border-t border-white/[0.07]">
                  {activeEntry.highlights.map((h) => (
                    <div key={h.label}>
                      <div className="text-[12px] text-white/40">{h.label}</div>
                      <div className="text-[20px] font-semibold text-white tracking-[-0.02em] tabular-nums mt-0.5">
                        {h.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Meta Row */}
              <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4 text-[13px]">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <div>
                    <span className="text-white/35 mr-2">Scope</span>
                    <span className="text-white/85 font-medium">{activeEntry.scope}</span>
                  </div>
                  <div>
                    <span className="text-white/35 mr-2">Reference</span>
                    <span className="text-white/85 font-medium tabular-nums">
                      {activeEntry.id}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyId(activeEntry.id)}
                  className="text-white/55 hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
                >
                  {copiedId === activeEntry.id ? 'Copied' : 'Copy reference'}
                </button>
              </div>
            </div>

            {/* Right Bespoke Graphic Panel */}
            <div className="lg:col-span-5 bg-white/[0.02] border-t lg:border-t-0 lg:border-l border-white/[0.08] p-7 sm:p-9 flex flex-col justify-center min-h-[280px]">
              {activeEntry.graphic}
            </div>
          </article>

          {/* RIGHT SMALL CARD (Lower-right, peeking) */}
          <button
            type="button"
            onClick={handleNext}
            aria-label={`View next update: ${nextEntry.title}`}
            className="hidden xl:flex flex-col justify-between text-left absolute right-[-3%] bottom-0 w-[260px] h-[220px] rounded-2xl border border-white/[0.08] bg-[#0a0a0a] p-6 opacity-55 hover:opacity-90 hover:border-white/25 transition-[opacity,border-color,transform] duration-200 hover:-translate-x-2 cursor-pointer z-10"
          >
            <div className="flex items-center justify-between gap-2 text-[12px] text-white/45 w-full">
              <span>{nextEntry.category}</span>
              <span className="tabular-nums">{nextEntry.date}</span>
            </div>
            <div>
              <h3 className="text-[17px] font-medium text-white tracking-[-0.02em] leading-snug line-clamp-2">
                {nextEntry.title}
              </h3>
              <p className="text-[12.5px] text-white/40 mt-2 line-clamp-2">
                {nextEntry.summary}
              </p>
            </div>
          </button>
        </div>

        {/* Desktop Circular Prev / Next Arrow Buttons */}
        <div className="hidden lg:flex mt-10 items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous activity"
            className="w-12 h-12 rounded-full border border-white/20 bg-transparent text-white/80 hover:bg-white hover:text-black hover:border-white transition-colors duration-200 flex items-center justify-center cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5" />
              <path d="M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next activity"
            className="w-12 h-12 rounded-full border border-white/20 bg-transparent text-white/80 hover:bg-white hover:text-black hover:border-white transition-colors duration-200 flex items-center justify-center cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default KineticFeed;
