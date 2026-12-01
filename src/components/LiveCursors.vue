<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  enabled: {
    type: Boolean,
    default: true
  }
})

const cursors = ref([
  {
    name: 'Julius',
    color: '#ff5b2e',
    x: 250,
    y: 350,
    targetX: 250,
    targetY: 350,
    action: 'viewing contact form'
  },
  {
    name: 'Nico',
    color: '#3a1fff',
    x: 750,
    y: 480,
    targetX: 750,
    targetY: 480,
    action: 'inspecting stack'
  }
])

let animationFrame = null

function updateTargets() {
  if (typeof window === 'undefined') return
  const w = Math.min(window.innerWidth, 1400)
  const h = Math.min(window.innerHeight, 900)

  cursors.value.forEach(cursor => {
    cursor.targetX = Math.random() * (w - 200) + 100
    cursor.targetY = Math.random() * (h - 200) + 120
  })
}

function loop() {
  cursors.value.forEach(cursor => {
    // Smooth lerp easing
    cursor.x += (cursor.targetX - cursor.x) * 0.04
    cursor.y += (cursor.targetY - cursor.y) * 0.04
  })

  animationFrame = requestAnimationFrame(loop)
}

let interval = null

onMounted(() => {
  interval = setInterval(updateTargets, 4000)
  updateTargets()
  loop()
})

onUnmounted(() => {
  if (interval) clearInterval(interval)
  if (animationFrame) cancelAnimationFrame(animationFrame)
})
</script>

<template>
  <div v-if="enabled" class="cursors-overlay" aria-hidden="true">
    <div
      v-for="cursor in cursors"
      :key="cursor.name"
      class="peer-cursor"
      :style="{
        transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)`
      }"
    >
      <!-- SVG Cursor pointer icon -->
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="cursor-icon"
      >
        <path
          d="M3 3L10.07 19.97L12.58 12.58L19.97 10.07L3 3Z"
          :fill="cursor.color"
          stroke="#ffffff"
          stroke-width="1.5"
          stroke-linejoin="round"
        />
      </svg>
      
      <!-- Name Tag Badge -->
      <div
        class="cursor-badge font-mono"
        :style="{ backgroundColor: cursor.color }"
      >
        <span>{{ cursor.name }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cursors-overlay {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 90;
  overflow: hidden;
}

.peer-cursor {
  position: absolute;
  top: 0;
  left: 0;
  will-change: transform;
  display: flex;
  align-items: flex-start;
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.15));
  transition: opacity 0.3s ease;
}

.cursor-icon {
  margin-top: -2px;
  margin-left: -2px;
}

.cursor-badge {
  margin-left: 6px;
  margin-top: 12px;
  padding: 3px 8px;
  border-radius: 9999px;
  color: #ffffff;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.05em;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
</style>
