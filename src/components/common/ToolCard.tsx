import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark } from 'lucide-react';
import { MathToolMeta } from '../../types/math';
import { useAppContext } from '../../context/AppContext';
import { ToolIcon } from './ToolIcon';

export const ToolCard: React.FC<{ tool: MathToolMeta }> = ({ tool }) => {
  const { isBookmarked, toggleBookmark } = useAppContext();
  const saved = isBookmarked(tool.slug);

  return (
    <div className="rmb-card group flex flex-col justify-between p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/45 dark:hover:border-blue-500/45">
      <div>
        {/* Top Row: Icon + Category Label + Bookmark */}
        <div className="flex items-start justify-between gap-3">
          <Link
            to={`/tools/${tool.slug}`}
            aria-label={tool.name}
            className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#312E81]/[0.08] text-[#312E81] transition-colors group-hover:bg-[#312E81] group-hover:text-white dark:bg-indigo-500/15 dark:text-indigo-300 dark:group-hover:bg-[#2563EB] dark:group-hover:text-white"
          >
            <ToolIcon name={tool.iconName} className="h-5 w-5" />
          </Link>

          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-[#2563EB] dark:text-blue-400">
              {tool.categoryLabel}
            </span>
            <button
              type="button"
              onClick={() => toggleBookmark(tool.slug)}
              aria-label={saved ? `Remove ${tool.name} from bookmarks` : `Bookmark ${tool.name}`}
              title={saved ? 'Saved to bookmarks' : 'Save bookmark'}
              className="rounded-lg p-1.5 text-[#64708A] transition-colors hover:bg-[#F5F7FF] hover:text-[#312E81] dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-300"
            >
              <Bookmark
                className={`h-4 w-4 ${saved ? 'fill-[#F5B82E] text-[#F5B82E]' : ''}`}
              />
            </button>
          </div>
        </div>

        {/* Title & Description */}
        <Link to={`/tools/${tool.slug}`} className="mt-4 block">
          <h3 className="font-display text-lg font-bold leading-snug text-[#18213B] transition-colors group-hover:text-[#312E81] dark:text-white dark:group-hover:text-indigo-300">
            {tool.name}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#64708A] dark:text-slate-400">
            {tool.description}
          </p>
        </Link>
      </div>

      {/* Footer Divider & Open Tool CTA */}
      <div className="mt-5 flex items-center justify-between border-t border-[#DFE5F2] pt-3.5 dark:border-slate-800">
        <Link
          to={`/tools/${tool.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#312E81] transition-colors hover:text-[#2563EB] dark:text-indigo-300 dark:hover:text-blue-400"
        >
          <span>Open Tool</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
        </Link>
        <span className="text-[11px] font-semibold tracking-wider text-[#64708A] uppercase dark:text-slate-500">
          100% FREE
        </span>
      </div>
    </div>
  );
};
