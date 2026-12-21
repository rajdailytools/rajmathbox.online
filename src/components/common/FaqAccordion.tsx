import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaqItem } from '../../types/math';

export const FaqAccordion: React.FC<{ items: FaqItem[] }> = ({ items }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#E4E8F5] rounded-2xl border border-[#E4E8F5] bg-white shadow-[0_8px_24px_-12px_rgba(109,40,217,0.12)] dark:divide-slate-800 dark:border-[#2A3261] dark:bg-[#161A36]">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={idx}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F5F0FF]/60 dark:hover:bg-slate-800/40"
            >
              <span className="font-display text-sm font-bold text-[#172554] sm:text-base dark:text-slate-100">
                {item.question}
              </span>
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                  isOpen
                    ? 'bg-[#6D28D9] text-white'
                    : 'bg-[#F5F0FF] text-[#6D28D9] dark:bg-slate-800 dark:text-purple-300'
                }`}
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                />
              </span>
            </button>
            {isOpen && (
              <div className="px-5 pb-4 text-sm leading-relaxed text-[#5B6B8C] dark:text-slate-300">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
