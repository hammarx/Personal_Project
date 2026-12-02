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

const socialLinks = [
  { label: "GitHub", href: "https://github.com/hammarx" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/hussein-ammar-4b42b9378" },
  { label: "X", href: "https://x.com/hammarx" },
];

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

      <!-- Closing footer -->
      <footer class="site-footer">
        <div class="footer-brand">
          <svg class="footer-star" width="16" height="16" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path
              d="M6 0.5V11.5M1.2 3.25L10.8 8.75M10.8 3.25L1.2 8.75"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
            />
          </svg>
          <span class="footer-name">Hussein Ammar</span>
          <span class="footer-year">© {{ year }}</span>
        </div>

        <nav class="footer-socials" aria-label="Social and platform links">
          <a
            v-for="link in socialLinks"
            :key="link.label"
            :href="link.href"
            target="_blank"
            rel="noreferrer"
          >
            {{ link.label }}
            <span aria-hidden="true">↗</span>
          </a>
        </nav>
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
  gap: 2rem;
  flex-wrap: wrap;
  max-width: 1240px;
  margin: 0 auto;
  padding: 2.5rem 1.5rem 2.25rem;
  font-family: var(--font-mono);
  color: var(--ink);
}

.footer-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
}

.footer-star {
  width: 16px;
  height: 16px;
  color: var(--brand);
  flex-shrink: 0;
}

.footer-name {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: -0.015em;
}

.footer-year {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  margin-left: 0.35rem;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--ink-3);
}

.footer-year::before {
  content: "";
  width: 1px;
  height: 0.95em;
  background-color: var(--line-strong);
}

.footer-socials {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.footer-socials a {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.55rem 0.85rem;
  border: 1px solid var(--line-strong);
  border-radius: 9999px;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--ink);
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}

.footer-socials a:hover {
  background-color: var(--brand);
  border-color: var(--brand);
  color: #fff;
  transform: translateY(-1px);
}

.footer-socials a:focus-visible {
  outline: 2px solid var(--brand);
  outline-offset: 3px;
}

@media (max-width: 640px) {
  .site-footer {
    flex-direction: column;
    align-items: flex-start;
    padding: 2rem 1.5rem;
  }
}
</style>
