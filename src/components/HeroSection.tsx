import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onScrollToCatalog: () => void;
  onScrollToSoftware: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onScrollToCatalog,
  onScrollToSoftware,
}) => {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[#262F45]/80 bg-gradient-to-b from-[#17112B] via-[#0E121E] to-[#0B0D14] pt-10 pb-14 sm:pt-14 sm:pb-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161B2B] border border-purple-500/40 text-xs sm:text-sm font-medium text-purple-200 mb-6">
          <span>⚡ Hosting Aplikasi &amp; Bot — Gratis Subdomain .athenaa.my.id</span>
        </div>

        {/* Main Headline */}
        <h1
          className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white max-w-4xl mx-auto leading-[1.12]"
          style={{ textWrap: 'balance' }}
        >
          Your Code, Powered by{' '}
          <span className="bg-gradient-to-r from-[#A78BFA] via-[#7C3AED] to-[#38BDF8] bg-clip-text text-transparent">
            Athenaa.
          </span>
        </h1>

        {/* Simple, Informative Subheadline */}
        <p className="mt-5 text-sm sm:text-base lg:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Layanan App Hosting berbasis kontainer untuk menjalankan aplikasi Python, Node.js, Go, Rust, Bun, dll. Mulai dari{' '}
          <span className="font-mono font-semibold text-white">Rp 15.000/bulan</span>. WAH MURAH BANGET?!
        </p>

        {/* Three Horizontal Feature Checkmarks */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm font-semibold text-slate-200">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#161B2B]/90 border border-[#262F45]">
            <span className="text-emerald-400 font-bold">✓</span>
            <span>Cepat &amp; Stabil</span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#161B2B]/90 border border-[#262F45]">
            <span className="text-emerald-400 font-bold">✓</span>
            <span>Support Multi-Platform</span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#161B2B]/90 border border-[#262F45]">
            <span className="text-emerald-400 font-bold">✓</span>
            <span>Setup Instan</span>
          </div>
        </div>

        {/* Primary CTA Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={onScrollToCatalog}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-[#7C3AED] hover:bg-[#6D28D9] active:scale-[0.99] transition-all shadow-lg shadow-purple-900/50 cursor-pointer whitespace-nowrap"
          >
            <span>Lihat Paket Hosting</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onScrollToSoftware}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 bg-[#161B2B] hover:bg-[#1E253B] border border-[#262F45] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Daftar Bahasa &amp; Egg yang Didukung</span>
          </button>
        </div>
      </div>
    </section>
  );
};
