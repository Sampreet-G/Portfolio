import React, { useEffect, useRef, useState } from 'react'
import { useTheme } from '../context/ThemeContext.jsx'
import { HERO_ROLES, HERO_STATS, PROFILE } from '../data/portfolioData.js'
import styles from './Hero.module.css'

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (!window.matchMedia) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(mq.matches)
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  return reduced
}

function useTypewriter(words, reducedMotion, speed = 85, pause = 1800) {
  const [display, setDisplay] = useState(words[0])
  const [wIdx, setWIdx] = useState(0)
  const [typing, setTyping] = useState(false)

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(words[0])
      return
    }

    let timer
    const word = words[wIdx]
    if (typing) {
      if (display.length < word.length) {
        timer = setTimeout(() => setDisplay(word.slice(0, display.length + 1)), speed)
      } else {
        timer = setTimeout(() => setTyping(false), pause)
      }
    } else if (display.length > 0) {
      timer = setTimeout(() => setDisplay(display.slice(0, -1)), speed / 2)
    } else {
      setWIdx((prev) => (prev + 1) % words.length)
      setTyping(true)
    }
    return () => clearTimeout(timer)
  }, [display, typing, wIdx, words, reducedMotion, speed, pause])

  return reducedMotion ? words[0] : display
}

export default function Hero({ onOpenPalette, onOpenTerminal }) {
  const reducedMotion = usePrefersReducedMotion()
  const typed = useTypewriter(HERO_ROLES, reducedMotion)
  const { resolvedTheme } = useTheme()
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const section = sectionRef.current
    if (!canvas || !section || reducedMotion) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const rgb = resolvedTheme === 'light' ? '79, 70, 229' : '129, 140, 248'
    let isVisible = true
    let raf = null

    const setCanvasSize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    setCanvasSize()

    const particleCount = window.innerWidth < 768 ? 24 : 42
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.4,
      vx: (Math.random() - 0.5) * 0.26,
      vy: (Math.random() - 0.5) * 0.26,
      alpha: Math.random() * 0.38 + 0.1,
    }))

    const drawFrame = () => {
      if (!isVisible || document.hidden) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${rgb}, ${p.alpha})`
        ctx.fill()

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dx = p.x - q.x
          const dy = p.y - q.y
          const distSq = dx * dx + dy * dy
          if (distSq < 11000) {
            const dist = Math.sqrt(distSq)
            ctx.beginPath()
            ctx.strokeStyle = `rgba(${rgb}, ${0.07 * (1 - dist / 105)})`
            ctx.lineWidth = 0.6
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.stroke()
          }
        }
      }

      raf = requestAnimationFrame(drawFrame)
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
        if (isVisible && !raf && !document.hidden) {
          raf = requestAnimationFrame(drawFrame)
        } else if (!isVisible && raf) {
          cancelAnimationFrame(raf)
          raf = null
        }
      },
      { threshold: 0.05 }
    )
    obs.observe(section)

    const onVisibilityChange = () => {
      if (document.hidden && raf) {
        cancelAnimationFrame(raf)
        raf = null
      } else if (!document.hidden && isVisible && !raf) {
        raf = requestAnimationFrame(drawFrame)
      }
    }

    window.addEventListener('resize', setCanvasSize)
    document.addEventListener('visibilitychange', onVisibilityChange)
    raf = requestAnimationFrame(drawFrame)

    return () => {
      obs.disconnect()
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('resize', setCanvasSize)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [resolvedTheme, reducedMotion])

  return (
    <section ref={sectionRef} className={styles.hero} id="hero" aria-label="Introduction">
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      <div className={styles.gridBg} aria-hidden="true" />
      <div className={styles.orb1} aria-hidden="true" />
      <div className={styles.orb2} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.left}>
          <div className={styles.availabilityPill}>
            <span className={styles.availDot} aria-hidden="true" />
            <span>B.Tech CSE &apos;27 · Open to SWE &amp; AI/ML Roles</span>
          </div>

          <h1 className={styles.name}>
            {PROFILE.name.split(' ')[0]}
            <br />
            <span className={styles.nameAccent}>{PROFILE.name.split(' ')[1]}</span>
          </h1>

          <div className={styles.roleRow} aria-label="Technical focus">
            <span className={styles.roleMono} aria-hidden="true">&gt;_ </span>
            <span className={styles.roleTyped}>{typed}</span>
            {!reducedMotion && <span className={styles.cursor} aria-hidden="true">|</span>}
          </div>

          <p className={styles.positioning}>{PROFILE.positioning}</p>
          <p className={styles.tagline}>{PROFILE.tagline}</p>

          <div className={styles.cta}>
            <button
              type="button"
              className={styles.btnPrimary}
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Projects
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className={styles.btnSecondary}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
              Download Resume
            </a>

            <button
              type="button"
              className={styles.btnGhost}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contact Me
            </button>
          </div>

          <div className={styles.socials}>
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className={styles.socialLink}>
              <GithubIcon />
              GitHub
            </a>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className={styles.socialLink}>
              <LinkedinIcon />
              LinkedIn
            </a>
            <a href={`mailto:${PROFILE.email}`} className={styles.socialLink}>
              <MailIcon />
              Email
            </a>
            <button type="button" onClick={onOpenPalette} className={styles.socialBtn}>
              <span aria-hidden="true">⌘K</span> Command Palette
            </button>
            <button type="button" onClick={onOpenTerminal} className={styles.socialBtn}>
              <span aria-hidden="true">&gt;_</span> Terminal
            </button>
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.codeCard}>
            <div className={styles.codeHeader}>
              <span className={styles.dot} style={{ background: '#EF4444' }} aria-hidden="true" />
              <span className={styles.dot} style={{ background: '#F59E0B' }} aria-hidden="true" />
              <span className={styles.dot} style={{ background: '#10B981' }} aria-hidden="true" />
              <span className={styles.fileName}>developer.profile.json</span>
            </div>
            <pre className={styles.codeBody}>
              <code>
                {`{\n  `}
                <span className={styles.cKey}>&quot;name&quot;</span>
                {`: `}
                <span className={styles.cStr}>&quot;Sampreet Ghosh&quot;</span>
                {`,\n  `}
                <span className={styles.cKey}>&quot;focus&quot;</span>
                {`: `}
                <span className={styles.cStr}>&quot;Full-Stack Web &amp; AI/ML&quot;</span>
                {`,\n  `}
                <span className={styles.cKey}>&quot;coreStack&quot;</span>
                {`: [\n    `}
                <span className={styles.cStr}>&quot;React / Next.js&quot;</span>
                {`, `}
                <span className={styles.cStr}>&quot;TypeScript&quot;</span>
                {`,\n    `}
                <span className={styles.cStr}>&quot;Django REST&quot;</span>
                {`, `}
                <span className={styles.cStr}>&quot;FastAPI&quot;</span>
                {`,\n    `}
                <span className={styles.cStr}>&quot;PostgreSQL&quot;</span>
                {`, `}
                <span className={styles.cStr}>&quot;Scikit-learn&quot;</span>
                {`\n  ],\n  `}
                <span className={styles.cKey}>&quot;featuredProjects&quot;</span>
                {`: [\n    `}
                <span className={styles.cStr}>&quot;CareerCraft&quot;</span>
                {`, `}
                <span className={styles.cStr}>&quot;ResumeAI&quot;</span>
                {`, `}
                <span className={styles.cStr}>&quot;PocketPath&quot;</span>
                {`\n  ],\n  `}
                <span className={styles.cKey}>&quot;education&quot;</span>
                {`: `}
                <span className={styles.cStr}>&quot;B.Tech CSE @ NSEC (2027)&quot;</span>
                {`,\n  `}
                <span className={styles.cKey}>&quot;openToOpportunities&quot;</span>
                {`: `}
                <span className={styles.cBool}>true</span>
                {`\n}`}
              </code>
            </pre>
          </div>

          <div className={styles.statsRow}>
            {HERO_STATS.map((s) => (
              <div key={s.label} className={styles.stat}>
                <span className={styles.statNum}>{s.num}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const GithubIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
)

const LinkedinIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const MailIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
)
