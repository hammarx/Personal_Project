<script setup>
import { ref } from "vue";
import Preloader from "./components/Preloader.vue";
import Navbar from "./components/Navbar.vue";
import ScrollExperience from "./components/ScrollExperience.vue";
import HeroSection from "./components/HeroSection.vue";
import ProjectsShowcase from "./components/ProjectsShowcase.vue";
import ServicesSection from "./components/ServicesSection.vue";
import ConversationalForm from "./components/ConversationalForm.vue";

const isAppReady = ref(false);
const year = 2027;

function onLoaded() {
  isAppReady.value = true;
}
</script>

<template>
  <div class="app-root">
    <!-- Monospace Fast Preloader -->
    <Preloader @loaded="onLoaded" />

    <!-- Dual Floating Pill Navbar -->
    <Navbar />

    <!-- Scroll-driven chapter rail + transition typography -->
    <ScrollExperience />

    <!-- Main Light Canvas ("Paper" theme with rounded bottom) -->
    <main class="paper-canvas">
      <!-- 01: Main / Hero Section -->
      <HeroSection />

      <!-- 02: Services & Strategy / Ethos + Capability Console -->
      <ServicesSection />

      <!-- 03: Work / Projects Showcase -->
      <ProjectsShowcase />

      <!-- 04: Contact / Conversational Mad-Libs Form -->
      <ConversationalForm />

      <!-- Small closing footer -->
      <footer class="site-footer">
        <span class="footer-copy">
          <svg class="footer-star" width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path
              d="M6 0.5V11.5M1.2 3.25L10.8 8.75M10.8 3.25L1.2 8.75"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
            />
          </svg>
          <span>Hussein Ammar</span>
          <span class="footer-year">{{ year }}</span>
        </span>
      </footer>
    </main>
  </div>
</template>

<style scoped>
.app-root {
  min-height: 100vh;
  position: relative;
  background-color: var(--paper);
}

.site-footer {
  position: relative;
  z-index: 4;
  background-color: var(--paper);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  max-width: 1240px;
  margin: 0 auto;
  padding: 1.25rem 1.5rem 1.75rem;
  border-top: 1px solid var(--line);
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink);
}

.footer-copy {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.footer-star {
  width: 14px;
  height: 14px;
  color: var(--brand);
  flex-shrink: 0;
}

.footer-year {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
}

.footer-year::before {
  content: "";
  width: 1px;
  height: 0.95em;
  background-color: var(--brand);
}

@media (max-width: 640px) {
  .site-footer {
    flex-direction: column;
    align-items: flex-start;
    padding: 1.25rem 1.5rem 1.75rem;
  }
}
</style>
