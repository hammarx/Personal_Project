<script setup>
import { ref, computed } from 'vue'

const FORM_ENDPOINT =
  import.meta.env.VITE_FORM_ENDPOINT || 'https://formsubmit.co/ajax/hammarrx@gmail.com'

const lang = ref('en')

const services = computed(() =>
  lang.value === 'de'
    ? ['Onepager', 'Website', 'Web-App + Backend', 'Etwas anderes']
    : ['Web Application', 'Marketing Website', 'Full-Stack Platform', 'Design & Code']
)

const budgets = computed(() =>
  lang.value === 'de'
    ? ['unter 2.5k CHF', '2.5–5k CHF', '5–10k CHF', 'über 10k CHF', 'weiss noch nicht']
    : ['< $3,000', '$3k–$6k', '$6k–$12k', '$12k+', 'Let’s discuss']
)

const copy = computed(() =>
  lang.value === 'de'
    ? {
        eyebrow: 'KONTAKT',
        title: 'Sag',
        accent: 'hallo.',
        lede: 'Erzähl mir kurz, was du vorhast. Ich melde mich innerhalb von 24 Stunden zurück.',
        name: 'Mein Name ist',
        namePlaceholder: 'Wie darf ich dich nennen?',
        nameError: 'Bitte gib deinen Namen ein.',
        company: 'Ich komme von',
        companyPlaceholder: 'Firma oder Projekt (optional)',
        service: 'Ich brauche',
        budget: 'Mein Budget liegt bei',
        timeline: 'Ich wäre fertig bis',
        timelinePlaceholder: 'z. B. Frühling 2027',
        email: 'Du erreichst mich unter',
        emailPlaceholder: 'deine@email.de',
        emailError: 'Bitte gib eine gültige E-Mail-Adresse ein.',
        emailOk: 'E-Mail sieht gut aus.',
        notes: 'Und sonst noch?',
        notesPlaceholder: 'Ziele, Ideen, Tech-Stack oder einfach dein Chaoss …',
        submit: 'Anfrage senden',
        sending: 'Wird gesendet …',
        privacy: 'Keine Newsletter. Kein Spam. Nur eine Antwort von mir.',
        submitFailed: 'Die Anfrage konnte gerade nicht gesendet werden.',
        directEmail: 'Schreib mir direkt.',
        activationPending: 'Die einmalige E-Mail-Aktivierung steht noch aus.',
        successTag: 'ANFRAGE ERHALTEN',
        successTitle: 'Danke,',
        successDesc: 'Deine Nachricht ist angekommen. Ich schaue sie mir an und melde mich innerhalb von 24 Stunden.',
        summaryService: 'SERVICE',
        summaryBudget: 'BUDGET',
        summaryTimeline: 'TIMELINE',
        summaryEmail: 'E-MAIL',
        summaryNotes: 'NOTIZEN',
        copySummary: 'Zusammenfassung kopieren',
        copied: 'Kopiert! ✓',
        reset: 'Neue Anfrage schreiben',
        flexible: 'Flexibel',
      }
    : {
        eyebrow: 'GET IN TOUCH',
        title: 'Say',
        accent: 'hello.',
        lede: 'Tell me briefly what you have in mind. I’ll get back to you within 24 hours.',
        name: 'My name is',
        namePlaceholder: 'What should I call you?',
        nameError: 'Please enter your name.',
        company: 'I’m coming from',
        companyPlaceholder: 'Company or project (optional)',
        service: 'I’m looking for',
        budget: 'With a budget of',
        timeline: 'Ideally finished by',
        timelinePlaceholder: 'e.g. spring 2027',
        email: 'You can reach me at',
        emailPlaceholder: 'your@email.com',
        emailError: 'Please enter a valid email address.',
        emailOk: 'Email looks good.',
        notes: 'Anything else?',
        notesPlaceholder: 'Goals, ideas, tech stack, or simply the chaos behind it …',
        submit: 'Send inquiry',
        sending: 'Sending …',
        privacy: 'No newsletter. No spam. Just a reply from me.',
        submitFailed: 'Your inquiry could not be sent right now.',
        directEmail: 'Email me directly.',
        activationPending: 'One-time email activation is still pending.',
        successTag: 'INQUIRY RECEIVED',
        successTitle: 'Thank you,',
        successDesc: 'Your message arrived safely. I’ll review it and get back to you within 24 hours.',
        summaryService: 'SERVICE',
        summaryBudget: 'BUDGET',
        summaryTimeline: 'TIMELINE',
        summaryEmail: 'EMAIL',
        summaryNotes: 'NOTES',
        copySummary: 'Copy summary',
        copied: 'Copied! ✓',
        reset: 'Write another inquiry',
        flexible: 'Flexible',
      }
)

const form = ref({
  name: '',
  company: '',
  service: services.value[0],
  budget: budgets.value[1],
  timeline: '',
  email: '',
  notes: '',
})

const errors = ref({ name: false, email: false })
const isSubmitting = ref(false)
const isSubmitted = ref(false)
const submissionSummary = ref(null)
const copied = ref(false)
const submitError = ref('')

const isEmailValid = computed(() => {
  if (!form.value.email) return false
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)
})

const mailtoFallback = computed(() => {
  const subject = `New inquiry from ${form.value.name || 'your website'}`
  const body = [
    `Name: ${form.value.name}`,
    `Company: ${form.value.company || '—'}`,
    `Service: ${form.value.service}`,
    `Budget: ${form.value.budget}`,
    `Timeline: ${form.value.timeline || 'Flexible'}`,
    `Email: ${form.value.email}`,
    '',
    form.value.notes || '',
  ].join('\n')

  return `mailto:hammarrx@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
})

function switchLang(next) {
  lang.value = next
  form.value.service = services.value[0]
  form.value.budget = budgets.value[1]
  errors.value.name = false
  errors.value.email = false
  submitError.value = ''
}

function selectService(service) {
  form.value.service = service
}

function selectBudget(budget) {
  form.value.budget = budget
}

async function handleSubmit() {
  errors.value.name = !form.value.name.trim()
  errors.value.email = !isEmailValid.value

  if (errors.value.name || errors.value.email) return

  submitError.value = ''
  isSubmitting.value = true

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `New inquiry from ${form.value.name}`,
        _replyto: form.value.email,
        _template: 'table',
        name: form.value.name,
        company: form.value.company,
        service: form.value.service,
        budget: form.value.budget,
        timeline: form.value.timeline,
        email: form.value.email,
        message: form.value.notes,
      }),
    })

    const data = await response.json()

    // FormSubmit returns HTTP 200 even for errors, and success comes back as a string.
    if (String(data.success) !== 'true') {
      const message = String(data.message || '')
      throw new Error(
        /activation/i.test(message) ? copy.value.activationPending : copy.value.submitFailed
      )
    }

    submissionSummary.value = { ...form.value }
    isSubmitted.value = true
  } catch (error) {
    submitError.value = error.message || copy.value.submitFailed
  } finally {
    isSubmitting.value = false
  }
}

async function copySummary() {
  if (!submissionSummary.value) return

  const s = submissionSummary.value
  const text = `Inquiry from ${s.name} (${s.company || 'Individual'}):
Email: ${s.email}
Project Type: ${s.service}
Budget: ${s.budget}
Timeline: ${s.timeline || 'Flexible'}
Notes: ${s.notes || 'None'}`

  try {
    await navigator.clipboard.writeText(text)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    copied.value = false
  }
}

function resetForm() {
  isSubmitted.value = false
  form.value = {
    name: '',
    company: '',
    service: services.value[0],
    budget: budgets.value[1],
    timeline: '',
    email: '',
    notes: '',
  }
  errors.value.name = false
  errors.value.email = false
  submitError.value = ''
}
</script>

<template>
  <section id="contact" class="contact-section">
    <div class="contact-shell">
      <header class="contact-head">
        <div class="head-copy">
          <span class="tag-badge section-eyebrow">
            <span class="section-num">// 04</span>
            <span class="section-sep">—</span>
            <span>{{ copy.eyebrow }}</span>
          </span>
          <h2 class="contact-title font-display">
            {{ copy.title }} <span>{{ copy.accent }}</span>
          </h2>
          <p class="contact-lede">{{ copy.lede }}</p>
        </div>

        <div class="lang-switcher font-mono" aria-label="Language">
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
      </header>

      <div class="brief-card">
        <form v-if="!isSubmitted" @submit.prevent="handleSubmit" novalidate>
          <div class="field-grid">
            <label class="field" :class="{ 'has-error': errors.name }">
              <span class="field-label">{{ copy.name }}</span>
              <input
                v-model.trim="form.name"
                type="text"
                class="field-input"
                :placeholder="copy.namePlaceholder"
                :aria-invalid="errors.name"
                @input="errors.name = false"
              />
              <span v-if="errors.name" class="field-note is-error" aria-live="polite">
                {{ copy.nameError }}
              </span>
            </label>

            <label class="field">
              <span class="field-label">{{ copy.company }}</span>
              <input
                v-model.trim="form.company"
                type="text"
                class="field-input"
                :placeholder="copy.companyPlaceholder"
              />
            </label>
          </div>

          <fieldset class="choice-group">
            <legend>{{ copy.service }}</legend>
            <div class="choice-list">
              <button
                v-for="service in services"
                :key="service"
                type="button"
                :class="['choice-btn', { 'is-selected': form.service === service }]"
                :aria-pressed="form.service === service"
                @click="selectService(service)"
              >
                {{ service }}
              </button>
            </div>
          </fieldset>

          <fieldset class="choice-group">
            <legend>{{ copy.budget }}</legend>
            <div class="choice-list">
              <button
                v-for="budget in budgets"
                :key="budget"
                type="button"
                :class="['choice-btn', { 'is-selected': form.budget === budget }]"
                :aria-pressed="form.budget === budget"
                @click="selectBudget(budget)"
              >
                {{ budget }}
              </button>
            </div>
          </fieldset>

          <div class="field-grid field-grid--lower">
            <label class="field">
              <span class="field-label">{{ copy.timeline }}</span>
              <input
                v-model.trim="form.timeline"
                type="text"
                class="field-input"
                :placeholder="copy.timelinePlaceholder"
              />
            </label>

            <label class="field" :class="{ 'has-error': errors.email, 'is-valid': isEmailValid }">
              <span class="field-label">{{ copy.email }}</span>
              <input
                v-model.trim="form.email"
                type="email"
                class="field-input"
                :placeholder="copy.emailPlaceholder"
                :aria-invalid="errors.email"
                @input="errors.email = false"
              />
              <span v-if="errors.email" class="field-note is-error" aria-live="polite">
                {{ copy.emailError }}
              </span>
              <span v-else-if="isEmailValid" class="field-note is-success">{{ copy.emailOk }}</span>
            </label>
          </div>

          <label class="field field--notes">
            <span class="field-label">{{ copy.notes }}</span>
            <textarea
              v-model.trim="form.notes"
              class="field-textarea"
              rows="3"
              :placeholder="copy.notesPlaceholder"
            ></textarea>
          </label>

          <div class="form-footer">
            <button type="submit" class="submit-btn" :disabled="isSubmitting">
              <span v-if="!isSubmitting">{{ copy.submit }} &rarr;</span>
              <span v-else class="font-mono">{{ copy.sending }}</span>
            </button>
            <p class="privacy-note">{{ copy.privacy }}</p>
            <p v-if="submitError" class="submit-error" aria-live="polite">
              {{ submitError }}
              <a :href="mailtoFallback">{{ copy.directEmail }}</a>
            </p>
          </div>
        </form>

        <div v-else class="success-card" aria-live="polite">
          <div class="success-icon" aria-hidden="true">✓</div>
          <span class="tag-badge">// {{ copy.successTag }}</span>
          <h3 class="success-title font-display">
            {{ copy.successTitle }} {{ submissionSummary.name }}!
          </h3>
          <p class="success-desc">{{ copy.successDesc }}</p>

          <div class="summary-box font-mono">
            <div class="summary-row">
              <span>{{ copy.summaryService }}</span>
              <strong>{{ submissionSummary.service }}</strong>
            </div>
            <div class="summary-row">
              <span>{{ copy.summaryBudget }}</span>
              <strong>{{ submissionSummary.budget }}</strong>
            </div>
            <div class="summary-row">
              <span>{{ copy.summaryTimeline }}</span>
              <strong>{{ submissionSummary.timeline || copy.flexible }}</strong>
            </div>
            <div class="summary-row">
              <span>{{ copy.summaryEmail }}</span>
              <strong>{{ submissionSummary.email }}</strong>
            </div>
            <div v-if="submissionSummary.notes" class="summary-row">
              <span>{{ copy.summaryNotes }}</span>
              <strong>{{ submissionSummary.notes }}</strong>
            </div>
          </div>

          <div class="success-actions">
            <button type="button" class="submit-btn submit-btn--light" @click="copySummary">
              {{ copied ? copy.copied : copy.copySummary }}
            </button>
            <button type="button" class="text-btn font-mono" @click="resetForm">
              {{ copy.reset }} &rarr;
            </button>
          </div>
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

.contact-shell {
  display: flex;
  flex-direction: column;
  gap: 2.75rem;
}

/* --------------------------------------------------------------------------
   Header
   -------------------------------------------------------------------------- */
.contact-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 2rem;
  flex-wrap: wrap;
}

.head-copy {
  max-width: 760px;
}

.contact-title {
  margin-top: 0.9rem;
  font-size: clamp(3.4rem, 8vw, 7rem);
  font-weight: 800;
  line-height: 0.92;
  letter-spacing: -0.055em;
  color: var(--ink);
}

.contact-title span {
  color: var(--brand);
}

.contact-lede {
  margin-top: 1.25rem;
  max-width: 46ch;
  font-size: clamp(1.05rem, 1.5vw, 1.25rem);
  line-height: 1.55;
  color: var(--ink-2);
}

.lang-switcher {
  display: inline-flex;
  padding: 0.25rem;
  border: 1px solid var(--line-strong);
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.5);
}

.lang-btn {
  padding: 0.4rem 0.85rem;
  border: 0;
  border-radius: 9999px;
  background: transparent;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--ink-2);
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.lang-btn.is-active {
  background: var(--ink);
  color: #fff;
}

/* --------------------------------------------------------------------------
   Brief card
   -------------------------------------------------------------------------- */
.brief-card {
  background: #fbfaf6;
  border: 1px solid var(--line);
  border-radius: 28px;
  padding: 2.5rem;
  box-shadow: 0 20px 50px rgba(18, 18, 18, 0.04);
}

@media (max-width: 640px) {
  .brief-card {
    padding: 1.5rem;
    border-radius: 20px;
  }
}

.field-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.75rem 2rem;
}

@media (min-width: 768px) {
  .field-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.field-grid--lower {
  margin-top: 2.25rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  min-width: 0;
}

.field-label {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  color: var(--ink);
}

.field-label::before {
  content: "";
  flex: 0 0 11px;
  width: 11px;
  height: 11px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12' fill='none'%3E%3Cpath d='M6 0.5V11.5M1.2 3.25L10.8 8.75M10.8 3.25L1.2 8.75' stroke='%233a1fff' stroke-width='1.6' stroke-linecap='round'/%3E%3C/svg%3E")
    center / contain no-repeat;
}

.field-input,
.field-textarea {
  width: 100%;
  font-family: var(--font-display);
  font-size: 1.18rem;
  color: var(--ink);
  background: transparent;
  outline: none;
  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.field-input {
  padding: 0.5rem 0;
  border: 0;
  border-bottom: 1px solid var(--line-strong);
  border-radius: 0;
}

.field-input::placeholder,
.field-textarea::placeholder {
  color: var(--ink-3);
  font-style: italic;
  font-weight: 400;
}

.field-input:focus {
  border-color: var(--brand);
  box-shadow: 0 1px 0 var(--brand);
}

.field.has-error .field-input {
  border-color: var(--hot);
  box-shadow: 0 1px 0 var(--hot);
}

.field.is-valid .field-input {
  border-color: var(--success);
}

.field-note {
  font-family: var(--font-mono);
  font-size: 11px;
}

.field-note.is-error {
  color: var(--hot);
}

.field-note.is-success {
  color: var(--success);
}

.choice-group {
  margin: 2.25rem 0 0;
  padding: 0;
  border: 0;
}

.choice-group legend {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.9rem;
  padding: 0;
  font-family: var(--font-mono);
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  color: var(--ink);
}

.choice-group legend::before {
  content: "";
  flex: 0 0 11px;
  width: 11px;
  height: 11px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12' fill='none'%3E%3Cpath d='M6 0.5V11.5M1.2 3.25L10.8 8.75M10.8 3.25L1.2 8.75' stroke='%233a1fff' stroke-width='1.6' stroke-linecap='round'/%3E%3C/svg%3E")
    center / contain no-repeat;
}

.choice-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.choice-btn {
  padding: 0.65rem 1rem;
  border: 1px solid var(--line-strong);
  border-radius: 9999px;
  background: transparent;
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--ink);
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;
}

.choice-btn:hover {
  border-color: var(--brand);
  color: var(--brand);
}

.choice-btn.is-selected {
  background: var(--brand);
  border-color: var(--brand);
  color: #fff;
  box-shadow: 0 6px 18px var(--brand-glow);
}

.choice-btn:focus-visible,
.lang-btn:focus-visible,
.submit-btn:focus-visible,
.text-btn:focus-visible {
  outline: 2px solid var(--brand);
  outline-offset: 3px;
}

.field--notes {
  margin-top: 2.25rem;
}

.field-textarea {
  min-height: 110px;
  padding: 1rem 1.1rem;
  border: 1px solid var(--line-strong);
  border-radius: 16px;
  font-size: 1.05rem;
  line-height: 1.5;
  resize: vertical;
}

.field-textarea:focus {
  border-color: var(--brand);
  box-shadow: 0 8px 30px rgba(58, 31, 255, 0.08);
}

.form-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
  margin-top: 2.5rem;
  padding-top: 2rem;
  border-top: 1px solid var(--line);
}

.submit-btn {
  padding: 0.95rem 2rem;
  border: 0;
  border-radius: 9999px;
  background: var(--ink);
  color: #fff;
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition:
    background-color 0.25s ease,
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.submit-btn:hover:not(:disabled) {
  background: var(--brand);
  box-shadow: 0 10px 30px var(--brand-glow);
  transform: translateY(-1px);
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: wait;
}

.submit-btn--light {
  background: var(--brand);
}

.privacy-note {
  max-width: 34ch;
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 1.5;
  color: var(--ink-3);
}

.submit-error {
  width: 100%;
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 1.5;
  color: var(--hot);
}

.submit-error a {
  color: var(--hot);
  text-decoration: underline;
}

/* --------------------------------------------------------------------------
   Success state
   -------------------------------------------------------------------------- */
.success-card {
  max-width: 640px;
  animation: success-in 0.45s var(--ease-out) both;
}

@keyframes success-in {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.success-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  margin-bottom: 1.25rem;
  border-radius: 50%;
  background: var(--brand-light);
  color: var(--brand);
  font-size: 22px;
  font-weight: 700;
}

.success-title {
  margin: 0.9rem 0 0.75rem;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 800;
  letter-spacing: -0.035em;
  color: var(--ink);
}

.success-desc {
  margin-bottom: 2rem;
  max-width: 48ch;
  font-size: 1.05rem;
  line-height: 1.55;
  color: var(--ink-2);
}

.summary-box {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  margin-bottom: 2rem;
  padding: 1.25rem 1.4rem;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--paper);
  font-size: 12px;
}

.summary-row {
  display: grid;
  grid-template-columns: 88px minmax(0, 1fr);
  gap: 1rem;
}

.summary-row span {
  color: var(--ink-3);
}

.summary-row strong {
  color: var(--ink);
  text-align: right;
  overflow-wrap: anywhere;
}

.success-actions {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  flex-wrap: wrap;
}

.text-btn {
  border: 0;
  background: transparent;
  color: var(--ink-2);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: color 0.2s ease;
}

.text-btn:hover {
  color: var(--brand);
}

@media (prefers-reduced-motion: reduce) {
  .success-card {
    animation: none;
  }
}
</style>
