import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export const Breadcrumbs: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={idx}>
            {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#7C8AA8]" />}
            {item.to && !isLast ? (
              <Link
                to={item.to}
                className="font-medium text-[#5B6B8C] transition-colors hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-purple-300"
              >
                {item.label}
              </Link>
            ) : (
              <span className="font-bold text-[#172554] dark:text-slate-100">{item.label}</span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
