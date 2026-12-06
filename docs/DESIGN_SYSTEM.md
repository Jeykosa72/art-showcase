# Design System & Motion Tokens — Neo-Brutalism x Anime

## 1. Prinsip Visual & Anti-Slop Rules
* **Karakter Visual:** Perpaduan struktur grid tegas khas Neo-Brutalism (garis tepi hitam tebal, *hard offset shadow*, kontras tinggi tanpa gradasi) dengan dinamika *impact frame* dan tipografi bergaya manga/anime.
* **Larangan Keras:** Dilarang menggunakan `backdrop-blur` (*glassmorphism*), *soft drop-shadow* dengan nilai blur > 0px, sudut membulat besar (`rounded-xl` ke atas), atau palet gradasi neon lembut.

---

## 2. Color Tokens & Pemetaan Variabel `sakuga-vfx` (`--sk-*`)

Seluruh komponen Web Component `<sakuga-*>` dikontrol melalui variabel CSS root berikut:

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

  /* Sakuga-VFX Shadow DOM Overrides */
  --sk-bw: var(--border-width);
  --sk-r: var(--radius-sharp);
  --sk-ink: var(--ink-primary);
  --sk-card: var(--bg-surface);
  --sk-acc: var(--accent-primary);
  --sk-alt-line: var(--ink-primary);
  --sk-alt-sh: var(--shadow-hard-sm);
}

3. Tipografi (Google Fonts)
Display & Headings: 'Space Grotesk' (Weight: 700, tracking rapat -0.03em, uppercase untuk judul section dan badge status).

Body & UI Controls: 'Inter' (Weight: 400, 500, 700; tinggi baris 1.5 untuk keterbacaan brief dan aturan komisi).

Manga SFX / Annotation Callout: 'Caveat' atau 'Space Mono' (untuk kode pesanan ORD-..., label harga kalkulator, dan anotasi ilustrasi).

4. Arsitektur Animasi & Motion Tokens (GSAP + Anime.js + Sakuga-VFX)
A. Pembagian Tanggung Jawab Library Animasi
Sakuga-VFX (<sakuga-button>, <sakuga-tabs>, <sakuga-progress>, <sakuga-rating>, <sakuga-toast>): Menangani micro-interaction klik tombol (squash & stretch, impact frame), perpindahan tab, dan indikator progres.

GSAP + ScrollTrigger: Menangani animasi berbasis guliran (pinned slide pada bagian aturan Do's & Don'ts, horizontal parallax gallery untuk etalase karya unggulan, dan reveal kartu).

Anime.js: Menangani transisi komponen saat perpindahan menu/tab dan stagger kemunculan item kalkulator harga.

B. Standar Siklus Hidup & Performa 60fps
Isolasi Memori Vue 3: Setiap komponen yang menggunakan GSAP wajib menginisialisasi let ctx: gsap.Context di dalam onMounted(() => { ctx = gsap.context(() => { ... }, rootRef.value); }) dan wajib membersihkan seluruh tween serta pin di dalam onUnmounted(() => ctx?.revert()).

GPU-Only Properties: Hanya menganimasikan transform (translate3d, scale, rotate), opacity, dan clip-path.

Aksesibilitas (prefers-reduced-motion): Membungkus animasi guliran berat di dalam gsap.matchMedia() agar pengguna dengan preferensi reduced motion tetap mendapatkan tata letak statis yang utuh tanpa scroll lock
