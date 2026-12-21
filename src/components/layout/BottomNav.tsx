import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bookmark, Globe2, Home, LayoutGrid, Wrench } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

const NAV_ITEMS = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Tools', to: '/tools', icon: Wrench },
  { label: 'Categories', to: '/categories', icon: LayoutGrid },
  { label: 'Countries', to: '/countries', icon: Globe2 },
  { label: 'Saved', to: '/saved', icon: Bookmark },
];

export const BottomNav: React.FC = () => {
  const { pathname } = useLocation();
  const { bookmarks } = useAppContext();

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    if (to === '/countries') return pathname.startsWith('/countries') || pathname.startsWith('/country/');
    return pathname.startsWith(to);
  };

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-2.5 left-2.5 right-2.5 z-40 mx-auto max-w-md md:hidden"
    >
      <div className="flex items-center justify-between rounded-[2rem] border border-white/25 bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4C1D95] p-1.5 shadow-[0_14px_30px_-8px_rgba(76,29,149,0.7),inset_0_1px_1px_rgba(255,255,255,0.35)]">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-1 flex-col items-center justify-center rounded-[1.5rem] py-2 text-[11px] font-bold transition-all duration-200 ${
                active
                  ? 'rmb-btn-orange text-white shadow-[0_6px_18px_-2px_rgba(249,115,22,0.75)]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              <span className="relative">
                <Icon className="h-[19px] w-[19px]" />
                {item.to === '/saved' && bookmarks.length > 0 && !active && (
                  <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#F97316] px-1 text-[9px] font-bold text-white">
                    {bookmarks.length}
                  </span>
                )}
              </span>
              <span className="mt-0.5 leading-none">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
