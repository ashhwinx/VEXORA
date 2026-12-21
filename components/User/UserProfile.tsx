import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface TokenOption {
  symbol: string;
  name: string;
  balance: number;
  usdValue: string;
}

const TOKENS: TokenOption[] = [
  { symbol: 'BTC', name: 'Bitcoin', balance: 0.42, usdValue: '$26,977.18' },
  { symbol: 'ETH', name: 'Ethereum', balance: 4.18, usdValue: '$14,288.07' },
  { symbol: 'SOL', name: 'Solana', balance: 48.5, usdValue: '$6,918.52' },
  { symbol: 'USDC', name: 'USD Coin', balance: 8402.0, usdValue: '$8,402.00' },
];

const RECENT_ACTIVITY = [
  { type: 'Sent', asset: 'ETH', amount: '−0.50 ETH', time: '2 min ago', status: 'Confirmed' },
  { type: 'Received', asset: 'BTC', amount: '+0.08 BTC', time: '4 hrs ago', status: 'Confirmed' },
  { type: 'Swapped', asset: 'USDC', amount: '+2,400 USDC', time: 'Yesterday', status: 'Confirmed' },
];

const WALLET_ADDRESS = '0x71A2F94C8E01B2D391E489B2';
const SHORT_ADDRESS = '0x71A2...89B2';

const QR_PATTERN = Array.from({ length: 49 }, (_, i) => {
  const row = Math.floor(i / 7);
  const col = i % 7;
  // Clean corner finder squares + deterministic inner dots
  if ((row < 2 && col < 2) || (row < 2 && col > 4) || (row > 4 && col < 2)) return true;
  return ((i * 19 + row * 7 + 5) % 5) < 3;
});

const UserProfile: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'send' | 'receive'>('send');
  const [selectedSymbol, setSelectedSymbol] = useState<string>('ETH');
  const [amount, setAmount] = useState<string>('');
  const [recipient, setRecipient] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const selectedToken = TOKENS.find((t) => t.symbol === selectedSymbol) ?? TOKENS[0];
  const qrCells = useMemo(() => QR_PATTERN, []);

  const handleCopy = () => {
    navigator.clipboard?.writeText(WALLET_ADDRESS);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !recipient.trim()) return;
    setSubmitted(true);
    window.setTimeout(() => {
      setSubmitted(false);
      setAmount('');
      setRecipient('');
    }, 2600);
  };

  return (
    <section className="min-h-screen w-full bg-[#050505] pt-28 md:pt-32 pb-24 px-5 md:px-10 font-editorial">
      <div className="max-w-[1160px] mx-auto">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 pb-10 border-b border-white/[0.1] mb-10">
          <div>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="text-[13px] text-white/45 hover:text-white transition-colors mb-3 inline-block cursor-pointer"
            >
              ← Back to Vexora
            </button>
            <h1 className="text-3xl md:text-4xl font-semibold text-white tracking-[-0.03em]">
              Portfolio
            </h1>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/[0.12] bg-[#0a0a0a] hover:border-white/30 transition-colors cursor-pointer"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            <span className="text-[13px] text-white/80 tabular-nums">{SHORT_ADDRESS}</span>
            <span className="text-[12px] text-white/40">{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        {/* Main 12-Col Minimal Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* LEFT: Balance, Assets & Activity */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            {/* Total Balance */}
            <div>
              <div className="text-[13px] text-white/45">Total balance</div>
              <div className="text-4xl md:text-5xl font-semibold text-white tracking-[-0.035em] tabular-nums mt-2">
                $56,585.77
              </div>
              <div className="text-[13px] text-white/45 mt-2 tabular-nums">
                +2.14% over the last 24 hours
              </div>
            </div>

            {/* Holdings */}
            <div>
              <div className="text-[12.5px] text-white/40 pb-3 border-b border-white/[0.08]">
                Holdings
              </div>
              <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
                {TOKENS.map((token) => {
                  const isSelected = token.symbol === selectedSymbol;
                  return (
                    <button
                      key={token.symbol}
                      type="button"
                      onClick={() => setSelectedSymbol(token.symbol)}
                      className={`w-full py-4 flex items-center justify-between text-left transition-colors cursor-pointer ${
                        isSelected ? 'bg-white/[0.03] px-2 -mx-2 rounded-md' : 'hover:bg-white/[0.02]'
                      }`}
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-[15px] font-medium text-white">{token.symbol}</span>
                        <span className="text-[12.5px] text-white/40">{token.name}</span>
                      </div>
                      <div className="text-right tabular-nums">
                        <div className="text-[14.5px] font-medium text-white">{token.usdValue}</div>
                        <div className="text-[12px] text-white/40">
                          {token.balance} {token.symbol}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <div className="text-[12.5px] text-white/40 pb-3 border-b border-white/[0.08]">
                Recent activity
              </div>
              <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
                {RECENT_ACTIVITY.map((tx, i) => (
                  <div key={i} className="py-3.5 flex items-center justify-between text-[13.5px]">
                    <div>
                      <span className="text-white/90 font-medium">
                        {tx.type} {tx.asset}
                      </span>
                      <span className="text-white/35 ml-2.5 text-[12px]">{tx.time}</span>
                    </div>
                    <span className="text-white/75 tabular-nums">{tx.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Clean Transfer Panel */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.1] bg-[#0a0a0a] overflow-hidden">
              {/* Tabs */}
              <div className="grid grid-cols-2 border-b border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setActiveTab('send')}
                  className={`py-4 text-[14px] font-medium transition-colors cursor-pointer relative ${
                    activeTab === 'send' ? 'text-white' : 'text-white/40 hover:text-white/75'
                  }`}
                >
                  Send
                  {activeTab === 'send' && (
                    <span className="absolute bottom-0 inset-x-0 h-[1.5px] bg-white" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('receive')}
                  className={`py-4 text-[14px] font-medium transition-colors cursor-pointer relative ${
                    activeTab === 'receive' ? 'text-white' : 'text-white/40 hover:text-white/75'
                  }`}
                >
                  Receive
                  {activeTab === 'receive' && (
                    <span className="absolute bottom-0 inset-x-0 h-[1.5px] bg-white" />
                  )}
                </button>
              </div>

              {/* Body */}
              <div className="p-7 sm:p-10">
                {activeTab === 'send' ? (
                  <form onSubmit={handleSend} className="space-y-8">
                    {/* Asset Pills */}
                    <div>
                      <label className="block text-[12.5px] text-white/40 mb-3">Asset</label>
                      <div className="grid grid-cols-4 gap-2">
                        {TOKENS.map((token) => (
                          <button
                            key={token.symbol}
                            type="button"
                            onClick={() => setSelectedSymbol(token.symbol)}
                            className={`py-2.5 rounded-lg border text-[13px] font-medium transition-colors cursor-pointer ${
                              selectedSymbol === token.symbol
                                ? 'bg-white text-black border-white'
                                : 'bg-transparent border-white/[0.1] text-white/60 hover:border-white/25 hover:text-white'
                            }`}
                          >
                            {token.symbol}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Amount */}
                    <div>
                      <div className="flex items-center justify-between text-[12.5px] mb-2">
                        <label htmlFor="tx-amount" className="text-white/40">
                          Amount
                        </label>
                        <span className="text-white/45 tabular-nums">
                          Available: {selectedToken.balance} {selectedToken.symbol}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-3 border-b border-white/[0.12] focus-within:border-white transition-colors pb-3">
                        <input
                          id="tx-amount"
                          type="text"
                          inputMode="decimal"
                          value={amount}
                          onChange={(e) => {
                            const next = e.target.value;
                            if (next === '' || /^\d*\.?\d*$/.test(next)) {
                              setAmount(next);
                            }
                          }}
                          placeholder="0.00"
                          className="w-full bg-transparent text-4xl sm:text-5xl font-semibold text-white placeholder:text-white/20 outline-none tabular-nums"
                        />
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            aria-label="Decrease amount"
                            onClick={() => {
                              const current = parseFloat(amount) || 0;
                              const step = selectedToken.symbol === 'USDC' ? 100 : selectedToken.symbol === 'BTC' ? 0.05 : selectedToken.symbol === 'SOL' ? 5 : 0.25;
                              const next = Math.max(0, Number((current - step).toFixed(4)));
                              setAmount(next === 0 ? '' : String(next));
                            }}
                            className="w-8 h-8 rounded-full border border-white/[0.12] text-white/65 hover:text-white hover:border-white/35 transition-colors flex items-center justify-center cursor-pointer"
                          >
                            <span className="block w-2.5 h-px bg-current" />
                          </button>
                          <button
                            type="button"
                            aria-label="Increase amount"
                            onClick={() => {
                              const current = parseFloat(amount) || 0;
                              const step = selectedToken.symbol === 'USDC' ? 100 : selectedToken.symbol === 'BTC' ? 0.05 : selectedToken.symbol === 'SOL' ? 5 : 0.25;
                              const next = Math.min(selectedToken.balance, Number((current + step).toFixed(4)));
                              setAmount(String(next));
                            }}
                            className="w-8 h-8 rounded-full border border-white/[0.12] text-white/65 hover:text-white hover:border-white/35 transition-colors flex items-center justify-center cursor-pointer relative"
                          >
                            <span className="block w-2.5 h-px bg-current" />
                            <span className="absolute block w-px h-2.5 bg-current" />
                          </button>
                          <span className="text-[15px] font-medium text-white/45 pl-1">
                            {selectedToken.symbol}
                          </span>
                        </div>
                      </div>

                      {/* Clean Quick-Amount Presets */}
                      <div className="grid grid-cols-4 gap-2 mt-3">
                        {[
                          { label: '25%', factor: 0.25 },
                          { label: '50%', factor: 0.5 },
                          { label: '75%', factor: 0.75 },
                          { label: 'Max', factor: 1 },
                        ].map((preset) => (
                          <button
                            key={preset.label}
                            type="button"
                            onClick={() =>
                              setAmount(
                                String(Number((selectedToken.balance * preset.factor).toFixed(4)))
                              )
                            }
                            className="py-1.5 rounded-md border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.08] hover:border-white/20 text-[12px] text-white/55 hover:text-white transition-colors tabular-nums cursor-pointer"
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Recipient */}
                    <div>
                      <label htmlFor="tx-recipient" className="block text-[12.5px] text-white/40 mb-2.5">
                        Recipient address
                      </label>
                      <input
                        id="tx-recipient"
                        type="text"
                        value={recipient}
                        onChange={(e) => setRecipient(e.target.value)}
                        placeholder="0x..."
                        className="w-full bg-transparent border border-white/[0.12] focus:border-white/50 rounded-lg px-4 py-3.5 text-[14px] text-white placeholder:text-white/25 outline-none transition-colors tabular-nums"
                      />
                    </div>

                    {/* Submit */}
                    {submitted ? (
                      <div className="w-full py-3.5 rounded-lg border border-white/20 bg-white/[0.06] text-center text-[14px] text-white">
                        Transfer queued for confirmation.
                      </div>
                    ) : (
                      <button
                        type="submit"
                        className="w-full py-3.5 rounded-lg bg-white hover:bg-white/90 text-black text-[14px] font-medium transition-colors cursor-pointer"
                      >
                        Send {selectedToken.symbol}
                      </button>
                    )}

                    <p className="text-[12px] text-white/35 text-center">
                      Preview interface — no real funds are moved.
                    </p>
                  </form>
                ) : (
                  <div className="flex flex-col items-center text-center py-6 gap-7">
                    <div className="bg-white p-4 rounded-xl">
                      <div className="w-40 h-40 grid grid-cols-7 grid-rows-7 gap-1">
                        {qrCells.map((filled, i) => (
                          <span
                            key={i}
                            className={`rounded-[2px] ${filled ? 'bg-[#050505]' : 'bg-white'}`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="w-full max-w-md space-y-3">
                      <div className="text-[12.5px] text-white/40">Your deposit address</div>
                      <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-lg border border-white/[0.1] bg-[#050505]">
                        <span className="text-[13px] text-white/85 tabular-nums truncate">
                          {WALLET_ADDRESS}
                        </span>
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="text-[12.5px] font-medium text-white/70 hover:text-white shrink-0 cursor-pointer"
                        >
                          {copied ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                    </div>

                    <p className="text-[12.5px] text-white/40 max-w-sm leading-relaxed">
                      Send only BTC, ETH, SOL, or USDC on supported networks to this address.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserProfile;
