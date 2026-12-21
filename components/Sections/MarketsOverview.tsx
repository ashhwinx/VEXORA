import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

type MarketFilter = 'All' | 'Spot' | 'Perpetuals';

interface MarketConfig {
  id: string;
  symbol: string;
  name: string;
  type: 'Spot' | 'Perpetuals';
  spread: string;
  fallbackPrice: number;
  fallbackChange: number;
  fallbackVolume: number;
  fallbackSpark: number[];
}

interface LiveMarket {
  id: string;
  symbol: string;
  name: string;
  type: 'Spot' | 'Perpetuals';
  spread: string;
  price: number;
  change: number;
  volume: number;
  spark: number[];
}

const MARKET_CONFIG: MarketConfig[] = [
  {
    id: 'bitcoin',
    symbol: 'BTC / USD',
    name: 'Bitcoin',
    type: 'Spot',
    spread: '0.01%',
    fallbackPrice: 64231.4,
    fallbackChange: 2.45,
    fallbackVolume: 28400000000,
    fallbackSpark: [62100, 62500, 62350, 63100, 62950, 63800, 64050, 64231],
  },
  {
    id: 'ethereum',
    symbol: 'ETH / USD',
    name: 'Ethereum',
    type: 'Spot',
    spread: '0.02%',
    fallbackPrice: 3418.2,
    fallbackChange: 1.82,
    fallbackVolume: 14200000000,
    fallbackSpark: [3300, 3330, 3355, 3340, 3390, 3380, 3405, 3418],
  },
  {
    id: 'solana',
    symbol: 'SOL / USD',
    name: 'Solana',
    type: 'Perpetuals',
    spread: '0.02%',
    fallbackPrice: 142.65,
    fallbackChange: 5.12,
    fallbackVolume: 3800000000,
    fallbackSpark: [132, 134, 133, 137, 139, 138, 141, 142.65],
  },
  {
    id: 'avalanche-2',
    symbol: 'AVAX / USD',
    name: 'Avalanche',
    type: 'Perpetuals',
    spread: '0.03%',
    fallbackPrice: 38.94,
    fallbackChange: -0.74,
    fallbackVolume: 640000000,
    fallbackSpark: [40.2, 39.8, 40.0, 39.5, 39.6, 39.1, 39.0, 38.94],
  },
  {
    id: 'arbitrum',
    symbol: 'ARB / USD',
    name: 'Arbitrum',
    type: 'Spot',
    spread: '0.03%',
    fallbackPrice: 1.18,
    fallbackChange: 0.95,
    fallbackVolume: 490000000,
    fallbackSpark: [1.14, 1.13, 1.15, 1.16, 1.15, 1.17, 1.17, 1.18],
  },
  {
    id: 'chainlink',
    symbol: 'LINK / USD',
    name: 'Chainlink',
    type: 'Perpetuals',
    spread: '0.02%',
    fallbackPrice: 17.42,
    fallbackChange: 3.18,
    fallbackVolume: 710000000,
    fallbackSpark: [16.4, 16.6, 16.8, 16.7, 17.0, 17.2, 17.3, 17.42],
  },
];

const INITIAL_MARKETS: LiveMarket[] = MARKET_CONFIG.map((m) => ({
  id: m.id,
  symbol: m.symbol,
  name: m.name,
  type: m.type,
  spread: m.spread,
  price: m.fallbackPrice,
  change: m.fallbackChange,
  volume: m.fallbackVolume,
  spark: m.fallbackSpark,
}));

const COINGECKO_URL =
  'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,solana,avalanche-2,arbitrum,chainlink&sparkline=true&price_change_percentage=24h';

const formatPrice = (price: number): string => {
  if (price >= 1000) {
    return (
      '$' +
      price.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    );
  }
  if (price >= 1) {
    return '$' + price.toFixed(2);
  }
  return '$' + price.toFixed(4);
};

const formatVolume = (vol: number): string => {
  if (vol >= 1e9) return `$${(vol / 1e9).toFixed(1)}B`;
  if (vol >= 1e6) return `$${(vol / 1e6).toFixed(1)}M`;
  return `$${vol.toLocaleString('en-US')}`;
};

const formatChange = (change: number): string => {
  const sign = change >= 0 ? '+' : '−';
  return `${sign}${Math.abs(change).toFixed(2)}%`;
};

const buildSparkPath = (points: number[]): string => {
  if (!points || points.length < 2) return 'M0 15 L112 15';
  // Downsample to ~28 points for crisp minimal sparkline
  const step = Math.max(1, Math.floor(points.length / 28));
  const sampled = points.filter((_, i) => i % step === 0 || i === points.length - 1);
  const min = Math.min(...sampled);
  const max = Math.max(...sampled);
  const range = max - min || 1;
  const width = 112;
  const height = 24;
  const padY = 3;

  return sampled
    .map((val, i) => {
      const x = (i / (sampled.length - 1)) * width;
      const y = padY + (1 - (val - min) / range) * height;
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
};

const FILTERS: MarketFilter[] = ['All', 'Spot', 'Perpetuals'];

const MarketsOverview: React.FC = () => {
  const [filter, setFilter] = useState<MarketFilter>('All');
  const [markets, setMarkets] = useState<LiveMarket[]>(INITIAL_MARKETS);
  const [isLive, setIsLive] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<string>('');
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    const fetchPrices = async () => {
      try {
        const res = await fetch(COINGECKO_URL);
        if (!res.ok) return;
        const data = await res.json();
        if (!active || !Array.isArray(data)) return;

        const byId = new Map<string, any>(data.map((coin: any) => [coin.id, coin]));

        const updated: LiveMarket[] = MARKET_CONFIG.map((cfg) => {
          const live = byId.get(cfg.id);
          if (!live) {
            return {
              id: cfg.id,
              symbol: cfg.symbol,
              name: cfg.name,
              type: cfg.type,
              spread: cfg.spread,
              price: cfg.fallbackPrice,
              change: cfg.fallbackChange,
              volume: cfg.fallbackVolume,
              spark: cfg.fallbackSpark,
            };
          }
          const sparkPoints =
            live.sparkline_in_7d?.price && live.sparkline_in_7d.price.length > 2
              ? live.sparkline_in_7d.price
              : cfg.fallbackSpark;

          return {
            id: cfg.id,
            symbol: cfg.symbol,
            name: cfg.name,
            type: cfg.type,
            spread: cfg.spread,
            price: typeof live.current_price === 'number' ? live.current_price : cfg.fallbackPrice,
            change:
              typeof live.price_change_percentage_24h === 'number'
                ? live.price_change_percentage_24h
                : cfg.fallbackChange,
            volume: typeof live.total_volume === 'number' ? live.total_volume : cfg.fallbackVolume,
            spark: sparkPoints,
          };
        });

        setMarkets(updated);
        setIsLive(true);
        const now = new Date();
        setUpdatedAt(
          now.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          })
        );
      } catch {
        // Keep clean fallback prices if network/rate-limit blocks CoinGecko
      }
    };

    fetchPrices();
    const interval = window.setInterval(fetchPrices, 60000);

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  const rows =
    filter === 'All' ? markets : markets.filter((m) => m.type === filter);

  return (
    <section
      id="markets"
      className="relative w-full bg-[#050505] py-28 md:py-36 px-5 md:px-10 font-editorial border-t border-white/[0.08]"
    >
      <div className="max-w-[1320px] mx-auto">
        {/* Header + Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/[0.12]">
          <div>
            <h2 className="font-editorial text-5xl sm:text-6xl md:text-7xl font-semibold text-white tracking-[-0.04em] leading-[0.95]">
              Active markets.
            </h2>
            <p className="text-[15px] text-white/50 mt-4 max-w-md leading-relaxed">
              Live prices and 7-day trends across major spot and perpetual pairs.
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`px-3.5 py-1.5 rounded-md text-[12.5px] transition-colors duration-150 cursor-pointer ${
                  filter === item
                    ? 'bg-white text-black font-medium'
                    : 'bg-white/[0.04] text-white/55 hover:text-white hover:bg-white/[0.08]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Column Labels */}
        <div className="hidden md:grid grid-cols-[1.5fr_1fr_0.8fr_0.8fr_0.7fr_130px_100px] items-center gap-4 py-3.5 border-b border-white/[0.08] text-[12px] text-white/40">
          <span>Pair</span>
          <span className="text-right">Price</span>
          <span className="text-right">24h Change</span>
          <span className="text-right">24h Volume</span>
          <span className="text-right">Spread</span>
          <span className="text-center">7d Trend</span>
          <span />
        </div>

        {/* Rows */}
        <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
          {rows.map((market) => {
            const positive = market.change >= 0;
            return (
              <div
                key={market.id}
                onClick={() => navigate('/user')}
                className="group py-5 grid grid-cols-[1fr_auto] md:grid-cols-[1.5fr_1fr_0.8fr_0.8fr_0.7fr_130px_100px] items-center gap-4 hover:bg-white/[0.02] transition-colors duration-150 cursor-pointer"
              >
                {/* Pair */}
                <div className="flex items-baseline gap-3">
                  <span className="text-[16px] font-medium text-white tracking-[-0.015em]">
                    {market.symbol}
                  </span>
                  <span className="text-[12.5px] text-white/40">{market.name}</span>
                </div>

                {/* Mobile Price + Change */}
                <div className="md:hidden text-right">
                  <div className="text-[15px] font-medium text-white tabular-nums">
                    {formatPrice(market.price)}
                  </div>
                  <div
                    className={`text-[12px] tabular-nums ${
                      positive ? 'text-white/80' : 'text-white/40'
                    }`}
                  >
                    {formatChange(market.change)}
                  </div>
                </div>

                {/* Desktop columns */}
                <span className="hidden md:block text-right text-[15px] font-medium text-white tabular-nums">
                  {formatPrice(market.price)}
                </span>
                <span
                  className={`hidden md:block text-right text-[14px] tabular-nums ${
                    positive ? 'text-white/85' : 'text-white/40'
                  }`}
                >
                  {formatChange(market.change)}
                </span>
                <span className="hidden md:block text-right text-[14px] text-white/55 tabular-nums">
                  {formatVolume(market.volume)}
                </span>
                <span className="hidden md:block text-right text-[14px] text-white/45 tabular-nums">
                  {market.spread}
                </span>

                {/* Real 7d Sparkline */}
                <div className="hidden md:flex justify-center">
                  <svg className="w-[104px] h-[30px]" viewBox="0 0 112 30" fill="none">
                    <path
                      d={buildSparkPath(market.spark)}
                      stroke={positive ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.35)'}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Action */}
                <div className="hidden md:flex justify-end">
                  <span className="text-[13px] text-white/45 group-hover:text-white transition-colors duration-150">
                    Trade →
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live status line */}
        <div className="pt-5 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-white/35">
          <span>
            {isLive
              ? `Live prices via CoinGecko · Updated ${updatedAt}`
              : 'Market snapshot · Auto-syncs live prices every 60s'}
          </span>
          <span>USD spot index</span>
        </div>
      </div>
    </section>
  );
};

export default MarketsOverview;
