import React, { useState } from 'react';
import {
  Gauge,
  Shield,
  Zap,
  CloudUpload,
  Mail,
  MessageSquare,
  CheckCircle2,
  Globe,
  ChevronDown,
  HelpCircle,
} from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-deploy',
    question: 'Bagaimana proses deploy aplikasi setelah saya memilih paket?',
    answer:
      'Saat memesan paket (Lite, Basic, Plus, atau Max), Anda hanya perlu memilih paket dan runtime software (Egg) seperti Python, Node.js, Bun, atau Go tanpa wajib mengisi subdomain maupun GitHub Repository di awal. Setelah pembayaran QRIS berhasil dan server aktif, Anda dapat mengatur subdomain .athenaa.my.id, menghubungkan GitHub Repository, atau mengunggah file langsung melalui Panel Kontainer.',
  },
  {
    id: 'faq-payment',
    question: 'Metode pembayaran apa saja yang didukung dan berapa lama proses aktivasinya?',
    answer:
      'Kami menggunakan metode pembayaran QRIS Nasional yang mendukung GoPay, OVO, DANA, ShopeePay, LinkAja, serta seluruh aplikasi Mobile Banking (BCA, Mandiri, BRI, BNI, BSI, dan lainnya). Aktivasi bersifat instan—server kontainer Anda langsung dibuat otomatis begitu pembayaran QRIS berhasil.',
  },
  {
    id: 'faq-subdomain',
    question: 'Apakah saya mendapatkan domain gratis saat berlangganan?',
    answer:
      'Kami tidak menyediakan domain TLD gratis (seperti .com atau .id), namun setiap paket sudah mendapatkan gratis subdomain resmi dengan akhiran .athenaa.my.id (contoh: botku.athenaa.my.id) yang langsung siap dipakai tanpa biaya tambahan.',
  },
  {
    id: 'faq-upgrade',
    question: 'Apakah saya bisa mengganti bahasa pemrograman (Egg) atau upgrade RAM nanti?',
    answer:
      'Bisa. Anda dapat mengganti runtime Egg (misalnya dari Node.js ke Bun atau Python) maupun melakukan upgrade kapasitas RAM dari Paket Lite ke Basic, Plus, atau Max kapan saja melalui panel tanpa kehilangan file proyek Anda.',
  },
  {
    id: 'faq-backup',
    question: 'Bagaimana jika aplikasi saya mengalami kendala atau butuh restore data?',
    answer:
      'Setiap server dicadangkan otomatis setiap 24 jam dengan penyimpanan hingga 5 snapshot terakhir. Anda dapat melakukan restore cadangan langsung dari panel atau menghubungi tim dukungan teknis kami.',
  },
];

export const WhyUsSection: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [contactName, setContactName] = useState('');
  const [contactWhatsApp, setContactWhatsApp] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? '' : id));
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactWhatsApp.trim() || !contactMessage.trim()) {
      setContactError('Mohon isi nama, kontak WhatsApp/Email, dan pesan Anda.');
      return;
    }
    setContactError('');
    setContactSubmitted(true);
  };

  return (
    <div className="space-y-20 py-14 sm:py-18 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* 1. KENAPA KAMI? SECTION */}
      <section id="kenapa-kami" className="scroll-mt-20">
        <div className="text-center mb-10">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-wider uppercase text-white">
            KENAPA KAMI?
          </h2>
          <div className="w-16 h-1 bg-[#7C3AED] mx-auto mt-2.5 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Latensi Rendah */}
          <div className="rounded-2xl bg-[#111522] border border-[#262F45] p-7 sm:p-8 text-center flex flex-col items-center justify-center">
            <div className="flex items-center justify-center gap-2.5 mb-3.5">
              <Gauge className="w-6 h-6 text-[#9353D3]" />
              <h3 className="font-display font-bold text-lg sm:text-xl text-[#9353D3]">
                Latensi Rendah
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
              Server kami terhubung ke internet melalui jaringan premium dengan kecepatan jaringan hingga 1 Gbps sampai 10 Gbps - menjaga latensi ping server Anda tetap rendah.
            </p>
          </div>

          {/* Card 2: Perlindungan DDoS */}
          <div className="rounded-2xl bg-[#111522] border border-[#262F45] p-7 sm:p-8 text-center flex flex-col items-center justify-center">
            <div className="flex items-center justify-center gap-2.5 mb-3.5">
              <Shield className="w-6 h-6 text-[#9353D3]" />
              <h3 className="font-display font-bold text-lg sm:text-xl text-[#9353D3]">
                Perlindungan DDoS
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
              Server kami dilengkapi dengan Perlindungan DDoS dengan kapasitas hingga 16 Tbit/s serangan DDoS, sehingga mampu melindungi server Anda dari serangan DDoS jahat - menjaga server Anda tetap online 24/7.
            </p>
          </div>

          {/* Card 3: 100% Solid State Drives */}
          <div className="rounded-2xl bg-[#111522] border border-[#262F45] p-7 sm:p-8 text-center flex flex-col items-center justify-center">
            <div className="flex items-center justify-center gap-2.5 mb-3.5">
              <Zap className="w-6 h-6 text-[#9353D3]" />
              <h3 className="font-display font-bold text-lg sm:text-xl text-[#9353D3]">
                100% Solid State Drives
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
              Dilengkapi dengan SSD NVMe 100% yang sangat cepat untuk memastikan waktu startup server yang terakselerasi dengan cepat.
            </p>
          </div>

          {/* Card 4: Backup Otomatis */}
          <div className="rounded-2xl bg-[#111522] border border-[#262F45] p-7 sm:p-8 text-center flex flex-col items-center justify-center">
            <div className="flex items-center justify-center gap-2.5 mb-3.5">
              <CloudUpload className="w-6 h-6 text-[#9353D3]" />
              <h3 className="font-display font-bold text-lg sm:text-xl text-[#9353D3]">
                Backup Otomatis
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
              Server Anda dicadangkan otomatis setiap 24 jam dengan hingga 5 snapshot, jadi Anda tidak perlu khawatir kehilangan data.
            </p>
          </div>
        </div>

        {/* Subdomain Info Banner */}
        <div className="mt-6 rounded-2xl bg-[#161B2B] border border-[#262F45] p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/40 flex items-center justify-center text-purple-300 shrink-0">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display font-bold text-sm sm:text-base text-white">
                Gratis Subdomain Resmi (.athenaa.my.id)
              </h4>
              <p className="text-xs text-slate-300 mt-0.5">
                Kami tidak menyediakan domain gratis (.com/.id), namun setiap pembelian paket sudah mendapatkan gratis subdomain seperti{' '}
                <span className="font-mono text-purple-300">namaproject.athenaa.my.id</span>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FAQ ACCORDION SECTION BELOW 'KENAPA KAMI?' */}
      <section
        id="faq"
        className="scroll-mt-20 border-t border-[#262F45]/70 pt-14"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-purple-400 uppercase tracking-wider mb-2">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>PERTANYAAN UMUM (FAQ)</span>
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
            Seputar Proses Deploy &amp; Pembayaran
          </h2>
          <div className="w-16 h-1 bg-[#7C3AED] mx-auto mt-2.5 rounded-full" />
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaqId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-xl border transition-colors overflow-hidden ${
                  isOpen
                    ? 'bg-[#161B2B] border-purple-500/60'
                    : 'bg-[#111522] border-[#262F45] hover:border-slate-600'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(item.id)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-display font-bold text-sm sm:text-base text-white">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-purple-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-[#262F45]/60">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. KONTAK SECTION */}
      <section
        id="kontak"
        className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-t border-[#262F45]/70 pt-14"
      >
        <div className="lg:col-span-5 space-y-4">
          <span className="font-mono text-xs font-semibold text-purple-400 uppercase tracking-wider">
            BANTUAN &amp; KONTAK
          </span>
          <h2 className="font-display font-extrabold text-2xl text-white">
            Ada Pertanyaan Seputar Paket?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Jika Anda bingung memilih paket untuk bot Discord, Telegram, WhatsApp, atau aplikasi web, silakan hubungi kami.
          </p>

          <div className="space-y-3 pt-2 text-xs sm:text-sm">
            <a
              href="https://wa.me/62895355473399?text=Halo%20Admin%20Athenaa%2C%20saya%20ingin%20bertanya%20seputar%20paket%20hosting."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3.5 rounded-xl bg-[#161B2B] border border-[#262F45] hover:border-emerald-500/60 transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
              <div>
                <div className="text-slate-400 text-xs">WhatsApp Admin (Fast Response)</div>
                <div className="font-mono text-emerald-300 font-semibold">
                  +62 895-3554-73399 (Klik untuk Chat)
                </div>
              </div>
            </a>

            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#161B2B] border border-[#262F45]">
              <Mail className="w-4 h-4 text-purple-400 shrink-0" />
              <div>
                <div className="text-slate-400 text-xs">Email &amp; Website</div>
                <div className="font-mono text-white font-semibold">
                  support@athenaa.my.id · athenaa.my.id
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl bg-[#161B2B] border border-[#262F45] p-6">
          {contactSubmitted ? (
            <div className="py-6 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <h3 className="font-display font-bold text-lg text-white">
                Pesan Berhasil Dikirim
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                Terima kasih, <strong className="text-white">{contactName}</strong>. Kami akan segera membalas ke{' '}
                <span className="font-mono text-purple-300">{contactWhatsApp}</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setContactSubmitted(false);
                  setContactName('');
                  setContactWhatsApp('');
                  setContactMessage('');
                }}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#111522] text-slate-200 border border-[#262F45] hover:border-purple-500 cursor-pointer"
              >
                Kirim Pesan Baru
              </button>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Nama
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Nama Anda"
                    className="w-full rounded-xl bg-[#111522] border border-[#262F45] px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#7C3AED]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-wa"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    WhatsApp / Email
                  </label>
                  <input
                    id="contact-wa"
                    type="text"
                    value={contactWhatsApp}
                    onChange={(e) => setContactWhatsApp(e.target.value)}
                    placeholder="0812xxxx / email@domain.com"
                    className="w-full rounded-xl bg-[#111522] border border-[#262F45] px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#7C3AED]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-msg"
                  className="block text-xs font-medium text-slate-300 mb-1.5"
                >
                  Pesan / Pertanyaan
                </label>
                <textarea
                  id="contact-msg"
                  rows={3}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Tulis pertanyaan Anda di sini..."
                  className="w-full rounded-xl bg-[#111522] border border-[#262F45] px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#7C3AED]"
                />
              </div>

              {contactError && (
                <p role="alert" className="text-xs text-rose-400 font-medium">
                  {contactError}
                </p>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#7C3AED] hover:bg-[#6D28D9] transition-colors cursor-pointer"
              >
                Kirim Pesan
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
