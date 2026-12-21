import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark } from 'lucide-react';
import { MathToolMeta } from '../../types/math';
import { useAppContext } from '../../context/AppContext';
import { CircularOrb } from './CircularOrb';

interface ToolCardProps {
  tool: MathToolMeta;
  variant?: 'default' | 'circular' | 'pill';
  querySuffix?: string;
}

export const ToolCard: React.FC<ToolCardProps> = ({
  tool,
  variant = 'default',
  querySuffix = '',
}) => {
  const { isBookmarked, toggleBookmark } = useAppContext();
  const saved = isBookmarked(tool.slug);
  const targetHref = `/tools/${tool.slug}${querySuffix}`;

  if (variant === 'pill') {
    return (
      <Link
        to={targetHref}
        className="rmb-pill-card group flex min-w-[210px] items-center justify-between gap-3 rounded-full px-3 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6D28D9]/40 hover:shadow-[0_12px_26px_-10px_rgba(109,40,217,0.28)]"
      >
        <div className="flex min-w-0 items-center gap-3">
          <CircularOrb
            gradient={tool.orbGradient}
            shadow={tool.orbShadow}
            iconName={tool.iconName}
            size="sm"
          />
          <span className="truncate font-display text-sm font-bold text-[#172554] dark:text-white">
            {tool.name}
          </span>
        </div>
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#FDE047] to-[#F59E0B] text-[#172554] shadow-sm transition-transform duration-200 group-hover:translate-x-0.5"
        >
          <ArrowRight className="h-4 w-4 stroke-[2.5]" />
        </span>
      </Link>
    );
  }

  if (variant === 'circular') {
    return (
      <div className="group flex flex-col items-center rounded-3xl border border-transparent px-3 py-4 text-center transition-all duration-200 hover:border-[#E4E8F5] hover:bg-white hover:shadow-[0_12px_30px_-12px_rgba(109,40,217,0.18)] dark:hover:border-[#2A3261] dark:hover:bg-[#161A36]">
        <div className="relative">
          <Link to={targetHref} aria-label={`Open ${tool.name}`}>
            <CircularOrb
              gradient={tool.orbGradient}
              shadow={tool.orbShadow}
              iconName={tool.iconName}
              size="lg"
            />
          </Link>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleBookmark(tool.slug);
            }}
            aria-label={saved ? `Remove ${tool.name} from saved` : `Save ${tool.name}`}
            className={`absolute -right-1 -top-1 z-20 flex h-8 w-8 items-center justify-center rounded-full border shadow-sm transition-colors ${
              saved
                ? 'border-[#F97316] bg-[#FFF7ED] text-[#F97316]'
                : 'border-[#E4E8F5] bg-white/95 text-[#64748B] hover:text-[#6D28D9] dark:border-slate-700 dark:bg-[#1A1F40] dark:text-slate-300'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-[#F97316]' : ''}`} />
          </button>
        </div>

        <Link to={targetHref} className="mt-3.5 flex flex-1 flex-col items-center">
          <h3 className="font-display text-sm font-extrabold leading-snug text-[#172554] group-hover:text-[#6D28D9] sm:text-[15px] dark:text-white dark:group-hover:text-purple-300">
            {tool.name}
          </h3>
          <p className="mt-1 line-clamp-2 max-w-[210px] text-xs leading-relaxed text-[#5B6B8C] dark:text-slate-400">
            {tool.description}
          </p>
          <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#6D28D9] transition-colors group-hover:text-[#F97316] dark:text-purple-300">
            <span>Open Tool</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>
      </div>
    );
  }

  return (
    <div className="rmb-card group flex flex-col p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6D28D9]/35 hover:shadow-[0_14px_30px_-12px_rgba(109,40,217,0.2)]">
      <div className="flex items-start justify-between gap-3">
        <CircularOrb
          gradient={tool.orbGradient}
          shadow={tool.orbShadow}
          iconName={tool.iconName}
          size="md"
        />
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-[#6D28D9] dark:text-purple-300">
            {tool.categoryLabel}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleBookmark(tool.slug);
            }}
            aria-label={saved ? `Remove ${tool.name} from saved` : `Save ${tool.name}`}
            className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
              saved
                ? 'border-[#F97316] bg-[#FFF7ED] text-[#F97316]'
                : 'border-[#E4E8F5] text-[#5B6B8C] hover:border-[#6D28D9] hover:text-[#6D28D9] dark:border-slate-700 dark:text-slate-400'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-[#F97316]' : ''}`} />
          </button>
        </div>
      </div>

      <Link to={targetHref} className="mt-4 flex flex-1 flex-col">
        <h3 className="font-display text-base font-extrabold text-[#172554] transition-colors group-hover:text-[#6D28D9] dark:text-white dark:group-hover:text-purple-300">
          {tool.name}
        </h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[#5B6B8C] dark:text-slate-400">
          {tool.description}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-[#E4E8F5] pt-3.5 dark:border-slate-800">
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6D28D9] transition-colors group-hover:text-[#F97316] dark:text-purple-300">
            <span>Open Tool</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </span>
          <span className="text-[11px] font-semibold tracking-wider text-[#5B6B8C] dark:text-slate-500">
            FREE
          </span>
        </div>
      </Link>
    </div>
  );
};
