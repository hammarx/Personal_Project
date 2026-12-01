<script setup>
import { ref, computed } from 'vue'
import { projects } from '../data/projects'

const currentCategory = ref('All')
const categories = ['All', 'Web Apps', 'Creative Tech', 'Design Systems']

const filteredProjects = computed(() => {
  if (currentCategory.value === 'All') return projects
  return projects.filter(p => p.category === currentCategory.value)
})
</script>

<template>
  <section id="projects" class="projects-section">
    <div class="projects-header">
      <div v-reveal>
        <span class="tag-badge section-eyebrow">
          <span class="section-num">// 03</span>
          <span class="section-sep">—</span>
          <span>SELECTED WORK</span>
        </span>
        <h2 class="projects-title font-display">
          Crafted with <span class="title-accent">intent.</span>
        </h2>
      </div>

      <!-- Filter Category Pills -->
      <div class="category-filters font-mono" v-reveal="{ delay: 140 }">
        <button
          v-for="cat in categories"
          :key="cat"
          :class="['filter-pill', { 'is-active': currentCategory === cat }]"
          @click="currentCategory = cat"
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <!-- Projects Grid -->
    <div class="projects-grid">
      <article
        v-for="(p, index) in filteredProjects"
        :key="p.id"
        v-reveal="{ delay: index * 90, variant: 'wipe' }"
        class="project-card"
      >
        <div class="card-meta font-mono">
          <span class="card-num">0{{ p.id }}</span>
          <span class="card-cat">{{ p.category }}</span>
          <span class="card-year">{{ p.year }}</span>
        </div>

        <div class="card-body">
          <div class="card-title-row">
            <h3 class="card-title font-display">{{ p.title }}</h3>
            <span class="card-badge font-mono" :style="{ borderColor: p.accent, color: p.accent }">
              {{ p.stats }}
            </span>
          </div>

          <p class="card-desc">{{ p.description }}</p>

          <div class="card-stack font-mono">
            <span v-for="tag in p.stack" :key="tag" class="stack-tag">
              {{ tag }}
            </span>
          </div>
        </div>

        <div class="card-footer">
          <a :href="p.link" class="project-link font-display">
            Explore Case Study <span class="link-arrow">&rarr;</span>
          </a>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.projects-section {
  max-width: 1240px;
  margin: 0 auto;
  padding: 6rem 1.5rem;
  border-top: 1px solid var(--line);
}

@media (min-width: 768px) {
  .projects-section {
    padding: 8rem 1.5rem;
  }
}

.projects-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 3.5rem;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.projects-title {
  font-size: clamp(2.5rem, 5.5vw, 4.5rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.04em;
  color: var(--ink);
  margin-top: 0.5rem;
}

.title-accent {
  color: var(--brand);
}

.category-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.filter-pill {
  padding: 0.45rem 1rem;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  border-radius: 9999px;
  border: 1.5px solid var(--line-strong);
  background: transparent;
  color: var(--ink-2);
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-pill:hover {
  border-color: var(--ink);
  color: var(--ink);
}

.filter-pill.is-active {
  background: var(--ink);
  border-color: var(--ink);
  color: #ffffff;
}

/* Projects Grid */
.projects-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 768px) {
  .projects-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.project-card {
  background: var(--paper-card);
  border: 1px solid var(--line);
  border-radius: 28px;
  padding: 2.25rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2rem;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.project-card:hover {
  background: #ffffff;
  border-color: var(--line-strong);
  transform: translateY(-4px);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.06);
}

.card-meta {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  letter-spacing: 0.12em;
  color: var(--ink-3);
  padding-bottom: 1rem;
  border-bottom: 1px dashed var(--line);
}

.card-title-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1rem;
}

.card-title {
  font-size: 1.85rem;
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--ink);
}

.card-badge {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
  border: 1px solid currentColor;
  white-space: nowrap;
}

.card-desc {
  font-size: 1.05rem;
  line-height: 1.5;
  color: var(--ink-2);
  margin-bottom: 1.75rem;
}

.card-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.stack-tag {
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.06em;
  padding: 0.25rem 0.65rem;
  border-radius: 6px;
  background: rgba(18, 18, 18, 0.06);
  color: var(--ink-2);
}

.card-footer {
  padding-top: 1.25rem;
  border-top: 1px solid var(--line);
}

.project-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  font-size: 1rem;
  font-weight: 700;
  color: var(--ink);
  transition: all 0.2s ease;
}

.project-card:hover .project-link {
  color: var(--brand);
}

.link-arrow {
  transition: transform 0.2s ease;
}

.project-card:hover .link-arrow {
  transform: translateX(4px);
}
</style>
