import React from 'react';
import { Link } from 'react-router-dom';

const PRODUCT_LINKS = [
  { label: 'Architecture', href: '#features' },
  { label: 'Infrastructure', href: '#protocol' },
  { label: 'Activity', href: '#updates' },
  { label: 'Markets', href: '#markets' },
  { label: 'Fees', href: '#fees' },
];

const PLATFORM_LINKS = [
  { label: 'Trade', to: '/user' },
  { label: 'Portfolio', to: '/user' },
  { label: 'API Access', href: '#fees' },
  { label: 'Security', href: '#protocol' },
];

const SOCIAL_LINKS = [
  { label: 'X / Twitter', href: 'https://x.com' },
  { label: 'GitHub', href: 'https://github.com' },
  { label: 'Discord', href: 'https://discord.com' },
  { label: 'Telegram', href: 'https://t.me' },
];

const handleHashClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  if (!href.startsWith('#')) return;
  const target = document.querySelector(href);
  if (!target) return;
  e.preventDefault();
  if (window.lenis) {
    window.lenis.scrollTo(target as HTMLElement, { offset: -20, duration: 0.9 });
  } else {
    target.scrollIntoView({ behavior: 'smooth' });
  }
};

const FooterLinks: React.FC = () => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-7 sm:gap-10 md:gap-14">
      {/* Product */}
      <div>
        <h4 className="text-[12.5px] font-medium text-white/40 mb-4">Product</h4>
        <ul className="space-y-3">
          {PRODUCT_LINKS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                onClick={(e) => handleHashClick(e, item.href)}
                className="text-[14.5px] text-white/75 hover:text-white transition-colors duration-150"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Platform */}
      <div>
        <h4 className="text-[12.5px] font-medium text-white/40 mb-4">Platform</h4>
        <ul className="space-y-3">
          {PLATFORM_LINKS.map((item) => (
            <li key={item.label}>
              {'to' in item && item.to ? (
                <Link
                  to={item.to}
                  className="text-[14.5px] text-white/75 hover:text-white transition-colors duration-150"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  href={item.href!}
                  onClick={(e) => handleHashClick(e, item.href!)}
                  className="text-[14.5px] text-white/75 hover:text-white transition-colors duration-150"
                >
                  {item.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Connect */}
      <div>
        <h4 className="text-[12.5px] font-medium text-white/40 mb-4">Connect</h4>
        <ul className="space-y-3">
          {SOCIAL_LINKS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="text-[14.5px] text-white/75 hover:text-white transition-colors duration-150"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FooterLinks;
