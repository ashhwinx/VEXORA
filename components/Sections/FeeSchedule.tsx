import React, { useState } from 'react';

type FeeMarket = 'spot' | 'perps';

interface FeeTier {
  tier: string;
  volumeLabel: string;
  minVolume: number;
  spotMaker: number;
  spotTaker: number;
  perpMaker: number;
  perpTaker: number;
}

const FEE_TIERS: FeeTier[] = [
  {
    tier: 'Standard',
    volumeLabel: 'Under $100K',
    minVolume: 0,
    spotMaker: 0.08,
    spotTaker: 0.1,
    perpMaker: 0.02,
    perpTaker: 0.05,
  },
  {
    tier: 'Active',
    volumeLabel: '$100K – $1M',
    minVolume: 100000,
    spotMaker: 0.05,
    spotTaker: 0.08,
    perpMaker: 0.015,
    perpTaker: 0.04,
  },
  {
    tier: 'Pro',
    volumeLabel: '$1M – $10M',
    minVolume: 1000000,
    spotMaker: 0.02,
    spotTaker: 0.05,
    perpMaker: 0.01,
    perpTaker: 0.03,
  },
  {
    tier: 'Institutional',
    volumeLabel: '$10M+',
    minVolume: 10000000,
    spotMaker: 0.0,
    spotTaker: 0.03,
    perpMaker: 0.0,
    perpTaker: 0.02,
  },
];

const VOLUME_PRESETS = [
  { label: '$25K', value: 25000 },
  { label: '$250K', value: 250000 },
  { label: '$2.5M', value: 2500000 },
  { label: '$15M', value: 15000000 },
];

const FeeSchedule: React.FC = () => {
  const [market, setMarket] = useState<FeeMarket>('spot');
  const [monthlyVolume, setMonthlyVolume] = useState<number>(250000);

  const activeTier = [...FEE_TIERS]
    .reverse()
    .find((t) => monthlyVolume >= t.minVolume) ?? FEE_TIERS[0];

  const makerRate = market === 'spot' ? activeTier.spotMaker : activeTier.perpMaker;
  const takerRate = market === 'spot' ? activeTier.spotTaker : activeTier.perpTaker;
  const estimatedMakerFee = (monthlyVolume * makerRate) / 100;
  const estimatedTakerFee = (monthlyVolume * takerRate) / 100;

  return (
    <section
      id="fees"
      className="relative w-full bg-[#050505] py-28 md:py-36 px-5 md:px-10 font-editorial border-t border-white/[0.08]"
    >
      <div className="max-w-[1320px] mx-auto">
        {/* Header + Spot/Perps Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/[0.12]">
          <div>
            <h2 className="font-editorial text-5xl sm:text-6xl md:text-7xl font-semibold text-white tracking-[-0.04em] leading-[0.95]">
              Simple fees.
            </h2>
            <p className="text-[15px] text-white/50 mt-4 max-w-md leading-relaxed">
              Volume-based pricing with zero hidden spreads, instant tier updates, and free deposits.
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMarket('spot')}
              className={`px-4 py-1.5 rounded-md text-[12.5px] transition-colors duration-150 cursor-pointer ${
                market === 'spot'
                  ? 'bg-white text-black font-medium'
                  : 'bg-white/[0.04] text-white/55 hover:text-white hover:bg-white/[0.08]'
              }`}
            >
              Spot
            </button>
            <button
              type="button"
              onClick={() => setMarket('perps')}
              className={`px-4 py-1.5 rounded-md text-[12.5px] transition-colors duration-150 cursor-pointer ${
                market === 'perps'
                  ? 'bg-white text-black font-medium'
                  : 'bg-white/[0.04] text-white/55 hover:text-white hover:bg-white/[0.08]'
              }`}
            >
              Perpetuals
            </button>
          </div>
        </div>

        {/* Open Split Layout: Table Left + Quick Estimator Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-10">
          {/* Left: Tier Schedule Table */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-[1.2fr_1.1fr_0.75fr_0.75fr] sm:grid-cols-[1.2fr_1.2fr_0.8fr_0.8fr] items-center gap-2 sm:gap-4 pb-3 border-b border-white/[0.08] text-[11px] sm:text-[12px] text-white/40">
              <span>Tier</span>
              <span>30d Volume</span>
              <span className="text-right">Maker</span>
              <span className="text-right">Taker</span>
            </div>

            <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
              {FEE_TIERS.map((tier) => {
                const isSelected = tier.tier === activeTier.tier;
                const maker = market === 'spot' ? tier.spotMaker : tier.perpMaker;
                const taker = market === 'spot' ? tier.spotTaker : tier.perpTaker;

                return (
                  <button
                    key={tier.tier}
                    type="button"
                    onClick={() =>
                      setMonthlyVolume(tier.minVolume === 0 ? 25000 : tier.minVolume)
                    }
                    className={`w-full py-4 sm:py-5 grid grid-cols-[1.2fr_1.1fr_0.75fr_0.75fr] sm:grid-cols-[1.2fr_1.2fr_0.8fr_0.8fr] items-center gap-2 sm:gap-4 text-left transition-colors duration-150 cursor-pointer ${
                      isSelected ? 'bg-white/[0.03]' : 'hover:bg-white/[0.02]'
                    }`}
                  >
                    <div className="flex items-center gap-2 pl-1 min-w-0">
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          isSelected ? 'bg-white' : 'bg-white/20'
                        }`}
                      />
                      <span
                        className={`text-[13.5px] sm:text-[15px] font-medium truncate ${
                          isSelected ? 'text-white' : 'text-white/65'
                        }`}
                      >
                        {tier.tier}
                      </span>
                    </div>
                    <span className="text-[12px] sm:text-[14px] text-white/50 tabular-nums whitespace-nowrap">
                      {tier.volumeLabel}
                    </span>
                    <span className="text-right text-[13px] sm:text-[14.5px] font-medium text-white tabular-nums whitespace-nowrap">
                      {maker.toFixed(maker === 0 ? 2 : 3).replace(/0$/, '')}%
                    </span>
                    <span className="text-right text-[13px] sm:text-[14.5px] text-white/75 tabular-nums pr-1 whitespace-nowrap">
                      {taker.toFixed(taker === 0 ? 2 : 3).replace(/0$/, '')}%
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Clean Interactive Fee Estimator */}
          <div className="lg:col-span-5 rounded-xl border border-white/[0.1] bg-[#0a0a0a] p-7 sm:p-8 flex flex-col justify-between gap-7">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[13px] text-white/45">Estimate monthly fees</span>
                <span className="text-[12.5px] font-medium text-white">
                  {activeTier.tier} tier
                </span>
              </div>

              <div className="text-3xl sm:text-4xl font-semibold text-white tracking-[-0.03em] tabular-nums mt-3">
                ${monthlyVolume.toLocaleString('en-US')}
              </div>

              {/* Volume Preset Buttons */}
              <div className="grid grid-cols-4 gap-2 mt-5">
                {VOLUME_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setMonthlyVolume(preset.value)}
                    className={`py-2 rounded-md text-[12px] tabular-nums transition-colors duration-150 cursor-pointer ${
                      monthlyVolume === preset.value
                        ? 'bg-white text-black font-medium'
                        : 'bg-white/[0.04] text-white/55 hover:text-white hover:bg-white/[0.08]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Estimated Results */}
            <div className="pt-5 border-t border-white/[0.08] grid grid-cols-2 gap-6">
              <div>
                <div className="text-[12px] text-white/40">
                  Maker ({makerRate}%)
                </div>
                <div className="text-2xl font-semibold text-white tabular-nums mt-1">
                  ${estimatedMakerFee.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                </div>
              </div>
              <div>
                <div className="text-[12px] text-white/40">
                  Taker ({takerRate}%)
                </div>
                <div className="text-2xl font-semibold text-white/80 tabular-nums mt-1">
                  ${estimatedTakerFee.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeeSchedule;

