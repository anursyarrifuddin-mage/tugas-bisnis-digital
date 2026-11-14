import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SOFTWARE_ENGINES,
  PRICING_TIERS,
  formatRupiah,
  formatSubdomain,
  filterSoftwareEngines,
  filterAndSortPricingTiers,
  calculateCheckoutTotal,
  buildDeploymentLogs,
  buildWhatsAppCheckoutMessage,
  buildWhatsAppCheckoutUrl,
} from './hostingLogic';

test('default software engines list has all 10 required eggs with ID 282 python generic', () => {
  assert.equal(SOFTWARE_ENGINES.length, 10);
  const pythonEgg = SOFTWARE_ENGINES.find((e) => e.id === 282);
  assert.ok(pythonEgg);
  assert.equal(pythonEgg.name, 'python generic');
});

test('pricing tiers use clean names Paket Lite (250MiB), Paket Basic (500MiB), Paket Plus (1GiB), Paket Max (2GiB)', () => {
  assert.deepEqual(
    PRICING_TIERS.map((t) => t.name),
    ['Paket Lite', 'Paket Basic', 'Paket Plus', 'Paket Max']
  );
  assert.deepEqual(
    PRICING_TIERS.map((t) => t.ramMb),
    [250, 500, 1024, 2048]
  );
});

test('filterSoftwareEngines filters accurately by category and query', () => {
  const jsEggs = filterSoftwareEngines(SOFTWARE_ENGINES, 'JavaScript & Bun');
  assert.equal(jsEggs.length, 2);
  assert.deepEqual(
    jsEggs.map((e) => e.id),
    [277, 279]
  );

  const webEggs = filterSoftwareEngines(SOFTWARE_ENGINES, 'Web & Puppeteer');
  assert.equal(webEggs.length, 2);
  assert.deepEqual(
    webEggs.map((e) => e.id),
    [336, 357]
  );
});

test('filterAndSortPricingTiers sorts and filters RAM and Region properly', () => {
  const descTiers = filterAndSortPricingTiers(PRICING_TIERS, 'desc', 'ALL', 'ALL');
  assert.equal(descTiers[0].name, 'Paket Max');
  assert.equal(descTiers[3].name, 'Paket Lite');

  const ram250 = filterAndSortPricingTiers(PRICING_TIERS, 'asc', 'ALL', 250);
  assert.equal(ram250.length, 1);
  assert.equal(ram250[0].name, 'Paket Lite');
  assert.equal(ram250[0].priceMonthly, 15000);
});

test('calculateCheckoutTotal computes monthly, semester 10% discount, and one-time addons accurately', () => {
  const litePlan = PRICING_TIERS[0]; // Rp 15.000
  const monthlyNoAddons = calculateCheckoutTotal(litePlan, 'monthly', []);
  assert.equal(monthlyNoAddons.totalAmount, 15000);

  const semesterCalc = calculateCheckoutTotal(litePlan, 'semester', [
    'extra-storage-5gb', // (15.000 + 5.000) * 6 = 120.000, disc 10% = 12.000 -> 108.000
    'managed-setup', // + 25.000 = 133.000
  ]);
  assert.equal(semesterCalc.subtotalRecurring, 120000);
  assert.equal(semesterCalc.discountAmount, 12000);
  assert.equal(semesterCalc.totalAmount, 133000);
});

test('formatSubdomain formats free subdomain under .athenaa.my.id', () => {
  assert.equal(formatSubdomain('My Bot 123!'), 'my-bot-123.athenaa.my.id');
  assert.equal(formatRupiah(15000), 'Rp 15.000');
});

test('buildDeploymentLogs includes free subdomain and running status', () => {
  const logs = buildDeploymentLogs(
    SOFTWARE_ENGINES[5],
    PRICING_TIERS[0],
    'https://github.com/Ispira/pixel-bot',
    'main',
    'pixelbot'
  );
  assert.ok(logs.some((l) => l.includes('pixelbot.athenaa.my.id')));
  assert.ok(logs[logs.length - 1].includes('RUNNING'));
});

test('buildWhatsAppCheckoutUrl generates wa.me/62895355473399 link with user email and checkout details', () => {
  const params = {
    userEmail: 'user@athenaa.my.id',
    plan: PRICING_TIERS[0],
    engine: SOFTWARE_ENGINES[5],
    selectedAddonIds: ['extra-storage-5gb'],
    totalAmount: 20000,
  };
  const msg = buildWhatsAppCheckoutMessage(params);
  assert.ok(msg.includes('aku sudah checkout'));
  assert.ok(msg.includes('user@athenaa.my.id'));
  assert.ok(msg.includes('Paket Lite (250MiB)'));
  assert.ok(msg.includes('python generic'));
  assert.ok(msg.includes('Rp 20.000'));

  const url = buildWhatsAppCheckoutUrl(params);
  assert.ok(url.startsWith('https://wa.me/62895355473399?text='));
  assert.ok(decodeURIComponent(url).includes('user@athenaa.my.id'));
});
