<script setup lang="ts">
import { ref } from 'vue';

interface Props {
  frameId: string;
  imageUrl: string;
  title: string;
  category: string;
}

defineProps<Props>();

const isHovered = ref(false);
</script>

<template>
  <div
    class="editorial-frame"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
    :class="{ 'is-hovered': isHovered }"
  >
    <!-- Parallelogram Badge with Anime-Style Decoration -->
    <div class="frame-badge-wrapper">
      <div class="frame-badge">
        <div class="badge-content">
          <span class="technical">{{ category }}</span>
        </div>
        <!-- Slash Tick Decoration -->
        <div class="slash-tick slash-tick-1"></div>
        <div class="slash-tick slash-tick-2"></div>
        <!-- Registration Dot -->
        <div class="reg-dot"></div>
      </div>
    </div>

    <!-- Frame Label Bottom -->
    <div class="frame-label">
      <span class="technical">{{ frameId }}</span>
    </div>

    <!-- Image Container -->
    <div class="frame-image">
      <img :src="imageUrl" :alt="title" loading="lazy" />
    </div>

    <!-- Frame Info -->
    <div class="frame-info">
      <h3 class="frame-title">{{ title }}</h3>
    </div>

    <!-- Corner Accents -->
    <div class="corner corner-tl"></div>
    <div class="corner corner-tr"></div>
    <div class="corner corner-bl"></div>
    <div class="corner corner-br"></div>
  </div>
</template>

<style scoped>
.editorial-frame {
  position: relative;
  border: 3px solid var(--accent-info);
  background-color: var(--bg-surface);
  overflow: visible;
  cursor: pointer;
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.editorial-frame.is-hovered {
  transform: translate(-4px, -4px);
  box-shadow: 8px 8px 0px var(--accent-info);
}

/* Parallelogram Badge with Anime Decoration */
.frame-badge-wrapper {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  z-index: 10;
}

.frame-badge {
  position: relative;
  background-color: var(--accent-secondary);
  padding: 0.5rem 1rem;
  border: 2px solid var(--ink-primary);
  transform: skewX(-16deg);
  box-shadow: 3px 3px 0px rgba(0, 0, 0, 0.2);
}

.badge-content {
  transform: skewX(16deg);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--ink-primary);
}

/* Anime-Style Slash Ticks */
.slash-tick {
  position: absolute;
  width: 12px;
  height: 2px;
  background-color: var(--ink-primary);
  transform: rotate(-45deg);
}

.slash-tick-1 {
  top: -4px;
  right: -6px;
}

.slash-tick-2 {
  bottom: -4px;
  left: -6px;
}

/* Registration Dot */
.reg-dot {
  position: absolute;
  top: -2px;
  left: -2px;
  width: 4px;
  height: 4px;
  background-color: var(--accent-primary);
  border-radius: 50%;
}

.frame-label {
  position: absolute;
  bottom: 0.75rem;
  right: 0.75rem;
  z-index: 10;
  background-color: var(--bg-surface);
  padding: 0.25rem 0.75rem;
  border: 2px solid var(--accent-info);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.frame-image {
  aspect-ratio: 3 / 4;
  overflow: hidden;
  background-color: var(--bg-surface-alt);
}

.frame-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.editorial-frame.is-hovered .frame-image img {
  transform: scale(1.05);
}

.frame-info {
  padding: 1.5rem;
  border-top: 3px solid var(--accent-info);
}

.frame-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  margin: 0;
  color: var(--ink-primary);
}

.corner {
  position: absolute;
  width: 12px;
  height: 12px;
  border: 2px solid var(--accent-primary);
}

.corner-tl {
  top: -1px;
  left: -1px;
  border-right: none;
  border-bottom: none;
}

.corner-tr {
  top: -1px;
  right: -1px;
  border-left: none;
  border-bottom: none;
}

.corner-bl {
  bottom: -1px;
  left: -1px;
  border-right: none;
  border-top: none;
}

.corner-br {
  bottom: -1px;
  right: -1px;
  border-left: none;
  border-top: none;
}
</style>
