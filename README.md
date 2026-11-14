# ATHENAA (`athenaa.my.id`) — Container & App Hosting Platform

> *"Your Code, Powered by Athenaa."*

---

## 📌 Informasi Tugas Akademik (Bisnis Digital)

Repositori dan aplikasi web ini dikembangkan untuk memenuhi **Tugas Mata Kuliah Bisnis Digital**.

| Keterangan | Detail |
| :--- | :--- |
| **Nama Mahasiswa** | **Aldi Nur Syarrifuddin** |
| **NIM** | **25.83.1188** |
| **Mata Kuliah** | Bisnis Digital |
| **Nama Brand Bisnis** | **ATHENAA** (`athenaa.my.id`) |
| **Kategori Bisnis** | Layanan Cloud Container & App Hosting (PaaS Lokal Indonesia) |

---

## 🚀 Gambaran Umum Bisnis Digital (ATHENAA)

**ATHENAA (`athenaa.my.id`)** adalah inovasi bisnis digital di bidang penyedia layanan *Container & Application Hosting* yang dirancang untuk memudahkan developer, pelajar, UMKM, hingga kreator bot (Discord, Telegram, WhatsApp, dan Web App) dalam men-deploy kode mereka ke server tanpa biaya mahal dan tanpa memerlukan kartu kredit internasional.

### Nilai Jual Utama (*Value Proposition*)
1. **Harga Terjangkau untuk Pasar Lokal**: Mulai dari **Rp 15.000/bulan** (*Paket Lite*).
2. **Pembayaran Instan via QRIS & Konfirmasi WhatsApp**: Mendukung e-wallet (GoPay, OVO, DANA, ShopeePay) dan Mobile Banking, lalu terhubung langsung ke WhatsApp Admin untuk verifikasi cepat.
3. **Gratis Subdomain Resmi (`.athenaa.my.id`)**: Setiap paket mendapatkan subdomain gratis seperti `namaproject.athenaa.my.id` tanpa biaya tambahan.
4. **Dukungan Multi-Bahasa (*Runtime Egg*)**: Mendukung 10 lingkungan runtime populer seperti Python, Node.js, Bun, Go, Rust, Java, PHP/Nginx WebHost, Chrome Puppeteer, Database Auto Backup, hingga Debian Linux.

---

## 📦 Daftar Paket Hosting (`HOSTING SOFTWARE`)

| Nama Paket | Kapasitas RAM | Penyimpanan | CPU Core | Lokasi Node | Harga / Bulan |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Paket Lite** | `250 MiB` | `3 GB NVMe SSD` | `1x Logical Core` | Yogyakarta / Asia Tenggara | **Rp 15.000** |
| **Paket Basic** | `500 MiB` | `6 GB NVMe SSD` | `1x Logical Core` | Yogyakarta / Asia Tenggara | **Rp 30.000** |
| **Paket Plus** | `1 GiB` | `12 GB NVMe SSD` | `2x Logical Core` | Asia Tenggara / Yogyakarta | **Rp 60.000** |
| **Paket Max** | `2 GiB` | `24 GB NVMe SSD` | `2x Logical Core` | Asia Tenggara / Yogyakarta | **Rp 100.000** |

---

## 🛠️ Fitur Utama Aplikasi Web

1. **Halaman Utama & Katalog Paket Interaktif (`#katalog-paket`)**
   - Filter pengurutan harga (termurah/termahal), filter lokasi server (`Yogyakarta ID-JOG` & `Asia Tenggara ID-JKT`), serta filter kapasitas RAM (`250 MiB` – `2 GiB`).
2. **Etalase Runtime Software Simetris (`#pilih-software`)**
   - Menampilkan 10 *runtime egg* yang didukung (`Bun`, `golang generic`, `node.js generic`, `Generic Java`, `rust generic`, `python generic`, `WebHost Egg`, `Chrome Nodejs`, `Database Auto Backup`, dan `Debian`) lengkap dengan filter kategori.
3. **Bagian "Kenapa Kami?", FAQ Accordion & Kontak (`#kenapa-kami`, `#faq`, `#kontak`)**
   - Penjelasan keunggulan infrastruktur (Latensi Rendah, Perlindungan DDoS hingga 16 Tbit/s, 100% NVMe SSD, dan Backup Otomatis 24 Jam).
   - Tanya-jawab interaktif (*Accordion FAQ*) seputar alur deploy, pembayaran QRIS, dan kebijakan subdomain.
4. **Sistem Autentikasi Pengguna & Panel Kontainer**
   - Registrasi akun, Login (Email/Password maupun Google Sign-In), serta Logout menggunakan **Firebase Authentication & Cloud Firestore**.
   - **Panel Kontainer**: Mengelola status server (`Start`, `Restart`, `Stop`) serta mengatur **Subdomain (`.athenaa.my.id`)** dan **GitHub Repository URL & Branch** kapan saja setelah server aktif.
5. **Alur Checkout Simple + Redirect WhatsApp Otomatis**
   - Pemesanan dibuat ringkas tanpa mewajibkan input repository atau subdomain di awal.
   - Setelah pembayaran QRIS, tombol konfirmasi langsung mengarahkan pengguna ke WhatsApp Admin (`https://wa.me/62895355473399`) dengan format pesan otomatis berisi email akun pengguna, paket yang dipilih, software runtime, dan total pembayaran.

---

## 💻 Teknologi yang Digunakan (*Tech Stack*)

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS v4, Lucide React Icons
- **Backend / Database & Auth**: Firebase Authentication & Cloud Firestore
- **Testing**: Node.js Built-in Test Runner (`node:test`) + `tsx`

---

## ▶️ Cara Menjalankan Proyek Secara Lokal

1. **Instal dependensi**:
   ```bash
   npm install
   ```

2. **Jalankan server pengembangan (*development server*)**:
   ```bash
   npm run dev
   ```
   Aplikasi akan berjalan di `http://localhost:3000`.

3. **Jalankan pengujian unit (*unit tests*)**:
   ```bash
   npx tsx --test src/utils/hostingLogic.test.ts
   ```

4. **Build untuk produksi**:
   ```bash
   npm run build
   ```

---

© 2026 **ATHENAA (`athenaa.my.id`)** — Disusun oleh **Aldi Nur Syarrifuddin (25.83.1188)** untuk Tugas Bisnis Digital.
