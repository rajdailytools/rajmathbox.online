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
            {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#64708A]" />}
            {item.to && !isLast ? (
              <Link
                to={item.to}
                className="font-medium text-[#64708A] transition-colors hover:text-[#312E81] dark:text-slate-400 dark:hover:text-indigo-300"
              >
                {item.label}
              </Link>
            ) : (
              <span className="font-semibold text-[#18213B] dark:text-slate-200">{item.label}</span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
