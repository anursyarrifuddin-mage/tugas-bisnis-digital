import React from 'react';
import {
  Cpu,
  HardDrive,
  MapPin,
  MemoryStick,
  RotateCcw,
  ShoppingCart,
} from 'lucide-react';
import { PricingTier } from '../data/hostingData';
import {
  formatRupiah,
  PriceSortOption,
  RamFilterOption,
  RegionFilterOption,
} from '../utils/hostingLogic';

interface PricingCatalogSectionProps {
  tiers: PricingTier[];
  priceSort: PriceSortOption;
  onChangePriceSort: (val: PriceSortOption) => void;
  regionFilter: RegionFilterOption;
  onChangeRegionFilter: (val: RegionFilterOption) => void;
  ramFilter: RamFilterOption;
  onChangeRamFilter: (val: RamFilterOption) => void;
  onResetFilters: () => void;
  onOrderTier: (tier: PricingTier) => void;
}

export const PricingCatalogSection: React.FC<PricingCatalogSectionProps> = ({
  tiers,
  priceSort,
  onChangePriceSort,
  regionFilter,
  onChangeRegionFilter,
  ramFilter,
  onChangeRamFilter,
  onResetFilters,
  onOrderTier,
}) => {
  return (
    <section
      id="katalog-paket"
      className="py-12 sm:py-16 border-b border-[#262F45]/60 bg-[#0E111B] scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Uppercase Bold Heading with Purple Underline Bar */}
        <div className="text-center mb-8">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-wider uppercase text-white">
            HOSTING SOFTWARE
          </h2>
          <div className="w-16 h-1 bg-[#7C3AED] mx-auto mt-2.5 rounded-full" />
          <p className="mt-3 text-xs sm:text-sm text-slate-400">
            Pilih paket sesuai kapasitas RAM yang dibutuhkan aplikasi Anda. Sudah termasuk gratis subdomain{' '}
            <span className="font-mono text-purple-300">.athenaa.my.id</span>.
          </p>
        </div>

        {/* Three Working Filter Dropdowns Centered Below Heading */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          {/* 1. $ Harga */}
          <div className="relative">
            <label htmlFor="filter-price" className="sr-only">
              Urutkan Harga
            </label>
            <select
              id="filter-price"
              aria-label="$ Harga"
              value={priceSort}
              onChange={(e) => onChangePriceSort(e.target.value as PriceSortOption)}
              className="appearance-none bg-[#161B2B] hover:bg-[#1C2236] text-slate-200 text-xs sm:text-sm font-medium rounded-xl px-4 py-2.5 pr-9 border border-[#262F45] focus:outline-none focus:border-[#7C3AED] cursor-pointer"
            >
              <option value="asc">$ Harga: Termurah - Termahal</option>
              <option value="desc">$ Harga: Termahal - Termurah</option>
            </select>
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
              ▼
            </span>
          </div>

          {/* 2. 📍 All Regions */}
          <div className="relative">
            <label htmlFor="filter-region" className="sr-only">
              Filter Lokasi Server
            </label>
            <select
              id="filter-region"
              aria-label="📍 All Regions"
              value={regionFilter}
              onChange={(e) =>
                onChangeRegionFilter(e.target.value as RegionFilterOption)
              }
              className="appearance-none bg-[#161B2B] hover:bg-[#1C2236] text-slate-200 text-xs sm:text-sm font-medium rounded-xl px-4 py-2.5 pr-9 border border-[#262F45] focus:outline-none focus:border-[#7C3AED] cursor-pointer"
            >
              <option value="ALL">📍 All Regions</option>
              <option value="ID-JOG">📍 Yogyakarta (ID-JOG)</option>
              <option value="ID-JKT">📍 Asia Tenggara / Jakarta (ID-JKT)</option>
            </select>
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
              ▼
            </span>
          </div>

          {/* 3. 🧮 RAM */}
          <div className="relative">
            <label htmlFor="filter-ram" className="sr-only">
              Filter Kapasitas RAM
            </label>
            <select
              id="filter-ram"
              aria-label="🧮 RAM"
              value={ramFilter.toString()}
              onChange={(e) => {
                const val = e.target.value;
                onChangeRamFilter(
                  val === 'ALL' ? 'ALL' : (Number(val) as RamFilterOption)
                );
              }}
              className="appearance-none bg-[#161B2B] hover:bg-[#1C2236] text-slate-200 text-xs sm:text-sm font-medium rounded-xl px-4 py-2.5 pr-9 border border-[#262F45] focus:outline-none focus:border-[#7C3AED] cursor-pointer"
            >
              <option value="ALL">🧮 RAM: Semua RAM</option>
              <option value="250">🧮 250 MiB RAM (Lite)</option>
              <option value="500">🧮 500 MiB RAM (Basic)</option>
              <option value="1024">🧮 1 GiB RAM (Plus)</option>
              <option value="2048">🧮 2 GiB RAM (Max)</option>
            </select>
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
              ▼
            </span>
          </div>
        </div>

        {/* 4 Full-Width Horizontal Tier Cards Stacked Vertically */}
        {tiers.length === 0 ? (
          <div className="max-w-4xl mx-auto rounded-2xl bg-[#161B2B] border border-[#262F45] p-8 text-center">
            <p className="text-sm text-slate-300">
              Tidak ada paket yang sesuai dengan filter tersebut.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#7C3AED] text-white hover:bg-[#6D28D9] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filter</span>
            </button>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto space-y-4">
            {tiers.map((tier) => (
              <div
                key={tier.id}
                className="rounded-xl bg-[#161B2B] border border-[#262F45] hover:border-purple-500/50 transition-all px-5 py-5 sm:px-6 sm:py-5"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 md:gap-4">
                  {/* Left Column: Clean Package Name (Paket Lite / Basic / Plus / Max) */}
                  <div className="md:col-span-4 text-left">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-display font-extrabold text-base sm:text-lg tracking-tight text-[#A78BFA] whitespace-nowrap">
                        {tier.name}
                      </h3>
                      <span className="font-mono text-xs text-slate-400">
                        ({tier.code})
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs text-slate-300">
                      {tier.cpuModel}
                    </p>
                  </div>

                  {/* Middle-Left Column: RAM icon + RAM size on top; Storage icon + NVMe SSD size on bottom */}
                  <div className="md:col-span-2 flex flex-row md:flex-col gap-4 md:gap-2 text-xs text-slate-200 font-mono">
                    <div className="flex items-center gap-2 whitespace-nowrap">
                      <MemoryStick className="w-4 h-4 text-purple-400 shrink-0" />
                      <span>{tier.ramText}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-300 whitespace-nowrap">
                      <HardDrive className="w-4 h-4 text-blue-400 shrink-0" />
                      <span>{tier.storageText}</span>
                    </div>
                  </div>

                  {/* Middle-Right Column: CPU icon + Logical Core count on top; Location pin icon + Region name on bottom */}
                  <div className="md:col-span-3 flex flex-row md:flex-col gap-4 md:gap-2 text-xs text-slate-200">
                    <div className="flex items-center gap-2 font-mono whitespace-nowrap">
                      <Cpu className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{tier.coresText}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-300 whitespace-nowrap">
                      <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>{tier.regionDisplay}</span>
                    </div>
                  </div>

                  {/* Right Column: Large Bold Price + PESAN SEKARANG Button */}
                  <div className="md:col-span-3 flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-2.5 pt-3 md:pt-0 border-t md:border-t-0 border-[#262F45] w-full">
                    <div className="text-left md:text-right whitespace-nowrap">
                      <span className="font-mono font-extrabold text-lg sm:text-xl text-white">
                        {formatRupiah(tier.priceMonthly)}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">
                        {' '}
                        / Bln.
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOrderTier(tier)}
                      aria-label={`PESAN SEKARANG ${tier.name}`}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-extrabold tracking-wide uppercase text-white bg-[#7C3AED] hover:bg-[#6D28D9] active:scale-[0.98] transition-all shadow-md shadow-purple-900/40 cursor-pointer whitespace-nowrap"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>PESAN SEKARANG</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
