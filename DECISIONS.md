# Architecture Decision Records (ADR)

## ADR-001: Monorepo dengan Workspace `packages/shared`
* **Konteks:** Logika kalkulasi harga komisi, pembulatan DP 50%, dan validasi transisi status pesanan wajib identik antara klien (Vue 3) dan server (Fastify v5).
* **Keputusan:** Menggunakan `pnpm workspaces` dengan pemisahan `apps/web`, `apps/api`, dan `packages/shared`.
* **Konsekuensi:** `apps/web` dan `apps/api` mengimpor skema Zod serta fungsi domain langsung dari `@art-showcase/shared`. Impor lintas aplikasi (`apps/web` -> `apps/api`) dilarang keras.

## ADR-002: Vendoring Lokal Komponen `sakuga-vfx`
* **Konteks:** `finktheartist/sakuga-vfx` adalah library Native Web Components (Custom Elements + Shadow DOM) tanpa rilis paket npm resmi.
* **Keputusan:** Menyalin `core.js` dan modul komponen terpilih ke `apps/web/src/vendor/sakuga/` serta mendaftarkan prefix `sakuga-*` pada `compilerOptions.isCustomElement` di Vite.
* **Konsekuensi:** Zero runtime overhead dari framework tambahan dan tema dikontrol murni melalui variabel CSS `--sk-*`.

## ADR-003: Pembulatan DP 50% ke Atas (Kelipatan Rp1.000)
* **Konteks:** MVP menggunakan metode transfer bank manual dan QRIS statis. Nominal ganjil menyulitkan rekonsiliasi mutasi rekening secara manual.
* **Keputusan:** Nominal tagihan DP 50% dihitung dengan rumus `Math.ceil((total * 0.5) / 1000) * 1000`, dan sisa pelunasan adalah `total - dpAmount`.

## ADR-004: Layered Architecture & Finite State Machine pada Backend
* **Konteks:** Mencegah kode bercampur di route handler Fastify serta memblokir perubahan status pesanan yang melompati alur produksi.
* **Keputusan:** Menerapkan pola `Route/Controller -> Service -> Repository` dan memvalidasi setiap mutasi status order melalui matriks transisi FSM eksplisit.

## ADR-005: PostgreSQL 16 dengan ULID (`CHAR(26)`) dan Master Data Dinamis
* **Konteks:** Sistem membutuhkan primary key yang dapat di-generate di sisi aplikasi tanpa menebak urutan ID seperti auto-increment integer, namun tetap terurut secara kronologis untuk efisiensi indeks B-Tree PostgreSQL. Selain itu, kategori karya dan aturan komisi harus dapat diubah ilustrator tanpa deployment ulang.
* **Keputusan:** Menggunakan `CHAR(26)` untuk seluruh primary key dan foreign key berbasis ULID, serta memindahkan kategori dan aturan *Do's & Don'ts* ke tabel master (`categories`, `commission_rules`).

## ADR-006: Xendit Payment Gateway untuk Dukungan Lokal (QRIS) & Internasional (USD)
* **Konteks:** Pembayaran manual digantikan sepenuhnya oleh payment gateway agar mendukung otomatisasi status antrean serta pembayaran dalam mata uang IDR maupun USD dari klien luar negeri, sementara Stripe tidak mendukung pencairan langsung ke rekening lokal Indonesia untuk entitas perorangan.
* **Keputusan:** Mengadopsi Xendit sebagai payment gateway utama di balik *interface* `PaymentGatewayProvider` (*Adapter Pattern*) dan mencatat setiap tagihan termin pada tabel `payment_transactions` dengan proteksi *idempotency*.
