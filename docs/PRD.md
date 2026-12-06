# Product Requirements Document (PRD) — Art Showcase & Commission Platform

## 1. Informasi Proyek
* **Nama Repositori:** art-showcase
* **Author / Engineer:** Jeykosa72
* **Stack Utama:**
  * **Frontend:** Vue 3 (Composition API) + Vite + TypeScript + Tailwind CSS + GSAP + Anime.js + Sakuga-VFX
  * **Backend:** Node.js v22 LTS + Fastify v5 + TypeScript + Zod + Prisma/Drizzle + SQLite (Dev) / PostgreSQL (Prod)
  * **Shared:** Workspace TypeScript (`packages/shared`) untuk kontrak skema Zod dan kalkulator harga
* **Arah Desain:** Neo-Brutalism x Anime (Border tegas, hard box-shadow, kontras tinggi, animasi impact frame).

---

## 2. Scope Lock (Batasan Tegas MVP vs. Fase Lanjutan)

| Modul / Fitur | Fase 1: MVP (Wajib Rilis) | Fase 2 & 3 (Out of Scope MVP) |
| :--- | :--- | :--- |
| **Galeri Karya** | Showcase & Commission Portfolio dengan filter kategori (`Ready`, `Custom`, `Tradi`, `Scrapbook`) dan Lightbox detail. | DRM canvas atau proteksi anti-scraping tingkat lanjut. |
| **Aturan Komisi** | Daftar interaktif *Do's & Don'ts* dan estimasi *turnaround time*. | Tanda tangan kontrak digital otomatis. |
| **Kalkulator Harga** | Paket dasar + *checklist* *add-on* + kalkulasi otomatis Total & nominal DP 50%. | Pengali *Commercial License* (50%-200%) & biaya *NDA/Privacy*. |
| **Checkout Order** | Input data klien (Nama, Kontak WA/Discord/Email), *brief* teks, dan unggah maksimal 3 gambar referensi. | *Character sheet builder* & *moodboard* interaktif. |
| **Pembayaran** | Transfer Manual (tampil QRIS/Rekening statis + form upload bukti bayar untuk DP maupun Pelunasan). | Integrasi *Payment Gateway* (Midtrans/Xendit) & kalkulasi fee admin otomatis. |
| **Progress Tracker** | Pelacakan publik via Kode Order unik (`ORD-YYYYMMDD-XXXX`) dengan linimasa 8 status. | Auto-watermark via `sharp` pada preview & notifikasi otomatis WhatsApp/Email. |
| **Manajemen Revisi** | Perubahan ke status `REVISION_1` dilakukan manual oleh Admin setelah diskusi dengan klien. | Pembatasan kuota klik revisi otomatis & *auto-generate* *add-on invoice*. |
| **Logistik Fisik** | Catatan alamat manual di kolom *brief* untuk kategori `Tradi` & `Scrapbook`. | Integrasi API ongkos kirim (RajaOngkir) & pelacakan resi otomatis. |
| **Ulasan Klien** | Ditunda. | Rating & ulasan terverifikasi setelah status `HANDOVER`. |
| **Admin Dashboard** | Login tunggal Admin, CRUD Galeri, CRUD Paket/Checklist Harga, Manajemen Status Order & Verifikasi Bukti Bayar. | Laporan analitik bulanan, manajemen kuota slot otomatis, dan multi-user. |

---

## 3. Aturan Bisnis Inti (Business Logic Rules)

### A. Formula Kalkulasi Harga & Pembulatan DP 50%
Perhitungan wajib dieksekusi di Frontend untuk pratinjau instan dan dihitung ulang secara independen di Backend menggunakan fungsi bersama di `packages/shared`:

1. **Total Harga Pesanan:**
   $$\text{TotalHarga} = \text{HargaPaketDasar} + \sum_{i=1}^{n} \text{HargaAddon}_i$$
2. **Skema Pembayaran:**
   * **Lunas Awal (`FULL`):**
     $$\text{TagihanTahap1} = \text{TotalHarga}, \quad \text{SisaTagihan} = 0$$
   * **DP 50% (`DP_50`):**
     Nominal DP dibulatkan ke atas ke kelipatan Rp1.000 terdekat untuk memudahkan transfer manual:
     $$\text{TagihanTahap1 (DP)} = \lceil (\text{TotalHarga} \times 0.5) / 1000 \rceil \times 1000$$
     $$\text{SisaTagihan (Pelunasan)} = \text{TotalHarga} - \text{TagihanTahap1 (DP)}$$

### B. Finite State Machine (Transisi Status Pesanan)
Backend wajib menolak permintaan perubahan status yang melanggar graf transisi berikut:

1. `UNPAID_DP` (Belum Lunas DP / Menunggu Verifikasi Bayar Awal)
   * -> `QUEUED` (Bukti DP atau Lunas terverifikasi valid oleh Admin)
   * -> `CANCELLED` (Pesanan dibatalkan atau melewati batas bayar)
2. `QUEUED` (Antri Pengerjaan)
   * -> `PROGRESS_1` (Artis memulai sketsa awal)
3. `PROGRESS_1` (Progres 1 — Sketsa)
   * -> `REVISION_1` (Klien meminta penyesuaian sketsa)
   * -> `PROGRESS_2` (Sketsa disetujui tanpa revisi, lanjut Lineart/Base Color)
4. `REVISION_1` (Revisi 1)
   * -> `PROGRESS_2` (Revisi disetujui, lanjut Lineart/Base Color)
5. `PROGRESS_2` (Progres 2 — Lineart / Base Color)
   * -> `PROGRESS_3` (Lanjut tahap Rendering / Finishing)
6. `PROGRESS_3` (Progres 3 — Rendering / Finishing)
   * -> `COMPLETED` (Karya selesai; untuk skema `DP_50`, klien wajib melunasi `SisaTagihan` pada tahap ini)
7. `COMPLETED` (Selesai — Menunggu Pelunasan / Finalisasi)
   * -> `HANDOVER` (Serah Terima; syarat mutlak: `paymentStatus === 'PAID_FULL'`, tautan file resolusi penuh dibuka)
