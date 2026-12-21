import React from 'react';

export const MathHeroVisual: React.FC = () => {
  return (
    <div className="relative mx-auto flex w-full max-w-[500px] items-center justify-center select-none" aria-hidden="true">
      {/* Ambient pastel glow behind 3D composition */}
      <div className="absolute inset-6 rounded-full bg-gradient-to-tr from-[#6D28D9]/20 via-[#06B6D4]/20 to-[#F97316]/25 blur-3xl dark:from-[#6D28D9]/35 dark:via-[#2563EB]/25 dark:to-[#EC4899]/25" />

      <svg
        viewBox="0 0 460 320"
        className="relative z-10 h-auto w-full drop-shadow-[0_18px_32px_rgba(109,40,217,0.18)]"
        fill="none"
      >
        <defs>
          <linearGradient id="boardFrame" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FB923C" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
          <linearGradient id="calcBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="55%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1E3A8A" />
          </linearGradient>
          <linearGradient id="calcScreen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="100%" stopColor="#BAE6FD" />
          </linearGradient>
          <linearGradient id="bookPurple" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#5B21B6" />
          </linearGradient>
          <linearGradient id="bookOrange" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#F97316" />
          </linearGradient>
          <linearGradient id="capGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6D28D9" />
            <stop offset="100%" stopColor="#312E81" />
          </linearGradient>
          <linearGradient id="coneGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
          <radialGradient id="sphereGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="55%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#C2410C" />
          </radialGradient>
        </defs>

        {/* Ground soft ellipse shadow */}
        <ellipse cx="235" cy="285" rx="190" ry="20" fill="#6D28D9" opacity="0.14" />

        {/* Whiteboard with formulas */}
        <g transform="translate(230, 52) rotate(4)">
          <rect x="0" y="0" width="166" height="148" rx="18" fill="url(#boardFrame)" />
          <rect x="9" y="9" width="148" height="130" rx="12" fill="#FFFFFF" />
          <text x="26" y="46" fill="#172554" fontSize="18" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            a² + b² = c²
          </text>
          <text x="26" y="84" fill="#6D28D9" fontSize="17" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            ∫ f(x) dx
          </text>
          <text x="26" y="118" fill="#2563EB" fontSize="17" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            π = 3.1416
          </text>
          <rect x="108" y="-12" width="44" height="22" rx="8" fill="#EF4444" />
          <rect x="116" y="-8" width="28" height="12" rx="5" fill="#FCA5A5" opacity="0.6" />
        </g>

        {/* Floating Pi symbol */}
        <g className="rmb-float">
          <text x="54" y="92" fill="#2563EB" fontSize="64" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif" opacity="0.95">
            π
          </text>
        </g>

        {/* Floating + sign */}
        <g className="rmb-float-delay" transform="translate(114, 34)">
          <rect x="12" y="0" width="12" height="36" rx="5" fill="#F97316" />
          <rect x="0" y="12" width="36" height="12" rx="5" fill="#FBBF24" />
        </g>

        {/* Stacked Math Books (Left) */}
        <g transform="translate(16, 178)">
          {/* Bottom purple book */}
          <rect x="0" y="54" width="132" height="40" rx="10" fill="url(#bookPurple)" />
          <rect x="8" y="64" width="114" height="20" rx="6" fill="#A78BFA" opacity="0.35" />
          <text x="24" y="81" fill="#FFFFFF" fontSize="18" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            Math
          </text>
          {/* Middle orange book */}
          <rect x="12" y="20" width="118" height="36" rx="10" fill="url(#bookOrange)" transform="rotate(-3 65 38)" />
          <rect x="22" y="28" width="96" height="16" rx="5" fill="#FEF08A" opacity="0.55" transform="rotate(-3 65 38)" />
        </g>

        {/* Graduation Cap */}
        <g className="rmb-float-slow" transform="translate(118, 50) rotate(-14)">
          <polygon points="56,0 112,26 56,52 0,26" fill="url(#capGrad)" />
          <path d="M22,34 V56 C22,68 90,68 90,56 V34 L56,50 Z" fill="#4C1D95" />
          <line x1="94" y1="30" x2="104" y2="62" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="104" cy="64" r="5" fill="#F97316" />
        </g>

        {/* 3D Scientific Calculator (Center) */}
        <g transform="translate(132, 108) rotate(-8)">
          <rect x="0" y="0" width="118" height="162" rx="22" fill="url(#calcBody)" />
          <rect x="6" y="6" width="106" height="150" rx="18" stroke="#93C5FD" strokeWidth="2" opacity="0.55" />
          {/* Display */}
          <rect x="14" y="18" width="90" height="38" rx="9" fill="url(#calcScreen)" />
          <text
            x="94"
            y="45"
            textAnchor="end"
            fill="#172554"
            fontSize="20"
            fontWeight="800"
            fontFamily="JetBrains Mono, monospace"
          >
            123456
          </text>
          {/* Button Grid */}
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2].map((col) => {
              const bx = 14 + col * 31;
              const by = 68 + row * 21;
              const fill =
                col === 2 && row < 3
                  ? '#F97316'
                  : row === 3 && col === 2
                  ? '#10B981'
                  : row === 0
                  ? '#8B5CF6'
                  : '#EC4899';
              return <rect key={`${row}-${col}`} x={bx} y={by} width="26" height="16" rx="5" fill={fill} />;
            })
          )}
        </g>

        {/* 3D Operator Blocks (+, −, ×, ÷) */}
        <g transform="translate(248, 178)">
          {/* + Block */}
          <g transform="translate(0, 0) rotate(-6)">
            <rect width="46" height="46" rx="12" fill="#FBBF24" />
            <rect x="18" y="10" width="10" height="26" rx="4" fill="#FFFFFF" />
            <rect x="10" y="18" width="26" height="10" rx="4" fill="#FFFFFF" />
          </g>
          {/* − Block */}
          <g transform="translate(52, 4) rotate(8)">
            <rect width="46" height="46" rx="12" fill="#EC4899" />
            <rect x="11" y="18" width="24" height="10" rx="4" fill="#FFFFFF" />
          </g>
          {/* × Block */}
          <g transform="translate(6, 52) rotate(5)">
            <rect width="46" height="46" rx="12" fill="#10B981" />
            <path d="M14 14L32 32M32 14L14 32" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
          </g>
          {/* ÷ Block */}
          <g transform="translate(56, 56) rotate(-5)">
            <rect width="46" height="46" rx="12" fill="#2563EB" />
            <rect x="11" y="19" width="24" height="8" rx="4" fill="#FFFFFF" />
            <circle cx="23" cy="11" r="4" fill="#FFFFFF" />
            <circle cx="23" cy="35" r="4" fill="#FFFFFF" />
          </g>
        </g>

        {/* Geometry Cone + Sphere */}
        <g transform="translate(342, 166)">
          <polygon points="46,8 88,96 4,96" fill="url(#coneGrad)" />
          <ellipse cx="46" cy="96" rx="42" ry="12" fill="#0369A1" opacity="0.8" />
          <circle cx="88" cy="92" r="21" fill="url(#sphereGrad)" />
          <circle cx="82" cy="85" r="5" fill="#FFFFFF" opacity="0.55" />
        </g>

        {/* Drafting Compass */}
        <g className="rmb-float" transform="translate(390, 96) rotate(12)">
          <circle cx="14" cy="10" r="8" fill="#6D28D9" />
          <line x1="12" y1="16" x2="-10" y2="86" stroke="#2563EB" strokeWidth="6" strokeLinecap="round" />
          <line x1="16" y1="16" x2="36" y2="86" stroke="#4F46E5" strokeWidth="6" strokeLinecap="round" />
          <path d="M-2 54 Q14 68 28 54" stroke="#F59E0B" strokeWidth="3.5" fill="none" />
        </g>
      </svg>
    </div>
  );
};

export const AbacusBannerIllustration: React.FC = () => (
  <svg viewBox="0 0 180 130" className="h-28 w-36 shrink-0 drop-shadow-lg sm:h-32 sm:w-44" aria-hidden="true">
    <rect x="20" y="16" width="140" height="94" rx="14" fill="none" stroke="#38BDF8" strokeWidth="10" />
    <rect x="14" y="102" width="152" height="14" rx="7" fill="#6366F1" />
    {[34, 56, 78].map((y, row) => (
      <g key={y}>
        <line x1="25" y1={y} x2="155" y2={y} stroke="#E0E7FF" strokeWidth="4" />
        {[46, 66, 86, 114, 134].map((x, idx) => (
          <ellipse
            key={x}
            cx={x}
            cy={y}
            rx="9"
            ry="11"
            fill={
              row === 0
                ? idx < 3
                  ? '#FACC15'
                  : '#F97316'
                : row === 1
                ? idx < 2
                  ? '#F97316'
                  : '#EC4899'
                : idx < 4
                ? '#34D399'
                : '#38BDF8'
            }
          />
        ))}
      </g>
    ))}
  </svg>
);

export const GeometryBannerIllustration: React.FC = () => (
  <svg viewBox="0 0 180 130" className="h-28 w-36 shrink-0 drop-shadow-lg sm:h-32 sm:w-44" aria-hidden="true">
    <rect x="16" y="88" width="108" height="22" rx="6" fill="#2563EB" />
    <rect x="22" y="72" width="96" height="18" rx="5" fill="#FDE047" />
    <polygon points="68,12 114,76 22,76" fill="#3B82F6" />
    <polygon points="68,12 114,76 68,80" fill="#1D4ED8" opacity="0.55" />
    <circle cx="134" cy="24" r="9" fill="#6D28D9" />
    <line x1="131" y1="30" x2="108" y2="106" stroke="#312E81" strokeWidth="6" strokeLinecap="round" />
    <line x1="137" y1="30" x2="160" y2="106" stroke="#4F46E5" strokeWidth="6" strokeLinecap="round" />
    <rect x="122" y="86" width="38" height="20" rx="6" fill="#EC4899" transform="rotate(-14 141 96)" />
  </svg>
);
