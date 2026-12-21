import React from 'react';
import { ToolIcon } from './ToolIcon';

interface CircularOrbProps {
  gradient: string;
  shadow: string;
  iconName: string;
  symbol?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  active?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { box: 'h-12 w-12', icon: 'h-5 w-5', text: 'text-base' },
  md: { box: 'h-16 w-16', icon: 'h-7 w-7', text: 'text-lg' },
  lg: { box: 'h-24 w-24 sm:h-[108px] sm:w-[108px]', icon: 'h-10 w-10 sm:h-11 sm:w-11', text: 'text-2xl sm:text-3xl' },
  xl: { box: 'h-28 w-28 sm:h-32 sm:w-32', icon: 'h-11 w-11 sm:h-12 sm:w-12', text: 'text-3xl sm:text-4xl' },
};

export const CircularOrb: React.FC<CircularOrbProps> = ({
  gradient,
  shadow,
  iconName,
  symbol,
  size = 'lg',
  active = false,
  className = '',
}) => {
  const s = SIZE_MAP[size];
  return (
    <div
      style={
        {
          background: gradient,
          '--orb-shadow': shadow,
        } as React.CSSProperties
      }
      className={`rmb-orb-gloss flex ${s.box} shrink-0 items-center justify-center rounded-full text-white transition-transform duration-300 ${
        active ? 'scale-110 ring-4 ring-white/80 dark:ring-purple-300/40' : 'hover:scale-105'
      } ${className}`}
    >
      <div className="relative z-10 flex flex-col items-center justify-center drop-shadow-[0_3px_4px_rgba(0,0,0,0.28)]">
        {symbol ? (
          <span className={`font-display ${s.text} font-extrabold leading-none tracking-tight`}>
            {symbol}
          </span>
        ) : (
          <ToolIcon name={iconName} className={s.icon} />
        )}
      </div>
    </div>
  );
};
