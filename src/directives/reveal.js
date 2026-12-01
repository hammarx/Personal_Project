const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

let observer = null

function getObserver() {
  if (observer) return observer

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-revealed')
        observer.unobserve(entry.target)
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  )

  return observer
}

function configure(el, binding) {
  const value = binding.value || {}
  const delay = typeof value === 'number' ? value : value.delay || 0
  el.dataset.reveal = value.variant || 'up'
  el.style.setProperty('--reveal-delay', `${delay}ms`)
}

/**
 * v-reveal — lightweight entrance primitive.
 * Usage: v-reveal, v-reveal="180", v-reveal="{ delay: 180, variant: 'wipe' }"
 */
export const reveal = {
  mounted(el, binding) {
    configure(el, binding)

    if (prefersReducedMotion()) {
      el.classList.add('is-revealed')
      return
    }

    getObserver().observe(el)
  },
  updated(el, binding) {
    configure(el, binding)
  },
  unmounted(el) {
    if (observer) observer.unobserve(el)
  }
}
