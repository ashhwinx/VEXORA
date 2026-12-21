import React, { useState, useEffect } from 'react';
import FooterLinks from './FooterLinks';

const SignatureFooter: React.FC = () => {
  const [time, setTime] = useState('');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeString =
        now.getUTCHours().toString().padStart(2, '0') +
        ':' +
        now.getUTCMinutes().toString().padStart(2, '0') +
        ' UTC';
      setTime((prev) => (prev !== timeString ? timeString : prev));
    };
    const interval = window.setInterval(updateTime, 15000);
    updateTime();
    return () => window.clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="fixed bottom-0 left-0 w-full h-[100svh] md:h-[90vh] bg-[#050505] z-0 flex flex-col justify-between font-editorial border-t border-white/[0.08] overflow-hidden">
      {/* Top Content Area */}
      <div className="w-full max-w-[1320px] mx-auto px-5 md:px-10 pt-12 sm:pt-16 md:pt-24 flex-1 flex flex-col justify-between min-h-0">
        {/* Newsletter + Links Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-start">
          {/* Left: Brand Note & Working Newsletter */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="text-[18px] font-semibold tracking-[-0.02em] text-white">
                VEXORA
              </div>
              <p className="text-[14.5px] leading-relaxed text-white/45 mt-3 max-w-sm">
                Low-latency trading infrastructure with deterministic settlement and institutional custody.
              </p>
            </div>

            {subscribed ? (
              <div className="pt-2 text-[14px] text-white/85">
                Subscribed. We will send protocol updates to your inbox.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="pt-1 max-w-sm">
                <label
                  htmlFor="vexora-newsletter"
                  className="block text-[12.5px] text-white/40 mb-2.5"
                >
                  Stay updated
                </label>
                <div className="flex items-center border-b border-white/20 focus-within:border-white transition-colors duration-200 pb-2.5 gap-3">
                  <input
                    id="vexora-newsletter"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full bg-transparent text-[15px] text-white placeholder:text-white/30 outline-none"
                  />
                  <button
                    type="submit"
                    className="text-[13px] font-medium text-white/75 hover:text-white transition-colors shrink-0 cursor-pointer"
                  >
                    Join →
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Clean Navigation Columns */}
          <div className="lg:col-span-7 lg:pl-16">
            <FooterLinks />
          </div>
        </div>

        {/* Metadata Bar */}
        <div className="pt-6 sm:pt-10 pb-4 sm:pb-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 text-[12px] sm:text-[12.5px] text-white/40">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
            <span>© 2026 Vexora. All rights reserved.</span>
            <span className="tabular-nums">{time}</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#protocol" className="hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#fees" className="hover:text-white transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>

      {/* Minimal Oversized VEXORA Wordmark (Fully visible on mobile & desktop) */}
      <div className="w-full flex justify-center pointer-events-none select-none leading-[0.95] md:leading-[0.86] pb-3 sm:pb-4 md:pb-0 md:-mb-[0.6vw] px-3 shrink-0">
        <span className="font-editorial font-semibold text-[15vw] sm:text-[16.5vw] md:text-[17vw] tracking-[-0.045em] text-white/[0.09] whitespace-nowrap">
          VEXORA
        </span>
      </div>
    </footer>
  );
};

export default SignatureFooter;
