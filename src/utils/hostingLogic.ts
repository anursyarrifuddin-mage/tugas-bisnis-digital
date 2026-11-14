import {
  ADDON_ITEMS,
  EngineCategory,
  PRICING_TIERS,
  PricingTier,
  SOFTWARE_ENGINES,
  SoftwareEngine,
} from '../data/hostingData';

export type PriceSortOption = 'asc' | 'desc';
export type RegionFilterOption = 'ALL' | 'ID-JOG' | 'ID-JKT';
export type RamFilterOption = 'ALL' | 250 | 500 | 1024 | 2048;
export type BillingCycle = 'monthly' | 'semester';

export function formatRupiah(amount: number): string {
  const rounded = Math.round(amount);
  const formatted = rounded
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `Rp ${formatted}`;
}

export function formatSubdomain(prefix: string): string {
  const clean = prefix
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 32);
  return `${clean || 'app'}.athenaa.my.id`;
}

export function filterSoftwareEngines(
  engines: SoftwareEngine[],
  category: EngineCategory,
  searchQuery = ''
): SoftwareEngine[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return engines.filter((engine) => {
    const matchesCategory =
      category === 'All Engines' || engine.category === category;
    const matchesQuery =
      !normalizedQuery ||
      engine.name.toLowerCase().includes(normalizedQuery) ||
      engine.description.toLowerCase().includes(normalizedQuery) ||
      engine.id.toString().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });
}

export function filterAndSortPricingTiers(
  tiers: PricingTier[],
  priceSort: PriceSortOption,
  regionFilter: RegionFilterOption,
  ramFilter: RamFilterOption
): PricingTier[] {
  const filtered = tiers.filter((tier) => {
    const matchesRegion =
      regionFilter === 'ALL' ||
      (regionFilter === 'ID-JOG' &&
        tier.regionDisplay.toLowerCase().startsWith('yogyakarta')) ||
      (regionFilter === 'ID-JKT' &&
        tier.regionDisplay.toLowerCase().startsWith('asia tenggara'));

    const matchesRam = ramFilter === 'ALL' || tier.ramMb === ramFilter;
    return matchesRegion && matchesRam;
  });

  return [...filtered].sort((a, b) => {
    if (priceSort === 'asc') {
      return a.priceMonthly - b.priceMonthly;
    }
    return b.priceMonthly - a.priceMonthly;
  });
}

export interface CheckoutCalculationResult {
  basePlanMonthly: number;
  months: number;
  recurringAddonsMonthly: number;
  oneTimeAddonsTotal: number;
  subtotalRecurring: number;
  discountAmount: number;
  totalAmount: number;
}

export function calculateCheckoutTotal(
  plan: PricingTier,
  billingCycle: BillingCycle,
  selectedAddonIds: string[]
): CheckoutCalculationResult {
  const months = billingCycle === 'semester' ? 6 : 1;
  const basePlanMonthly = plan.priceMonthly;

  let recurringAddonsMonthly = 0;
  let oneTimeAddonsTotal = 0;

  for (const addonId of selectedAddonIds) {
    const addon = ADDON_ITEMS.find((item) => item.id === addonId);
    if (!addon) continue;
    if (addon.billingType === 'monthly') {
      recurringAddonsMonthly += addon.price;
    } else {
      oneTimeAddonsTotal += addon.price;
    }
  }

  const subtotalRecurring = (basePlanMonthly + recurringAddonsMonthly) * months;
  const discountAmount =
    billingCycle === 'semester' ? Math.round(subtotalRecurring * 0.1) : 0;
  const totalAmount = subtotalRecurring - discountAmount + oneTimeAddonsTotal;

  return {
    basePlanMonthly,
    months,
    recurringAddonsMonthly,
    oneTimeAddonsTotal,
    subtotalRecurring,
    discountAmount,
    totalAmount,
  };
}

export const ADMIN_WHATSAPP_NUMBER = '62895355473399';

export interface WhatsAppCheckoutParams {
  userEmail?: string;
  plan: PricingTier;
  engine: SoftwareEngine;
  selectedAddonIds: string[];
  totalAmount: number;
}

export function buildWhatsAppCheckoutMessage({
  userEmail,
  plan,
  engine,
  selectedAddonIds,
  totalAmount,
}: WhatsAppCheckoutParams): string {
  const emailDisplay = userEmail?.trim() || 'Guest (belum login)';
  const addonLabels = selectedAddonIds
    .map((id) => ADDON_ITEMS.find((a) => a.id === id)?.name)
    .filter(Boolean);
  const addonsDisplay =
    addonLabels.length > 0 ? addonLabels.join(', ') : 'Tidak ada';

  return [
    `Halo Admin Athenaa, aku sudah checkout paket hosting dengan detail berikut:`,
    `• Email User: ${emailDisplay}`,
    `• Paket Hosting: ${plan.name} (${plan.code})`,
    `• Software / Runtime: ${engine.name}`,
    `• Tambahan: ${addonsDisplay}`,
    `• Total Bayar: ${formatRupiah(totalAmount)}`,
    ``,
    `Mohon bantuannya untuk verifikasi dan aktivasi server saya. Terima kasih!`,
  ].join('\n');
}

export function buildWhatsAppCheckoutUrl(
  params: WhatsAppCheckoutParams
): string {
  const message = buildWhatsAppCheckoutMessage(params);
  return `https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;
}

export function buildDeploymentLogs(
  engine: SoftwareEngine,
  plan: PricingTier,
  repoUrl: string,
  branch: string,
  subdomainPrefix = 'app'
): string[] {
  const cleanRepo = repoUrl.trim() || engine.defaultRepo;
  const cleanBranch = branch.trim() || 'main';
  const fullSubdomain = formatSubdomain(subdomainPrefix);
  return [
    `[Daemon]: Menyiapkan kontainer pada ${plan.name} (${plan.ramText} | ${plan.storageText})...`,
    `[Daemon]: Menarik image Docker ${engine.dockerImage} (${engine.name})...`,
    `[Git]: Mengunduh repository ${cleanRepo} (branch: ${cleanBranch})...`,
    `[Package]: Menjalankan perintah startup -> ${engine.defaultStartupCmd}`,
    `[DNS]: Menghubungkan gratis subdomain https://${fullSubdomain} ...`,
    `[System]: Server aktif (RUNNING) dan siap digunakan!`,
  ];
}

export { SOFTWARE_ENGINES, PRICING_TIERS, ADDON_ITEMS };
