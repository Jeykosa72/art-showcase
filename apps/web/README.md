# Art Showcase - Apps/Web

## Fase 4: UI Wireframing & Motion Sandbox

Frontend Vue 3 application untuk Art Showcase & Commission Platform dengan fokus pada eksplorasi desain Neo-Brutalism x Anime dan testing animasi menggunakan GSAP, Anime.js, dan Sakuga-VFX.

## Tech Stack

- **Framework**: Vue 3 (Composition API + `<script setup lang="ts">`)
- **Build Tool**: Vite 5
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS + Custom CSS Tokens
- **Animation Libraries**:
  - GSAP 3 + ScrollTrigger (scroll-based animations)
  - Anime.js (micro-transitions & stagger)
  - Sakuga-VFX (Web Components for UI interactions)
- **Fonts**: Space Grotesk (Display), Inter (Body), Space Mono (Monospace)

## Project Structure

```
apps/web/
├── public/                 # Static assets
├── src/
│   ├── assets/
│   │   └── styles/        # Global styles & tokens
│   ├── components/        # Vue components
│   ├── mock/              # Mock data (JSON)
│   ├── vendor/
│   │   └── sakuga/        # Vendored Sakuga-VFX components
│   ├── App.vue
│   ├── MotionSandbox.vue  # Main sandbox page
│   ├── main.ts            # Entry point
│   └── vite-env.d.ts      # Type definitions
├── index.html
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Development

```zsh
# Install dependencies
pnpm install

# Start dev server (auto port 5174, fallback 5175)
pnpm dev

# Type check
pnpm type-check

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Motion Sandbox Components

### 1. HeroSection
- GSAP timeline animation untuk title, subtitle, dan CTA
- Menggunakan `<sakuga-button>` untuk interactive buttons
- GPU-optimized animations (transform, opacity)

### 2. PinnedRulesSection
- GSAP ScrollTrigger pin effect untuk "Do's & Don'ts"
- Stagger list items animation
- Scroll-locked panel dengan scrub animation

### 3. HorizontalGallery
- GSAP horizontal parallax scroll effect
- Featured artworks dengan scale & opacity parallax
- Full-width pinned horizontal scroller

### 4. CategoryTabs
- Anime.js stagger animation untuk filtered items
- Vue `<TransitionGroup>` untuk enter/leave transitions
- Dynamic category filtering (All, Ready, Custom, Tradi, Scrapbook)

## Design System Compliance

Mengikuti aturan ketat dari `docs/DESIGN_SYSTEM.md`:

- **Neo-Brutalism**: Border 3px solid, hard box-shadow tanpa blur, sudut tajam (0px)
- **Anti-Slop**: Tidak ada glassmorphism, soft shadow, atau rounded-2xl
- **Typography**: Space Grotesk (Display), Inter (Body), Space Mono (Code)
- **Color Tokens**: CSS variables `--sk-*` untuk Sakuga-VFX theming
- **Animation**: Library-first policy (GSAP/Anime.js/Sakuga/Vue Transition)
- **Memory Management**: GSAP context isolation dengan `ctx.revert()` di `onUnmounted`

## GSAP Memory Management Pattern

```typescript
import { ref, onMounted, onUnmounted } from 'vue';
import { gsap } from 'gsap';

const rootRef = ref<HTMLElement | null>(null);
let ctx: gsap.Context | null = null;

onMounted(() => {
  if (!rootRef.value) return;
  
  ctx = gsap.context(() => {
    // All GSAP animations here
    gsap.to('.element', { x: 100 });
  }, rootRef.value);
});

onUnmounted(() => {
  ctx?.revert(); // Cleanup all animations
});
```

## Mock Data

Mock artworks JSON contains 10 sample artworks with categories:
- **Ready**: Pre-designed characters
- **Custom**: Fully custom commissions
- **Tradi**: Traditional media (watercolor, ink)
- **Scrapbook**: Concept sketches & studies

Placeholder images menggunakan `picsum.photos` dengan seed untuk konsistensi.

## Notes

- Port dev server: **5174** (auto fallback jika sudah digunakan)
- Sakuga-VFX components di-vendor lokal di `src/vendor/sakuga/`
- Vite `isCustomElement` configured untuk recognize `sakuga-*` tags
- Strict TypeScript mode enabled (`noImplicitAny: true`)
- Fonts self-hosted via `@font-face` di `index.html`

## Next Steps (Post-Sandbox)

1. Integrate `packages/shared` untuk type safety & validation
2. Connect to `apps/api` backend endpoints
3. Implement real image upload & preview
4. Add commission calculator component
5. Build order checkout flow
6. Implement payment integration (Xendit)
