import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CircularCarouselProps<T> {
  items: T[];
  keyExtractor: (item: T) => string;
  renderItem: (item: T, isCenter: boolean) => React.ReactNode;
  ariaLabel: string;
  autoScrollIntervalMs?: number;
  showDots?: boolean;
  className?: string;
}

export function CircularCarousel<T>({
  items,
  keyExtractor,
  renderItem,
  ariaLabel,
  autoScrollIntervalMs = 3400,
  showDots = true,
  className = '',
}: CircularCarouselProps<T>) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const dragScrollLeft = useRef(0);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
  }, []);

  const updateActiveIndex = useCallback(() => {
    const el = scrollRef.current;
    if (!el || items.length === 0) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Infinity;
    Array.from(el.children).forEach((child, idx) => {
      const htmlChild = child as HTMLElement;
      const childCenter = htmlChild.offsetLeft + htmlChild.offsetWidth / 2;
      const dist = Math.abs(childCenter - center);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  }, [items.length]);

  const scrollToIndex = useCallback(
    (idx: number) => {
      const el = scrollRef.current;
      if (!el || !el.children.length) return;
      const clamped = ((idx % items.length) + items.length) % items.length;
      const child = el.children[clamped] as HTMLElement | undefined;
      if (!child) return;
      const targetLeft = child.offsetLeft - (el.clientWidth - child.offsetWidth) / 2;
      el.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: reducedMotionRef.current ? 'auto' : 'smooth',
      });
      setActiveIndex(clamped);
    },
    [items.length]
  );

  const stepBy = useCallback(
    (delta: number) => {
      const el = scrollRef.current;
      if (!el) return;
      const stepPx = Math.max(180, Math.round(el.clientWidth * 0.55));
      if (delta > 0 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 16) {
        el.scrollTo({ left: 0, behavior: reducedMotionRef.current ? 'auto' : 'smooth' });
        setActiveIndex(0);
      } else if (delta < 0 && el.scrollLeft <= 12) {
        el.scrollTo({
          left: Math.max(0, el.scrollWidth - el.clientWidth),
          behavior: reducedMotionRef.current ? 'auto' : 'smooth',
        });
        setActiveIndex(items.length - 1);
      } else {
        el.scrollBy({
          left: delta * stepPx,
          behavior: reducedMotionRef.current ? 'auto' : 'smooth',
        });
      }
    },
    [items.length]
  );

  useEffect(() => {
    if (paused || isDragging || reducedMotionRef.current || items.length <= 2) return;
    const id = window.setInterval(() => {
      const el = scrollRef.current;
      if (!el) return;
      if (el.scrollWidth <= el.clientWidth + 8) return;
      const itemWidth = (el.children[0] as HTMLElement | undefined)?.offsetWidth ?? 150;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 16) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
        setActiveIndex(0);
      } else {
        el.scrollBy({ left: itemWidth + 18, behavior: 'smooth' });
      }
    }, autoScrollIntervalMs);
    return () => window.clearInterval(id);
  }, [paused, isDragging, autoScrollIntervalMs, items.length]);

  const handlePointerDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    setIsDragging(true);
    dragStartX.current = e.pageX - el.offsetLeft;
    dragScrollLeft.current = el.scrollLeft;
  };

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !scrollRef.current) return;
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - dragStartX.current) * 1.2;
    scrollRef.current.scrollLeft = dragScrollLeft.current - walk;
  };

  const stopDragging = () => {
    setIsDragging(false);
  };

  const dotCount = Math.min(items.length, 5);
  const activeDot = items.length > 0 ? Math.min(dotCount - 1, Math.floor((activeIndex / Math.max(1, items.length - 1)) * dotCount)) : 0;

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        stopDragging();
      }}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => {
        window.setTimeout(() => setPaused(false), 1800);
      }}
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      <div className="relative flex items-center">
        {/* Left Arrow */}
        <button
          type="button"
          onClick={() => stepBy(-1)}
          aria-label={`Scroll ${ariaLabel} left`}
          className="absolute -left-2 z-20 hidden h-10 w-10 items-center justify-center rounded-full border border-[#E4E8F5] bg-white/95 text-[#6D28D9] shadow-md backdrop-blur transition-all hover:scale-105 hover:border-[#6D28D9]/40 sm:flex dark:border-slate-700 dark:bg-[#1A1F40] dark:text-purple-300"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Track */}
        <div
          ref={scrollRef}
          onScroll={updateActiveIndex}
          onMouseDown={handlePointerDown}
          onMouseMove={handlePointerMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          className={`no-scrollbar flex w-full snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-2 py-5 sm:gap-5 sm:px-10 ${
            isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
          }`}
        >
          {items.map((item, idx) => (
            <div key={keyExtractor(item)} className="shrink-0 snap-center">
              {renderItem(item, idx === activeIndex)}
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          type="button"
          onClick={() => stepBy(1)}
          aria-label={`Scroll ${ariaLabel} right`}
          className="absolute -right-2 z-20 hidden h-10 w-10 items-center justify-center rounded-full border border-[#E4E8F5] bg-white/95 text-[#6D28D9] shadow-md backdrop-blur transition-all hover:scale-105 hover:border-[#6D28D9]/40 sm:flex dark:border-slate-700 dark:bg-[#1A1F40] dark:text-purple-300"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Pagination Dots */}
      {showDots && dotCount > 1 && (
        <div className="mt-1 flex items-center justify-center gap-2" role="tablist" aria-label="Carousel pagination">
          {Array.from({ length: dotCount }).map((_, dIdx) => {
            const targetIdx = Math.round((dIdx / (dotCount - 1)) * (items.length - 1));
            const isActive = dIdx === activeDot;
            return (
              <button
                key={dIdx}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to slide ${dIdx + 1}`}
                onClick={() => scrollToIndex(targetIdx)}
                className={`h-2.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? 'w-6 bg-gradient-to-r from-[#6D28D9] to-[#EC4899]'
                    : 'w-2.5 bg-[#CBD5E1] hover:bg-[#94A3B8] dark:bg-slate-700'
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
