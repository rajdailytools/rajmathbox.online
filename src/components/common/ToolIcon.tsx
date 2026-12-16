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

export const RajMathBoxLogo: React.FC<{ size?: 'sm' | 'md' }> = ({ size = 'sm' }) => {
  const boxSize = size === 'md' ? 'h-9 w-9' : 'h-8 w-8';
  const textSize = size === 'md' ? 'text-xl' : 'text-lg';
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        viewBox="0 0 36 36"
        className={`${boxSize} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="rmbLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#312E81" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="34" height="34" rx="9" fill="url(#rmbLogoGrad)" />
        <rect x="6" y="7" width="24" height="22" rx="4.5" fill="none" stroke="#F5B82E" strokeWidth="1.75" opacity="0.85" />
        <path
          d="M22 12H13L18.2 18L13 24H22"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="24.5" cy="12" r="1.6" fill="#F5B82E" />
      </svg>
      <span className={`font-display ${textSize} font-bold tracking-tight`}>
        <span className="text-[#18213B] dark:text-white">Raj</span>
        <span className="text-[#312E81] dark:text-indigo-400">MathBox</span>
      </span>
    </span>
  );
};
