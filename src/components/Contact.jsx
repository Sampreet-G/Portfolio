import React, { Suspense, lazy, useState } from 'react'
import { useReveal } from './useReveal.js'
import { PROFILE } from '../data/portfolioData.js'
import styles from './Contact.module.css'

const InteractiveTerminal = lazy(() => import('./InteractiveTerminal.jsx'))

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact() {
  const { ref } = useReveal()
  const [copied, setCopied] = useState(false)
  const [showTerminal, setShowTerminal] = useState(false)

  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitState, setSubmitState] = useState('idle') // 'idle' | 'submitting' | 'sent' | 'error' | 'unconfigured'
  const [statusMessage, setStatusMessage] = useState('')

  const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || ''

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).'
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (submitState === 'sent' || submitState === 'error' || submitState === 'unconfigured') {
      setSubmitState('idle')
      setStatusMessage('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    if (!contactEndpoint) {
      setSubmitState('unconfigured')
      setStatusMessage(
        'Direct form submission is not configured yet (VITE_CONTACT_ENDPOINT is unset in .env). Your message was NOT sent automatically — please use the pre-filled email button below or email directly.'
      )
      return
    }

    setSubmitState('submitting')
    setStatusMessage('')

    try {
      const res = await fetch(contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      })

      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`)
      }

      setSubmitState('sent')
      setStatusMessage('Thank you! Your message has been sent successfully.')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setSubmitState('error')
      setStatusMessage(
        `Could not send message through the form endpoint. Please email ${PROFILE.email} directly or use the mail client button below.`
      )
    }
  }

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${form.name.trim() || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
  )}`

  return (
    <section id="contact" className={styles.section} ref={ref} aria-labelledby="contact-heading">
      <div className={styles.inner}>
        <div className={styles.label}>
          <span className={styles.labelNum}>08.</span>
          <span>Contact</span>
          <div className={styles.labelLine} aria-hidden="true" />
        </div>

        <div className={styles.grid}>
          <div className={styles.left}>
            <h2 id="contact-heading" className={styles.heading}>
              Let&apos;s connect &amp;{' '}
              <span className={styles.accent}>build together</span>
            </h2>
            <p className={styles.body}>
              I&apos;m seeking software engineering and AI/ML internship or entry-level opportunities.
              If you&apos;d like to discuss a role, collaborate on a project, or review my work, feel free to reach out.
            </p>

            <div className={styles.emailCard}>
              <div className={styles.emailLabel}>Direct Email</div>
              <div className={styles.emailAddress}>{PROFILE.email}</div>
              <div className={styles.emailActions}>
                <button type="button" className={styles.copyBtn} onClick={copyEmail}>
                  {copied ? 'Copied!' : 'Copy Email'}
                </button>
                <a href={`mailto:${PROFILE.email}`} className={styles.mailBtn}>
                  Send Email ↗
                </a>
              </div>
            </div>

            <div className={styles.links}>
              <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className={styles.linkItem}>
                <span className={styles.linkIcon} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                </span>
                <div>
                  <div className={styles.linkTitle}>GitHub</div>
                  <div className={styles.linkSub}>github.com/{PROFILE.githubUsername}</div>
                </div>
              </a>

              <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className={styles.linkItem}>
                <span className={styles.linkIcon} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </span>
                <div>
                  <div className={styles.linkTitle}>LinkedIn</div>
                  <div className={styles.linkSub}>in/sampreetghosh</div>
                </div>
              </a>

              <a href={PROFILE.leetcodeUrl} target="_blank" rel="noreferrer" className={styles.linkItem}>
                <span className={styles.linkIcon} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
                  </svg>
                </span>
                <div>
                  <div className={styles.linkTitle}>LeetCode</div>
                  <div className={styles.linkSub}>290+ DSA problems solved</div>
                </div>
              </a>
            </div>
          </div>

          <div className={styles.right}>
            <form className={styles.formCard} onSubmit={handleSubmit} noValidate aria-label="Contact message form">
              <div className={styles.formTitle}>Send a Message</div>

              <div className={styles.field}>
                <label htmlFor="contact-name" className={styles.fieldLabel}>
                  Name <span className={styles.req} aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                />
                {errors.name && (
                  <span id="contact-name-error" className={styles.errorText} role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-email" className={styles.fieldLabel}>
                  Email <span className={styles.req} aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                  value={form.email}
                  onChange={handleChange('email')}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                />
                {errors.email && (
                  <span id="contact-email-error" className={styles.errorText} role="alert">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-message" className={styles.fieldLabel}>
                  Message <span className={styles.req} aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Share details about a role, project, or collaboration..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {errors.message && (
                  <span id="contact-message-error" className={styles.errorText} role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              {statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={
                    submitState === 'sent'
                      ? styles.statusSuccess
                      : submitState === 'error'
                        ? styles.statusError
                        : styles.statusInfo
                  }
                >
                  <p>{statusMessage}</p>
                  {(submitState === 'unconfigured' || submitState === 'error') && (
                    <a href={mailtoHref} className={styles.fallbackMailLink}>
                      Open Pre-filled Email Draft ↗
                    </a>
                  )}
                </div>
              )}

              <div className={styles.formActions}>
                <button
                  type="submit"
                  className={styles.submitBtn}
                  disabled={submitState === 'submitting'}
                >
                  {submitState === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>

            <div className={styles.terminalToggleWrap}>
              <button
                type="button"
                className={styles.terminalToggleBtn}
                onClick={() => setShowTerminal((prev) => !prev)}
                aria-expanded={showTerminal}
                aria-controls="inline-portfolio-terminal"
              >
                <span>&gt;_ {showTerminal ? 'Hide Interactive Terminal' : 'Optional: Open Interactive Terminal'}</span>
                <span className={styles.toggleTag}>{showTerminal ? 'Collapse' : 'Expand'}</span>
              </button>

              {showTerminal && (
                <div id="inline-portfolio-terminal" className={styles.terminalContainer}>
                  <Suspense fallback={<div className={styles.terminalLoading}>Loading terminal...</div>}>
                    <InteractiveTerminal />
                  </Suspense>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
