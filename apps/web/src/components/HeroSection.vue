<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import anime from 'animejs';
import artworksData from '@/mock/artworks.json';

interface Artwork {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
}

const heroRef = ref<HTMLElement | null>(null);
const featuredArtworks = (artworksData as Artwork[]).slice(0, 3);

const scrollToSection = (sectionId: string): void => {
  const target = document.querySelector(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

const splitTextToLetters = (text: string): string[] => {
  return text.split('');
};

onMounted(() => {
  if (!heroRef.value) return;

  const timeline = anime.timeline({
    easing: 'cubicBezier(0.16, 1, 0.3, 1)'
  });

  timeline
    .add({
      targets: '.grid-pattern',
      opacity: [0, 0.4],
      duration: 800
    })
    .add({
      targets: '.watermark-shira',
      translateY: [100, 0],
      opacity: [0, 0.1],
      duration: 1200,
      easing: 'easeOutExpo'
    }, '-=400')
    .add({
      targets: '.hero-letter',
      translateX: (el: HTMLElement, i: number) => {
        const directions = [0, 0, 100, -100]; // center, center, right, left
        return [directions[i % 4], 0];
      },
      translateY: (el: HTMLElement, i: number) => {
        const directions = [-100, 100, 0, 0]; // top, bottom, center, center
        return [directions[i % 4], 0];
      },
      opacity: [0, 1],
      duration: 1200,
      delay: anime.stagger(40)
    }, '-=800')
    .add({
      targets: '.hero-subtitle',
      translateY: [30, 0],
      opacity: [0, 1],
      duration: 800
    }, '-=600')
    .add({
      targets: '.featured-card',
      translateY: [60, 0],
      scale: [0.9, 1],
      opacity: [0, 1],
      duration: 1000,
      delay: anime.stagger(150)
    }, '-=600')
    .add({
      targets: '.hero-cta',
      scale: [0.8, 1],
      opacity: [0, 1],
      duration: 600
    }, '-=400')
    .add({
      targets: '.vertical-text',
      translateX: [30, 0],
      opacity: [0, 1],
      duration: 800,
      delay: anime.stagger(100)
    }, '-=1000');
});

onUnmounted(() => {
  anime.remove('.grid-pattern, .watermark-shira, .hero-letter, .hero-subtitle, .featured-card, .hero-cta, .vertical-text');
});
</script>

<template>
  <section ref="heroRef" class="hero-section">
    <!-- Blueprint Grid Background -->
    <div class="grid-pattern"></div>

    <!-- Watermark SHIRA -->
    <div class="watermark-shira">SHIRA</div>

    <!-- Vertical Japanese Text Rails -->
    <div class="vertical-text vertical-left japanese">
      シラ・アート
    </div>
    <div class="vertical-text vertical-right japanese">
      コミッション受付中
    </div>

    <!-- Hero Content -->
    <div class="hero-content">
      <!-- Split-text Title with Per-Letter Multi-Direction Animation -->
      <h1 class="hero-title">
        <div class="hero-word">
          <span
            v-for="(letter, index) in splitTextToLetters('SHIRA.ART')"
            :key="`line1-${index}`"
            class="hero-letter"
          >{{ letter === '.' ? '.' : letter }}</span>
        </div>
        <div class="hero-word">
          <span
            v-for="(letter, index) in splitTextToLetters('COMMISSION')"
            :key="`line2-${index}`"
            class="hero-letter"
          >{{ letter }}</span>
        </div>
        <div class="hero-word">
          <span
            v-for="(letter, index) in splitTextToLetters('PLATFORM')"
            :key="`line3-${index}`"
            class="hero-letter"
          >{{ letter }}</span>
        </div>
      </h1>

      <!-- Subtitle -->
      <p class="hero-subtitle">
        Japanese Editorial Poster Design // Sakuga-VFX Motion System
      </p>

      <!-- Featured Cards Layered -->
      <div class="featured-cards">
        <div
          v-for="(artwork, index) in featuredArtworks"
          :key="artwork.id"
          class="featured-card"
          :style="{ zIndex: featuredArtworks.length - index }"
        >
          <div class="card-image">
            <img :src="artwork.imageUrl" :alt="artwork.title" loading="eager" />
          </div>
          <div class="card-label technical">
            FRM_0{{ index + 1 }}
          </div>
        </div>
      </div>

      <!-- CTA Buttons with Scroll Functionality -->
      <div class="hero-cta">
        <sakuga-button variant="primary" @click="scrollToSection('#category-section')">
          開始する // START
        </sakuga-button>
        <sakuga-button variant="secondary" @click="scrollToSection('#featured-works')">
          作品を見る // GALLERY
        </sakuga-button>
      </div>
    </div>

    <!-- Technical Frame Corner -->
    <div class="corner-frame corner-tl"></div>
    <div class="corner-frame corner-tr"></div>
    <div class="corner-frame corner-bl"></div>
    <div class="corner-frame corner-br"></div>
  </section>
</template>

<style scoped>
.hero-section {
  position: relative;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background-color: var(--bg-canvas);
  overflow: hidden;
}

.grid-pattern {
  position: absolute;
  inset: 0;
  opacity: 0;
  background-image:
    repeating-linear-gradient(0deg, transparent, transparent 19px, var(--accent-info) 19px, var(--accent-info) 20px),
    repeating-linear-gradient(90deg, transparent, transparent 19px, var(--accent-info) 19px, var(--accent-info) 20px),
    radial-gradient(circle at 50% 50%, transparent 2px, var(--bg-canvas) 2px);
  background-size: 20px 20px, 20px 20px, 4px 4px;
  pointer-events: none;
}

.watermark-shira {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(10rem, 30vw, 25rem);
  font-weight: 700;
  color: var(--accent-info);
  opacity: 0;
  pointer-events: none;
  user-select: none;
  line-height: 1;
  letter-spacing: -0.05em;
}

.vertical-text {
  position: absolute;
  writing-mode: vertical-rl;
  font-size: 1.5rem;
  font-weight: 900;
  letter-spacing: 0.2em;
  color: var(--ink-primary);
  opacity: 0;
  user-select: none;
}

.vertical-left {
  top: 2rem;
  left: 2rem;
}

.vertical-right {
  top: 2rem;
  right: 2rem;
}

.hero-content {
  position: relative;
  z-index: 10;
  max-width: 1200px;
  width: 100%;
  text-align: center;
}

.hero-title {
  margin: 0 0 2rem 0;
  line-height: 0.95;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.hero-word {
  display: inline-block;
  font-size: clamp(3rem, 10vw, 8rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--ink-primary);
  white-space: nowrap;
}

.hero-letter {
  display: inline-block;
  will-change: transform, opacity;
}

.hero-subtitle {
  font-family: 'Inter', sans-serif;
  font-size: clamp(1rem, 2vw, 1.5rem);
  font-weight: 500;
  color: var(--ink-secondary);
  margin: 0 0 4rem 0;
  opacity: 0;
}

.featured-cards {
  position: relative;
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-bottom: 4rem;
  min-height: 300px;
}

.featured-card {
  position: relative;
  width: 200px;
  border: 3px solid var(--accent-info);
  background-color: var(--bg-surface);
  opacity: 0;
  will-change: transform, opacity;
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.featured-card:hover {
  transform: translateY(-10px) rotate(-2deg);
}

.card-image {
  aspect-ratio: 3 / 4;
  overflow: hidden;
  background-color: var(--bg-surface-alt);
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-label {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  background-color: var(--accent-secondary);
  padding: 0.25rem 0.5rem;
  border: 2px solid var(--ink-primary);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.hero-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  justify-content: center;
  opacity: 0;
}

.corner-frame {
  position: absolute;
  width: 40px;
  height: 40px;
  border: 3px solid var(--accent-primary);
}

.corner-tl {
  top: 1rem;
  left: 1rem;
  border-right: none;
  border-bottom: none;
}

.corner-tr {
  top: 1rem;
  right: 1rem;
  border-left: none;
  border-bottom: none;
}

.corner-bl {
  bottom: 1rem;
  left: 1rem;
  border-right: none;
  border-top: none;
}

.corner-br {
  bottom: 1rem;
  right: 1rem;
  border-left: none;
  border-top: none;
}

@media (max-width: 768px) {
  .vertical-text {
    display: none;
  }

  .featured-cards {
    flex-direction: column;
    align-items: center;
  }

  .featured-card {
    width: 160px;
  }

  .watermark-shira {
    font-size: 8rem;
  }

  .hero-word {
    font-size: clamp(2rem, 8vw, 4rem);
  }
}
</style>
