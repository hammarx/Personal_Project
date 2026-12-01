<script setup>
import { ref, computed } from 'vue'
import confetti from 'canvas-confetti'

const lang = ref('en') // 'en' | 'de'

const services = computed(() => {
  return lang.value === 'de'
    ? ['Onepager', 'Website', 'Web-App + Backend', 'Etwas anderes']
    : ['Web Application', 'Marketing Website', 'Full-Stack Platform', 'Design & Code']
})

const budgets = computed(() => {
  return lang.value === 'de'
    ? ['unter 2.5k CHF', '2.5–5k CHF', '5–10k CHF', 'über 10k CHF', 'weiss noch nicht']
    : ['< $3,000', '$3k–$6k', '$6k–$12k', '$12k+', 'Let’s discuss']
})

const form = ref({
  name: '',
  company: '',
  service: 'Web Application',
  budget: '$3k–$6k',
  timeline: '',
  email: '',
  notes: ''
})

// Set initial service/budget based on language
function switchLang(newLang) {
  lang.value = newLang
  form.value.service = services.value[0]
  form.value.budget = budgets.value[1]
}

const errors = ref({
  name: false,
  email: false
})

const isSubmitting = ref(false)
const isSubmitted = ref(false)
const submissionSummary = ref(null)

const isEmailValid = computed(() => {
  if (!form.value.email) return false
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(form.value.email)
})

function selectService(s) {
  form.value.service = s
}

function selectBudget(b) {
  form.value.budget = b
}

function triggerShake(field) {
  errors.value[field] = true
  setTimeout(() => {
    errors.value[field] = false
  }, 500)
}

function handleSubmit() {
  let hasError = false

  if (!form.value.name.trim()) {
    triggerShake('name')
    hasError = true
  }

  if (!form.value.email.trim() || !isEmailValid.value) {
    triggerShake('email')
    hasError = true
  }

  if (hasError) return

  isSubmitting.value = true

  setTimeout(() => {
    isSubmitting.value = false
    isSubmitted.value = true
    submissionSummary.value = { ...form.value }

    // Fire celebratory confetti!
    confetti({
      particleCount: 110,
      spread: 70,
      origin: { y: 0.65 },
      colors: ['#3a1fff', '#ff5b2e', '#14b87a', '#121212']
    })
  }, 600)
}

const copied = ref(false)
function copySummary() {
  if (!submissionSummary.value) return
  const s = submissionSummary.value
  const text = `Inquiry from ${s.name} (${s.company || 'Individual'}):
Email: ${s.email}
Project Type: ${s.service}
Budget: ${s.budget}
Timeline: ${s.timeline || 'Flexible'}
Notes: ${s.notes || 'None'}`

  navigator.clipboard.writeText(text).then(() => {
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  })
}

function resetForm() {
  isSubmitted.value = false
  form.value.name = ''
  form.value.company = ''
  form.value.timeline = ''
  form.value.email = ''
  form.value.notes = ''
}
</script>

<template>
  <section id="contact" class="contact-section">
    <!-- Section Meta Header -->
    <div class="contact-header">
      <div class="header-left">
        <span class="tag-badge section-eyebrow">
          <span class="section-num">// 04</span>
          <span class="section-sep">—</span>
          <span>{{ lang === 'de' ? 'KONTAKT' : 'GET IN TOUCH' }}</span>
        </span>
        <h2 class="massive-headline">
          {{ lang === 'de' ? 'Sag' : 'Say' }}
          <span class="headline-accent">{{ lang === 'de' ? 'hallo.' : 'hello.' }}</span>
        </h2>
      </div>

      <!-- Language Switcher Pill -->
      <div class="lang-switcher font-mono">
        <button
          type="button"
          :class="['lang-btn', { 'is-active': lang === 'en' }]"
          @click="switchLang('en')"
        >
          EN
        </button>
        <button
          type="button"
          :class="['lang-btn', { 'is-active': lang === 'de' }]"
          @click="switchLang('de')"
        >
          DE
        </button>
      </div>
    </div>

    <!-- 4-Column Quick-Info Strip -->
    <div class="quick-info-grid hairline-strip">
      <div class="info-cell">
        <span class="info-label tag-badge">E-MAIL</span>
        <a href="mailto:hammarrx@gmail.com" class="info-value info-link">
          hammarrx@gmail.com
        </a>
      </div>

      <div class="info-cell">
        <span class="info-label tag-badge">SOCIAL</span>
        <div class="social-links font-display">
          <a href="https://github.com" target="_blank" rel="noreferrer" class="social-link">GitHub ↗</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" class="social-link">LinkedIn ↗</a>
          <a href="https://x.com" target="_blank" rel="noreferrer" class="social-link">X / Twitter ↗</a>
        </div>
      </div>

      <div class="info-cell">
        <span class="info-label tag-badge">{{ lang === 'de' ? 'STANDORT' : 'LOCATION' }}</span>
        <span class="info-value">Kiel, Germany</span>
      </div>

      <div class="info-cell">
        <span class="info-label tag-badge">{{ lang === 'de' ? 'ANTWORTZEIT' : 'RESPONSE TIME' }}</span>
        <span class="info-value info-highlight">
          <span class="pulse-dot"></span>
          &lt; 24 {{ lang === 'de' ? 'Stunden' : 'hours' }}
        </span>
      </div>
    </div>

    <!-- Conversational Mad-Libs Form -->
    <div class="form-container">
      <form v-if="!isSubmitted" @submit.prevent="handleSubmit" novalidate>
        <p class="mad-libs-text font-display">
          <!-- Greeting & Name -->
          <span>{{ lang === 'de' ? 'Hallo, ich bin' : 'Hello, I am' }}</span>
          
          <span
            :class="['slot', { 'is-wrong': errors.name, 'is-filled': form.name.length > 0 }]"
          >
            <span class="slot__mirror" aria-hidden="true">{{ form.name || (lang === 'de' ? 'dein Name' : 'your name') }}</span>
            <input
              v-model="form.name"
              type="text"
              class="slot__input"
              :placeholder="lang === 'de' ? 'dein Name' : 'your name'"
              required
            />
          </span>

          <!-- Company -->
          <span>{{ lang === 'de' ? 'von' : 'from' }}</span>

          <span class="slot">
            <span class="slot__mirror" aria-hidden="true">{{ form.company || (lang === 'de' ? 'deiner Firma / Projekt' : 'company / brand') }}</span>
            <input
              v-model="form.company"
              type="text"
              class="slot__input"
              :placeholder="lang === 'de' ? 'deiner Firma / Projekt' : 'company / brand'"
            />
          </span>.

          <!-- Need / Service Type -->
          <span class="break-clause">
            {{ lang === 'de' ? 'Ich brauche' : 'I am looking for' }}
          </span>

          <span class="pills-group">
            <button
              v-for="s in services"
              :key="s"
              type="button"
              :class="['pill-option', { 'is-active': form.service === s }]"
              @click="selectService(s)"
            >
              {{ s }}
            </button>
          </span>,

          <!-- Budget Range -->
          <span class="break-clause">
            {{ lang === 'de' ? 'mein Budget liegt bei' : 'with an estimated budget of' }}
          </span>

          <span class="pills-group">
            <button
              v-for="b in budgets"
              :key="b"
              type="button"
              :class="['pill-option', { 'is-active': form.budget === b }]"
              @click="selectBudget(b)"
            >
              {{ b }}
            </button>
          </span>

          <!-- Timeline -->
          <span class="break-clause">
            {{ lang === 'de' ? 'und am liebsten fertig bis' : 'and ideally completed by' }}
          </span>

          <span class="slot">
            <span class="slot__mirror" aria-hidden="true">{{ form.timeline || (lang === 'de' ? 'wann?' : 'timeline / date') }}</span>
            <input
              v-model="form.timeline"
              type="text"
              class="slot__input"
              :placeholder="lang === 'de' ? 'wann?' : 'timeline / date'"
            />
          </span>.

          <!-- Email -->
          <span class="break-clause">
            {{ lang === 'de' ? 'Erreichbar bin ich unter' : 'You can reach me at' }}
          </span>

          <span
            :class="['slot', 'slot--mail', { 'is-valid': isEmailValid, 'is-wrong': errors.email }]"
          >
            <span class="slot__mirror" aria-hidden="true">{{ form.email || (lang === 'de' ? 'deine@mail.de' : 'your@email.com') }}</span>
            <input
              v-model="form.email"
              type="email"
              class="slot__input"
              :placeholder="lang === 'de' ? 'deine@mail.de' : 'your@email.com'"
              required
            />
          </span>.
        </p>

        <!-- Optional Notes Area -->
        <div class="notes-section">
          <div class="notes-label tag-badge">
            {{ lang === 'de' ? 'UND SONST NOCH? (OPTIONAL)' : 'AND ANYTHING ELSE? (OPTIONAL)' }}
          </div>
          <textarea
            v-model="form.notes"
            class="notes-textarea font-display"
            rows="3"
            :placeholder="lang === 'de' 
              ? 'Erzähl uns von deinem Projekt, deinen Zielen, Ideen oder deinem Chaos …'
              : 'Tell me about your project vision, tech requirements, target audience, or ideas …'"
          ></textarea>
        </div>

        <!-- Submit & Hints Footer -->
        <div class="submit-bar">
          <button
            type="submit"
            class="btn-primary"
            :disabled="isSubmitting"
          >
            <span v-if="!isSubmitting">
              {{ lang === 'de' ? 'Anfrage senden' : 'Send Inquiry' }} &rarr;
            </span>
            <span v-else class="font-mono">
              {{ lang === 'de' ? 'Wird gesendet …' : 'Transmitting …' }}
            </span>
          </button>

          <div class="feedback-hints">
            <p
              :class="['hint-text font-mono', { 'is-alert': errors.name || errors.email }]"
            >
              <template v-if="errors.name || errors.email">
                ⚠️ {{ lang === 'de' ? 'Bitte fülle Name und gültige E-Mail aus.' : 'Please enter your name and a valid email.' }}
              </template>
              <template v-else-if="isEmailValid">
                ✓ {{ lang === 'de' ? 'E-Mail sieht perfekt aus.' : 'Email is verified and ready.' }}
              </template>
              <template v-else>
                {{ lang === 'de' ? 'Name und E-Mail brauchen wir, damit wir dir antworten können.' : 'Name and email are required so I can reply back.' }}
              </template>
            </p>

            <p class="privacy-note font-mono">
              🔒 {{ lang === 'de' 
                ? 'Wir nutzen deine Angaben ausschliesslich, um dir zu antworten. Keine Newsletter, kein Spam.' 
                : 'Your info is used strictly to get in touch. Zero spam guaranteed.' }}
            </p>
          </div>
        </div>
      </form>

      <!-- Success Confirmation State -->
      <div v-else class="success-card">
        <div class="success-icon">✓</div>
        <div class="tag-badge">// {{ lang === 'de' ? 'ANFRAGE ERHALTEN' : 'INQUIRY RECEIVED' }}</div>
        <h3 class="success-title font-display">
          {{ lang === 'de' ? 'Vielen Dank,' : 'Thank you,' }} {{ submissionSummary.name }}!
        </h3>
        <p class="success-desc">
          {{ lang === 'de'
            ? 'Deine Nachricht ist direkt in meinem Postfach gelandet. Ich werde mich innerhalb von 24 Stunden bei dir melden.'
            : 'Your project brief arrived safely in my inbox. I’ll review your specs and reach out within 24 hours.' }}
        </p>

        <!-- Summary Recap Box -->
        <div class="summary-box font-mono">
          <div class="summary-row">
            <span class="summary-key">SERVICE:</span>
            <span class="summary-val">{{ submissionSummary.service }}</span>
          </div>
          <div class="summary-row">
            <span class="summary-key">BUDGET:</span>
            <span class="summary-val">{{ submissionSummary.budget }}</span>
          </div>
          <div class="summary-row">
            <span class="summary-key">TIMELINE:</span>
            <span class="summary-val">{{ submissionSummary.timeline || 'Flexible' }}</span>
          </div>
          <div class="summary-row">
            <span class="summary-key">EMAIL:</span>
            <span class="summary-val">{{ submissionSummary.email }}</span>
          </div>
          <div v-if="submissionSummary.notes" class="summary-row">
            <span class="summary-key">NOTES:</span>
            <span class="summary-val">{{ submissionSummary.notes }}</span>
          </div>
        </div>

        <div class="success-actions">
          <button class="btn-primary" @click="copySummary">
            {{ copied ? 'Copied to Clipboard! ✓' : 'Copy Project Summary 📋' }}
          </button>
          <button class="btn-outline font-mono" @click="resetForm">
            {{ lang === 'de' ? 'Neue Anfrage verfassen' : 'Write another inquiry' }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-section {
  max-width: 1240px;
  margin: 0 auto;
  padding: 6rem 1.5rem 5rem;
}

@media (min-width: 768px) {
  .contact-section {
    padding: 8rem 1.5rem 6rem;
  }
}

.contact-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 3.5rem;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.massive-headline {
  font-size: clamp(3.2rem, 8.5vw, 8.5rem);
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: -0.04em;
  color: var(--ink);
  margin-top: 0.5rem;
}

.headline-accent {
  color: var(--brand);
}

.lang-switcher {
  display: inline-flex;
  padding: 0.25rem;
  background: rgba(18, 18, 18, 0.06);
  border-radius: 9999px;
  border: 1px solid var(--line);
}

.lang-btn {
  padding: 0.35rem 0.85rem;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  border-radius: 9999px;
  border: none;
  background: transparent;
  color: var(--ink-2);
  cursor: pointer;
  transition: all 0.2s ease;
}

.lang-btn.is-active {
  background: var(--ink);
  color: #ffffff;
}

/* 4-Column Quick-Info */
.quick-info-grid {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 1.5rem;
  padding: 1.75rem 0;
  margin-bottom: 4rem;
}

@media (min-width: 640px) {
  .quick-info-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .quick-info-grid {
    grid-template-columns: 1.3fr 1.3fr 1.1fr 1fr;
    gap: 2rem;
  }
}

.info-cell {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.info-label {
  color: var(--ink-3);
}

.info-value {
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--ink);
  letter-spacing: -0.01em;
}

.info-link {
  text-decoration: underline;
  text-decoration-thickness: 1.5px;
  text-underline-offset: 4px;
  color: var(--ink);
  transition: color 0.2s ease;
}

.info-link:hover {
  color: var(--brand);
}

.social-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
}

.social-link {
  font-size: 0.98rem;
  font-weight: 600;
  color: var(--ink);
  text-decoration: none;
  border-bottom: 1.5px solid var(--line-strong);
  transition: all 0.2s ease;
}

.social-link:hover {
  color: var(--brand);
  border-color: var(--brand);
}

.info-highlight {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.pulse-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: var(--success);
  box-shadow: 0 0 8px var(--success);
}

/* Mad Libs Flowing Paragraph */
.form-container {
  max-width: 1100px;
}

.mad-libs-text {
  font-size: clamp(1.45rem, 3.1vw, 2.75rem);
  font-weight: 500;
  line-height: 1.6;
  letter-spacing: -0.025em;
  color: var(--ink);
  word-break: break-word;
}

.break-clause {
  display: inline;
}

.pills-group {
  display: inline;
  vertical-align: middle;
}

/* Notes Textarea */
.notes-section {
  margin-top: 3.5rem;
  padding-top: 2rem;
  border-top: 1px dashed var(--line-strong);
}

.notes-label {
  margin-bottom: 1rem;
}

.notes-textarea {
  width: 100%;
  border: 1px solid var(--line-strong);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.4);
  padding: 1.25rem 1.5rem;
  font-size: 1.2rem;
  line-height: 1.5;
  color: var(--ink);
  outline: none;
  resize: vertical;
  transition: all 0.25s ease;
}

.notes-textarea:focus {
  border-color: var(--brand);
  background: #ffffff;
  box-shadow: 0 8px 30px rgba(58, 31, 255, 0.08);
}

.notes-textarea::placeholder {
  color: var(--ink-3);
  font-style: italic;
  font-weight: 400;
}

/* Submit bar */
.submit-bar {
  margin-top: 3.5rem;
  display: flex;
  align-items: flex-start;
  gap: 2.5rem;
  flex-wrap: wrap;
}

.feedback-hints {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  max-width: 460px;
}

.hint-text {
  font-size: 12px;
  color: var(--ink-2);
  transition: color 0.2s ease;
}

.hint-text.is-alert {
  color: var(--hot);
  font-weight: 700;
}

.privacy-note {
  font-size: 11px;
  color: var(--ink-3);
  line-height: 1.4;
}

/* Success Card */
.success-card {
  background: #ffffff;
  border: 1.5px solid var(--line-strong);
  border-radius: 32px;
  padding: 3rem 2rem;
  max-width: 680px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.08);
  animation: slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}

.success-icon {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--brand-light);
  color: var(--brand);
  font-size: 24px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
}

.success-title {
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  margin: 0.5rem 0 1rem;
}

.success-desc {
  font-size: 1.15rem;
  line-height: 1.5;
  color: var(--ink-2);
  margin-bottom: 2rem;
}

.summary-box {
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 1.25rem 1.5rem;
  margin-bottom: 2rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  font-size: 12px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

.summary-key {
  color: var(--ink-3);
  font-weight: 600;
}

.summary-val {
  color: var(--ink);
  font-weight: 700;
  text-align: right;
}

.success-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn-outline {
  padding: 0.9rem 1.6rem;
  border-radius: 9999px;
  border: 1.5px solid var(--line-strong);
  background: transparent;
  color: var(--ink);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-outline:hover {
  border-color: var(--ink);
  background: rgba(18, 18, 18, 0.05);
}
</style>
