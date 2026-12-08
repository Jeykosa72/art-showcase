<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import artworksData from '@/mock/artworks.json';
import SectionHeader from './ui/SectionHeader.vue';

interface Artwork {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
}

const sectionRef = ref<HTMLElement | null>(null);
const scrollerRef = ref<HTMLElement | null>(null);

const featuredArtworks = (artworksData as Artwork[]).slice(0, 6);

let ctx: gsap.Context | null = null;

onMounted(() => {
  if (!sectionRef.value || !scrollerRef.value) return;

  // Refresh ScrollTrigger after fonts/assets loaded
  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });

  ctx = gsap.context(() => {
    const mm = gsap.matchMedia();

    // Desktop: horizontal parallax scroll
    mm.add('(min-width: 768px)', () => {
      const scroller = scrollerRef.value;
      if (!scroller) return;

      const scrollWidth = scroller.scrollWidth;
      const viewportWidth = window.innerWidth;

      gsap.to(scroller, {
        x: -(scrollWidth - viewportWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.value,
          start: 'top top',
          end: () => `+=${scrollWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });

      // Individual card parallax
      gsap.utils.toArray<HTMLElement>('.gallery-card').forEach((card, index) => {
        gsap.from(card, {
          scale: 0.8,
          opacity: 0.5,
          scrollTrigger: {
            trigger: sectionRef.value,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
            onUpdate: (self) => {
              const progress = self.progress;
              const cardProgress = Math.abs((index / featuredArtworks.length) - progress);
              const scale = gsap.utils.interpolate(0.8, 1, 1 - cardProgress * 2);
              const opacity = gsap.utils.interpolate(0.5, 1, 1 - cardProgress * 2);
              gsap.set(card, { scale: Math.max(0.8, scale), opacity: Math.max(0.5, opacity) });
            }
          }
        });
      });

      // Parallax decorative elements
      gsap.to('.gallery-watermark', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.value,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      });
    });

    // Mobile: vertical grid, simple reveal
    mm.add('(max-width: 767px)', () => {
      gsap.from('.gallery-card', {
        scrollTrigger: {
          trigger: sectionRef.value,
          start: 'top 80%',
          end: 'center center',
          scrub: 1
        },
        y: 60,
        opacity: 0,
        stagger: 0.1
      });
    });

    // Reduced motion: static layout
    mm.add('(prefers-reduced-motion: reduce)', () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
      gsap.set('.gallery-card', { clearProps: 'all' });
    });
  }, sectionRef.value);
});

onUnmounted(() => {
  ctx?.revert();
});
</script>

<template>
  <section id="featured-works" ref="sectionRef" class="horizontal-gallery-section">
    <!-- Decorative Watermark -->
    <div class="gallery-watermark japanese">作品</div>

    <!-- Speed Lines Decoration -->
    <div class="speed-lines">
      <div class="speed-line" style="top: 20%; left: 10%;"></div>
      <div class="speed-line" style="top: 60%; right: 15%;"></div>
      <div class="speed-line" style="bottom: 30%; left: 25%;"></div>
    </div>

    <div class="gallery-header">
      <SectionHeader
        chapter="04"
        subtitle="注目作品"
        :title-lines="['FEATURED', 'WORKS']"
      />
    </div>

    <!-- Desktop: Horizontal Scroller | Mobile: Vertical Grid -->
    <div
      ref="scrollerRef"
      class="gallery-scroller"
    >
      <div
        v-for="artwork in featuredArtworks"
        :key="artwork.id"
        class="gallery-card"
      >
        <div class="card-image">
          <img
            :src="artwork.imageUrl"
            :alt="artwork.title"
            loading="lazy"
          />
        </div>

        <div class="card-info">
          <div class="card-meta">
            <h3 class="card-title">{{ artwork.title }}</h3>
            <span class="card-category technical">{{ artwork.category }}</span>
          </div>
          <p class="card-description">{{ artwork.description }}</p>
        </div>

        <!-- Corner Accents -->
        <div class="corner corner-tl"></div>
        <div class="corner corner-br"></div>
      </div>

      <!-- Spacer for smooth end scroll -->
      <div class="scroller-spacer"></div>
    </div>
  </section>
</template>

<style scoped>
.horizontal-gallery-section {
  position: relative;
  background-color: var(--ink-primary);
  padding: 6rem 0;
  overflow: hidden;
  min-height: 100vh;
}

.gallery-watermark {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: clamp(8rem, 20vw, 15rem);
  font-weight: 900;
  color: var(--accent-info);
  opacity: 0.05;
  pointer-events: none;
  user-select: none;
  line-height: 1;
  z-index: 1;
  will-change: transform;
}

.speed-lines {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
}

.speed-line {
  position: absolute;
  width: 100px;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--accent-primary), transparent);
  opacity: 0.3;
}

.gallery-header {
  position: relative;
  z-index: 2;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem 4rem;
}

.gallery-header :deep(.section-header) {
  margin-bottom: 0;
}

.gallery-header :deep(.main-title),
.gallery-header :deep(.border-line),
.gallery-header :deep(.crosshair),
.gallery-header :deep(.subtitle) {
  color: var(--bg-surface);
}

.gallery-scroller {
  position: relative;
  z-index: 2;
  display: flex;
  gap: 3rem;
  padding: 0 2rem;
  min-height: 600px;
}

.gallery-card {
  position: relative;
  flex-shrink: 0;
  width: 400px;
  border: 3px solid var(--bg-surface);
  background-color: var(--bg-surface);
  overflow: hidden;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  flex-direction: column;
}

.gallery-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 10px 0 var(--accent-secondary);
}

.card-image {
  aspect-ratio: 3 / 4;
  overflow: hidden;
  background-color: var(--bg-surface-alt);
  flex-shrink: 0;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.gallery-card:hover .card-image img {
  transform: scale(1.1);
}

.card-info {
  padding: 1.5rem;
  border-top: 3px solid var(--accent-info);
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.card-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.75rem;
}

.card-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  margin: 0;
  color: var(--ink-primary);
}

.card-category {
  font-size: 0.875rem;
  padding: 0.25rem 0.75rem;
  border: 2px solid var(--ink-primary);
  background-color: var(--accent-info);
  color: var(--bg-surface);
  letter-spacing: 0.05em;
  flex-shrink: 0;
}

.card-description {
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--ink-secondary);
  margin: 0;
}

.corner {
  position: absolute;
  width: 16px;
  height: 16px;
  border: 2px solid var(--accent-primary);
}

.corner-tl {
  top: 1rem;
  left: 1rem;
  border-right: none;
  border-bottom: none;
}

.corner-br {
  bottom: 1rem;
  right: 1rem;
  border-left: none;
  border-top: none;
}

.scroller-spacer {
  flex-shrink: 0;
  width: 200px;
}

/* Mobile: Vertical Grid */
@media (max-width: 767px) {
  .horizontal-gallery-section {
    padding: 4rem 0;
  }

  .gallery-header {
    padding: 0 1rem 2rem;
  }

  .gallery-scroller {
    flex-direction: column;
    padding: 0 1rem;
    gap: 2rem;
    min-height: auto;
  }

  .gallery-card {
    width: 100%;
    max-width: 400px;
    margin: 0 auto;
  }

  .scroller-spacer {
    display: none;
  }

  .gallery-watermark {
    font-size: 6rem;
  }
}
</style>
