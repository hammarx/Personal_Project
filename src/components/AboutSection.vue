<script setup>
const skills = [
  { name: "Frontend Architecture", detail: "Vue 3 (Composition API), Vite, TypeScript, React, Next.js" },
  { name: "Creative Development", detail: "Canvas 2D, Three.js, WebGL Shaders, GSAP, Micro-Interactions" },
  { name: "Interface & Motion", detail: "Figma, Swiss Typography, Design Systems, Design Tokens" },
  { name: "Backend & APIs", detail: "Node.js, Express, REST/GraphQL, PostgreSQL, Supabase" },
];

const philosophies = [
  {
    title: "Zero Fluff",
    text: "Every line of CSS, every component lifecycle, and every micro-interaction serves a clear ergonomic purpose.",
  },
  {
    title: "Swiss Precision",
    text: "Typographic hierarchy, mathematical spacing scales, and strict alignment guide every viewport.",
  },
  {
    title: "Speed as a Feature",
    text: "Sub-second first contentful paint, zero layout shifts, and snappy 60fps animations.",
  },
];

const tagBadge = (text) => {
  return `<span class="tag-badge">${text}</span>`;
};
</script>

<template>
  <section id="about" class="about-section">
    <div class="about-grid">
      <!-- Left Column: Narrative -->
      <div class="about-narrative">
        <span class="tag-badge" v-reveal>// 02 — ETHOS & PHILOSOPHY</span>
        <h2 class="about-heading font-display" v-reveal="{ delay: 90 }">
          Building digital software that feels tactile and <span class="highlight">alive.</span>
        </h2>
        <p class="about-text font-display" v-reveal="{ delay: 180 }">
          I'm Hussein Ammar — operating at the intersection of rigorous systems engineering and creative interaction
          design. I help companies and founders turn complex product requirements into clean, tactile, and expressive
          web experiences.
        </p>

        <div class="philosophies-list">
          <div
            v-for="(p, idx) in philosophies"
            :key="p.title"
            v-reveal="{ delay: idx * 110 }"
            class="philosophy-item"
          >
            <svg class="philosophy-mark" width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M6 0.5V11.5M1.2 3.25L10.8 8.75M10.8 3.25L1.2 8.75"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
              />
            </svg>
            <h4 class="philosophy-title font-display">{{ p.title }}</h4>
            <p class="philosophy-text">{{ p.text }}</p>
          </div>
        </div>
      </div>

      <!-- Right Column: Capabilities & Stack -->
      <div class="about-specs">
        <span class="tag-badge">// CAPABILITIES & CORE STACK</span>
        <div class="specs-box">
          <div v-for="(s, idx) in skills" :key="s.name" class="spec-row">
            <div class="spec-head font-mono">
              <span class="spec-idx">0{{ idx + 1 }}</span>
              <span class="spec-name font-display">{{ s.name }}</span>
            </div>
            <p class="spec-detail font-mono">{{ s.detail }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-section {
  max-width: 1240px;
  margin: 0 auto;
  padding: 6rem 1.5rem;
  border-top: 1px solid var(--line);
}

@media (min-width: 768px) {
  .about-section {
    padding: 8rem 1.5rem;
  }
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 4rem;
}

@media (min-width: 1024px) {
  .about-grid {
    grid-template-columns: 1.2fr 1fr;
    gap: 5rem;
  }
}

.about-narrative {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.about-heading {
  font-size: clamp(2.4rem, 5vw, 4.2rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.04em;
  color: var(--ink);
}

.highlight {
  color: var(--brand);
}

.about-text {
  font-size: clamp(1.15rem, 2vw, 1.45rem);
  line-height: 1.55;
  color: var(--ink-2);
  margin-bottom: 1.5rem;
}

.philosophies-list {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  margin-top: 2rem;
}

.philosophy-item {
  position: relative;
  padding: 0.25rem 0 0.25rem 1.5rem;
}

.philosophy-mark {
  position: absolute;
  left: 3px;
  top: 7px;
  width: 14px;
  height: 14px;
  color: var(--brand);
  opacity: 0;
  transform: rotate(-120deg) scale(0.6);
  transition:
    opacity 0.4s ease,
    transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
  transition-delay: calc(var(--reveal-delay, 0ms) + 120ms);
}

.philosophy-item.is-revealed .philosophy-mark {
  opacity: 1;
  transform: rotate(0deg) scale(1);
}

.philosophy-title {
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--ink);
  margin-bottom: 0.6rem;
}

.philosophy-text {
  font-size: 1.05rem;
  line-height: 1.6;
  max-width: 54ch;
  color: var(--ink-2);
}

.about-specs {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.specs-box {
  background: var(--paper-card);
  border: 1px solid var(--line-strong);
  border-radius: 28px;
  padding: 2.25rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.spec-row {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px dashed var(--line);
}

.spec-row:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.spec-head {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.spec-idx {
  color: var(--brand);
  font-weight: 700;
  font-size: 11px;
}

.spec-name {
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--ink);
  letter-spacing: -0.02em;
}

.spec-detail {
  font-size: 12px;
  color: var(--ink-2);
  line-height: 1.5;
  padding-left: 1.8rem;
}

@media (prefers-reduced-motion: reduce) {
  .philosophy-mark {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>
