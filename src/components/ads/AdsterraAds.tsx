import React, { useEffect, useMemo, useRef, useState } from 'react';

export type AdsterraBannerId =
  | '160x300_1'
  | '160x600_1'
  | '300x250_1'
  | '320x50_1'
  | '468x60_1';

interface BannerConfig {
  placementId: AdsterraBannerId;
  key: string;
  width: number;
  height: number;
  scriptUrl: string;
}

export const ADSTERRA_BANNERS: Record<AdsterraBannerId, BannerConfig> = {
  '160x300_1': {
    placementId: '160x300_1',
    key: 'ce7e774b7d857124a0f9bde7dd4ef57d',
    width: 160,
    height: 300,
    scriptUrl: 'https://bauval.org/22/ce7e774b7d857124a0f9bde7dd4ef57d',
  },
  '160x600_1': {
    placementId: '160x600_1',
    key: 'bf09b00f6a5123bb90ec543b9d34c52f',
    width: 160,
    height: 600,
    scriptUrl: 'https://bauval.org/22/bf09b00f6a5123bb90ec543b9d34c52f',
  },
  '300x250_1': {
    placementId: '300x250_1',
    key: '61d5a8b65f29dd1dd8021e030c89cfbf',
    width: 300,
    height: 250,
    scriptUrl: 'https://bauval.org/22/61d5a8b65f29dd1dd8021e030c89cfbf',
  },
  '320x50_1': {
    placementId: '320x50_1',
    key: 'f49c9c32308d3baa4ff7b15da9a41520',
    width: 320,
    height: 50,
    scriptUrl: 'https://bauval.org/22/f49c9c32308d3baa4ff7b15da9a41520',
  },
  '468x60_1': {
    placementId: '468x60_1',
    key: 'c56bffc4161855953e37cf8254ccba57',
    width: 468,
    height: 60,
    scriptUrl: 'https://bauval.org/22/c56bffc4161855953e37cf8254ccba57',
  },
};

export const NATIVE_BANNER_CONFIG = {
  placementId: 'NativeBanner_1',
  containerId: 'container-3c92a841153d27163599ca8fb93fbe5d',
  scriptUrl: 'https://bauval.org/21/3c92a841153d27163599ca8fb93fbe5d',
} as const;

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia(query);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    setMatches(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

interface AdsterraBannerProps {
  placementId: AdsterraBannerId;
  className?: string;
}

/**
 * Renders an isolated Adsterra banner inside its own sandboxed iframe document so
 * global `atOptions` objects across multiple placements never overwrite each other
 * and React re-renders never duplicate script injections.
 */
export const AdsterraBanner: React.FC<AdsterraBannerProps> = React.memo(
  ({ placementId, className = '' }) => {
    const cfg = ADSTERRA_BANNERS[placementId];

    const srcDoc = useMemo(() => {
      return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      html, body { margin: 0; padding: 0; overflow: hidden; background: transparent; display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '${cfg.key}',
        'format' : 'iframe',
        'height' : ${cfg.height},
        'width' : ${cfg.width},
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="${cfg.scriptUrl}"></script>
  </body>
</html>`;
    }, [cfg.key, cfg.height, cfg.width, cfg.scriptUrl]);

    return (
      <div
        data-ad-placement={cfg.placementId}
        className={`flex flex-col items-center justify-center ${className}`}
      >
        <span className="mb-1.5 text-[10px] font-medium uppercase tracking-widest text-[#64708A]/70 dark:text-slate-500">
          Advertisement
        </span>
        <div
          className="flex max-w-full items-center justify-center overflow-hidden rounded-xl border border-[#DFE5F2]/70 bg-white/60 dark:border-slate-800/80 dark:bg-[#131A2F]/50"
          style={{ width: cfg.width, height: cfg.height, maxWidth: '100%' }}
        >
          <iframe
            title={`Advertisement ${cfg.placementId}`}
            srcDoc={srcDoc}
            width={cfg.width}
            height={cfg.height}
            scrolling="no"
            frameBorder={0}
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
            style={{ border: 0, width: cfg.width, height: cfg.height, maxWidth: '100%' }}
          />
        </div>
      </div>
    );
  }
);

AdsterraBanner.displayName = 'AdsterraBanner';

/**
 * Renders the unique Adsterra Native Banner container once per placement and
 * injects the script cleanly without creating duplicate scripts or containers.
 */
export const AdsterraNativeBanner: React.FC<{ className?: string }> = React.memo(
  ({ className = '' }) => {
    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      const container = document.getElementById(NATIVE_BANNER_CONFIG.containerId);
      if (!container) return;

      // Remove any stale native script before appending to ensure zero duplicates across SPA transitions
      const existingScripts = document.querySelectorAll(
        `script[data-adsterra-native="${NATIVE_BANNER_CONFIG.placementId}"]`
      );
      existingScripts.forEach((s) => s.remove());

      const script = document.createElement('script');
      script.async = true;
      script.setAttribute('fetchpriority', 'high');
      script.setAttribute('data-cfasync', 'false');
      script.setAttribute('data-adsterra-native', NATIVE_BANNER_CONFIG.placementId);
      script.src = NATIVE_BANNER_CONFIG.scriptUrl;
      wrapperRef.current?.appendChild(script);

      return () => {
        script.remove();
        if (container) {
          container.innerHTML = '';
        }
      };
    }, []);

    return (
      <div
        ref={wrapperRef}
        data-ad-placement={NATIVE_BANNER_CONFIG.placementId}
        className={`rounded-2xl border border-[#DFE5F2] bg-white/80 p-4 sm:p-5 dark:border-slate-800 dark:bg-[#131A2F]/70 ${className}`}
      >
        <p className="mb-2 text-[10px] font-medium uppercase tracking-widest text-[#64708A]/75 dark:text-slate-500">
          Sponsored Recommendations
        </p>
        <div id={NATIVE_BANNER_CONFIG.containerId} className="min-h-[90px] w-full" />
      </div>
    );
  }
);

AdsterraNativeBanner.displayName = 'AdsterraNativeBanner';

/**
 * Loads only the banner size appropriate for the active viewport width so hidden
 * formats never load unnecessary scripts or cause mobile horizontal overflow.
 */
export const ResponsiveBannerSlot: React.FC<{
  desktopPlacement: '468x60_1' | '300x250_1';
  mobilePlacement?: '320x50_1';
  className?: string;
}> = ({ desktopPlacement, mobilePlacement = '320x50_1', className = '' }) => {
  const isTabletOrDesktop = useMediaQuery('(min-width: 768px)');
  const isMobile = useMediaQuery('(max-width: 767px)');

  if (isTabletOrDesktop) {
    return <AdsterraBanner placementId={desktopPlacement} className={className} />;
  }
  if (isMobile && mobilePlacement) {
    return <AdsterraBanner placementId={mobilePlacement} className={className} />;
  }
  return null;
};

/**
 * Optional desktop sidebar ad rail (>= 1280px only). Never mounts on mobile or tablet.
 */
export const DesktopSidebarAdSlot: React.FC<{
  placementId: '160x300_1' | '160x600_1';
  className?: string;
}> = ({ placementId, className = '' }) => {
  const isWideDesktop = useMediaQuery('(min-width: 1280px)');
  if (!isWideDesktop) return null;
  return <AdsterraBanner placementId={placementId} className={className} />;
};
