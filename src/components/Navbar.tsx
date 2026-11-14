import React, { useState } from 'react';
import { Terminal, Menu, X, Globe, LogOut, User as UserIcon } from 'lucide-react';

export interface AuthUserDisplay {
  uid: string;
  name: string;
  email: string;
}

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenPanelModal: () => void;
  onOpenAuthModal: (mode: 'login' | 'register') => void;
  onLogout: () => void;
  currentUser: AuthUserDisplay | null;
  deployedCount: number;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Hosting Aplikasi' },
  { id: 'katalog-paket', label: 'List Paket' },
  { id: 'pilih-software', label: 'Software' },
  { id: 'kenapa-kami', label: 'Kenapa Kami?' },
  { id: 'faq', label: 'FAQ' },
  { id: 'kontak', label: 'Kontak' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenPanelModal,
  onOpenAuthModal,
  onLogout,
  currentUser,
  deployedCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-gradient-to-r from-[#1A1033] via-[#111522] to-[#0B0D14] border-b border-[#262F45]/90 backdrop-blur-md shadow-lg shadow-black/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Left Brand Zone with Uploaded Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
        >
          <img
            src="/assets/aistudio/logo_120aa280.jpeg"
            alt="Athenaa Logo"
            className="w-9 h-9 rounded-lg object-cover border border-[#262F45] shadow-md shadow-purple-900/30"
          />
          <div className="flex items-center gap-2">
            <span className="font-display font-extrabold italic text-lg sm:text-xl tracking-tight text-white">
              ATHENAA
            </span>
            <span className="font-mono text-[11px] font-medium px-2 py-0.5 rounded bg-[#161B2B] text-purple-300 border border-[#262F45] whitespace-nowrap">
              athenaa.my.id
            </span>
          </div>
        </a>

        {/* Center Navigation Pills (Desktop) */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden lg:flex items-center gap-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#7C3AED]/25 text-white border border-[#7C3AED]/70 shadow-sm shadow-purple-500/20'
                    : 'bg-[#161B2B]/90 text-slate-300 border border-[#262F45] hover:border-purple-500/50 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Locale, Auth & Panel Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#161B2B] border border-[#262F45] text-xs font-medium text-slate-200 whitespace-nowrap"
            title="Mata Uang & Lokasi Server Indonesia"
          >
            <Globe className="w-3.5 h-3.5 text-purple-400" />
            <span>IDR | 🇮🇩</span>
          </div>

          {currentUser ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenPanelModal}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-[#161B2B] hover:bg-[#1E253B] border border-[#262F45] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5 text-purple-400" />
                <span className="hidden md:inline">{currentUser.name}</span>
                <span className="md:hidden">Panel</span>
                {deployedCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded bg-purple-500/20 font-mono text-[11px] text-purple-300">
                    {deployedCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={onLogout}
                aria-label="Logout"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-rose-300 bg-rose-950/40 hover:bg-rose-900/60 border border-rose-500/30 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenAuthModal('login')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-200 bg-[#161B2B] hover:bg-[#1E253B] border border-[#262F45] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <UserIcon className="w-3.5 h-3.5 text-purple-400" />
                <span>Login</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenAuthModal('register')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#7C3AED] hover:bg-[#6D28D9] transition-all shadow-md shadow-purple-900/40 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Daftar</span>
              </button>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="lg:hidden p-2 rounded-lg bg-[#161B2B] border border-[#262F45] text-slate-200 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#111522] border-b border-[#262F45] px-4 pt-2 pb-4 space-y-2">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors ${
                  activeSection === item.id
                    ? 'bg-[#7C3AED]/25 text-white border border-[#7C3AED]'
                    : 'bg-[#161B2B] text-slate-300 border border-[#262F45]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="pt-2 flex items-center justify-between border-t border-[#262F45]/60 text-xs text-slate-400">
            <span>Mata Uang: IDR | 🇮🇩 Indonesia</span>
            <span className="font-mono text-purple-400">athenaa.my.id</span>
          </div>
        </div>
      )}
    </header>
  );
};
