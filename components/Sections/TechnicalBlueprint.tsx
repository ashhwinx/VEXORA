import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- 1. CLEAR, READABLE VISUALS (Understandable in 1 second, zero clutter) ---

const SETTLEMENT_STAGES = [
  { step: 'Batch', time: '0 µs', detail: 'Orders grouped' },
  { step: 'ZK Proof', time: '22 µs', detail: 'Math verified' },
  { step: 'Ledger', time: '40 µs', detail: 'Final state' },
];

const SettlementVisual: React.FC = () => (
  <div className="w-full space-y-6">
    {/* 3 clear stages */}
    <div className="grid grid-cols-3 gap-3 relative">
      {/* Connecting track behind markers */}
      <div className="hidden sm:block absolute top-[11px] left-[16%] right-[16%] h-px bg-white/15">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full bg-white origin-left"
        />
      </div>

      {SETTLEMENT_STAGES.map((stage, i) => (
        <motion.div
          key={stage.step}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-start sm:items-center text-left sm:text-center"
        >
          <span
            className={`w-6 h-6 rounded-full flex items-center justify-center font-plexmono text-[10px] mb-3 ring-4 ring-[#050505] ${
              i === 2
                ? 'bg-white text-black font-medium'
                : 'bg-[#141414] border border-white/30 text-white/85'
            }`}
          >
            {i + 1}
          </span>
          <span className="font-editorial text-[14px] font-medium text-white">
            {stage.step}
          </span>
          <span className="font-plexmono text-[11px] text-white/55 tabular-nums mt-0.5">
            {stage.time}
          </span>
          <span className="font-editorial text-[12px] text-white/35 mt-1">
            {stage.detail}
          </span>
        </motion.div>
      ))}
    </div>

    {/* Clear bottom summary */}
    <div className="grid grid-cols-3 gap-4 pt-5 border-t border-white/[0.08]">
      <div>
        <div className="font-plexmono text-[10px] text-white/35 uppercase tracking-[0.06em]">
          Total finality
        </div>
        <div className="font-editorial text-[14px] font-medium text-white mt-1 tabular-nums">
          0.04 ms
        </div>
      </div>
      <div>
        <div className="font-plexmono text-[10px] text-white/35 uppercase tracking-[0.06em]">
          Reorg risk
        </div>
        <div className="font-editorial text-[14px] font-medium text-white mt-1 tabular-nums">
          0.00%
        </div>
      </div>
      <div>
        <div className="font-plexmono text-[10px] text-white/35 uppercase tracking-[0.06em]">
          Confirmation
        </div>
        <div className="font-editorial text-[14px] font-medium text-white mt-1">
          Instant
        </div>
      </div>
    </div>
  </div>
);

const REGIONS = [
  { name: 'Asia-Pacific', nodes: '1,310', pct: 32 },
  { name: 'Europe', nodes: '1,280', pct: 31 },
  { name: 'North America', nodes: '1,040', pct: 25 },
  { name: 'Latin America', nodes: '498', pct: 12 },
];

const ConsensusVisual: React.FC = () => (
  <div className="w-full space-y-4">
    {REGIONS.map((region, i) => (
      <div
        key={region.name}
        className="grid grid-cols-[92px_1fr_76px] sm:grid-cols-[118px_1fr_84px] items-center gap-2.5 sm:gap-4"
      >
        <span className="font-editorial text-[13.5px] text-white/80">
          {region.name}
        </span>
        <div className="h-[6px] w-full bg-white/[0.07] rounded-full overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: region.pct / 35 }}
            transition={{ duration: 0.65, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full bg-white rounded-full origin-left"
            style={{ opacity: 0.95 - i * 0.16 }}
          />
        </div>
        <span className="font-plexmono text-[11.5px] text-white/60 tabular-nums text-right">
          {region.nodes} <span className="text-white/30">({region.pct}%)</span>
        </span>
      </div>
    ))}
    <div className="flex flex-wrap items-center justify-between gap-2 pt-4 mt-2 border-t border-white/[0.08] font-plexmono text-[11px] text-white/40">
      <span>Quorum threshold: 66.7%</span>
      <span className="text-white/75">4,128 active validators</span>
    </div>
  </div>
);

const ExecutionVisual: React.FC = () => (
  <div className="w-full space-y-6">
    {/* Single-threaded baseline */}
    <div className="space-y-2.5">
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-editorial text-[13.5px] text-white/50">
          Single-thread queue
        </span>
        <span className="font-plexmono text-[12px] text-white/45 tabular-nums">
          ~2,400 TPS
        </span>
      </div>
      <div className="h-2.5 w-full bg-white/[0.06] rounded-full overflow-hidden">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 0.08 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full bg-white/35 rounded-full origin-left"
        />
      </div>
    </div>

    {/* Parallel WASM runtime */}
    <div className="space-y-2.5">
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-editorial text-[14px] font-medium text-white">
          Parallel WASM runtime
        </span>
        <span className="font-plexmono text-[12.5px] font-medium text-white tabular-nums">
          150,000 TPS
        </span>
      </div>
      <div className="h-2.5 w-full bg-white/[0.06] rounded-full overflow-hidden">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full bg-white rounded-full origin-left"
        />
      </div>
    </div>

    <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-white/[0.08] font-plexmono text-[11px] text-white/40">
      <span>64 isolated worker threads</span>
      <span className="text-white/75">62× throughput gain</span>
    </div>
  </div>
);

const STORAGE_LAYERS = [
  { tier: 'Hot State Cache', size: '1.2 TB', replica: '4× replica', spec: 'Sub-ms reads', bar: 0.14 },
  { tier: 'Merkle State Trie', size: '840 TB', replica: '4× replica', spec: 'Proof verified', bar: 0.38 },
  { tier: 'Cold Archive', size: '39.1 PB', replica: '4× replica', spec: 'Permanent history', bar: 1 },
];

const StorageVisual: React.FC = () => (
  <div className="w-full divide-y divide-white/[0.08] border-t border-white/[0.08]">
    {STORAGE_LAYERS.map((layer, i) => (
      <div key={layer.tier} className="py-3.5 space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <div className="flex items-center gap-3">
            <span className="font-editorial text-[14px] font-medium text-white/90">
              {layer.tier}
            </span>
            <span className="font-plexmono text-[10px] text-white/35">
              {layer.spec}
            </span>
          </div>
          <div className="flex items-center gap-5 font-plexmono text-[11.5px] tabular-nums">
            <span className="text-white/40">{layer.replica}</span>
            <span className="text-white/90 w-16 sm:text-right">{layer.size}</span>
          </div>
        </div>
        <div className="h-[3px] w-full bg-white/[0.06] rounded-full overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: layer.bar }}
            transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full bg-white/75 rounded-full origin-left"
          />
        </div>
      </div>
    ))}
  </div>
);

// --- 2. DATA ---

interface LayerSpec {
  id: string;
  title: string;
  metric: string;
  subtitle: string;
  description: string;
  visual: React.ReactNode;
}

const LAYERS: LayerSpec[] = [
  {
    id: 'settlement',
    title: 'Settlement',
    metric: '0.04 ms',
    subtitle: 'ZK Finality',
    description:
      'Transactions are batched and verified through zero-knowledge proofs before committing straight to the ledger. Finality is deterministic with zero reorg window.',
    visual: <SettlementVisual />,
  },
  {
    id: 'consensus',
    title: 'Consensus',
    metric: '4,128',
    subtitle: 'Active Validators',
    description:
      'A leaderless validator set distributed across four continents keeps blocks moving continuously, tolerating regional outages with no manual intervention.',
    visual: <ConsensusVisual />,
  },
  {
    id: 'execution',
    title: 'Execution',
    metric: '150K TPS',
    subtitle: 'WASM Runtime',
    description:
      'Independent state slots allow non-conflicting transactions to execute in parallel across isolated WebAssembly workers instead of stalling in a single queue.',
    visual: <ExecutionVisual />,
  },
  {
    id: 'storage',
    title: 'Storage',
    metric: '40 PB',
    subtitle: '12× Redundancy',
    description:
      'Every state transition is checksummed and replicated across hot memory, verified Merkle tries, and permanent cold archival storage tiers.',
    visual: <StorageVisual />,
  },
];

// --- 3. MAIN SECTION (No top scroll-progress line) ---

const CoreInfrastructure: React.FC = () => {
  const [openId, setOpenId] = useState<string>('settlement');

  return (
    <section className="relative w-full bg-[#050505] py-28 md:py-40 px-5 md:px-10 font-editorial border-t border-white/[0.08]">
      <div className="max-w-[1320px] mx-auto">
        {/* Split Editorial Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-end pb-14 md:pb-20 border-b border-white/[0.12]">
          <div className="md:col-span-7">
            <h2 className="font-editorial text-5xl sm:text-6xl md:text-7xl font-semibold text-white tracking-[-0.04em] leading-[0.95]">
              How it runs.
            </h2>
          </div>
          <div className="md:col-span-5 md:pb-1">
            <p className="font-editorial text-[15px] md:text-[16px] leading-relaxed text-white/50 max-w-md md:ml-auto">
              Four independent layers handle finality, consensus, execution, and archival state—no single bottleneck anywhere in the stack.
            </p>
          </div>
        </div>

        {/* Full-Width Interactive Specification Rows */}
        <div className="divide-y divide-white/[0.1] border-b border-white/[0.1]">
          {LAYERS.map((layer) => {
            const isOpen = openId === layer.id;
            return (
              <div key={layer.id} className="group">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : layer.id)}
                  aria-expanded={isOpen}
                  className="w-full py-7 md:py-9 flex items-center justify-between gap-6 text-left cursor-pointer transition-opacity duration-200"
                >
                  {/* Title */}
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors duration-300 ${
                        isOpen ? 'bg-white' : 'bg-white/20 group-hover:bg-white/50'
                      }`}
                    />
                    <span
                      className={`font-editorial text-2xl sm:text-3xl md:text-[38px] font-medium tracking-[-0.03em] leading-none transition-colors duration-300 ${
                        isOpen ? 'text-white' : 'text-white/45 group-hover:text-white/80'
                      }`}
                    >
                      {layer.title}
                    </span>
                  </div>

                  {/* Right metric + toggle mark */}
                  <div className="flex items-center gap-6 md:gap-12 shrink-0">
                    <div className="hidden sm:block text-right">
                      <div
                        className={`font-editorial text-xl md:text-2xl font-medium tracking-[-0.025em] tabular-nums leading-none transition-colors duration-300 ${
                          isOpen ? 'text-white' : 'text-white/40 group-hover:text-white/75'
                        }`}
                      >
                        {layer.metric}
                      </div>
                      <div className="font-plexmono text-[10px] text-white/35 mt-1">
                        {layer.subtitle}
                      </div>
                    </div>

                    {/* Minimal +/- Hairline Toggle */}
                    <span className="relative w-5 h-5 flex items-center justify-center text-white/60 group-hover:text-white transition-colors">
                      <span className="block w-4 h-px bg-current" />
                      <motion.span
                        animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute block w-px h-4 bg-current"
                      />
                    </span>
                  </div>
                </button>

                {/* Smooth Architectural Drawer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 md:pb-12 pt-2 pl-5 md:pl-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
                        <div className="lg:col-span-5">
                          <div className="sm:hidden flex items-baseline gap-3 mb-3">
                            <span className="font-editorial text-2xl font-medium text-white tabular-nums">
                              {layer.metric}
                            </span>
                            <span className="font-plexmono text-[10px] text-white/40">
                              {layer.subtitle}
                            </span>
                          </div>
                          <p className="font-editorial text-[14.5px] md:text-[15px] leading-[1.65] text-white/55 max-w-md">
                            {layer.description}
                          </p>
                        </div>
                        <div className="lg:col-span-7">{layer.visual}</div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CoreInfrastructure;
