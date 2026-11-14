export type EngineCategory =
  | 'All Engines'
  | 'JavaScript & Bun'
  | 'Python & Backend'
  | 'Web & Puppeteer'
  | 'Database & OS';

export interface SoftwareEngine {
  id: number;
  name: string;
  category: Exclude<EngineCategory, 'All Engines'>;
  description: string;
  bannerBg: string;
  accentColor: string;
  badgeText: string;
  dockerImage: string;
  defaultStartupCmd: string;
  recommendedPlanId: string;
  recommendedPlanName: string;
  useCases: string[];
  defaultRepo: string;
}

export interface PricingTier {
  id: string;
  code: string;
  name: string;
  fullTitle: string;
  cpuModel: string;
  ramText: string;
  ramMb: number;
  storageText: string;
  storageGb: number;
  coresText: string;
  cores: number;
  regionDisplay: string;
  regionTags: ('ID-JOG' | 'ID-JKT')[];
  priceMonthly: number;
  freeSubdomainIncluded: boolean;
}

export interface AddonItem {
  id: string;
  name: string;
  label: string;
  price: number;
  billingType: 'monthly' | 'onetime';
  description: string;
}

export interface DeployedContainer {
  instanceId: string;
  name: string;
  subdomain: string;
  engine: SoftwareEngine;
  plan: PricingTier;
  repoUrl: string;
  branch: string;
  nodeLocation: string;
  ipEndpoint: string;
  status: 'RUNNING' | 'STOPPED' | 'RESTARTING';
  createdAt: string;
  ramUsageMb: number;
  cpuUsagePct: number;
}

export const ENGINE_CATEGORIES: EngineCategory[] = [
  'All Engines',
  'JavaScript & Bun',
  'Python & Backend',
  'Web & Puppeteer',
  'Database & OS',
];

export const SOFTWARE_ENGINES: SoftwareEngine[] = [
  {
    id: 277,
    name: 'Bun',
    category: 'JavaScript & Bun',
    description:
      'Bun is an incredibly fast JavaScript runtime, transpiler bundler, and npm package manager all-in-one.',
    bannerBg: 'from-[#2A1B2E] via-[#1B1528] to-[#121521]',
    accentColor: '#F472B6',
    badgeText: 'BUN v1.2+',
    dockerImage: 'ghcr.io/parkervcp/yolks:bun_latest',
    defaultStartupCmd: 'bun install && bun run index.ts',
    recommendedPlanId: 'lite-250m',
    recommendedPlanName: 'Paket Lite (250 MiB)',
    useCases: [
      'REST API & Hono / Elysia.js ringan',
      'Bot Discord / Telegram berbasis TypeScript',
      'WebSocket server dengan pemakaian RAM hemat',
    ],
    defaultRepo: 'https://github.com/oven-sh/bun-starter-template',
  },
  {
    id: 278,
    name: 'golang generic',
    category: 'Python & Backend',
    description:
      'A generic golang egg that compiles the application and saves an executable Meant to be customized before it is used.',
    bannerBg: 'from-[#0F293A] via-[#122033] to-[#121521]',
    accentColor: '#38BDF8',
    badgeText: 'GO 1.23',
    dockerImage: 'ghcr.io/parkervcp/yolks:go_1.23',
    defaultStartupCmd: 'go build -o app . && ./app',
    recommendedPlanId: 'lite-250m',
    recommendedPlanName: 'Paket Lite (250 MiB)',
    useCases: [
      'Backend API Go Fiber / Gin hemat memori',
      'Worker antrean & cron job otomatis',
      'Service penerima webhook transaksi',
    ],
    defaultRepo: 'https://github.com/gofiber/recipes',
  },
  {
    id: 279,
    name: 'node.js generic',
    category: 'JavaScript & Bun',
    description:
      'a generic node.js egg This will clone a git repo. it defaults to master if no branch is specified. Installs the node_modules on install. If you set user_upload then I assume you know what you are doing.',
    bannerBg: 'from-[#132A1F] via-[#142224] to-[#121521]',
    accentColor: '#4ADE80',
    badgeText: 'NODE LTS',
    dockerImage: 'ghcr.io/parkervcp/yolks:nodejs_20',
    defaultStartupCmd: 'npm install && node index.js',
    recommendedPlanId: 'basic-500m',
    recommendedPlanName: 'Paket Basic (500 MiB)',
    useCases: [
      'Bot WhatsApp (Baileys) & Bot Discord.js',
      'Backend Express.js / Fastify / NestJS',
      'Integrasi API & webhook toko online',
    ],
    defaultRepo: 'https://github.com/WhiskeySockets/Baileys',
  },
  {
    id: 280,
    name: 'Generic Java',
    category: 'Python & Backend',
    description: 'Creates a container that runs java.',
    bannerBg: 'from-[#2E1D16] via-[#22181C] to-[#121521]',
    accentColor: '#FB923C',
    badgeText: 'OPENJDK 21',
    dockerImage: 'ghcr.io/parkervcp/yolks:java_21',
    defaultStartupCmd: 'java -Xms128M -Xmx{{SERVER_MEMORY}}M -jar app.jar',
    recommendedPlanId: 'plus-1g',
    recommendedPlanName: 'Paket Plus (1 GiB)',
    useCases: [
      'Aplikasi backend Spring Boot',
      'Lavalink audio node untuk bot musik Discord',
      'Proyek aplikasi berbasis Java / Kotlin',
    ],
    defaultRepo: 'https://github.com/lavalink-devs/Lavalink',
  },
  {
    id: 281,
    name: 'rust generic',
    category: 'Python & Backend',
    description: 'Creates a container that runs rust with cargo.',
    bannerBg: 'from-[#2C1917] via-[#1F1720] to-[#121521]',
    accentColor: '#F97316',
    badgeText: 'CARGO RUSTC',
    dockerImage: 'ghcr.io/parkervcp/yolks:rust_latest',
    defaultStartupCmd: 'cargo build --release && ./target/release/app',
    recommendedPlanId: 'plus-1g',
    recommendedPlanName: 'Paket Plus (1 GiB)',
    useCases: [
      'Backend Actix-web / Axum berkecepatan tinggi',
      'Bot Discord Serenity / Poise',
      'Pemrosesan data real-time dengan Cargo',
    ],
    defaultRepo: 'https://github.com/tokio-rs/axum',
  },
  {
    id: 282,
    name: 'python generic',
    category: 'Python & Backend',
    description:
      'A Generic Python Egg for Pterodactyl Tested with: https://github.com/Ispira/pixel-bot',
    bannerBg: 'from-[#16243A] via-[#1C2235] to-[#121521]',
    accentColor: '#FACC15',
    badgeText: 'PYTHON 3.11',
    dockerImage: 'ghcr.io/parkervcp/yolks:python_3.11',
    defaultStartupCmd: 'pip install -r requirements.txt && python main.py',
    recommendedPlanId: 'lite-250m',
    recommendedPlanName: 'Paket Lite (250 MiB)',
    useCases: [
      'Bot Telegram (Aiogram / Pyrogram / Telethon)',
      'Web API FastAPI atau Flask',
      'Script otomatisasi & Pixel-Bot',
    ],
    defaultRepo: 'https://github.com/Ispira/pixel-bot',
  },
  {
    id: 336,
    name: 'WebHost Egg',
    category: 'Web & Puppeteer',
    description:
      "Introducing a versatile hosting solution for any website! With built-in Composer support, simply specify the packages you need in the 'Packages' box, and they'll be installed automatically when the server starts.",
    bannerBg: 'from-[#1E1B38] via-[#191A2E] to-[#121521]',
    accentColor: '#A78BFA',
    badgeText: 'NGINX + PHP 8.3',
    dockerImage: 'ghcr.io/parkervcp/yolks:debian',
    defaultStartupCmd: 'composer install && php-fpm && nginx -g "daemon off;"',
    recommendedPlanId: 'basic-500m',
    recommendedPlanName: 'Paket Basic (500 MiB)',
    useCases: [
      'Website PHP / Laravel dengan dukungan Composer otomatis',
      'Web profil, tugas kuliah, atau sistem informasi',
      'Terhubung langsung dengan gratis subdomain .athenaa.my.id',
    ],
    defaultRepo: 'https://github.com/laravel/laravel',
  },
  {
    id: 357,
    name: 'Chrome Nodejs',
    category: 'Web & Puppeteer',
    description:
      'Use nodejs and chrome in a pterodactyl repository to use puppeteer as an example',
    bannerBg: 'from-[#132938] via-[#172133] to-[#121521]',
    accentColor: '#60A5FA',
    badgeText: 'PUPPETEER + CHROMIUM',
    dockerImage: 'ghcr.io/parkervcp/yolks:nodejs_20',
    defaultStartupCmd: 'npm install && node puppeteer-worker.js',
    recommendedPlanId: 'plus-1g',
    recommendedPlanName: 'Paket Plus (1 GiB)',
    useCases: [
      'Otomatisasi browser dengan Puppeteer & Chromium',
      'Bot whatsapp-web.js berbasis headless Chrome',
      'Layanan tangkap layar (screenshot) & cetak PDF otomatis',
    ],
    defaultRepo: 'https://github.com/pedroslopez/whatsapp-web.js',
  },
  {
    id: 362,
    name: 'Database Auto Backup',
    category: 'Database & OS',
    description:
      'Automated MySQL & PostgreSQL database container with scheduled daily backup.',
    bannerBg: 'from-[#102A2A] via-[#132129] to-[#121521]',
    accentColor: '#2DD4BF',
    badgeText: 'MYSQL / PGSQL',
    dockerImage: 'ghcr.io/parkervcp/yolks:postgres_16',
    defaultStartupCmd: 'mysqld --bind-address=0.0.0.0 && cron -f',
    recommendedPlanId: 'basic-500m',
    recommendedPlanName: 'Paket Basic (500 MiB)',
    useCases: [
      'Kontainer database MySQL atau PostgreSQL terpisah',
      'Backup otomatis setiap 24 jam (hingga 5 snapshot)',
      'Penyimpanan data terpusat untuk aplikasi & bot',
    ],
    defaultRepo: 'https://github.com/athenaa-id/db-autobackup-egg',
  },
  {
    id: 363,
    name: 'Debian',
    category: 'Database & OS',
    description:
      'Lightweight Debian container environment for custom Linux deployments.',
    bannerBg: 'from-[#2D1522] via-[#211524] to-[#121521]',
    accentColor: '#F43F5E',
    badgeText: 'DEBIAN 12 BOOKWORM',
    dockerImage: 'ghcr.io/parkervcp/yolks:debian',
    defaultStartupCmd: '/bin/bash ./entrypoint.sh',
    recommendedPlanId: 'basic-500m',
    recommendedPlanName: 'Paket Basic (500 MiB)',
    useCases: [
      'Environment Linux Debian ringan untuk aplikasi kustom',
      'Menjalankan binary C/C++ atau bash script sendiri',
      'Fleksibel untuk kebutuhan runtime non-standar',
    ],
    defaultRepo: 'https://github.com/athenaa-id/debian-custom-runtime',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'lite-250m',
    code: '250MiB',
    name: 'Paket Lite',
    fullTitle: 'Paket Lite',
    cpuModel: 'Intel® Core™ i3-8100T',
    ramText: '250 MiB RAM',
    ramMb: 250,
    storageText: '3 GB NVMe SSD',
    storageGb: 3,
    coresText: '1x Logical Core',
    cores: 1,
    regionDisplay: 'Yogyakarta / Asia Tenggara',
    regionTags: ['ID-JOG', 'ID-JKT'],
    priceMonthly: 15000,
    freeSubdomainIncluded: true,
  },
  {
    id: 'basic-500m',
    code: '500MiB',
    name: 'Paket Basic',
    fullTitle: 'Paket Basic',
    cpuModel: 'Intel® Core™ i3-8100T',
    ramText: '500 MiB RAM',
    ramMb: 500,
    storageText: '6 GB NVMe SSD',
    storageGb: 6,
    coresText: '1x Logical Core',
    cores: 1,
    regionDisplay: 'Yogyakarta / Asia Tenggara',
    regionTags: ['ID-JOG', 'ID-JKT'],
    priceMonthly: 30000,
    freeSubdomainIncluded: true,
  },
  {
    id: 'plus-1g',
    code: '1GiB',
    name: 'Paket Plus',
    fullTitle: 'Paket Plus',
    cpuModel: 'Intel® Core™ i3-8100T',
    ramText: '1 GiB RAM',
    ramMb: 1024,
    storageText: '12 GB NVMe SSD',
    storageGb: 12,
    coresText: '2x Logical Core',
    cores: 2,
    regionDisplay: 'Asia Tenggara / Yogyakarta',
    regionTags: ['ID-JKT', 'ID-JOG'],
    priceMonthly: 60000,
    freeSubdomainIncluded: true,
  },
  {
    id: 'max-2g',
    code: '2GiB',
    name: 'Paket Max',
    fullTitle: 'Paket Max',
    cpuModel: 'Intel® Core™ i3-8100T',
    ramText: '2 GiB RAM',
    ramMb: 2048,
    storageText: '24 GB NVMe SSD',
    storageGb: 24,
    coresText: '2x Logical Core',
    cores: 2,
    regionDisplay: 'Asia Tenggara / Yogyakarta',
    regionTags: ['ID-JKT', 'ID-JOG'],
    priceMonthly: 100000,
    freeSubdomainIncluded: true,
  },
];

export const ADDON_ITEMS: AddonItem[] = [
  {
    id: 'extra-storage-5gb',
    name: 'Extra Storage 5 GB NVMe',
    label: '+ Extra Storage 5 GB NVMe (+Rp 5.000/bln)',
    price: 5000,
    billingType: 'monthly',
    description: 'Tambahan ruang penyimpanan SSD NVMe sebesar 5 GB.',
  },
  {
    id: 'extra-db-backup',
    name: 'Extra Slot Database MySQL/PostgreSQL',
    label: '+ Extra Database MySQL/PostgreSQL (+Rp 5.000/bln)',
    price: 5000,
    billingType: 'monthly',
    description: 'Tambahan 1 database dengan fitur backup otomatis setiap 24 jam.',
  },
  {
    id: 'extra-subdomain-port',
    name: 'Port Alokasi & Subdomain Tambahan',
    label: '+ Port & Subdomain .athenaa.my.id Tambahan (+Rp 5.000/bln)',
    price: 5000,
    billingType: 'monthly',
    description: 'Setiap paket sudah gratis 1 subdomain .athenaa.my.id (bukan free domain TLD). Pilih ini jika butuh port/subdomain ekstra.',
  },
  {
    id: 'managed-setup',
    name: 'Bantuan Setup Aplikasi Terima Beres',
    label: '+ Bantuan Setup Aplikasi (+Rp 25.000 sekali bayar)',
    price: 25000,
    billingType: 'onetime',
    description: 'Dibantu pasang repo, konfigurasi environment, sampai aplikasi berjalan.',
  },
];

export const INITIAL_DEPLOYED_CONTAINERS: DeployedContainer[] = [
  {
    instanceId: 'srv-282a',
    name: 'pixel-bot',
    subdomain: 'pixel-bot.athenaa.my.id',
    engine: SOFTWARE_ENGINES[5], // python generic (ID: 282)
    plan: PRICING_TIERS[0], // Paket Lite
    repoUrl: 'https://github.com/Ispira/pixel-bot',
    branch: 'main',
    nodeLocation: 'Yogyakarta (ID-JOG)',
    ipEndpoint: 'pixel-bot.athenaa.my.id:25582',
    status: 'RUNNING',
    createdAt: 'Aktif',
    ramUsageMb: 94,
    cpuUsagePct: 6.4,
  },
];
