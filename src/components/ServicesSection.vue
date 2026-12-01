<script setup>
const services = [
  {
    name: 'Frontend Systems',
    detail:
      'Vue 3, React, Next.js, TypeScript — component architectures built to scale, ship fast, and stay sharp.',
    tags: ['Vue 3', 'React', 'Next.js', 'TypeScript'],
  },
  {
    name: 'Mobile Apps',
    detail:
      'React Native, Expo, cross-platform delivery — native-feeling mobile products from concept to launch, built with one sharp codebase.',
    tags: ['React Native', 'Expo', 'iOS', 'Android'],
  },
  {
    name: 'Motion & 3D Web',
    detail:
      'GSAP, Three.js, WebGL, Canvas — interaction and depth that make interfaces feel alive, not decorative.',
    tags: ['GSAP', 'Three.js', 'WebGL', 'Canvas'],
  },
  {
    name: 'AI-Powered Products',
    detail:
      'LLM integration, AI agents, RAG workflows, and intelligent automation — I bring AI into products where it creates real leverage, not just hype.',
    tags: ['LLMs', 'Agents', 'RAG', 'Automation'],
  },
  {
    name: 'Product Strategy',
    detail:
      'I think beyond the build — shaping direction, user flows, and technical decisions so ideas become viable, focused, and worth shipping.',
    tags: ['Discovery', 'Flows', 'Architecture', 'Roadmap'],
  },
  {
    name: 'Design Engineering',
    detail:
      'Figma to production with typographic systems, design tokens, and pixel-tight implementation.',
    tags: ['Figma', 'Tokens', 'Type Systems', 'Handoff'],
  },
  {
    name: 'Platform & APIs',
    detail:
      'Node.js, PostgreSQL, Supabase, REST/GraphQL — reliable backends that keep complex products moving.',
    tags: ['Node.js', 'PostgreSQL', 'Supabase', 'REST / GraphQL'],
  },
]

const philosophies = [
  {
    title: 'Zero Fluff',
    text: 'I ship only what earns its place. Every component, state, and line of CSS exists to make the product faster, clearer, and easier to trust.',
  },
  {
    title: 'Precision by Default',
    text: 'Strict grids, deliberate type scales, and edge cases handled before launch — not patched after. The interface feels calm because the engineering underneath is exact.',
  },
  {
    title: 'Speed as a Feature',
    text: 'Sub-second loads, zero layout shift, and 60fps interaction are product requirements, not cleanup. I build for how the work feels when it matters.',
  },
]
</script>

<template>
  <section id="services" class="services-section">
    <div class="services-inner">
      <span class="tag-badge section-eyebrow services-eyebrow">
        <span class="section-num">// 02</span>
        <span class="section-sep">—</span>
        <span>SERVICES &amp; STRATEGY</span>
      </span>

      <div class="services-layout">
        <!-- Left: ethos & operating principles -->
        <div class="ethos-col">
          <h2 class="ethos-heading font-display">
            Building digital software that feels tactile and
            <span class="highlight">alive.</span>
          </h2>

          <p class="ethos-lede font-display">
            I'm Hussein Ammar — operating at the intersection of rigorous systems engineering and
            creative interaction design. I help companies and founders turn complex product
            requirements into clean, tactile, and expressive web experiences.
          </p>

          <div class="philosophies-list">
            <div v-for="p in philosophies" :key="p.title" class="philosophy-item">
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

        <!-- Right: capability index -->
        <div class="services-col">
          <h3 class="services-title font-display">
            Seven disciplines.<br />
            One <span class="title-accent">operating system.</span>
          </h3>

          <ol class="service-list" aria-label="Services">
            <li v-for="(service, index) in services" :key="service.name" class="service-item">
              <div class="service-row" tabindex="0">
                <span class="row-fill" aria-hidden="true"></span>
                <span class="row-index font-mono">{{ String(index + 1).padStart(2, '0') }}</span>
                <span class="row-name font-display">{{ service.name }}</span>
                <span class="row-arrow" aria-hidden="true"></span>
                <div class="row-body">
                  <div class="row-body-inner">
                    <p class="row-detail">{{ service.detail }}</p>
                    <div class="row-tags">
                      <span v-for="tag in service.tags" :key="tag" class="row-tag font-mono">{{ tag }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services-section {
  position: relative;
  max-width: 1240px;
  margin: 0 auto;
  padding: 6rem 1.5rem;
  border-top: 1px solid var(--line);
}

@media (min-width: 768px) {
  .services-section {
    padding: 8rem 1.5rem 7rem;
  }
}

.services-inner {
  position: relative;
  z-index: 2;
}

.services-eyebrow {
  margin-bottom: 2rem;
}

/* --------------------------------------------------------------------------
   Two-column spread: ethos / capability index
   -------------------------------------------------------------------------- */
.services-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 4rem;
  align-items: start;
}

@media (min-width: 1024px) {
  .services-layout {
    grid-template-columns: 0.86fr 1.14fr;
    gap: 5rem;
  }
}

/* --------------------------------------------------------------------------
   Left column — ethos & principles
   -------------------------------------------------------------------------- */
.ethos-col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem;
}

.ethos-heading {
  font-size: clamp(2.15rem, 3.4vw, 3.35rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.045em;
  color: var(--ink);
}

.highlight {
  color: var(--brand);
}

.ethos-lede {
  font-size: clamp(1.08rem, 1.6vw, 1.32rem);
  line-height: 1.55;
  color: var(--ink-2);
  max-width: 46ch;
}

.philosophies-list {
  display: flex;
  flex-direction: column;
  gap: 1.9rem;
  margin-top: 0.75rem;
  width: 100%;
}

.philosophy-item {
  position: relative;
  padding-left: 1.5rem;
}

.philosophy-mark {
  position: absolute;
  left: 3px;
  top: 7px;
  width: 14px;
  height: 14px;
  color: var(--brand);
}

.philosophy-title {
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--ink);
  margin-bottom: 0.5rem;
  letter-spacing: -0.02em;
}

.philosophy-text {
  font-size: 1rem;
  line-height: 1.6;
  max-width: 52ch;
  color: var(--ink-2);
}

/* --------------------------------------------------------------------------
   Right column — capability index
   -------------------------------------------------------------------------- */
.services-col {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.services-title {
  font-size: clamp(2.15rem, 3.4vw, 3.35rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.045em;
  color: var(--ink);
  margin-bottom: 2rem;
}

.title-accent {
  color: var(--brand);
}

.service-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--line);
  width: 100%;
}

.service-item {
  border-bottom: 1px solid var(--line);
}

.service-row {
  position: relative;
  display: grid;
  grid-template-columns: 2.4rem minmax(0, 1fr) auto;
  grid-template-areas:
    'idx name arrow'
    '. body .';
  align-items: start;
  column-gap: 0.85rem;
  width: 100%;
  --row-pad-y: 1.05rem;
  --row-pad-x: 1rem;
  padding: var(--row-pad-y) var(--row-pad-x);
  color: var(--ink);
  overflow: hidden;
  transition:
    color 0.3s var(--ease-out),
    padding 0.45s var(--ease-out),
    background-color 0.45s var(--ease-out);
}

.service-item:is(:hover, :focus-within) .service-row {
  --row-pad-y: 1.3rem;
  --row-pad-x: 1.2rem;
}

.service-row:focus-visible {
  outline: 2px solid var(--brand);
  outline-offset: -2px;
}

.row-fill {
  position: absolute;
  inset: 0;
  z-index: 0;
  background:
    linear-gradient(90deg, rgba(58, 31, 255, 0.1) 0%, rgba(58, 31, 255, 0.04) 62%, transparent 100%);
  border-left: 2px solid var(--brand);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.45s var(--ease-out);
  pointer-events: none;
}

.service-item:is(:hover, :focus-within) .row-fill {
  transform: scaleX(1);
}

.row-index {
  grid-area: idx;
  position: relative;
  z-index: 1;
  padding-top: 0.35rem;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--ink-3);
  transition: color 0.3s var(--ease-out);
}

.row-name {
  grid-area: name;
  position: relative;
  z-index: 1;
  font-size: clamp(1.35rem, 2vw, 1.8rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.1;
  transition:
    color 0.3s var(--ease-out),
    transform 0.4s var(--ease-out),
    font-size 0.4s var(--ease-out);
}

.row-arrow {
  grid-area: arrow;
  position: relative;
  z-index: 1;
  justify-self: end;
  width: 9px;
  height: 9px;
  margin-top: 0.4rem;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  color: var(--ink-3);
  transform: rotate(45deg);
  transition:
    transform 0.4s var(--ease-out),
    color 0.3s var(--ease-out);
}

.row-body {
  grid-area: body;
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition:
    grid-template-rows 0.45s var(--ease-out),
    opacity 0.3s ease;
}

.row-body-inner {
  min-height: 0;
  overflow: hidden;
}

.row-detail {
  position: relative;
  z-index: 1;
  max-width: 48ch;
  padding-top: 0.7rem;
  font-size: 1.02rem;
  line-height: 1.6;
  color: var(--ink-2);
  transition:
    color 0.3s var(--ease-out),
    font-size 0.4s var(--ease-out);
}

.row-tags {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-top: 0.65rem;
}

.row-tag {
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.06em;
  padding: 0.28rem 0.6rem;
  border-radius: 4px;
  border: 1px solid rgba(18, 18, 18, 0.14);
  color: var(--ink-3);
  text-transform: uppercase;
  transition:
    color 0.3s var(--ease-out),
    border-color 0.3s var(--ease-out);
}

.service-item:is(:hover, :focus-within) .row-body {
  grid-template-rows: 1fr;
  opacity: 1;
}

.service-item:is(:hover, :focus-within) .row-name {
  color: var(--ink);
  font-size: clamp(1.5rem, 2.2vw, 2rem);
  transform: translateX(7px);
}

.service-item:is(:hover, :focus-within) .row-index,
.service-item:is(:hover, :focus-within) .row-arrow {
  color: var(--brand);
}

.service-item:is(:hover, :focus-within) .row-arrow {
  transform: rotate(225deg);
}

.service-item:is(:hover, :focus-within) .row-detail {
  color: var(--ink);
  font-size: 1.08rem;
}

.service-item:is(:hover, :focus-within) .row-tag {
  color: var(--ink-2);
  border-color: rgba(58, 31, 255, 0.28);
  background: rgba(58, 31, 255, 0.06);
}

@media (min-width: 1024px) {
  /* Let the accordion run the full height of the ethos column. */
  .service-list {
    margin-top: 1rem;
  }

  .service-row {
    --row-pad-y: 1.95rem;
  }

  .service-item:is(:hover, :focus-within) .service-row {
    --row-pad-y: 2.15rem;
  }
}

@media (max-width: 640px) {
  .service-row {
    grid-template-columns: 2rem minmax(0, 1fr);
    grid-template-areas:
      'idx name'
      'idx body';
    column-gap: 0.6rem;
    padding: 1rem 0.75rem;
  }

  .row-arrow {
    display: none;
  }

  .row-name {
    font-size: 1.35rem;
  }

  .row-detail {
    font-size: 0.92rem;
  }
}

/* Touch screens have no hover, so keep the copy visible. */
@media (hover: none) {
  .row-body {
    grid-template-rows: 1fr;
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .service-row,
  .row-index,
  .row-name,
  .row-arrow,
  .row-body,
  .row-detail,
  .row-tag,
  .row-fill {
    transition: none;
  }
}
</style>
