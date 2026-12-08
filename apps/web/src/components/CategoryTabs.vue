<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import anime from 'animejs';
import artworksData from '@/mock/artworks.json';
import SectionHeader from './ui/SectionHeader.vue';
import EditorialFrame from './ui/EditorialFrame.vue';

type Category = 'All' | 'Ready' | 'Custom' | 'Tradi' | 'Scrapbook';

interface Artwork {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
}

const sectionRef = ref<HTMLElement | null>(null);
const activeCategory = ref<Category>('All');
const isTransitioning = ref(false);

const categories: Category[] = ['All', 'Ready', 'Custom', 'Tradi', 'Scrapbook'];

const filteredArtworks = computed(() => {
  if (activeCategory.value === 'All') {
    return artworksData as Artwork[];
  }
  return (artworksData as Artwork[]).filter(
    (artwork) => artwork.category === activeCategory.value
  );
});

const handleTabChange = (event: Event): void => {
  const customEvent = event as CustomEvent<{ index: number; value: string }>;
  const newCategory = categories[customEvent.detail.index];

  if (newCategory === activeCategory.value || isTransitioning.value) return;

  isTransitioning.value = true;
  activeCategory.value = newCategory;
};

const onEnter = (el: Element): void => {
  anime({
    targets: el.querySelectorAll('.editorial-frame'),
    translateY: [60, 0],
    skewY: [4, 0],
    opacity: [0, 1],
    scale: [0.95, 1],
    duration: 800,
    delay: anime.stagger(55, { from: 'first' }),
    easing: 'cubicBezier(0.16, 1, 0.3, 1)',
    complete: () => {
      isTransitioning.value = false;
    }
  });
};

const onLeave = (el: Element, done: () => void): void => {
  anime({
    targets: el.querySelectorAll('.editorial-frame'),
    translateY: [0, -40],
    opacity: [1, 0],
    scale: [1, 0.9],
    duration: 400,
    easing: 'easeInExpo',
    complete: done
  });
};

onMounted(() => {
  // Initial animation
  if (sectionRef.value) {
    anime({
      targets: '.editorial-frame',
      translateY: [60, 0],
      opacity: [0, 1],
      duration: 800,
      delay: anime.stagger(80),
      easing: 'cubicBezier(0.16, 1, 0.3, 1)'
    });
  }
});

onUnmounted(() => {
  anime.remove('.editorial-frame');
});
</script>

<template>
  <section id="category-section" ref="sectionRef" class="category-tabs-section">
    <!-- Background Decorations -->
    <div class="bg-halftone"></div>
    <div class="bg-watermark japanese">カテゴリー</div>
    <div class="bg-corner-mark corner-tl">+</div>
    <div class="bg-corner-mark corner-tr">+</div>
    <div class="bg-corner-mark corner-bl">+</div>
    <div class="bg-corner-mark corner-br">+</div>

    <div class="container">
      <SectionHeader
        chapter="02"
        subtitle="作品カテゴリー"
        :title-lines="['ARTWORK', 'CATEGORIES']"
      />

      <!-- Sakuga Tabs Native Component with Sharp Corners -->
      <div class="tabs-wrapper">
        <sakuga-tabs
          label="Artwork Categories"
          @change="handleTabChange"
          class="sharp-tabs"
        >
          <option v-for="category in categories" :key="category" :value="category.toLowerCase()">
            {{ category }}
          </option>
        </sakuga-tabs>
      </div>

      <!-- Artworks Grid with Vue Transition -->
      <Transition
        mode="out-in"
        @enter="onEnter"
        @leave="onLeave"
      >
        <div :key="activeCategory" class="artworks-grid">
          <EditorialFrame
            v-for="(artwork, index) in filteredArtworks"
            :key="artwork.id"
            :frame-id="`FRM_${String(index + 1).padStart(2, '0')}`"
            :image-url="artwork.imageUrl"
            :title="artwork.title"
            :category="artwork.category"
          />
        </div>
      </Transition>

      <!-- Empty State -->
      <div v-if="filteredArtworks.length === 0" class="empty-state">
        <p class="technical">NO ARTWORKS FOUND // 作品なし</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.category-tabs-section {
  position: relative;
  padding: 6rem 2rem;
  background-color: var(--bg-surface);
  min-height: 100vh;
  overflow: hidden;
}

/* Background Decorations */
.bg-halftone {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle, var(--accent-primary) 1px, transparent 1px);
  background-size: 8px 8px;
  opacity: 0.08;
  pointer-events: none;
}

.bg-watermark {
  position: absolute;
  top: 30%;
  right: -5%;
  font-size: clamp(10rem, 25vw, 20rem);
  font-weight: 900;
  color: var(--accent-primary);
  opacity: 0.03;
  pointer-events: none;
  user-select: none;
  line-height: 1;
  transform: rotate(-5deg);
}

.bg-corner-mark {
  position: absolute;
  font-family: 'Space Mono', monospace;
  font-size: 2rem;
  font-weight: 700;
  color: var(--accent-primary);
  opacity: 0.2;
  pointer-events: none;
}

.corner-tl {
  top: 2rem;
  left: 2rem;
}

.corner-tr {
  top: 2rem;
  right: 2rem;
}

.corner-bl {
  bottom: 2rem;
  left: 2rem;
}

.corner-br {
  bottom: 2rem;
  right: 2rem;
}

.container {
  position: relative;
  z-index: 1;
  max-width: 1400px;
  margin: 0 auto;
}

.tabs-wrapper {
  margin-bottom: 4rem;
  display: flex;
  justify-content: center;
}

/* Sharp Corner Override for Sakuga Tabs */
.sharp-tabs {
  width: 100%;
  max-width: 800px;
}

.sharp-tabs::part(tabs) {
  border-radius: 0 !important;
}

.sharp-tabs::part(indicator) {
  border-radius: 0 !important;
}

:global(sakuga-tabs) {
  --sk-r: 0px;
}

.artworks-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
}

.empty-state {
  text-align: center;
  padding: 4rem 2rem;
}

.empty-state p {
  font-size: 1.5rem;
  color: var(--ink-secondary);
  letter-spacing: 0.1em;
}

@media (max-width: 768px) {
  .category-tabs-section {
    padding: 4rem 1rem;
  }

  .artworks-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1.5rem;
  }

  .bg-watermark {
    font-size: 8rem;
    right: -10%;
  }

  .bg-corner-mark {
    font-size: 1.5rem;
  }
}
</style>
