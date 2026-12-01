<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const canvasRef = ref(null)
const containerRef = ref(null)

const isPlaying = ref(true)
const mode = ref('orb') // 'orb' | 'wave'
const tilt = ref({ x: 0, y: 0 })

let animId = null
let mouse = { x: 0, y: 0, active: false }

function handleMouseMove(e) {
  if (!containerRef.value) return
  const rect = containerRef.value.getBoundingClientRect()
  const nx = (e.clientX - rect.left) / rect.width - 0.5
  const ny = (e.clientY - rect.top) / rect.height - 0.5

  mouse.x = nx * 2
  mouse.y = ny * 2
  mouse.active = true

  tilt.value = {
    x: -ny * 7,
    y: nx * 7
  }
}

function handleMouseLeave() {
  mouse.active = false
  tilt.value = { x: 0, y: 0 }
}

function togglePlay() {
  isPlaying.value = !isPlaying.value
}

function toggleMode() {
  mode.value = mode.value === 'orb' ? 'wave' : 'orb'
}

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')

  let width = 0
  let height = 0
  let dpr = Math.min(window.devicePixelRatio || 1, 2)

  function resize() {
    if (!canvas) return
    width = canvas.offsetWidth
    height = canvas.offsetHeight
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = width * dpr
    canvas.height = height * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  resize()
  window.addEventListener('resize', resize)

  // Generate Fibonacci sphere points
  const count = 320
  const points = []
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const radiusAtY = Math.sqrt(1 - y * y)
    const theta = goldenAngle * i
    points.push({
      bx: Math.cos(theta) * radiusAtY,
      by: y,
      bz: Math.sin(theta) * radiusAtY,
      phase: i * 0.17,
      isCoral: i % 11 === 0
    })
  }

  let t = 0
  let rotY = 0
  let rotX = 0.25

  function render() {
    if (isPlaying.value) {
      t += 0.022
      rotY += 0.0055 + (mouse.active ? mouse.x * 0.012 : 0)
      rotX += ((mouse.active ? mouse.y * 0.35 : 0.25) - rotX) * 0.05
    }

    ctx.clearRect(0, 0, width, height)

    // Subtle ambient radial glow
    const cx = width / 2
    const cy = height / 2
    const bgGlow = ctx.createRadialGradient(
      cx + (mouse.active ? mouse.x * 40 : 0),
      cy + (mouse.active ? mouse.y * 40 : 0),
      10,
      cx,
      cy,
      Math.max(width, height) * 0.6
    )
    bgGlow.addColorStop(0, 'rgba(58, 31, 255, 0.22)')
    bgGlow.addColorStop(0.55, 'rgba(58, 31, 255, 0.05)')
    bgGlow.addColorStop(1, 'rgba(9, 9, 13, 0)')
    ctx.fillStyle = bgGlow
    ctx.fillRect(0, 0, width, height)

    const cosY = Math.cos(rotY)
    const sinY = Math.sin(rotY)
    const cosX = Math.cos(rotX)
    const sinX = Math.sin(rotX)

    const baseScale = Math.min(width, height) * 0.31
    const fov = 420
    const projected = []

    for (let i = 0; i < count; i++) {
      const p = points[i]
      let x, y, z

      if (mode.value === 'orb') {
        const wave = 1 + 0.14 * Math.sin(p.bx * 3.5 + t * 1.4) * Math.cos(p.by * 3.5 - t)
        x = p.bx * wave * baseScale
        y = p.by * wave * baseScale
        z = p.bz * wave * baseScale
      } else {
        // Kinetic ribbon wave grid
        const col = i % 20
        const row = Math.floor(i / 20)
        const nx = (col / 19 - 0.5) * 2.2
        const nz = (row / 15 - 0.5) * 2.2
        const ny =
          0.35 * Math.sin(nx * 2.4 + t * 1.5) * Math.cos(nz * 2.2 + t * 1.1) +
          0.15 * Math.sin((nx + nz) * 3 - t * 2)
        x = nx * baseScale * 1.1
        y = ny * baseScale * 1.1
        z = nz * baseScale * 1.1
      }

      // Rotate Y
      const x1 = x * cosY - z * sinY
      const z1 = z * cosY + x * sinY
      // Rotate X
      const y2 = y * cosX - z1 * sinX
      const z2 = z1 * cosX + y * sinX

      const perspective = fov / (fov + z2 + 120)
      const sx = cx + x1 * perspective
      const sy = cy + y2 * perspective

      projected.push({
        sx,
        sy,
        z: z2,
        scale: perspective,
        isCoral: p.isCoral
      })
    }

    // Sort back-to-front
    projected.sort((a, b) => b.z - a.z)

    // Draw subtle constellation lines on front-most vertices
    ctx.lineWidth = 0.7
    for (let i = 0; i < projected.length; i++) {
      const a = projected[i]
      if (a.z > 40) continue
      for (let j = i + 1; j < Math.min(i + 14, projected.length); j++) {
        const b = projected[j]
        const dist = Math.hypot(a.sx - b.sx, a.sy - b.sy)
        if (dist < 42) {
          const alpha = (1 - dist / 42) * 0.28 * a.scale
          ctx.strokeStyle = a.isCoral
            ? `rgba(255, 91, 46, ${alpha})`
            : `rgba(110, 92, 255, ${alpha})`
          ctx.beginPath()
          ctx.moveTo(a.sx, a.sy)
          ctx.lineTo(b.sx, b.sy)
          ctx.stroke()
        }
      }
    }

    // Draw points
    for (let i = 0; i < projected.length; i++) {
      const pt = projected[i]
      const depthAlpha = Math.max(0.15, Math.min(1, 1 - (pt.z + 120) / 300))
      const radius = Math.max(1.1, 2.7 * pt.scale)

      ctx.beginPath()
      ctx.arc(pt.sx, pt.sy, radius, 0, Math.PI * 2)
      if (pt.isCoral) {
        ctx.fillStyle = `rgba(255, 91, 46, ${depthAlpha})`
      } else if (pt.z < -20) {
        ctx.fillStyle = `rgba(255, 255, 255, ${depthAlpha * 0.95})`
      } else {
        ctx.fillStyle = `rgba(82, 60, 255, ${depthAlpha * 0.85})`
      }
      ctx.fill()
    }

    animId = requestAnimationFrame(render)
  }

  render()

  onUnmounted(() => {
    window.removeEventListener('resize', resize)
    if (animId) cancelAnimationFrame(animId)
  })
})
</script>

<template>
  <div
    ref="containerRef"
    class="reel-stage"
    :style="{
      transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
    }"
    @mousemove="handleMouseMove"
    @mouseleave="handleMouseLeave"
  >
    <!-- Interactive 3D Generative Canvas -->
    <canvas ref="canvasRef" class="reel-canvas"></canvas>

    <!-- Subtle Grid Overlay -->
    <div class="reel-grid" aria-hidden="true"></div>

    <!-- Top Studio HUD -->
    <div class="reel-hud reel-hud--top font-mono">
      <div class="hud-badge">
        <span :class="['rec-dot', { 'is-paused': !isPlaying }]"></span>
        <span>{{ isPlaying ? 'LIVE_STAGE' : 'PAUSED' }} // REEL '26</span>
      </div>
      <div class="hud-meta">
        <span>[ {{ mode.toUpperCase() }}_ENGINE ]</span>
      </div>
    </div>

    <!-- Bottom Interactive Controls -->
    <div class="reel-hud reel-hud--bottom">
      <div class="reel-caption font-mono">
        <span class="caption-tag">INTERACTIVE CANVAS</span>
        <span class="caption-sub">Move cursor to orbit</span>
      </div>

      <div class="reel-controls font-mono">
        <button type="button" class="hud-btn" @click="toggleMode" title="Switch visual mode">
          {{ mode === 'orb' ? 'WAVE ↻' : 'ORB ↻' }}
        </button>
        <button type="button" class="hud-btn hud-btn--icon" @click="togglePlay" :title="isPlaying ? 'Pause' : 'Play'">
          {{ isPlaying ? '❚❚' : '▶' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.reel-stage {
  position: relative;
  width: 100%;
  height: 360px;
  background: radial-gradient(circle at 50% 40%, #151421 0%, #09090d 75%);
  border-radius: 28px;
  border: 1px solid rgba(18, 18, 18, 0.16);
  box-shadow:
    0 24px 60px rgba(18, 18, 18, 0.16),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
  overflow: hidden;
  cursor: crosshair;
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
  will-change: transform;
}

@media (min-width: 768px) {
  .reel-stage {
    height: 440px;
  }
}

@media (min-width: 1024px) {
  .reel-stage {
    height: 490px;
  }
}

.reel-stage:hover {
  box-shadow:
    0 30px 70px rgba(58, 31, 255, 0.18),
    inset 0 1px 0 rgba(255, 255, 255, 0.14);
}

.reel-canvas {
  width: 100%;
  height: 100%;
  display: block;
}

.reel-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 36px 36px;
  pointer-events: none;
}

.reel-hud {
  position: absolute;
  left: 1.25rem;
  right: 1.25rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  pointer-events: none;
}

.reel-hud--top {
  top: 1.25rem;
  font-size: 10px;
  letter-spacing: 0.12em;
  color: rgba(255, 255, 255, 0.65);
}

.hud-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.3rem 0.65rem;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.rec-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--hot);
  box-shadow: 0 0 8px var(--hot);
  animation: recPulse 1.4s infinite;
}

.rec-dot.is-paused {
  animation: none;
  opacity: 0.35;
  box-shadow: none;
}

@keyframes recPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
}

.hud-meta {
  color: rgba(255, 255, 255, 0.45);
}

.reel-hud--bottom {
  bottom: 1.25rem;
  align-items: flex-end;
}

.reel-caption {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.caption-tag {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: rgba(255, 255, 255, 0.85);
}

.caption-sub {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.45);
}

.reel-controls {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  pointer-events: auto;
}

.hud-btn {
  padding: 0.38rem 0.75rem;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(15, 15, 20, 0.75);
  backdrop-filter: blur(8px);
  color: #ffffff;
  font-family: inherit;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  cursor: pointer;
  transition: all 0.2s ease;
}

.hud-btn:hover {
  background: var(--brand);
  border-color: var(--brand);
}

.hud-btn--icon {
  padding: 0.38rem 0.65rem;
}
</style>
