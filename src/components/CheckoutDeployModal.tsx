import React, { useEffect, useState } from 'react';
import {
  X,
  QrCode,
  Terminal,
  Play,
  RotateCw,
  Square,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Cpu,
  HardDrive,
  MapPin,
  Info,
  MessageCircle,
  Mail,
  ExternalLink,
} from 'lucide-react';
import {
  ADDON_ITEMS,
  DeployedContainer,
  PRICING_TIERS,
  PricingTier,
  SOFTWARE_ENGINES,
  SoftwareEngine,
} from '../data/hostingData';
import {
  buildDeploymentLogs,
  buildWhatsAppCheckoutMessage,
  buildWhatsAppCheckoutUrl,
  calculateCheckoutTotal,
  formatRupiah,
  formatSubdomain,
} from '../utils/hostingLogic';

interface CheckoutDeployModalProps {
  isOpen: boolean;
  onClose: () => void;
  userEmail?: string;
  selectedEngine: SoftwareEngine;
  onChangeEngine: (engine: SoftwareEngine) => void;
  selectedPlan: PricingTier;
  onChangePlan: (plan: PricingTier) => void;
  onDeploySuccess: (newContainer: DeployedContainer) => void;
}

export const CheckoutDeployModal: React.FC<CheckoutDeployModalProps> = ({
  isOpen,
  onClose,
  userEmail,
  selectedEngine,
  onChangeEngine,
  selectedPlan,
  onChangePlan,
  onDeploySuccess,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [checkoutEmail, setCheckoutEmail] = useState<string>(userEmail || '');

  // Step 3 terminal state
  const [logs, setLogs] = useState<string[]>([]);
  const [isDeploying, setIsDeploying] = useState<boolean>(false);
  const [containerState, setContainerState] = useState<'RUNNING' | 'STOPPED' | 'RESTARTING'>('RUNNING');
  const [customCmd, setCustomCmd] = useState<string>('');
  const terminalContainerRef = React.useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      if (userEmail) {
        setCheckoutEmail(userEmail);
      }
    }
  }, [isOpen, userEmail]);

  useEffect(() => {
    if (terminalContainerRef.current) {
      terminalContainerRef.current.scrollTop =
        terminalContainerRef.current.scrollHeight;
    }
  }, [logs]);

  if (!isOpen) return null;

  const checkoutCalc = calculateCheckoutTotal(
    selectedPlan,
    'monthly',
    selectedAddonIds
  );
  const defaultSubdomainPrefix = `${selectedEngine.name
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')}-${selectedPlan.code.toLowerCase()}`;
  const fullSubdomain = formatSubdomain(defaultSubdomainPrefix);

  const whatsappParams = {
    userEmail: checkoutEmail.trim() || userEmail,
    plan: selectedPlan,
    engine: selectedEngine,
    selectedAddonIds,
    totalAmount: checkoutCalc.totalAmount,
  };
  const whatsappMessage = buildWhatsAppCheckoutMessage(whatsappParams);
  const whatsappUrl = buildWhatsAppCheckoutUrl(whatsappParams);

  const toggleAddon = (addonId: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const handleProceedToQris = () => {
    setStep(2);
  };

  const handleConfirmQrisPayment = () => {
    setStep(3);
    setIsDeploying(true);
    setContainerState('RUNNING');

    const fullLogs = buildDeploymentLogs(
      selectedEngine,
      selectedPlan,
      selectedEngine.defaultRepo,
      'main',
      defaultSubdomainPrefix
    );
    setLogs([fullLogs[0], fullLogs[1]]);

    fullLogs.slice(2).forEach((line, idx) => {
      setTimeout(() => {
        setLogs((prev) => [...prev, line]);
        if (idx === fullLogs.length - 3) {
          setIsDeploying(false);
        }
      }, (idx + 1) * 240);
    });

    const newInstance: DeployedContainer = {
      instanceId: `srv-${selectedEngine.id}-${Math.floor(100 + Math.random() * 899)}`,
      name: `${selectedEngine.name.replace(/\s+/g, '-')}-${selectedPlan.code}`,
      subdomain: fullSubdomain,
      engine: selectedEngine,
      plan: selectedPlan,
      repoUrl: selectedEngine.defaultRepo,
      branch: 'main',
      nodeLocation: selectedPlan.regionDisplay.includes('Yogyakarta')
        ? 'Yogyakarta (ID-JOG)'
        : 'Jakarta (ID-JKT)',
      ipEndpoint: `${fullSubdomain}:${25500 + selectedEngine.id}`,
      status: 'RUNNING',
      createdAt: 'Baru saja dibuat',
      ramUsageMb: Math.min(selectedPlan.ramMb - 30, 110),
      cpuUsagePct: 7.5,
    };

    onDeploySuccess(newInstance);
  };

  const handleServerPowerAction = (action: 'START' | 'RESTART' | 'STOP') => {
    if (action === 'START') {
      setContainerState('RUNNING');
      setLogs((prev) => [
        ...prev,
        `[Daemon]: Menjalankan kontainer (${selectedEngine.name})...`,
        `[System]: Server aktif (RUNNING) dan siap digunakan!`,
      ]);
    } else if (action === 'RESTART') {
      setContainerState('RESTARTING');
      setLogs((prev) => [
        ...prev,
        `[Daemon]: Memulai ulang proses kontainer...`,
        `[System]: Server aktif (RUNNING) dan siap digunakan!`,
      ]);
      setTimeout(() => setContainerState('RUNNING'), 350);
    } else {
      setContainerState('STOPPED');
      setLogs((prev) => [
        ...prev,
        `[Daemon]: Menghentikan proses kontainer...`,
        `[System]: Server dihentikan (STOPPED). Data tetap aman.`,
      ]);
    }
  };

  const handleRunCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customCmd.trim()) return;
    const cmd = customCmd.trim();
    setLogs((prev) => [
      ...prev,
      `container@athenaa:~$ ${cmd}`,
      `[Output]: Perintah '${cmd}' berhasil dijalankan (exit code 0).`,
    ]);
    setCustomCmd('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto"
    >
      <div className="relative w-full max-w-2xl rounded-2xl bg-[#161B2B] border border-[#262F45] shadow-2xl overflow-hidden my-auto">
        {/* Top Modal Header */}
        <div className="bg-gradient-to-r from-[#231542] via-[#161B2B] to-[#111522] px-5 py-4 border-b border-[#262F45] flex items-center justify-between">
          <div>
            <span className="font-mono text-[11px] font-semibold text-purple-300 uppercase tracking-wider">
              PEMESANAN PAKET HOSTING
            </span>
            <h2
              id="checkout-modal-title"
              className="font-display font-bold text-base sm:text-lg text-white"
            >
              {step === 1 && 'Langkah 1: Pilih Paket & Software'}
              {step === 2 && 'Langkah 2: Pembayaran QRIS Instan'}
              {step === 3 && 'Langkah 3: Konsol Kontainer Live'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal checkout"
            className="p-2 rounded-lg bg-[#111522] text-slate-300 hover:text-white border border-[#262F45] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Stepper Progress Bar */}
        <div className="bg-[#111522] px-5 py-2.5 border-b border-[#262F45] grid grid-cols-3 gap-2 text-xs font-medium">
          <div
            className={`flex items-center gap-2 ${
              step >= 1 ? 'text-purple-300 font-semibold' : 'text-slate-500'
            }`}
          >
            <span className="w-5 h-5 rounded-full bg-[#7C3AED] text-white flex items-center justify-center font-mono text-[11px]">
              1
            </span>
            <span className="truncate">1. Pilih Paket</span>
          </div>
          <div
            className={`flex items-center gap-2 ${
              step >= 2 ? 'text-purple-300 font-semibold' : 'text-slate-500'
            }`}
          >
            <span
              className={`w-5 h-5 rounded-full flex items-center justify-center font-mono text-[11px] ${
                step >= 2
                  ? 'bg-[#7C3AED] text-white'
                  : 'bg-[#161B2B] text-slate-400 border border-[#262F45]'
              }`}
            >
              2
            </span>
            <span className="truncate">2. Pembayaran QRIS</span>
          </div>
          <div
            className={`flex items-center gap-2 ${
              step === 3 ? 'text-emerald-300 font-semibold' : 'text-slate-500'
            }`}
          >
            <span
              className={`w-5 h-5 rounded-full flex items-center justify-center font-mono text-[11px] ${
                step === 3
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#161B2B] text-slate-400 border border-[#262F45]'
              }`}
            >
              3
            </span>
            <span className="truncate">3. Live Deploy</span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 max-h-[78vh] overflow-y-auto">
          {step === 1 && (
            <div className="space-y-5">
              {/* Selected Engine & Plan selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-[#111522] border border-[#262F45]">
                  <label
                    htmlFor="modal-select-engine"
                    className="block text-[11px] font-mono text-slate-400 uppercase mb-1"
                  >
                    Pilih Software / Runtime Egg
                  </label>
                  <select
                    id="modal-select-engine"
                    value={selectedEngine.id}
                    onChange={(e) => {
                      const found = SOFTWARE_ENGINES.find(
                        (item) => item.id === Number(e.target.value)
                      );
                      if (found) onChangeEngine(found);
                    }}
                    className="w-full bg-[#161B2B] text-white text-xs sm:text-sm font-semibold rounded-lg px-3 py-2 border border-[#262F45] focus:outline-none focus:border-purple-500"
                  >
                    {SOFTWARE_ENGINES.map((eng) => (
                      <option key={eng.id} value={eng.id}>
                        {eng.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="p-3.5 rounded-xl bg-[#111522] border border-[#262F45]">
                  <label
                    htmlFor="modal-select-plan"
                    className="block text-[11px] font-mono text-slate-400 uppercase mb-1"
                  >
                    Paket Hosting
                  </label>
                  <select
                    id="modal-select-plan"
                    value={selectedPlan.id}
                    onChange={(e) => {
                      const found = PRICING_TIERS.find(
                        (tier) => tier.id === e.target.value
                      );
                      if (found) onChangePlan(found);
                    }}
                    className="w-full bg-[#161B2B] text-white text-xs sm:text-sm font-semibold rounded-lg px-3 py-2 border border-[#262F45] focus:outline-none focus:border-purple-500"
                  >
                    {PRICING_TIERS.map((tier) => (
                      <option key={tier.id} value={tier.id}>
                        {tier.name} ({tier.code}) · {formatRupiah(tier.priceMonthly)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Clean Summary of Selected Package Specs & Panel Notice */}
              <div className="p-4 rounded-xl bg-[#111522] border border-[#262F45] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-sm text-white">
                      {selectedPlan.name}
                    </span>
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-purple-500/15 text-purple-300 border border-purple-500/30">
                      {selectedPlan.code}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-300">
                    <span className="inline-flex items-center gap-1">
                      <Cpu className="w-3.5 h-3.5 text-purple-400" />
                      {selectedPlan.ramText} · {selectedPlan.coresText}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <HardDrive className="w-3.5 h-3.5 text-blue-400" />
                      {selectedPlan.storageText}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                      🇮🇩 {selectedPlan.regionDisplay.split(',')[0]}
                    </span>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-[#262F45]/80 flex items-start gap-2 text-xs text-slate-400">
                  <Info className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                  <span>
                    Pengaturan <strong className="text-slate-200">Subdomain (.athenaa.my.id)</strong>,{' '}
                    <strong className="text-slate-200">GitHub Repository</strong>, dan{' '}
                    <strong className="text-slate-200">Siklus Tagihan</strong> dapat diatur langsung di{' '}
                    <strong className="text-purple-300">Panel Kontainer</strong> setelah server aktif.
                  </span>
                </div>
              </div>

              {/* Selectable Add-ons Checkboxes */}
              <div>
                <span className="block text-xs font-semibold text-slate-200 mb-2">
                  Tambahan (Opsional)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ADDON_ITEMS.map((addon) => {
                    const checked = selectedAddonIds.includes(addon.id);
                    return (
                      <label
                        key={addon.id}
                        className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                          checked
                            ? 'bg-blue-950/30 border-blue-500 text-white'
                            : 'bg-[#111522] border-[#262F45] text-slate-300 hover:border-slate-600'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAddon(addon.id)}
                          className="mt-0.5 h-4 w-4 rounded border-slate-600 accent-[#2563EB]"
                        />
                        <div className="text-xs">
                          <div className="font-semibold text-white">
                            {addon.label}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5">
                            {addon.description}
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Price Summary & Proceed Button */}
              <div className="pt-4 border-t border-[#262F45] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-400">
                    Total Tagihan (1 Bulan):
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span
                      data-testid="checkout-total-amount"
                      className="font-mono font-extrabold text-2xl text-white"
                    >
                      {formatRupiah(checkoutCalc.totalAmount)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleProceedToQris}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#7C3AED] hover:bg-[#6D28D9] transition-all shadow-lg shadow-purple-900/40 cursor-pointer"
                >
                  <span>Lanjut ke Pembayaran QRIS</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                {/* Left Column: Styled Indonesian QRIS Payment Card */}
                <div className="md:col-span-5 rounded-2xl bg-white text-slate-900 p-4 sm:p-5 shadow-xl border-2 border-purple-500 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                      <div>
                        <div className="font-display font-extrabold text-xs sm:text-sm tracking-tight text-slate-900">
                          ATHENAA HOSTING
                        </div>
                        <div className="font-mono text-[10px] text-slate-600">
                          NMID: ID2026088192014
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-900 font-mono font-bold text-xs">
                        QRIS
                      </span>
                    </div>

                    <div className="my-4 flex flex-col items-center justify-center">
                      <div className="w-36 h-36 rounded-2xl bg-slate-950 p-3 flex flex-col items-center justify-center relative border-4 border-slate-200 shadow-inner">
                        <QrCode className="w-24 h-24 text-white" />
                        <div className="mt-1 font-mono text-[9px] text-purple-300 tracking-widest">
                          ATHENAA.MY.ID
                        </div>
                      </div>
                      <p className="mt-2 text-[11px] text-slate-600 text-center leading-snug">
                        Scan via GoPay, OVO, DANA, ShopeePay, atau Mobile Banking.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-slate-100 p-3 space-y-1 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span>Paket:</span>
                      <span className="font-mono font-semibold text-slate-900">
                        {selectedPlan.name} ({selectedPlan.code})
                      </span>
                    </div>
                    <div className="pt-1.5 border-t border-slate-300 flex justify-between items-baseline">
                      <span className="font-bold text-slate-800">Total Bayar:</span>
                      <span className="font-mono font-extrabold text-base text-[#6D28D9]">
                        {formatRupiah(checkoutCalc.totalAmount)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Column: Email & WhatsApp Confirmation Preview */}
                <div className="md:col-span-7 rounded-2xl bg-[#111522] border border-[#262F45] p-4 sm:p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-3.5">
                    <div>
                      <label
                        htmlFor="checkout-confirm-email"
                        className="flex items-center gap-1.5 text-xs font-semibold text-slate-200 mb-1.5"
                      >
                        <Mail className="w-3.5 h-3.5 text-purple-400" />
                        <span>Email Akun Anda (disertakan ke pesan WhatsApp)</span>
                      </label>
                      <input
                        id="checkout-confirm-email"
                        type="email"
                        value={checkoutEmail}
                        onChange={(e) => setCheckoutEmail(e.target.value)}
                        placeholder="emailanda@gmail.com"
                        className="w-full rounded-lg bg-[#161B2B] border border-[#262F45] px-3 py-2 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                      />
                    </div>

                    <div className="rounded-xl bg-[#0B0D14] border border-[#262F45] p-3.5">
                      <div className="text-[11px] font-semibold text-emerald-400 mb-1.5 flex items-center gap-1.5">
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Pesan Otomatis ke WhatsApp Admin (0895-3554-73399):</span>
                      </div>
                      <pre className="font-mono text-[11px] text-slate-300 whitespace-pre-wrap leading-relaxed">
                        {whatsappMessage}
                      </pre>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5 pt-2 border-t border-[#262F45]">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 bg-[#161B2B] border border-[#262F45] hover:text-white cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Kembali</span>
                    </button>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleConfirmQrisPayment}
                      data-testid="whatsapp-confirm-link"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold text-white bg-emerald-600 hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-950/50 cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                      <span>Sudah Bayar — Konfirmasi ke WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              {/* WhatsApp Follow-Up Banner */}
              <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs text-emerald-200">
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    <span>Konfirmasi Pembayaran via WhatsApp</span>
                  </div>
                  <p className="text-[11px] text-emerald-300/90 mt-0.5">
                    Jika tab WhatsApp belum terbuka otomatis, klik tombol di samping untuk mengirim detail checkout ke Admin.
                  </p>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shrink-0"
                >
                  <span>Chat WhatsApp Admin</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Container Status Header Bar */}
              <div className="p-4 rounded-xl bg-[#111522] border border-[#262F45] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                    <Terminal className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-sm text-white">
                        {selectedEngine.name}
                      </span>
                      <span
                        className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded ${
                          containerState === 'RUNNING'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : containerState === 'RESTARTING'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                            : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                        }`}
                      >
                        {containerState}
                      </span>
                    </div>
                    <p className="font-mono text-xs text-slate-400 mt-0.5">
                      {selectedPlan.name} ({selectedPlan.code}) · {fullSubdomain}
                    </p>
                  </div>
                </div>

                {/* Working Start / Restart / Stop Simulation Buttons */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleServerPowerAction('START')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Start</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleServerPowerAction('RESTART')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white cursor-pointer"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>Restart</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleServerPowerAction('STOP')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white cursor-pointer"
                  >
                    <Square className="w-3.5 h-3.5" />
                    <span>Stop</span>
                  </button>
                </div>
              </div>

              {/* Dark Terminal Console */}
              <div className="rounded-xl bg-[#080A10] border border-[#262F45] overflow-hidden">
                <div className="px-4 py-2 bg-[#0E121D] border-b border-[#262F45] flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>container@{fullSubdomain}:~ ({selectedEngine.defaultRepo})</span>
                  <span>{isDeploying ? 'MEMPROSES...' : 'AKTIF'}</span>
                </div>

                <div
                  ref={terminalContainerRef}
                  data-testid="deployment-terminal-logs"
                  className="p-4 font-mono text-xs space-y-1.5 min-h-[220px] max-h-[280px] overflow-y-auto"
                >
                  {logs.map((line, index) => {
                    const isSuccess = line.includes('RUNNING') || line.includes('subdomain');
                    const isStop = line.includes('STOPPED');
                    return (
                      <div
                        key={index}
                        className={`leading-relaxed ${
                          isSuccess
                            ? 'text-emerald-400 font-semibold'
                            : isStop
                            ? 'text-rose-400'
                            : 'text-slate-200'
                        }`}
                      >
                        <span className="text-slate-500 mr-2">
                          [{new Date().toLocaleTimeString('id-ID')}]
                        </span>
                        {line}
                      </div>
                    );
                  })}
                </div>

                <form
                  onSubmit={handleRunCommand}
                  className="border-t border-[#262F45] bg-[#0B0D14] px-3 py-2 flex items-center gap-2"
                >
                  <span className="font-mono text-xs text-purple-400">$</span>
                  <input
                    type="text"
                    value={customCmd}
                    onChange={(e) => setCustomCmd(e.target.value)}
                    placeholder="Ketik perintah konsol (contoh: pm2 status, python --version)..."
                    aria-label="Perintah konsol kontainer"
                    className="w-full bg-transparent font-mono text-xs text-white placeholder-slate-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1 rounded bg-[#161B2B] hover:bg-[#7C3AED] text-xs font-mono text-slate-200 hover:text-white border border-[#262F45] cursor-pointer"
                  >
                    Kirim
                  </button>
                </form>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2 text-xs text-emerald-300">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>
                    Kontainer berhasil disimpan ke akun Anda!
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#7C3AED] hover:bg-[#6D28D9] cursor-pointer"
                >
                  Selesai
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
