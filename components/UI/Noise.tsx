import React from 'react';

// Lightweight static tiled SVG grain (avoids live full-screen feTurbulence repaint lag)
const NOISE_DATA_URL =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const Noise: React.FC = () => {
  return (
    <div
      className="fixed inset-0 z-[50] pointer-events-none opacity-[0.03]"
      style={{
        backgroundImage: NOISE_DATA_URL,
        backgroundRepeat: 'repeat',
        backgroundSize: '200px 200px',
        transform: 'translateZ(0)',
      }}
    />
  );
};

export default Noise;