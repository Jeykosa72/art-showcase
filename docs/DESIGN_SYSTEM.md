# Design System & Motion Tokens — shira.art (Sakuga-VFX x Yoyu/Ordix Editorial)

## 1. Identitas Brand & Arah Seni

- **Brand Name:** `shira.art` (`SHIRA.ART // シラ・アート`)
- **Karakter Visual & Kinetika:**
  - **Editorial Layout (Yoyu Design):** Tata letak poster Jepang asimetris, aksen teks vertikal (`writing-mode: vertical-rl`), label teknis/frame (`FRM_01`, `ARCHIVE`), tanda registrasi sudut (`+`), dan pembatas *kinetic marquee*.
  - **Motion & Transitions (Ordix):** *Split-text line masking* (`overflow: hidden`), kurva *easing* tajam `cubicBezier(0.16, 1, 0.3, 1)`, dan transisi grid berjenjang (*staggered reveal*) via Anime.js.
  - **Component & Color Base (Sakuga-VFX):** Mengadopsi estetika asli library `sakuga-vfx` (garis tepi biru komik/cobalt, efek *impact frame*, pegas mekanis) dari `apps/web/src/vendor/sakuga/core.js`.
- **Aturan Token `sakuga-vfx` (`--sk-*`):** Dilarang menimpa variabel `--sk-ink`, `--sk-alt-line`, atau `--sk-alt-sh` menjadi hitam polos (`#111111`). Gunakan palet bawaan `core.js` pada kartu (*card*), badge, dan pembatas panel agar UI menyatu secara visual.
- **Larangan Keras (Anti-Slop):**
  - Dilarang menggunakan `backdrop-blur` (*glassmorphism*) atau gradasi lembut generik AI.
  - Dilarang membangun komponen UI kustom jika komponen tersebut sudah tersedia di `apps/web/src/vendor/sakuga/` (`button`, `tabs`, `progress`, `rating`, `toast`, `gallery`).

---

## 2. Color Tokens & Pemetaan Variabel `sakuga-vfx`

Token warna global dan penyesuaian struktural Web Component `<sakuga-*>` dikontrol melalui variabel CSS root berikut:

```css
:root {
  /* Core Surfaces & Ink */
  --bg-canvas: #F4F3EE;
  --bg-surface: #FFFFFF;
  --bg-surface-alt: #EAE6DF;
  --ink-primary: #111111;
  --ink-secondary: #3F3F46;

  /* High-Contrast Anime Accents */
  --accent-primary: #FF3E00;   /* Vermilion Impact */
  --accent-secondary: #FFD600; /* Cyber Manga Yellow */
  --accent-info: #0057FF;      /* Cobalt Ink */
  --accent-success: #00C853;   /* Verified Green */
  --accent-danger: #D50000;    /* Alert Red */

  /* Neo-Brutalist Geometry */
  --border-width: 3px;
  --radius-sharp: 0px;
  --shadow-hard-sm: 3px 3px 0px #111111;
  --shadow-hard-md: 6px 6px 0px #111111;
  --shadow-hard-lg: 10px 10px 0px #111111;

  /* Sakuga-VFX Structural Overrides (Biarkan --sk-ink, --sk-alt-line, --sk-alt-sh bawaan core.js) */
  --sk-bw: var(--border-width);
  --sk-r: var(--radius-sharp);
  --sk-card: var(--bg-surface);
  --sk-acc: var(--accent-primary);
}
```

---

## 3. Tipografi & Hierarki Editorial

### 3.1 Konfigurasi Font (`@font-face` / Google Fonts)

Gunakan definisi `@font-face` lokal/self-hosted berikut:

```css
@font-face {
  font-family: 'Caveat';
  font-style: normal;
  font-weight: 700;
  src: url(https://gstatic.com) format('truetype');
}
@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 400;
  src: url(https://gstatic.com) format('truetype');
}
@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 500;
  src: url(https://gstatic.com) format('truetype');
}
@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 700;
  src: url(https://gstatic.com) format('truetype');
}
@font-face {
  font-family: 'Noto Sans JP';
  font-style: normal;
  font-weight: 700;
  src: url(https://gstatic.com) format('truetype');
}
@font-face {
  font-family: 'Noto Sans JP';
  font-style: normal;
  font-weight: 900;
  src: url(https://gstatic.com) format('truetype');
}
@font-face {
  font-family: 'Space Grotesk';
  font-style: normal;
  font-weight: 700;
  src: url(https://gstatic.com) format('truetype');
}
@font-face {
  font-family: 'Space Mono';
  font-style: normal;
  font-weight: 400;
  src: url(https://gstatic.com) format('truetype');
}
@font-face {
  font-family: 'Space Mono';
  font-style: normal;
  font-weight: 700;
  src: url(https://gstatic.com) format('truetype');
}
```

### 3.2 Peran & Skala Tipografi

- **Display & Headings:** `'Space Grotesk'` (`700`, tracking rapat `-0.03em`, *line-height* `0.95`, uppercase untuk judul section dan badge status).
- **Japanese Editorial Accents:** `'Noto Sans JP'` (`700`, `900`, khusus subtitle Katakana/Kanji dan aksen vertikal).
- **Body & UI Controls:** `'Inter'` (`400`, `500`, `700`, *line-height* `1.5` untuk keterbacaan brief dan aturan komisi).
- **Technical & Manga SFX Callout:** `'Space Mono'` (`400`, `700`) atau `'Caveat'` (`700`) khusus indeks frame (`FRM_01`), kode pesanan (`ORD-...`), label harga kalkulator, dan anotasi ilustrasi.

### 3.3 Komposisi Judul Section (`SectionHeader.vue`)

- Dilarang merender `H1` atau `H2` sebagai teks polos satu baris.
- Setiap judul section wajib terdiri dari:
  1. Indeks teknis `Space Mono` + subtitle Katakana/Kanji (`Noto Sans JP`).
  2. Judul utama `Space Grotesk` ukuran masif (*line-height* `0.95`) yang dibungkus masker `overflow: hidden` untuk animasi masuk, serta dapat dipadukan dengan garis kecepatan SVG, bingkai panel miring, atau pola halftone CSS.
  3. Garis pembatas tegas bertoken warna Sakuga dengan tanda silang registrasi `+` di kedua ujungnya.

---

## 4. Arsitektur Komponen Dekorasi Visual

Aplikasi wajib memiliki komponen visual reusable di `apps/web/src/components/ui/`:

- `KineticMarquee.vue`: Pita teks berjalan tanpa henti (*seamless loop* via GSAP/Anime.js) memadukan teks Inggris dan Jepang (`SHIRA.ART // COMMISSION OPEN // イラスト制作`).
- `EditorialFrame.vue`: Pembungkus kartu karya dengan bingkai bergaya *keyframe* animasi, label nomor urut pojok, dan efek *hover* elevasi tajam.
- `SectionHeader.vue`: Header poster editorial standar untuk seluruh bagian halaman.

---

## 5. Arsitektur Animasi & Motion Tokens

### 5.1 Pembagian Tanggung Jawab (Library-First)

Prioritaskan penggunaan library resmi berikut dan hindari penulisan loop animasi vanilla JS manual kecuali terdapat keterbatasan teknis eksplisit:

- **Sakuga-VFX (`<sakuga-button>`, `<sakuga-tabs>`, `<sakuga-progress>`, `<sakuga-rating>`, `<sakuga-toast>`):** Menangani micro-interaction klik tombol (*squash & stretch*, *impact frame*), perpindahan tab internal, dan indikator progres.
- **GSAP + ScrollTrigger:** Menangani timeline kompleks dan animasi berbasis guliran (*pinned slide* pada bagian Do's & Don'ts, *horizontal parallax gallery* pada etalase karya unggulan, serta reveal kartu).
- **Anime.js + Vue `<Transition>`:** Menangani animasi *mount* awal, transisi keluar-masuk elemen kondisional, perpindahan menu/filter kategori, dan efek stagger pada daftar item kalkulator harga.

### 5.2 Koreografi Transisi & Interaksi

- **Hero Entrance (Anime.js Timeline):** Animasi berurutan saat *mount*: garis kisi latar -> *split-text* baris `H1` (`translateY: ['115%', '0%']`, `rotate: [2, 0]`, `easing: 'cubicBezier(0.16, 1, 0.3, 1)'`) -> kartu karya utama -> `<sakuga-button>`.
- **Tab & Filter Transition (Anime.js + `<Transition mode="out-in">`):** Saat `<sakuga-tabs>` atau filter kategori berpindah, elemen lama keluar bersih sebelum elemen baru dirender. Grid kartu baru dianimasikan bergaya potongan panel manga menggunakan `anime.stagger(55, { from: 'first' })` pada properti `translateY`/`translateX`, `skewY`/`skewX`, `scale`, dan `opacity` dengan kurva tajam `cubicBezier(0.16, 1, 0.3, 1)` atau `easeOutExpo`.

### 5.3 Standar Responsif & Aksesibilitas (`gsap.matchMedia`)

Seluruh animasi guliran berat wajib dibungkus di dalam `gsap.matchMedia()` untuk menangani perbedaan viewport dan preferensi sistem:

- **Desktop (`(min-width: 768px)`):** Fitur ScrollTrigger dengan `pin: true` (seperti tata letak split *sticky/pinned* pada Do's & Don'ts) dan *horizontal parallax scroll* pada galeri karya unggulan hanya diperbolehkan pada breakpoint ini.
- **Mobile (`(max-width: 767px)`):** `pin: true` dan *horizontal scroll* wajib dimatikan. Seluruh section mengalir vertikal secara alami (*normal document flow*) dengan animasi reveal ringan (`opacity` dan `translateY`) saat elemen masuk ke viewport.
- **Reduced Motion (`(prefers-reduced-motion: reduce)`):** Nonaktifkan seluruh animasi guliran berat dan transisi ekstrem agar pengguna mendapatkan tata letak statis yang utuh tanpa *scroll lock*.

### 5.4 Siklus Hidup Memori & Performa 60fps

- **Isolasi Memori Vue 3:** Setiap komponen yang menginisialisasi GSAP wajib membungkus seluruh tween dan ScrollTrigger di dalam `gsap.context()` pada `onMounted` serta membersihkannya via `ctx?.revert()` pada `onUnmounted`:

```ts
let ctx: gsap.Context | null = null;

onMounted(() => {
  ctx = gsap.context(() => {
    // Inisialisasi GSAP & ScrollTrigger di sini
  }, rootRef.value);
});

onUnmounted(() => {
  ctx?.revert();
});
```

- **GPU-Only Properties:** Hanya menganimasikan properti yang diproses oleh compositor GPU (`transform: translate3d`, `scale`, `rotate`, `skew`, `opacity`, dan `clip-path`). Dilarang menganimasikan properti pemicu *layout reflow* seperti `width`, `height`, `top`, `left`, atau `margin`.
