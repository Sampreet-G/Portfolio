import React, { useState, useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext.jsx'
import { PROFILE } from '../data/portfolioData.js'
import styles from './Navbar.module.css'

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'github', label: 'GitHub' },
  { id: 'certifications', label: 'Certs' },
  { id: 'writing', label: 'Notes' },
  { id: 'contact', label: 'Contact' },
]

const THEME_OPTIONS = [
  { value: 'dark', label: 'Dark' },
  { value: 'light', label: 'Light' },
  { value: 'system', label: 'System' },
]

function ThemeIcon({ mode }) {
  if (mode === 'light') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
    )
  }
  if (mode === 'dark') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
      </svg>
    )
  }
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  )
}

export default function Navbar({ onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [themeMenuOpen, setThemeMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const { theme, setTheme } = useTheme()
  const themeMenuRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Active section tracking
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    if (sections.length === 0 || !window.IntersectionObserver) return

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    )
    sections.forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  // Close menus on Escape and outside click
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setThemeMenuOpen(false)
        setMobileOpen(false)
      }
    }
    const onClickOutside = (e) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target)) {
        setThemeMenuOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onClickOutside)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onClickOutside)
    }
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <nav className={styles.nav} aria-label="Main navigation">
        <a
          href="#hero"
          className={styles.logo}
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
            setMobileOpen(false)
          }}
          aria-label="Sampreet Ghosh — Back to top"
        >
          <span className={styles.logoMono} aria-hidden="true">&lt;</span>
          <span>SG</span>
          <span className={styles.logoMono} aria-hidden="true">/&gt;</span>
        </a>

        <ul className={styles.links}>
          {NAV_LINKS.map((item, idx) => {
            const isActive = activeSection === item.id
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`${styles.link} ${isActive ? styles.activeLink : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  <span className={styles.linkNum} aria-hidden="true">0{idx + 1}.</span>
                  {item.label}
                </button>
              </li>
            )
          })}
        </ul>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cmdBtn}
            onClick={onOpenPalette}
            aria-label="Open command palette (Ctrl + K)"
            title="Command Palette (Ctrl+K)"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <kbd className={styles.kbd}>Ctrl K</kbd>
          </button>

          <div className={styles.themeDropdown} ref={themeMenuRef}>
            <button
              type="button"
              className={styles.themeTrigger}
              onClick={() => setThemeMenuOpen((prev) => !prev)}
              aria-haspopup="menu"
              aria-expanded={themeMenuOpen}
              aria-label={`Theme mode: ${theme}. Change theme`}
            >
              <ThemeIcon mode={theme} />
              <span className={styles.themeLabel}>{theme}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {themeMenuOpen && (
              <div className={styles.themeMenu} role="menu" aria-label="Select theme">
                {THEME_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    role="menuitemradio"
                    aria-checked={theme === opt.value}
                    className={`${styles.themeOption} ${theme === opt.value ? styles.themeOptionActive : ''}`}
                    onClick={() => {
                      setTheme(opt.value)
                      setThemeMenuOpen(false)
                    }}
                  >
                    <ThemeIcon mode={opt.value} />
                    <span>{opt.label}</span>
                    {theme === opt.value && (
                      <svg className={styles.checkIcon} width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className={styles.resumeBtn}
          >
            Resume
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
            </svg>
          </a>

          <button
            type="button"
            className={styles.hamburger}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            <span className={mobileOpen ? styles.barOpen1 : styles.bar} />
            <span className={mobileOpen ? styles.barOpen2 : styles.bar} />
            <span className={mobileOpen ? styles.barOpen3 : styles.bar} />
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div id="mobile-navigation" className={styles.mobileMenu}>
          <div className={styles.mobileLinksGrid}>
            {NAV_LINKS.map((item, i) => {
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}
                >
                  <span className={styles.linkNum} aria-hidden="true">0{i + 1}.</span>
                  {item.label}
                </button>
              )
            })}
          </div>

          <div className={styles.mobileFooter}>
            <div className={styles.mobileThemeGroup} role="group" aria-label="Theme mode">
              {THEME_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`${styles.mobileThemeBtn} ${theme === opt.value ? styles.mobileThemeBtnActive : ''}`}
                  onClick={() => setTheme(opt.value)}
                  aria-pressed={theme === opt.value}
                >
                  <ThemeIcon mode={opt.value} />
                  {opt.label}
                </button>
              ))}
            </div>

            <div className={styles.mobileActionRow}>
              <button
                type="button"
                className={styles.mobileCmdBtn}
                onClick={() => {
                  setMobileOpen(false)
                  onOpenPalette()
                }}
              >
                Command Palette
              </button>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className={styles.mobileResume}
                onClick={() => setMobileOpen(false)}
              >
                Resume ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
