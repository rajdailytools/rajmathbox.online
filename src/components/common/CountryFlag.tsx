import React from 'react';
import { CountrySlug } from '../../types/math';

export const CountryFlag: React.FC<{ slug: CountrySlug; className?: string }> = ({
  slug,
  className = 'h-7 w-10',
}) => {
  const base = `${className} rounded-[6px] overflow-hidden shadow-sm ring-1 ring-black/10 shrink-0`;

  switch (slug) {
    case 'india':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="8" fill="#FF9933" />
          <rect y="8" width="36" height="8" fill="#FFFFFF" />
          <rect y="16" width="36" height="8" fill="#138808" />
          <circle cx="18" cy="12" r="3" fill="none" stroke="#000080" strokeWidth="1" />
          <circle cx="18" cy="12" r="0.8" fill="#000080" />
        </svg>
      );
    case 'usa':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="24" fill="#FFFFFF" />
          {[0, 4, 8, 12, 16, 20].map((y) => (
            <rect key={y} y={y} width="36" height="2.2" fill="#B22234" />
          ))}
          <rect width="15" height="12.5" fill="#3C3B6E" />
          {[3, 7.5, 12].map((cx) =>
            [3, 6.5, 10].map((cy) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.8" fill="#FFFFFF" />
            ))
          )}
        </svg>
      );
    case 'uk':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="24" fill="#012169" />
          <path d="M0,0 L36,24 M36,0 L0,24" stroke="#FFFFFF" strokeWidth="4.5" />
          <path d="M0,0 L36,24 M36,0 L0,24" stroke="#C8102E" strokeWidth="2" />
          <path d="M18,0 V24 M0,12 H36" stroke="#FFFFFF" strokeWidth="6.5" />
          <path d="M18,0 V24 M0,12 H36" stroke="#C8102E" strokeWidth="3.6" />
        </svg>
      );
    case 'canada':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="9" height="24" fill="#FF0000" />
          <rect x="9" width="18" height="24" fill="#FFFFFF" />
          <rect x="27" width="9" height="24" fill="#FF0000" />
          <path
            d="M18 5.5l1.2 3.1 2.4-1.2-1 3.4 2.4 1.1-1.3 1.4.5 1.9-3.1-.4-.3 3.2h-1.6l-.3-3.2-3.1.4.5-1.9-1.3-1.4 2.4-1.1-1-3.4 2.4 1.2z"
            fill="#FF0000"
          />
        </svg>
      );
    case 'australia':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="24" fill="#00008B" />
          <rect width="17" height="12" fill="#012169" />
          <path d="M0,0 L17,12 M17,0 L0,12" stroke="#FFFFFF" strokeWidth="2.4" />
          <path d="M0,0 L17,12 M17,0 L0,12" stroke="#C8102E" strokeWidth="1.1" />
          <path d="M8.5,0 V12 M0,6 H17" stroke="#FFFFFF" strokeWidth="3.2" />
          <path d="M8.5,0 V12 M0,6 H17" stroke="#C8102E" strokeWidth="1.7" />
          <circle cx="8.5" cy="17.5" r="2" fill="#FFFFFF" />
          <circle cx="26" cy="6" r="1.2" fill="#FFFFFF" />
          <circle cx="30" cy="10" r="1.2" fill="#FFFFFF" />
          <circle cx="26" cy="16" r="1.4" fill="#FFFFFF" />
          <circle cx="23" cy="11" r="1.1" fill="#FFFFFF" />
          <circle cx="29" cy="14" r="0.9" fill="#FFFFFF" />
        </svg>
      );
    case 'germany':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="8" fill="#111111" />
          <rect y="8" width="36" height="8" fill="#DD0000" />
          <rect y="16" width="36" height="8" fill="#FFCE00" />
        </svg>
      );
    case 'france':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="12" height="24" fill="#002395" />
          <rect x="12" width="12" height="24" fill="#FFFFFF" />
          <rect x="24" width="12" height="24" fill="#ED2939" />
        </svg>
      );
    case 'uae':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect x="9" width="27" height="8" fill="#00732F" />
          <rect x="9" y="8" width="27" height="8" fill="#FFFFFF" />
          <rect x="9" y="16" width="27" height="8" fill="#111111" />
          <rect width="9" height="24" fill="#FF0000" />
        </svg>
      );
    case 'singapore':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="12" fill="#EF3340" />
          <rect y="12" width="36" height="12" fill="#FFFFFF" />
          <circle cx="9" cy="6" r="4.1" fill="#FFFFFF" />
          <circle cx="10.5" cy="6" r="3.5" fill="#EF3340" />
          {[
            [12.5, 3.8],
            [14.5, 5.2],
            [13.8, 7.6],
            [11.3, 7.6],
            [10.6, 5.2],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="0.65" fill="#FFFFFF" />
          ))}
        </svg>
      );
    case 'japan':
      return (
        <svg viewBox="0 0 36 24" className={base} aria-hidden="true">
          <rect width="36" height="24" fill="#FFFFFF" />
          <circle cx="18" cy="12" r="6.5" fill="#BC002D" />
        </svg>
      );
    default:
      return null;
  }
};
