import React from 'react';
import {
  Cpu,
  Terminal,
  Code2,
  Database,
  Globe,
  Layers,
} from 'lucide-react';
import {
  ENGINE_CATEGORIES,
  EngineCategory,
  SoftwareEngine,
} from '../data/hostingData';

interface SoftwareGridSectionProps {
  engines: SoftwareEngine[];
  selectedCategory: EngineCategory;
  onSelectCategory: (category: EngineCategory) => void;
}

function renderEngineArtworkIcon(id: number, accentColor: string) {
  switch (id) {
    case 277: // Bun
      return (
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center font-mono font-extrabold text-sm shadow-inner border border-white/15 shrink-0"
            style={{ backgroundColor: `${accentColor}22`, color: accentColor }}
          >
            🥟
          </div>
          <div className="text-left min-w-0">
            <div className="font-display font-extrabold text-sm sm:text-base tracking-tight text-white leading-none truncate">
              Bun
            </div>
            <div className="font-mono text-[10px] text-pink-300/90 mt-1 truncate">
              FAST JS RUNTIME
            </div>
          </div>
        </div>
      );
    case 278: // golang generic
      return (
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center font-mono font-black text-xs border border-sky-400/30 shrink-0"
            style={{ backgroundColor: `${accentColor}22`, color: accentColor }}
          >
            GO
          </div>
          <div className="text-left min-w-0">
            <div className="font-display font-extrabold text-sm sm:text-base tracking-tight text-white leading-none truncate">
              Go-Lang
            </div>
            <div className="font-mono text-[10px] text-sky-300/90 mt-1 truncate">
              COMPILER EGG
            </div>
          </div>
        </div>
      );
    case 279: // node.js generic
      return (
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center font-mono font-extrabold text-xs border border-emerald-400/30 shrink-0"
            style={{ backgroundColor: `${accentColor}22`, color: accentColor }}
          >
            JS
          </div>
          <div className="text-left min-w-0">
            <div className="font-display font-extrabold text-sm sm:text-base tracking-tight text-white leading-none truncate">
              node.js
            </div>
            <div className="font-mono text-[10px] text-emerald-300/90 mt-1 truncate">
              GIT AUTO-INSTALL
            </div>
          </div>
        </div>
      );
    case 280: // Generic Java
      return (
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center font-mono font-extrabold text-xs border border-orange-400/30 shrink-0"
            style={{ backgroundColor: `${accentColor}22`, color: accentColor }}
          >
            JVM
          </div>
          <div className="text-left min-w-0">
            <div className="font-display font-extrabold text-sm sm:text-base tracking-tight text-white leading-none truncate">
              Java
            </div>
            <div className="font-mono text-[10px] text-orange-300/90 mt-1 truncate">
              OPENJDK 21
            </div>
          </div>
        </div>
      );
    case 281: // rust generic
      return (
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center font-mono font-extrabold text-xs border border-amber-500/30 shrink-0"
            style={{ backgroundColor: `${accentColor}22`, color: accentColor }}
          >
            RS
          </div>
          <div className="text-left min-w-0">
            <div className="font-display font-extrabold text-sm sm:text-base tracking-tight text-white leading-none truncate">
              RUST
            </div>
            <div className="font-mono text-[10px] text-orange-300/90 mt-1 truncate">
              CARGO BUILD
            </div>
          </div>
        </div>
      );
    case 282: // python generic
      return (
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center font-mono font-extrabold text-xs border border-yellow-400/30 shrink-0"
            style={{ backgroundColor: `${accentColor}22`, color: accentColor }}
          >
            PY
          </div>
          <div className="text-left min-w-0">
            <div className="font-display font-extrabold text-sm sm:text-base tracking-tight text-white leading-none truncate">
              python™
            </div>
            <div className="font-mono text-[10px] text-yellow-300/90 mt-1 truncate">
              PYTHON 3.11
            </div>
          </div>
        </div>
      );
    case 336: // WebHost Egg
      return (
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center border border-purple-400/30 shrink-0"
            style={{ backgroundColor: `${accentColor}22`, color: accentColor }}
          >
            <Globe className="w-4 h-4" />
          </div>
          <div className="text-left min-w-0">
            <div className="font-display font-extrabold text-sm sm:text-base tracking-tight text-white leading-none truncate">
              WebHost
            </div>
            <div className="font-mono text-[10px] text-purple-300/90 mt-1 truncate">
              NGINX + PHP
            </div>
          </div>
        </div>
      );
    case 357: // Chrome Nodejs
      return (
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center border border-blue-400/30 shrink-0"
            style={{ backgroundColor: `${accentColor}22`, color: accentColor }}
          >
            <Code2 className="w-4 h-4" />
          </div>
          <div className="text-left min-w-0">
            <div className="font-display font-extrabold text-sm sm:text-base tracking-tight text-white leading-none truncate">
              Puppeteer
            </div>
            <div className="font-mono text-[10px] text-blue-300/90 mt-1 truncate">
              CHROME NODE
            </div>
          </div>
        </div>
      );
    case 362: // Database Auto Backup
      return (
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center border border-teal-400/30 shrink-0"
            style={{ backgroundColor: `${accentColor}22`, color: accentColor }}
          >
            <Database className="w-4 h-4" />
          </div>
          <div className="text-left min-w-0">
            <div className="font-display font-extrabold text-sm sm:text-base tracking-tight text-white leading-none truncate">
              Database
            </div>
            <div className="font-mono text-[10px] text-teal-300/90 mt-1 truncate">
              AUTO BACKUP
            </div>
          </div>
        </div>
      );
    case 363: // Debian
    default:
      return (
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center border border-rose-400/30 shrink-0"
            style={{ backgroundColor: `${accentColor}22`, color: accentColor }}
          >
            <Terminal className="w-4 h-4" />
          </div>
          <div className="text-left min-w-0">
            <div className="font-display font-extrabold text-sm sm:text-base tracking-tight text-white leading-none truncate">
              Debian 12
            </div>
            <div className="font-mono text-[10px] text-rose-300/90 mt-1 truncate">
              LINUX OS
            </div>
          </div>
        </div>
      );
  }
}

export const SoftwareGridSection: React.FC<SoftwareGridSectionProps> = ({
  engines,
  selectedCategory,
  onSelectCategory,
}) => {
  // Choose symmetrical column count based on item count so there are never trailing orphan cards
  const gridColsClass =
    engines.length === 10
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5'
      : engines.length === 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : 'grid-cols-1 sm:grid-cols-2';

  return (
    <section
      id="pilih-software"
      className="py-14 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#262F45]/60 scroll-mt-16"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        <div className="flex items-start gap-3.5 max-w-xl">
          <div className="w-11 h-11 rounded-xl bg-[#161B2B] border border-[#262F45] flex items-center justify-center text-[#3B82F6] shrink-0 mt-0.5 shadow-inner">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight">
              Select Specific Software
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Daftar bahasa pemrograman dan runtime (Egg) yang didukung pada setiap paket hosting.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs (Single Line) */}
        <div
          role="tablist"
          aria-label="Filter kategori software engine"
          className="flex items-center gap-1 bg-[#111522] p-1.5 rounded-xl border border-[#262F45] overflow-x-auto shrink-0"
        >
          {ENGINE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#7C3AED] text-white shadow-sm shadow-purple-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-[#161B2B]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Symmetrical Unclickable Showcase Card Grid (2x5 on desktop for 10 items) */}
      <div className={`grid ${gridColsClass} gap-4 items-stretch`}>
        {engines.map((engine) => (
          <div
            key={engine.id}
            data-testid={`software-card-${engine.id}`}
            className="h-full rounded-xl bg-[#161B2B] border border-[#262F45] flex flex-col justify-between overflow-hidden select-none"
          >
            <div>
              {/* Stylized Dark Banner Header (Uniform Height) */}
              <div
                className={`relative h-20 w-full bg-gradient-to-br ${engine.bannerBg} border-b border-[#262F45]/80 px-4 flex items-center justify-between gap-2 overflow-hidden`}
              >
                <div
                  aria-hidden="true"
                  className="absolute right-2 bottom-1 opacity-10 pointer-events-none"
                >
                  <Layers className="w-14 h-14 text-white" />
                </div>

                {renderEngineArtworkIcon(engine.id, engine.accentColor)}
              </div>

              {/* Card Body: Uniform Title & Fixed-Height Description */}
              <div className="p-4">
                <h3 className="font-display font-bold text-sm sm:text-base text-white truncate">
                  {engine.name}
                </h3>
                <p className="mt-1.5 text-xs text-slate-300 leading-relaxed line-clamp-3 min-h-[3.6rem]">
                  {engine.description}
                </p>
              </div>
            </div>

            {/* Card Footer: Uniform Symmetrical Bar */}
            <div className="px-4 py-2.5 bg-[#121624] border-t border-[#262F45]/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span className="truncate">{engine.badgeText}</span>
              <span className="text-emerald-400/90 shrink-0">Ready</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
