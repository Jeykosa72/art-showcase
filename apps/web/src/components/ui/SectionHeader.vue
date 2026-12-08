<script setup lang="ts">
import { ref, onMounted } from 'vue';
import anime from 'animejs';

interface Props {
  chapter: string;
  subtitle: string;
  titleLines: string[];
}

const props = defineProps<Props>();

const headerRef = ref<HTMLElement | null>(null);

onMounted(() => {
  if (!headerRef.value) return;

  // Split-text line reveal animation
  anime({
    targets: '.title-line-wrapper',
    translateY: ['115%', '0%'],
    rotate: [2, 0],
    opacity: [0, 1],
    duration: 1200,
    delay: anime.stagger(120, { start: 300 }),
    easing: 'cubicBezier(0.16, 1, 0.3, 1)'
  });

  // Crosshair animation
  anime({
    targets: '.crosshair',
    scale: [0, 1],
    rotate: [45, 0],
    duration: 800,
    delay: 200,
    easing: 'easeOutExpo'
  });

  // Border line growth
  anime({
    targets: '.border-line',
    scaleX: [0, 1],
    duration: 1000,
    delay: 400,
    easing: 'cubicBezier(0.16, 1, 0.3, 1)'
  });
});
</script>

<template>
  <header ref="headerRef" class="section-header">
    <!-- Chapter Index + Japanese Subtitle -->
    <div class="meta-row">
      <span class="technical chapter-index">{{ chapter }}</span>
      <span class="japanese subtitle">{{ subtitle }}</span>
    </div>

    <!-- Main Title with Split-Text Masking -->
    <div class="title-container">
      <h2 class="main-title">
        <div
          v-for="(line, index) in titleLines"
          :key="index"
          class="title-line"
        >
          <div class="title-line-wrapper">
            {{ line }}
          </div>
        </div>
      </h2>
    </div>

    <!-- Technical Border with Crosshairs -->
    <div class="border-container">
      <span class="crosshair crosshair-left">+</span>
      <div class="border-line"></div>
      <span class="crosshair crosshair-right">+</span>
    </div>
  </header>
</template>

<style scoped>
.section-header {
  margin-bottom: 4rem;
}

.meta-row {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 1rem;
}

.chapter-index {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--ink-secondary);
  letter-spacing: 0.05em;
}

.subtitle {
  font-size: 1rem;
  font-weight: 700;
  color: var(--accent-info);
  letter-spacing: 0.1em;
}

.title-container {
  margin-bottom: 2rem;
}

.main-title {
  font-size: clamp(3rem, 10vw, 7rem);
  line-height: 0.95;
  letter-spacing: -0.03em;
  margin: 0;
}

.title-line {
  overflow: hidden;
  padding: 0.1em 0;
}

.title-line-wrapper {
  display: inline-block;
  will-change: transform;
}

.border-container {
  position: relative;
  display: flex;
  align-items: center;
  gap: 1rem;
  height: 3px;
}

.border-line {
  flex: 1;
  height: 3px;
  background-color: var(--accent-info);
  transform-origin: left center;
}

.crosshair {
  font-family: 'Space Mono', monospace;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--accent-info);
  line-height: 1;
  will-change: transform;
}
</style>
