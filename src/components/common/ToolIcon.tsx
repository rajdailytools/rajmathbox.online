import React from 'react';
import {
  BarChart3,
  Box,
  Calculator,
  Compass,
  Divide,
  Equal,
  FunctionSquare,
  GitMerge,
  Hash,
  Landmark,
  Layers,
  Network,
  Percent,
  Scale,
  Shapes,
  ShieldCheck,
  Sigma,
  Sparkles,
  Square,
  TrendingUp,
} from 'lucide-react';

export const ToolIcon: React.FC<{ name: string; className?: string }> = ({ name, className = 'h-5 w-5' }) => {
  switch (name) {
    case 'Percent':
      return <Percent className={className} />;
    case 'Divide':
      return <Divide className={className} />;
    case 'Calculator':
      return <Calculator className={className} />;
    case 'BarChart3':
      return <BarChart3 className={className} />;
    case 'Sigma':
      return <Sigma className={className} />;
    case 'Equal':
      return <Equal className={className} />;
    case 'FunctionSquare':
      return <FunctionSquare className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'Layers':
      return <Layers className={className} />;
    case 'GitMerge':
      return <GitMerge className={className} />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} />;
    case 'Network':
      return <Network className={className} />;
    case 'Scale':
      return <Scale className={className} />;
    case 'TrendingUp':
      return <TrendingUp className={className} />;
    case 'Landmark':
      return <Landmark className={className} />;
    case 'Square':
      return <Square className={className} />;
    case 'Box':
      return <Box className={className} />;
    case 'Compass':
      return <Compass className={className} />;
    case 'Hash':
      return <Hash className={className} />;
    case 'Shapes':
      return <Shapes className={className} />;
    default:
      return <Calculator className={className} />;
  }
};

export const RajMathBoxLogo: React.FC<{
  size?: 'sm' | 'md';
  showSubtitle?: boolean;
}> = ({ size = 'sm', showSubtitle = false }) => {
  const boxSize = size === 'md' ? 'h-11 w-11' : 'h-9 w-9 sm:h-10 sm:w-10';
  const textSize = size === 'md' ? 'text-2xl' : 'text-[1.25rem] sm:text-[1.5rem]';

  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap shrink-0">
      <svg
        viewBox="0 0 44 44"
        className={`${boxSize} shrink-0 drop-shadow-[0_4px_10px_rgba(109,40,217,0.28)]`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="rmbCalcBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="50%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>
          <linearGradient id="rmbCalcGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#F97316" />
          </linearGradient>
        </defs>
        {/* Subtle side decorative math accents */}
        <circle cx="8" cy="14" r="4" fill="#F97316" opacity="0.88" />
        <circle cx="37" cy="12" r="3.5" fill="#06B6D4" opacity="0.9" />
        <rect x="6" y="30" width="8" height="8" rx="2.5" fill="#EC4899" transform="rotate(-12 10 34)" />
        {/* Main 3D calculator body */}
        <g transform="rotate(-6 22 22)">
          <rect x="10" y="5" width="24" height="34" rx="6" fill="url(#rmbCalcBody)" />
          <rect x="13" y="8" width="18" height="8" rx="2.5" fill="#E0F2FE" />
          <rect x="13.5" y="19" width="4.8" height="4.2" rx="1.2" fill="url(#rmbCalcGold)" />
          <rect x="19.6" y="19" width="4.8" height="4.2" rx="1.2" fill="#EC4899" />
          <rect x="25.7" y="19" width="4.8" height="4.2" rx="1.2" fill="#34D399" />
          <rect x="13.5" y="25" width="4.8" height="4.2" rx="1.2" fill="#A78BFA" />
          <rect x="19.6" y="25" width="4.8" height="4.2" rx="1.2" fill="#FDE047" />
          <rect x="25.7" y="25" width="4.8" height="4.2" rx="1.2" fill="#FB923C" />
          <rect x="13.5" y="31" width="10.9" height="4.2" rx="1.2" fill="#38BDF8" />
          <rect x="25.7" y="31" width="4.8" height="4.2" rx="1.2" fill="#F97316" />
        </g>
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-display ${textSize} font-extrabold tracking-tight`}>
          <span className="text-[#6D28D9] dark:text-purple-300">Raj</span>
          <span className="text-[#4F46E5] dark:text-indigo-300">Math</span>
          <span className="bg-gradient-to-r from-[#F97316] to-[#FB923C] bg-clip-text text-transparent">
            Box
          </span>
        </span>
        {showSubtitle && (
          <span className="mt-0.5 text-[8.5px] font-bold tracking-[0.11em] text-[#5B6B8C] sm:text-[9.5px] dark:text-slate-400">
            ALL-IN-ONE MATH TOOLS PLATFORM
          </span>
        )}
      </span>
    </span>
  );
};
