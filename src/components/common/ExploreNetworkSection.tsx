import React from 'react';
import {
  Activity,
  ArrowUpRight,
  Briefcase,
  Building2,
  Calculator,
  CloudSun,
  Code2,
  Cpu,
  FileText,
  Gauge,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Home,
  Languages,
  Music,
  Package,
  PawPrint,
  Plane,
  Printer,
  Share2,
  Shirt,
  Sprout,
  Sun,
  TrendingUp,
  Users,
  Video,
  Youtube,
} from 'lucide-react';
import {
  PARENT_NETWORK_URL,
  RAJTOOLBOX_NETWORK_SITES,
} from '../../data/networkCatalog';

const NetworkIcon: React.FC<{ name: string; className?: string }> = ({
  name,
  className = 'h-5 w-5',
}) => {
  switch (name) {
    case 'Code2':
      return <Code2 className={className} />;
    case 'FileText':
      return <FileText className={className} />;
    case 'Users':
      return <Users className={className} />;
    case 'GraduationCap':
      return <GraduationCap className={className} />;
    case 'Briefcase':
      return <Briefcase className={className} />;
    case 'Building2':
      return <Building2 className={className} />;
    case 'Activity':
      return <Activity className={className} />;
    case 'Gauge':
      return <Gauge className={className} />;
    case 'Package':
      return <Package className={className} />;
    case 'Share2':
      return <Share2 className={className} />;
    case 'Video':
      return <Video className={className} />;
    case 'Music':
      return <Music className={className} />;
    case 'Youtube':
      return <Youtube className={className} />;
    case 'Sun':
      return <Sun className={className} />;
    case 'Plane':
      return <Plane className={className} />;
    case 'CloudSun':
      return <CloudSun className={className} />;
    case 'Sprout':
      return <Sprout className={className} />;
    case 'TrendingUp':
      return <TrendingUp className={className} />;
    case 'Cpu':
      return <Cpu className={className} />;
    case 'Shirt':
      return <Shirt className={className} />;
    case 'Home':
      return <Home className={className} />;
    case 'PawPrint':
      return <PawPrint className={className} />;
    case 'Printer':
      return <Printer className={className} />;
    case 'Languages':
      return <Languages className={className} />;
    case 'Calculator':
      return <Calculator className={className} />;
    case 'HeartHandshake':
      return <HeartHandshake className={className} />;
    default:
      return <Globe2 className={className} />;
  }
};

export const ExploreNetworkSection: React.FC<{ id?: string; className?: string }> = ({
  id = 'rajtoolbox-network',
  className = '',
}) => {
  return (
    <section id={id} className={`scroll-mt-24 ${className}`}>
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#6D28D9] dark:text-purple-300">
            <Globe2 className="h-4 w-4 text-[#2563EB]" />
            <span>RajToolBox Network</span>
          </p>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-[#172554] sm:text-3xl dark:text-white">
            Explore the RajToolBox Network
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#5B6B8C] dark:text-slate-400">
            Discover all 26 specialized platforms inside the RajToolBox Network built for learning, productivity, business, and everyday digital tasks.
          </p>
        </div>

        <a
          href={PARENT_NETWORK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#E4E8F5] bg-white px-4 py-2 text-xs font-bold text-[#6D28D9] shadow-sm transition-colors hover:border-[#6D28D9]/45 hover:bg-[#F5F0FF] sm:text-sm dark:border-[#2A3261] dark:bg-[#161A36] dark:text-purple-300"
        >
          <span>Visit RajToolBox.com</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {RAJTOOLBOX_NETWORK_SITES.map((site) => {
          const content = (
            <>
              <div className="flex items-start justify-between gap-3">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${site.colorClass} text-white shadow-sm`}
                >
                  <NetworkIcon name={site.iconName} className="h-5 w-5" />
                </span>
                {site.url ? (
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7C8AA8] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#6D28D9] dark:group-hover:text-purple-300" />
                ) : (
                  <span className="text-[11px] font-semibold text-[#5B6B8C] dark:text-slate-400">
                    Pending URL
                  </span>
                )}
              </div>

              <h3 className="mt-3 font-display text-sm font-extrabold text-[#172554] transition-colors group-hover:text-[#6D28D9] sm:text-[15px] dark:text-white dark:group-hover:text-purple-300">
                {site.name}
                {site.isCurrent && (
                  <span className="ml-2 text-[11px] font-semibold text-[#F97316]">
                    (Current)
                  </span>
                )}
              </h3>
              <p className="mt-1 flex-1 text-xs leading-relaxed text-[#5B6B8C] dark:text-slate-400">
                {site.description}
              </p>
            </>
          );

          if (!site.url) {
            return (
              <div
                key={site.id}
                className="rmb-card flex flex-col p-4 opacity-85"
                aria-label={`${site.name} — verified URL pending`}
              >
                {content}
              </div>
            );
          }

          return (
            <a
              key={site.id}
              href={site.url}
              target={site.isCurrent ? undefined : '_blank'}
              rel={site.isCurrent ? undefined : 'noopener noreferrer'}
              className="rmb-card group flex flex-col p-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#6D28D9]/45 hover:shadow-[0_12px_26px_-10px_rgba(109,40,217,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9]"
            >
              {content}
            </a>
          );
        })}
      </div>
    </section>
  );
};
