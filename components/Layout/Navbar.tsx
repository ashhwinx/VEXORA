import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const navigate = useNavigate();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    const shouldHide = latest > previous && latest > 150;
    setHidden((prev) => (prev !== shouldHide ? shouldHide : prev));
  });

  const handleGoHome = () => {
    navigate('/');
    if (window.lenis) {
      window.lenis.scrollTo(0, { duration: 0.7 });
    } else {
      window.scrollTo(0, 0);
    }
  };

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: '-100%' },
      }}
      animate={hidden ? 'hidden' : 'visible'}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 w-full z-[100] font-editorial pointer-events-none will-change-transform"
    >
      <div className="w-full max-w-[1380px] mx-auto px-5 md:px-10 h-16 md:h-[76px] flex items-center justify-between">
        {/* LEFT: Standalone Transparent VX Geometric Mark + VEXORA */}
        <button
          type="button"
          onClick={handleGoHome}
          className="pointer-events-auto flex items-center gap-2.5 cursor-pointer group"
        >
          <svg
            width="30"
            height="19"
            viewBox="0 0 34 20"
            fill="none"
            className="text-white transition-opacity duration-200 group-hover:opacity-80"
            aria-label="VEXORA Home"
          >
            {/* V */}
            <path
              d="M2 2.5L9.5 17.5L17 2.5"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
            {/* X intersecting cleanly */}
            <path
              d="M19 2.5L32 17.5"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="square"
            />
            <path
              d="M32 2.5L19 17.5"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="square"
            />
          </svg>
        </button>

        {/* RIGHT: Standalone Clean Login Button */}
        <button
          type="button"
          onClick={() => navigate('/user')}
          className="pointer-events-auto flex items-center gap-2 px-5 py-2 bg-white hover:bg-white/90 text-black rounded-full transition-colors duration-150 cursor-pointer"
        >
          <span className="text-[12.5px] font-medium">Login</span>
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2.5 6H9.5" />
            <path d="M6.5 3L9.5 6L6.5 9" />
          </svg>
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
