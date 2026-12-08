<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { gsap } from 'gsap';

interface Props {
  text: string;
  speed?: number;
}

const props = withDefaults(defineProps<Props>(), {
  speed: 50
});

const marqueeRef = ref<HTMLElement | null>(null);
const textRef = ref<HTMLElement | null>(null);

let tween: gsap.core.Tween | null = null;

onMounted(() => {
  if (!marqueeRef.value || !textRef.value) return;

  const textWidth = textRef.value.offsetWidth;
  const duration = textWidth / props.speed;

  tween = gsap.to(textRef.value, {
    x: -textWidth,
    duration: duration,
    ease: 'none',
    repeat: -1
  });
});

onUnmounted(() => {
  tween?.kill();
});
</script>

<template>
  <div ref="marqueeRef" class="kinetic-marquee">
    <div ref="textRef" class="marquee-content">
      <span class="marquee-text">{{ text }}</span>
      <span class="marquee-text">{{ text }}</span>
      <span class="marquee-text">{{ text }}</span>
      <span class="marquee-text">{{ text }}</span>
    </div>
  </div>
</template>

<style scoped>
.kinetic-marquee {
  overflow: hidden;
  white-space: nowrap;
  background-color: var(--accent-info);
  color: white;
  padding: 1rem 0;
  border-top: 3px solid var(--ink-primary);
  border-bottom: 3px solid var(--ink-primary);
}

.marquee-content {
  display: inline-flex;
  will-change: transform;
}

.marquee-text {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 0 2rem;
}

.marquee-text:not(:last-child)::after {
  content: '//';
  margin: 0 1rem;
  opacity: 0.5;
}
</style>
