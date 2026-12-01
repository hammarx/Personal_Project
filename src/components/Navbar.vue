<script setup>
import { ref, reactive, computed, onMounted, onUnmounted, nextTick, watch } from "vue";
import { scrollToElement } from "../motion";

const activeSection = ref("hero");
const hoveredSection = ref(null);
const isScrolled = ref(false);
const isOnDarkSurface = ref(true);
const isMenuOpen = ref(false);
const isBrandExpanded = ref(false);
const isMobile = ref(false);
const scrollProgress = ref(0);
const isManualScrolling = ref(false);
let manualTimer = null;
let brandTimer = null;
let gliderRaf = null;
let gliderSyncUntil = 0;
let gliderSyncTimer = null;
let mobileQuery = null;

const navPillEl = ref(null);

const brandInNav = computed(() => isScrolled.value && !isMobile.value);

function onMediaChange(e) {
  isMobile.value = e.matches;
}

// The pill grows leftward while the logo expands. Track the active item against
// the moving nav-list origin and suppress the glider's own easing for that moment
// so it never slides across the logo.
function syncGliderDuringHover() {
  if (gliderSyncTimer) clearTimeout(gliderSyncTimer);
  gliderSyncUntil = performance.now() + 760;
  navPillEl.value?.classList.add("is-logo-expanding");

  const measure = () => {
    updateGlider();
    updateHoverGhost();
  };
  measure();
  // Also measure after the hover state has been applied to layout.
  setTimeout(measure, 0);

  gliderSyncTimer = setTimeout(() => {
    if (gliderRaf) cancelAnimationFrame(gliderRaf);
    gliderRaf = null;
    gliderSyncTimer = null;
    navPillEl.value?.classList.remove("is-logo-expanding");
  }, 780);

  if (gliderRaf) return;
  const tick = () => {
    measure();
    if (performance.now() < gliderSyncUntil) {
      gliderRaf = requestAnimationFrame(tick);
    } else {
      gliderRaf = null;
      navPillEl.value?.classList.remove("is-logo-expanding");
    }
  };
  gliderRaf = requestAnimationFrame(tick);
}

const firstRest = "ussein".split("");
const lastRest = "mmar".split("");

const navItems = [
  { id: "hero", num: "01", label: "Main" },
  { id: "services", num: "02", label: "Services" },
  { id: "projects", num: "03", label: "Work" },
  { id: "contact", num: "04", label: "Contact" },
];

const itemRefs = ref({});
const magnetOffsets = reactive({
  hero: { x: 0, y: 0 },
  services: { x: 0, y: 0 },
  projects: { x: 0, y: 0 },
  contact: { x: 0, y: 0 },
});

const gliderStyle = ref({
  width: "0px",
  transform: "translateX(0px)",
  opacity: 0,
});

const hoverStyle = ref({
  width: "0px",
  transform: "translateX(0px)",
  opacity: 0,
});

function setItemRef(id, el) {
  if (el) itemRefs.value[id] = el;
}

// Measure against .nav-list itself: during the logo expansion the list origin
// moves left while the nav items stay put, so offsetLeft alone can lag behind.
function getItemGeometry(el) {
  const list = el.closest(".nav-list");
  if (!list) return { left: el.offsetLeft, width: el.offsetWidth };
  const itemRect = el.getBoundingClientRect();
  const listRect = list.getBoundingClientRect();
  return { left: itemRect.left - listRect.left, width: itemRect.width };
}

function updateGlider() {
  const el = itemRefs.value[activeSection.value];
  if (!el) return;
  const { left, width } = getItemGeometry(el);
  gliderStyle.value = {
    width: `${width}px`,
    transform: `translateX(${left}px)`,
    opacity: 1,
  };
}

function updateHoverGhost() {
  const el = itemRefs.value[hoveredSection.value];
  if (!el) return;
  const { left, width } = getItemGeometry(el);
  hoverStyle.value = {
    width: `${width}px`,
    transform: `translateX(${left}px)`,
  };
}

function onItemEnter(id) {
  hoveredSection.value = id;
  const el = itemRefs.value[id];
  if (!el) return;
  const { left, width } = getItemGeometry(el);
  hoverStyle.value = {
    width: `${width}px`,
    transform: `translateX(${left}px)`,
    opacity: id === activeSection.value ? 0 : 1,
  };
}

function onItemMove(id, e) {
  const el = itemRefs.value[id];
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const relX = (e.clientX - rect.left) / rect.width - 0.5;
  const relY = (e.clientY - rect.top) / rect.height - 0.5;
  magnetOffsets[id].x = relX * 7;
  magnetOffsets[id].y = relY * 4;
}

function onItemLeave(id) {
  hoveredSection.value = null;
  hoverStyle.value.opacity = 0;
  magnetOffsets[id].x = 0;
  magnetOffsets[id].y = 0;
}

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value;
}

function onBrandClick() {
  isMenuOpen.value = false;
  isBrandExpanded.value = true;
  if (brandTimer) clearTimeout(brandTimer);
  brandTimer = setTimeout(() => {
    isBrandExpanded.value = false;
  }, 1400);
  scrollTo("hero");
}

function scrollTo(id) {
  isMenuOpen.value = false;
  activeSection.value = id;
  isManualScrolling.value = true;
  if (manualTimer) clearTimeout(manualTimer);
  manualTimer = setTimeout(() => {
    isManualScrolling.value = false;
  }, 750);

  scrollToElement(document.getElementById(id));
}

function handleScroll() {
  const y = window.scrollY;
  isScrolled.value = y > 40;

  // The page is light throughout, so the header never needs an inverted state.
  isOnDarkSurface.value = false;

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.value = maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0;

  if (isManualScrolling.value) return;

  if (maxScroll > 0 && y >= maxScroll - 120) {
    activeSection.value = "contact";
    return;
  }

  const triggerY = window.innerHeight * 0.35;
  let current = "hero";
  for (const item of navItems) {
    const el = document.getElementById(item.id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.top <= triggerY) {
      current = item.id;
    }
  }
  activeSection.value = current;
}

watch(activeSection, () => {
  nextTick(updateGlider);
  if (hoveredSection.value === activeSection.value) {
    hoverStyle.value.opacity = 0;
  }
});

watch(brandInNav, () => {
  nextTick(updateGlider);
  hoverStyle.value.opacity = 0;
});

onMounted(() => {
  mobileQuery = window.matchMedia("(max-width: 768px)");
  isMobile.value = mobileQuery.matches;
  mobileQuery.addEventListener("change", onMediaChange);

  window.addEventListener("scroll", handleScroll, { passive: true });
  window.addEventListener("resize", updateGlider);
  handleScroll();
  nextTick(updateGlider);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(updateGlider);
  }
});

onUnmounted(() => {
  if (mobileQuery) mobileQuery.removeEventListener("change", onMediaChange);
  window.removeEventListener("scroll", handleScroll);
  window.removeEventListener("resize", updateGlider);
  if (manualTimer) clearTimeout(manualTimer);
  if (brandTimer) clearTimeout(brandTimer);
  if (gliderRaf) cancelAnimationFrame(gliderRaf);
  if (gliderSyncTimer) clearTimeout(gliderSyncTimer);
  navPillEl.value?.classList.remove("is-logo-expanding");
});
</script>

<template>
  <header
    :class="['pill-header', { 'is-scrolled': isScrolled, 'is-over-dark': isOnDarkSurface, 'is-menu-open': isMenuOpen }]"
  >
    <!-- Brand / Identity — top position, swaps into the nav pill when scrolled -->
    <div class="brand-wrapper">
      <a
        v-if="!brandInNav"
        href="#hero"
        :class="['brand-link', { 'is-expanded': isBrandExpanded }]"
        @click.prevent="onBrandClick"
        aria-label="Hussein Ammar — Home"
      >
        <span class="brand-wordmark">
          <!-- Initial 'h' -->
          <span class="char-slot" style="--i: 0">
            <span class="char-track">
              <span class="char-face">h</span>
              <span class="char-face char-face--hover" aria-hidden="true">h</span>
            </span>
          </span>

          <!-- Expanding 'ussein' Span that will expand the ussein after the hover effect  -->
          <span class="expand-group">
            <span class="expand-inner">
              <span v-for="(ch, idx) in firstRest" :key="'f-' + idx" class="char-slot" :style="{ '--i': idx + 1 }">
                <span class="char-track">
                  <span class="char-face">{{ ch }}</span>
                  <span class="char-face char-face--hover" aria-hidden="true">{{ ch }}</span>
                </span>
              </span>
            </span>
          </span>

          <!-- Initial 'a' Span that will post initially the letter A -->
          <span class="char-slot is-last is-last-start" style="--i: 7">
            <span class="char-track">
              <span class="char-face">a</span>
              <span class="char-face char-face--hover" aria-hidden="true">a</span>
            </span>
          </span>

          <!-- Expanding 'mmar' Span that will epxand hover effect  -->
          <span class="expand-group">
            <span class="expand-inner">
              <span
                v-for="(ch, idx) in lastRest"
                :key="'l-' + idx"
                :class="['char-slot', 'is-last', { 'is-final': idx === lastRest.length - 1 }]"
                :style="{ '--i': idx + 8 }"
              >
                <span class="char-track">
                  <span class="char-face">{{ ch }}</span>
                  <span class="char-face char-face--hover" aria-hidden="true">{{ ch }}</span>
                </span>
              </span>
            </span>
          </span>

          <span class="brand-underline" aria-hidden="true"></span>
        </span>

        <svg class="brand-asterisk" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path
            d="M6 0.5V11.5M1.2 3.25L10.8 8.75M10.8 3.25L1.2 8.75"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
          />
        </svg>
      </a>

    </div>

    <!-- Navigation Right Dock (Scroll-Adaptive + Magnetic + Gliding Pill) -->
    <nav
      ref="navPillEl"
      :class="['pill-box', 'nav-pill', { 'is-dark': isOnDarkSurface }]"
      aria-label="Main navigation"
    >
      <ul class="nav-list">
        <!-- Scrolled: the same logo, compact, before "Main" -->
        <li :class="['brand-nav-slot', { 'is-filled': brandInNav }]">
          <a
            v-if="brandInNav"
            href="#hero"
            class="brand-link is-in-nav"
            :class="{ 'is-expanded': isBrandExpanded }"
            @click.prevent="onBrandClick"
            @mouseenter="syncGliderDuringHover"
            @mouseleave="syncGliderDuringHover"
            @focus="syncGliderDuringHover"
            @blur="syncGliderDuringHover"
            aria-label="Hussein Ammar — Home"
          >
            <span class="brand-wordmark">
              <span class="char-slot" style="--i: 0">
                <span class="char-track">
                  <span class="char-face">h</span>
                  <span class="char-face char-face--hover" aria-hidden="true">h</span>
                </span>
              </span>

              <span class="expand-group">
                <span class="expand-inner">
                  <span v-for="(ch, idx) in firstRest" :key="'nf-' + idx" class="char-slot" :style="{ '--i': idx + 1 }">
                    <span class="char-track">
                      <span class="char-face">{{ ch }}</span>
                      <span class="char-face char-face--hover" aria-hidden="true">{{ ch }}</span>
                    </span>
                  </span>
                </span>
              </span>

              <span class="char-slot is-last is-last-start" style="--i: 7">
                <span class="char-track">
                  <span class="char-face">a</span>
                  <span class="char-face char-face--hover" aria-hidden="true">a</span>
                </span>
              </span>

              <span class="expand-group">
                <span class="expand-inner">
                  <span
                    v-for="(ch, idx) in lastRest"
                    :key="'nl-' + idx"
                    :class="['char-slot', 'is-last', { 'is-final': idx === lastRest.length - 1 }]"
                    :style="{ '--i': idx + 8 }"
                  >
                    <span class="char-track">
                      <span class="char-face">{{ ch }}</span>
                      <span class="char-face char-face--hover" aria-hidden="true">{{ ch }}</span>
                    </span>
                  </span>
                </span>
              </span>

              <span class="brand-underline" aria-hidden="true"></span>
            </span>

            <svg class="brand-asterisk" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M6 0.5V11.5M1.2 3.25L10.8 8.75M10.8 3.25L1.2 8.75"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
              />
            </svg>
          </a>
        </li>

        <!-- Hover Ghost Pill -->
        <span class="nav-hover-ghost" :style="hoverStyle" aria-hidden="true"></span>

        <!-- Gliding Active Pill -->
        <span class="nav-glider" :style="gliderStyle" aria-hidden="true"></span>

        <li v-for="item in navItems" :key="item.id">
          <a
            :ref="(el) => setItemRef(item.id, el)"
            :href="'#' + item.id"
            :class="['nav-item', { 'is-active': activeSection === item.id }]"
            @mouseenter="onItemEnter(item.id)"
            @mousemove="(e) => onItemMove(item.id, e)"
            @mouseleave="onItemLeave(item.id)"
            @click.prevent="scrollTo(item.id)"
          >
            <span
              class="nav-item-inner"
              :style="{
                transform: `translate3d(${magnetOffsets[item.id].x}px, ${magnetOffsets[item.id].y}px, 0)`,
              }"
            >
              <span class="nav-num font-mono">{{ item.num }}</span>
              <span class="nav-label-mask">
                <span class="nav-label-track">
                  <span class="nav-label-face">{{ item.label }}</span>
                  <span class="nav-label-face" aria-hidden="true">{{ item.label }}</span>
                </span>
              </span>
            </span>
          </a>
        </li>

        <!-- Expanding Back-to-Top & Progress Ring (appears when scrolling) -->
        <li :class="['scroll-action-wrap', { 'is-visible': isScrolled }]">
          <div class="scroll-action-inner">
            <button
              type="button"
              class="scroll-top-btn"
              @click="scrollTo('hero')"
              :title="`Back to top (${Math.round(scrollProgress)}%)`"
              aria-label="Scroll back to top"
            >
              <svg class="scroll-ring" width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
                <circle class="scroll-ring__track" cx="14" cy="14" r="11" fill="none" stroke-width="2" />
                <circle
                  class="scroll-ring__fill"
                  cx="14"
                  cy="14"
                  r="11"
                  fill="none"
                  stroke-width="2"
                  stroke-linecap="round"
                  :stroke-dasharray="69.115"
                  :stroke-dashoffset="69.115 - (69.115 * scrollProgress) / 100"
                />
              </svg>
              <span class="scroll-arrow">&uarr;</span>
            </button>
          </div>
        </li>
      </ul>

      <!-- Bottom Razor Scroll Progress Bar -->
      <div class="nav-progress-bar" aria-hidden="true">
        <div class="nav-progress-fill" :style="{ width: `${scrollProgress}%` }"></div>
      </div>
    </nav>

    <!-- Mobile Hamburger Pill Button (<= 768px) -->
    <button
      type="button"
      :class="['pill-box', 'mobile-menu-btn', { 'is-dark': isOnDarkSurface, 'is-open': isMenuOpen }]"
      @click="toggleMenu"
      :aria-expanded="isMenuOpen"
      aria-label="Toggle navigation menu"
    >
      <span class="hamburger-lines" aria-hidden="true">
        <span class="ham-line ham-line--top"></span>
        <span class="ham-line ham-line--bottom"></span>
      </span>
      <span class="ham-label font-mono">{{ isMenuOpen ? "CLOSE" : "MENU" }}</span>
    </button>
  </header>

  <!-- Mobile Full-Screen Editorial Drawer -->
  <Transition name="mobile-drawer">
    <div v-if="isMenuOpen" class="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile navigation">
      <div class="mobile-drawer-inner">
        <div class="mobile-drawer-meta font-mono">
          <span>NAVIGATION</span>
          <span>{{ Math.round(scrollProgress).toString().padStart(2, "0") }}% SCROLLED</span>
        </div>

        <ul class="mobile-nav-list">
          <li
            v-for="(item, idx) in navItems"
            :key="item.id"
            class="mobile-nav-item"
            :style="{ '--delay': `${idx * 55}ms` }"
          >
            <a
              :href="'#' + item.id"
              :class="['mobile-nav-link', { 'is-active': activeSection === item.id }]"
              @click.prevent="scrollTo(item.id)"
            >
              <span class="mobile-nav-num font-mono">{{ item.num }}</span>
              <span class="mobile-nav-label font-display">{{ item.label }}</span>
              <span class="mobile-nav-arrow">&rarr;</span>
            </a>
          </li>
        </ul>

        <div class="mobile-drawer-footer font-mono">
          <a href="mailto:hammarrx@gmail.com" class="mobile-email">hammarrx@gmail.com</a>
          <span>KIEL, GERMANY</span>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.brand-wrapper {
  pointer-events: auto;
  display: flex;
  align-items: center;
}

.brand-link {
  display: inline-flex;
  align-items: flex-start;
  gap: 0.14rem;
  text-decoration: none;
  line-height: 1;
  padding: 0.25rem 0;
}

.brand-wordmark {
  position: relative;
  display: inline-flex;
  align-items: baseline;
  font-family: var(--font-display);
  font-size: 1.85rem;
  white-space: nowrap;
}

.expand-group {
  display: inline-grid;
  grid-template-columns: 0fr;
  overflow: hidden;
  opacity: 0;
  transition:
    grid-template-columns 0.48s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.28s ease;
}

.brand-link:hover .expand-group,
.brand-link:focus-visible .expand-group,
.brand-link.is-expanded .expand-group {
  grid-template-columns: 1fr;
  opacity: 1;
}

.expand-inner {
  min-width: 0;
  overflow: hidden;
  display: inline-flex;
  align-items: baseline;
  white-space: nowrap;
}

.brand-link:hover .expand-inner,
.brand-link:focus-visible .expand-inner,
.brand-link.is-expanded .expand-inner {
  min-width: max-content;
}

.char-slot {
  display: inline-block;
  height: 2.15rem;
  overflow: hidden;
  font-weight: 800;
  letter-spacing: -0.055em;
  color: var(--ink);
}

.char-slot.is-last {
  font-weight: 400;
  font-style: italic;
  letter-spacing: -0.015em;
  color: var(--ink-2);
}

.char-slot.is-last-start {
  font-weight: 600;
  color: var(--ink);
  margin-left: 0.02em;
  padding-right: 0.1em;
  transition:
    margin-left 0.45s cubic-bezier(0.16, 1, 0.3, 1),
    padding-right 0.3s ease;
}

.brand-link:hover .char-slot.is-last-start,
.brand-link:focus-visible .char-slot.is-last-start,
.brand-link.is-expanded .char-slot.is-last-start {
  margin-left: 0.1em;
  padding-right: 0;
}

.char-slot.is-final {
  padding-right: 0.22em;
}

.char-track {
  display: flex;
  flex-direction: column;
  transition: transform 0.38s cubic-bezier(0.16, 1, 0.3, 1);
  transition-delay: calc(var(--i) * 14ms);
}

.brand-link:hover .char-track,
.brand-link:focus-visible .char-track,
.brand-link.is-expanded .char-track {
  transform: translateY(-50%);
}

.char-face {
  display: block;
  height: 2.15rem;
  line-height: 2.15rem;
}

.char-face--hover {
  color: var(--brand);
}

.brand-underline {
  position: absolute;
  left: 0;
  right: 0.16em;
  bottom: 0.12rem;
  height: 2px;
  background-color: var(--brand);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}

.brand-link:hover .brand-underline,
.brand-link:focus-visible .brand-underline,
.brand-link.is-expanded .brand-underline {
  transform: scaleX(1);
  transform-origin: left;
}

.brand-asterisk {
  width: 14px;
  height: 14px;
  color: var(--brand);
  margin-top: 0.18rem;
  flex-shrink: 0;
  transition:
    transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1),
    filter 0.3s ease;
}

.brand-link:hover .brand-asterisk,
.brand-link:focus-visible .brand-asterisk,
.brand-link.is-expanded .brand-asterisk {
  transform: rotate(180deg) scale(1.18);
  filter: drop-shadow(0 0 6px var(--brand-glow));
}

@media (max-width: 640px) {
  .brand-wordmark {
    font-size: 1.35rem;
  }
  .char-slot,
  .char-face {
    height: 1.6rem;
    line-height: 1.6rem;
  }
  .brand-asterisk {
    width: 11px;
    height: 11px;
  }
}

.pill-header {
  transition: top 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.pill-header.is-scrolled {
  top: 0.95rem;
  justify-content: flex-end;
}

/* Keep nav items and the active glider the same height as the relocated logo */
.pill-header.is-scrolled .nav-item {
  padding-top: 1rem;
  padding-bottom: 1rem;
}

/* Logo relocation — reserved slot keeps the nav stable while the wordmark expands */
.brand-nav-slot {
  display: none;
}

.brand-nav-slot.is-filled {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  width: auto;
  flex: 0 0 auto;
  /* Keeps the logo clear of the pill edge and the divider in the compact "ha*" state. */
  padding-left: 0.5rem;
  padding-right: 0.4rem;
  margin-right: 0.4rem;
}

.brand-nav-slot.is-filled::after {
  content: "";
  position: absolute;
  right: 0;
  top: 50%;
  width: 1px;
  height: 16px;
  transform: translateY(-50%);
  background: var(--line-strong);
  pointer-events: none;
}

.brand-link {
  position: relative;
  color: var(--ink);
  animation: brand-settle 0.38s var(--ease-out) both;
}

@keyframes brand-settle {
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.brand-link.is-in-nav {
  padding: 0.5rem 0;
  color: var(--ink);
}

/* Full-size wordmark, same as the top position; only the underline is hidden
   so it doesn't compete with the nav progress bar. */
.brand-link.is-in-nav .brand-underline {
  display: none;
}

.nav-pill {
  position: relative;
  overflow: hidden;
  padding: 0.35rem 0.45rem;
  transition:
    background-color 0.4s ease,
    border-color 0.4s ease,
    box-shadow 0.4s ease,
    transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.nav-pill.is-dark {
  background: rgba(15, 15, 18, 0.9);
  border-color: rgba(255, 255, 255, 0.14);
  box-shadow: 0 18px 45px rgba(0, 0, 0, 0.25);
}

.nav-list {
  position: relative;
  display: flex;
  align-items: center;
  list-style: none;
  gap: 0.15rem;
}

.nav-hover-ghost {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  border-radius: 9999px;
  background: rgba(18, 18, 18, 0.06);
  z-index: 0;
  pointer-events: none;
  transition:
    transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
    width 0.32s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.2s ease,
    background-color 0.3s ease;
}

.nav-pill.is-dark .nav-hover-ghost {
  background: rgba(255, 255, 255, 0.1);
}

.nav-glider {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  border-radius: 9999px;
  background-color: var(--brand);
  box-shadow: 0 4px 18px var(--brand-glow);
  z-index: 1;
  pointer-events: none;
  transition:
    transform 0.48s cubic-bezier(0.34, 1.35, 0.64, 1),
    width 0.48s cubic-bezier(0.34, 1.35, 0.64, 1),
    opacity 0.25s ease;
}

/* While the logo expands the nav-list origin moves; the glider must follow it
   frame-for-frame instead of easing across the logo. */
.nav-pill.is-logo-expanding .nav-glider,
.nav-pill.is-logo-expanding .nav-hover-ghost {
  transition: none;
}

.nav-item {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 0.95rem;
  border-radius: 9999px;
  text-decoration: none;
  color: var(--ink-2);
  font-size: 0.9rem;
  font-weight: 600;
  transition: color 0.3s ease;
}

.nav-pill.is-dark .nav-item {
  color: rgba(255, 255, 255, 0.62);
}

.nav-item:not(.is-active):hover {
  color: var(--ink);
}

.nav-pill.is-dark .nav-item:not(.is-active):hover {
  color: #ffffff;
}

.nav-item.is-active {
  color: #ffffff !important;
}

.nav-item-inner {
  display: inline-flex;
  align-items: baseline;
  gap: 0.35rem;
  transition: transform 0.18s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform;
}

.nav-num {
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.04em;
  opacity: 0.5;
  transition: opacity 0.25s ease;
}

.nav-item.is-active .nav-num {
  opacity: 0.88;
}

.nav-label-mask {
  display: inline-block;
  height: 1.15em;
  overflow: hidden;
  vertical-align: middle;
}

.nav-label-track {
  display: flex;
  flex-direction: column;
  transition: transform 0.32s cubic-bezier(0.16, 1, 0.3, 1);
}

.nav-item:not(.is-active):hover .nav-label-track {
  transform: translateY(-50%);
}

.nav-label-face {
  display: block;
  height: 1.15em;
  line-height: 1.15em;
}

/* Expanding Back-to-Top & Progress Ring */
.scroll-action-wrap {
  display: inline-grid;
  grid-template-columns: 0fr;
  opacity: 0;
  transition:
    grid-template-columns 0.45s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.28s ease;
}

.scroll-action-wrap.is-visible {
  grid-template-columns: 1fr;
  opacity: 1;
}

.scroll-action-inner {
  overflow: hidden;
  display: flex;
  align-items: center;
}

.scroll-top-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  margin-left: 0.35rem;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--ink);
  cursor: pointer;
  transition:
    color 0.3s ease,
    transform 0.25s ease;
}

.nav-pill.is-dark .scroll-top-btn {
  color: #ffffff;
}

.scroll-top-btn:hover {
  transform: scale(1.08);
}

.scroll-ring {
  transform: rotate(-90deg);
  display: block;
}

.scroll-ring__track {
  stroke: rgba(18, 18, 18, 0.14);
  transition: stroke 0.3s ease;
}

.nav-pill.is-dark .scroll-ring__track {
  stroke: rgba(255, 255, 255, 0.18);
}

.scroll-ring__fill {
  stroke: var(--brand);
  transition: stroke-dashoffset 0.1s linear;
}

.scroll-arrow {
  position: absolute;
  font-size: 12px;
  font-weight: 800;
  line-height: 1;
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.scroll-top-btn:hover .scroll-arrow {
  transform: translateY(-2px);
}

.nav-progress-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: transparent;
  pointer-events: none;
}

.nav-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--brand), #7b66ff);
  transition: width 0.08s linear;
}

/* Mobile Hamburger Button (hidden on desktop) */
.mobile-menu-btn {
  display: none;
  align-items: center;
  gap: 0.55rem;
  padding: 0.55rem 0.95rem;
  cursor: pointer;
  color: var(--ink);
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.mobile-menu-btn.is-dark,
.mobile-menu-btn.is-open {
  background: rgba(15, 15, 18, 0.92);
  border-color: rgba(255, 255, 255, 0.16);
  color: #ffffff;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.22);
}

.hamburger-lines {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4.5px;
  width: 16px;
  height: 14px;
}

.ham-line {
  display: block;
  width: 100%;
  height: 1.8px;
  background-color: currentColor;
  border-radius: 2px;
  transition:
    transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    background-color 0.25s ease;
}

.mobile-menu-btn.is-open .ham-line--top {
  transform: translateY(3.15px) rotate(45deg);
}

.mobile-menu-btn.is-open .ham-line--bottom {
  transform: translateY(-3.15px) rotate(-45deg);
}

.ham-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
}

/* Invert logo cleanly when dark mobile drawer is open */
.pill-header.is-menu-open .char-slot {
  color: #ffffff;
}

.pill-header.is-menu-open .char-slot.is-last {
  color: rgba(255, 255, 255, 0.7);
}

/* Mobile Full-Screen Editorial Drawer */
.mobile-drawer {
  position: fixed;
  inset: 0;
  z-index: 95;
  background-color: var(--dark-bg);
  color: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 6rem 1.75rem 2.5rem;
}

.mobile-drawer-inner {
  width: 100%;
  max-width: 540px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
}

.mobile-drawer-meta {
  display: flex;
  justify-content: space-between;
  font-size: 10.5px;
  letter-spacing: 0.14em;
  color: var(--dark-muted);
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--dark-line);
}

.mobile-nav-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin: auto 0;
}

.mobile-nav-link {
  display: flex;
  align-items: baseline;
  gap: 1rem;
  padding: 0.9rem 0;
  text-decoration: none;
  color: rgba(255, 255, 255, 0.55);
  border-bottom: 1px dashed rgba(255, 255, 255, 0.1);
  transition:
    color 0.25s ease,
    transform 0.25s ease;
}

.mobile-nav-link.is-active,
.mobile-nav-link:hover {
  color: #ffffff;
  transform: translateX(6px);
}

.mobile-nav-link.is-active .mobile-nav-num,
.mobile-nav-link.is-active .mobile-nav-arrow {
  color: var(--brand);
}

.mobile-nav-num {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.mobile-nav-label {
  font-size: clamp(2.1rem, 9vw, 3rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1.05;
}

.mobile-nav-arrow {
  margin-left: auto;
  font-size: 1.4rem;
  transition: transform 0.25s ease;
}

.mobile-nav-link:hover .mobile-nav-arrow {
  transform: translateX(4px);
}

.mobile-drawer-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--dark-line);
  font-size: 11px;
  letter-spacing: 0.08em;
  color: var(--dark-muted);
}

.mobile-email {
  color: #ffffff;
  text-decoration: none;
}

/* Drawer Transition */
.mobile-drawer-enter-active,
.mobile-drawer-leave-active {
  transition:
    opacity 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.mobile-drawer-enter-from,
.mobile-drawer-leave-to {
  opacity: 0;
  transform: translateY(-16px);
}

@media (max-width: 768px) {
  .nav-pill {
    display: none;
  }
  .mobile-menu-btn {
    display: inline-flex;
  }
}
</style>
