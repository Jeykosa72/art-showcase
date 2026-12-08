<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from './ui/SectionHeader.vue';

const sectionRef = ref<HTMLElement | null>(null);
const panelRef = ref<HTMLElement | null>(null);

const rules = {
  dos: [
    'Karakter anime/manga style (original atau fanart)',
    'Referensi visual yang jelas dan spesifik',
    'Brief deskripsi karakter dan mood yang diinginkan',
    'Revisi minor pada tahap sketsa awal',
    'Komunikasi aktif via Discord atau WhatsApp'
  ],
  donts: [
    'NSFW eksplisit atau konten dewasa',
    'Hate speech atau konten diskriminatif',
    'Plagiarisme atau tracing karya artist lain',
    'Revisi major setelah tahap lineart selesai',
    'Permintaan gratis atau discount berlebihan'
  ]
};

let ctx: gsap.Context | null = null;

onMounted(() => {
  if (!sectionRef.value || !panelRef.value) return;

  ctx = gsap.context(() => {
    const mm = gsap.matchMedia();

    // Desktop: pinned scroll effect
    mm.add('(min-width: 768px)', () => {
      ScrollTrigger.create({
        trigger: sectionRef.value,
        start: 'top top',
        end: '+=100%',
        pin: panelRef.value,
        pinSpacing: true,
        scrub: 1,
        anticipatePin: 1
      });

      // Stagger animation for list items
      gsap.from('.rule-item', {
        scrollTrigger: {
          trigger: sectionRef.value,
          start: 'top center',
          end: 'center center',
          scrub: 1
        },
        x: -50,
        opacity: 0,
        stagger: 0.1
      });

      // Parallax decorative elements
      gsap.to('.bg-watermark-rules', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.value,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      });

      gsap.to('.speed-line-rules', {
        x: (i) => (i % 2 === 0 ? 100 : -100),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.value,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      });
    });

    // Mobile: simple reveal animation, no pinning
    mm.add('(max-width: 767px)', () => {
      gsap.from('.rule-item', {
        scrollTrigger: {
          trigger: sectionRef.value,
          start: 'top 80%',
          end: 'top 30%',
          scrub: 1
        },
        y: 30,
        opacity: 0,
        stagger: 0.05
      });
    });

    // Reduced motion: static layout
    mm.add('(prefers-reduced-motion: reduce)', () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
      gsap.set('.rule-item, .bg-watermark-rules, .speed-line-rules', { clearProps: 'all' });
    });
  }, sectionRef.value);
});

onUnmounted(() => {
  ctx?.revert();
});
</script>

<template>
  <section id="rules-section" ref="sectionRef" class="pinned-rules-section">
    <!-- Background Decorations -->
    <div class="bg-halftone-rules"></div>
    <div class="bg-watermark-rules japanese">ルール</div>
    <div class="bg-corner-mark-rules corner-tl">+</div>
    <div class="bg-corner-mark-rules corner-tr">+</div>
    <div class="bg-corner-mark-rules corner-bl">+</div>
    <div class="bg-corner-mark-rules corner-br">+</div>

    <!-- Speed Lines -->
    <div class="speed-lines-rules">
      <div class="speed-line-rules" style="top: 15%; left: 5%;"></div>
      <div class="speed-line-rules" style="top: 45%; right: 10%;"></div>
      <div class="speed-line-rules" style="bottom: 25%; left: 15%;"></div>
    </div>

    <div ref="panelRef" class="rules-panel">
      <div class="container">
        <SectionHeader
          chapter="03"
          subtitle="制作ガイドライン"
          :title-lines="['COMMISSION', 'GUIDELINES']"
        />

        <div class="rules-grid">
          <!-- DO'S -->
          <div class="rule-card rule-card-dos">
            <div class="card-header">
              <span class="icon">✓</span>
              <h3 class="card-title">DO'S</h3>
            </div>
            <ul class="rule-list">
              <li
                v-for="(item, index) in rules.dos"
                :key="index"
                class="rule-item"
              >
                <span class="bullet">•</span>
                <span class="text">{{ item }}</span>
              </li>
            </ul>
          </div>

          <!-- DON'TS -->
          <div class="rule-card rule-card-donts">
            <div class="card-header">
              <span class="icon">✗</span>
              <h3 class="card-title">DON'TS</h3>
            </div>
            <ul class="rule-list">
              <li
                v-for="(item, index) in rules.donts"
                :key="index"
                class="rule-item"
              >
                <span class="bullet">•</span>
                <span class="text">{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Turnaround Time Estimate -->
        <div class="turnaround-card">
          <h3 class="technical turnaround-title">
            TURNAROUND TIME // 制作期間
          </h3>
          <div class="turnaround-grid">
            <div class="turnaround-item">
              <span class="package-name">Ready Package</span>
              <span class="package-time">7-14 days</span>
            </div>
            <div class="turnaround-item">
              <span class="package-name">Custom Package</span>
              <span class="package-time">14-21 days</span>
            </div>
            <div class="turnaround-item">
              <span class="package-name">Traditional Art</span>
              <span class="package-time">21-30 days + shipping</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pinned-rules-section {
  position: relative;
  min-height: 100vh;
  padding: 6rem 2rem;
  background-color: var(--bg-canvas);
  overflow: hidden;
}

/* Background Decorations */
.bg-halftone-rules {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle, var(--accent-primary) 1px, transparent 1px);
  background-size: 10px 10px;
  opacity: 0.06;
  pointer-events: none;
}

.bg-watermark-rules {
  position: absolute;
  top: 20%;
  left: -10%;
  font-size: clamp(12rem, 30vw, 25rem);
  font-weight: 900;
  color: var(--accent-primary);
  opacity: 0.04;
  pointer-events: none;
  user-select: none;
  line-height: 1;
  transform: rotate(-10deg);
  will-change: transform;
}

.bg-corner-mark-rules {
  position: absolute;
  font-family: 'Space Mono', monospace;
  font-size: 2rem;
  font-weight: 700;
  color: var(--accent-primary);
  opacity: 0.15;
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

.speed-lines-rules {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.speed-line-rules {
  position: absolute;
  width: 120px;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--accent-primary), transparent);
  opacity: 0.2;
  will-change: transform;
}

.rules-panel {
  position: relative;
  z-index: 1;
  width: 100%;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
}

.rules-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem;
  margin-bottom: 3rem;
}

.rule-card {
  border: 3px solid var(--accent-info);
  background-color: var(--bg-surface);
  padding: 2rem;
}

.rule-card-dos {
  border-color: var(--accent-success);
}

.rule-card-donts {
  border-color: var(--accent-danger);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 3px solid currentColor;
}

.rule-card-dos .card-header {
  color: var(--accent-success);
}

.rule-card-donts .card-header {
  color: var(--accent-danger);
}

.icon {
  font-size: 2rem;
  line-height: 1;
  font-weight: 700;
}

.card-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin: 0;
  text-transform: uppercase;
}

.rule-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.rule-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1rem;
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  color: var(--ink-primary);
}

.bullet {
  font-weight: 700;
  font-size: 1.5rem;
  line-height: 1;
  color: currentColor;
}

.rule-card-dos .bullet {
  color: var(--accent-success);
}

.rule-card-donts .bullet {
  color: var(--accent-danger);
}

.turnaround-card {
  border: 3px solid var(--accent-secondary);
  background-color: var(--accent-secondary);
  padding: 2rem;
}

.turnaround-title {
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  margin-bottom: 1.5rem;
  color: var(--ink-primary);
}

.turnaround-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
}

.turnaround-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.package-name {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--ink-primary);
  text-transform: uppercase;
}

.package-time {
  font-family: 'Space Mono', monospace;
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--ink-secondary);
}

@media (max-width: 768px) {
  .pinned-rules-section {
    padding: 4rem 1rem;
  }

  .rules-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .turnaround-grid {
    grid-template-columns: 1fr;
  }

  .bg-watermark-rules {
    font-size: 8rem;
    left: -20%;
  }

  .bg-corner-mark-rules {
    font-size: 1.5rem;
  }
}
</style>
