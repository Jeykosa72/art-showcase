<script setup lang="ts">
import HeroSection from './components/HeroSection.vue';
import KineticMarquee from './components/ui/KineticMarquee.vue';
import PinnedRulesSection from './components/PinnedRulesSection.vue';
import HorizontalGallery from './components/HorizontalGallery.vue';
import CategoryTabs from './components/CategoryTabs.vue';
</script>

<template>
  <div class="motion-sandbox">
    <!-- Hero Section: Kinetic Poster 100dvh -->
    <HeroSection />

    <!-- Kinetic Marquee Separator -->
    <KineticMarquee text="SHIRA.ART // COMMISSION OPEN // イラスト制作 // ANIME ILLUSTRATION" />

    <!-- Pinned Rules Section (Desktop) / Vertical Flow (Mobile) -->
    <PinnedRulesSection />

    <!-- Kinetic Marquee Separator -->
    <KineticMarquee text="FEATURED WORKS // 注目作品 // EDITORIAL DESIGN // ポートフォリオ" :speed="60" />

    <!-- Horizontal Parallax Gallery (Desktop) / Vertical Grid (Mobile) -->
    <HorizontalGallery />

    <!-- Kinetic Marquee Separator -->
    <KineticMarquee text="BROWSE CATEGORIES // カテゴリー // COMMISSION TYPES // 制作タイプ" :speed="45" />

    <!-- Category Tabs with Sakuga-Tabs Native + Anime.js Transitions -->
    <CategoryTabs />

    <!-- Footer -->
    <footer class="sandbox-footer">
      <div class="footer-content">
        <div class="footer-brand">
          <h3 class="footer-title">SHIRA.ART</h3>
          <p class="footer-subtitle japanese">シラ・アート</p>
        </div>

        <div class="footer-meta">
          <p class="technical">
            MOTION SANDBOX // モーションサンドボックス
          </p>
          <p class="footer-desc">
            Japanese Editorial Poster Design × Sakuga-VFX × Anime.js Kinematics
          </p>
          <p class="footer-tech technical">
            Vue 3 + Vite + GSAP + Anime.js + Sakuga-VFX
          </p>
        </div>

        <div class="footer-credits">
          <p class="technical">
            Design System: Yoyu Design (Editorial) + Ordix (Motion) + Sakuga-VFX (Components)
          </p>
          <p class="technical">
            © 2026 SHIRA.ART // All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.motion-sandbox {
  overflow-x: hidden;
  background-color: var(--bg-canvas);
}

.sandbox-footer {
  background-color: var(--ink-primary);
  color: var(--bg-surface);
  padding: 4rem 2rem;
  border-top: 3px solid var(--accent-info);
}

.footer-content {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 3rem;
}

.footer-brand {
  text-align: center;
}

.footer-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 3rem;
  font-weight: 700;
  letter-spacing: -0.03em;
  text-transform: uppercase;
  margin: 0 0 0.5rem 0;
  color: var(--accent-primary);
}

.footer-subtitle {
  font-size: 1.5rem;
  font-weight: 900;
  letter-spacing: 0.2em;
  margin: 0;
  color: var(--bg-surface);
}

.footer-meta {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.footer-meta p {
  margin: 0;
  color: var(--bg-surface-alt);
}

.footer-desc {
  font-family: 'Inter', sans-serif;
  font-size: 1.125rem;
  font-weight: 500;
}

.footer-tech {
  font-size: 0.875rem;
  letter-spacing: 0.05em;
}

.footer-credits {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding-top: 2rem;
  border-top: 2px solid var(--accent-info);
}

.footer-credits p {
  margin: 0;
  font-size: 0.75rem;
  letter-spacing: 0.05em;
  color: var(--ink-secondary);
}

@media (max-width: 768px) {
  .sandbox-footer {
    padding: 3rem 1rem;
  }

  .footer-title {
    font-size: 2rem;
  }

  .footer-subtitle {
    font-size: 1.125rem;
  }

  .footer-desc {
    font-size: 1rem;
  }

  .footer-credits p {
    font-size: 0.625rem;
  }
}
</style>
