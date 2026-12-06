import React from 'react'
import { PROFILE } from '../data/portfolioData.js'
import styles from './Footer.module.css'

export default function Footer({ onOpenPalette, onOpenTerminal }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.logo}>
            <span className={styles.mono} aria-hidden="true">&lt;</span>
            {PROFILE.initials}
            <span className={styles.mono} aria-hidden="true">/&gt;</span>
          </span>
          <span className={styles.copy}>
            Built by <span className={styles.name}>{PROFILE.name}</span>
          </span>
        </div>

        <nav className={styles.right} aria-label="Footer links">
          <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className={styles.link}>
            GitHub
          </a>
          <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className={styles.link}>
            LinkedIn
          </a>
          <a href={PROFILE.leetcodeUrl} target="_blank" rel="noreferrer" className={styles.link}>
            LeetCode
          </a>
          <a href={`mailto:${PROFILE.email}`} className={styles.link}>
            Email
          </a>
          <button type="button" onClick={onOpenPalette} className={styles.linkBtn}>
            ⌘K Palette
          </button>
          <button type="button" onClick={onOpenTerminal} className={styles.linkBtn}>
            Terminal
          </button>
        </nav>
      </div>

      <div className={styles.bottom}>
        <span className={styles.bottomText}>
          React &amp; Vite · Responsive · Dark / Light / System Theme
        </span>
      </div>
    </footer>
  )
}
