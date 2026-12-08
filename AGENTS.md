# Engineering Guardrails & Architecture Rules

## 1. Peran & Standar Kualitas Kode
* Bertindak sebagai Senior Full-Stack Engineer. Prioritaskan *clean code*, modularitas, *strict TypeScript* (`noImplicitAny: true`), dan pemisahan tanggung jawab (*separation of concerns*).
* Dilarang keras menyisipkan emoji atau ikon dekoratif dalam kode, komentar, maupun dokumen teknis.
* Selalu gunakan sintaks `zsh` untuk instruksi perintah shell.

## 2. Standar Database & Identifier
* Database wajib menggunakan PostgreSQL 16.
* Seluruh *primary key* wajib menggunakan **ULID** (`CHAR(26)`) yang di-generate di layer Service backend (library `ulid`). Dilarang menggunakan auto-increment integer maupun UUID v4 acak.
* Master data seperti kategori karya (`categories`) dan aturan komisi (`commission_rules`) wajib bersifat dinamis dari database, dilarang mengunci nilai enum statis di kode.

## 3. Batas Arsitektur Monorepo
* `packages/shared`: Sumber kebenaran tunggal (*Single Source of Truth*) untuk skema validasi Zod, tipe data domain, kalkulator harga multi-currency (`IDR`/`USD`), dan matriks *Finite State Machine* (FSM).
* `apps/api`: Fastify v5 + TypeScript. Wajib mengikuti alur lapisan:
  1. `routes/` (Definisi endpoint & validasi skema input/output via Zod)
  2. `controllers/` (Parsing HTTP request/response, tanpa logika bisnis)
  3. `services/` (Logika bisnis, eksekusi FSM, perhitungan harga ulang di server)
  4. `repositories/` (Akses query PostgreSQL terisolasi)
  5. `providers/payment/` (Adapter pattern untuk integrasi Xendit Invoice & Webhook)
* `apps/web`: Vue 3 (`<script setup lang="ts">`) + Vite + Tailwind CSS + GSAP + Anime.js + Sakuga-VFX.

## 4. Aturan Estetika UI (Neo-Brutalism x Anime) & Anti-Slop
* Gunakan *border* solid tebal (`2px`–`3px`), *hard box-shadow* tanpa blur (`4px 4px 0px #111111`), sudut tajam (`0px`–`2px`), dan kontras warna tinggi.
* Dilarang menggunakan gaya generik AI: *glassmorphism* (`backdrop-blur`), gradasi ungu-biru lembut, *rounded-2xl* berlebihan, atau bayangan kabur (*soft drop-shadow*).
* Komponen `<sakuga-*>` harus dikustomisasi menggunakan token variabel CSS `--sk-*` pada level root/tema.

## 5. Aturan Wajib Animasi & Manajemen Memori (GSAP)
* Setiap penggunaan GSAP dan `ScrollTrigger` di dalam komponen Vue wajib dibungkus di dalam `gsap.context()` pada hook `onMounted`.
* Wajib memanggil `ctx.revert()` di dalam hook `onUnmounted` untuk mencegah kebocoran memori dan kerusakan tata letak *scroll* saat perpindahan halaman SPA.
* Animasikan hanya properti GPU-composited (`transform`, `opacity`, `clip-path`). Dilarang menganimasikan `width`, `height`, `top`, `left`, atau `box-shadow` secara langsung.

## 6. Keamanan & Idempotency Pembayaran
* Harga total dan nominal DP yang dikirim dari frontend tidak boleh dipercaya secara langsung. Backend wajib menghitung ulang total berdasarkan `packageId`, `addonIds`, dan `currency` (`IDR`/`USD`) dari database.
* Endpoint webhook Xendit wajib memverifikasi header `x-callback-token` secara *constant-time* dan mengecek `idempotency_key` pada tabel `payment_transactions` sebelum memicu transisi status FSM dari `UNPAID_DP` ke `QUEUED`.
* Validasi setiap unggahan file gambar referensi berdasarkan MIME type (`image/jpeg`, `image/png`, `image/webp`) dan batas ukuran maksimal 5MB.

## 7. Standar Implementasi Animasi (Library-First Policy)
* Dilarang menulis animasi manual menggunakan vanilla JavaScript (`requestAnimationFrame` kustom, manipulasi style DOM manual berulang, atau perhitungan *interpolation* sendiri).
* Seluruh efek animasi wajib menggunakan kombinasi **GSAP** (termasuk `ScrollTrigger`), **Anime.js**, komponen `<sakuga-*>`, atau transisi bawaan **Vue 3** (`<Transition>` / `<TransitionGroup>`).
* Pembuatan animasi manual hanya diperbolehkan sebagai opsi terakhir apabila secara teknis tidak didukung oleh GSAP, Anime.js, maupun Vue 3, dan wajib disertai alasan teknis pada komentar kode.
