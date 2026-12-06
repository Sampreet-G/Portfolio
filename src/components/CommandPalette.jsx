import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useTheme } from '../context/ThemeContext.jsx'
import { PROFILE, PROJECTS } from '../data/portfolioData.js'
import styles from './CommandPalette.module.css'

export default function CommandPalette({ isOpen, onClose, onSelectProject, onOpenTerminal }) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)
  const prevFocusRef = useRef(null)
  const { theme, setTheme } = useTheme()

  const commands = useMemo(() => {
    const navItems = [
      { id: 'nav-hero', group: 'Navigation', label: 'Home / Top', hint: 'Section', action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
      { id: 'nav-about', group: 'Navigation', label: 'About Me', hint: 'Section', action: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-skills', group: 'Navigation', label: 'Skills & Stack', hint: 'Section', action: () => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-projects', group: 'Navigation', label: 'Projects', hint: 'Section', action: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-experience', group: 'Navigation', label: 'Experience & Achievements', hint: 'Section', action: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-github', group: 'Navigation', label: 'GitHub Activity', hint: 'Section', action: () => document.getElementById('github')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-certs', group: 'Navigation', label: 'Certifications', hint: 'Section', action: () => document.getElementById('certifications')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-writing', group: 'Navigation', label: 'Notes & Learning (Blog)', hint: 'Section', action: () => document.getElementById('writing')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'nav-contact', group: 'Navigation', label: 'Contact', hint: 'Section', action: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) },
    ]

    const projectItems = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: `${p.title} — ${p.subtitle}`,
      hint: 'Case Study',
      keywords: p.stack.join(' '),
      action: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
        onSelectProject(p.id)
      },
    }))

    const actionItems = [
      {
        id: 'act-github',
        group: 'Actions',
        label: 'Open GitHub Profile',
        hint: 'External',
        action: () => window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn Profile',
        hint: 'External',
        action: () => window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download Resume (PDF)',
        hint: 'PDF',
        action: () => {
          const a = document.createElement('a')
          a.href = PROFILE.resumeUrl
          a.download = PROFILE.resumeFilename
          document.body.appendChild(a)
          a.click()
          document.body.removeChild(a)
        },
      },
      {
        id: 'act-terminal',
        group: 'Actions',
        label: 'Open Interactive Terminal',
        hint: 'Tool',
        action: () => onOpenTerminal(),
      },
    ]

    const themeItems = [
      { id: 'theme-dark', group: 'Theme', label: 'Switch Theme: Dark', hint: theme === 'dark' ? 'Active' : 'Theme', action: () => setTheme('dark') },
      { id: 'theme-light', group: 'Theme', label: 'Switch Theme: Light', hint: theme === 'light' ? 'Active' : 'Theme', action: () => setTheme('light') },
      { id: 'theme-system', group: 'Theme', label: 'Switch Theme: System', hint: theme === 'system' ? 'Active' : 'Theme', action: () => setTheme('system') },
    ]

    return [...navItems, ...projectItems, ...actionItems, ...themeItems]
  }, [theme, setTheme, onSelectProject, onOpenTerminal])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        (c.keywords && c.keywords.toLowerCase().includes(q))
    )
  }, [query, commands])

  useEffect(() => {
    setActiveIndex(0)
  }, [query, isOpen])

  useEffect(() => {
    if (!isOpen) return
    prevFocusRef.current = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    setQuery('')
    const raf = requestAnimationFrame(() => inputRef.current?.focus())

    return () => {
      cancelAnimationFrame(raf)
      document.body.style.overflow = prevOverflow
      if (prevFocusRef.current && typeof prevFocusRef.current.focus === 'function') {
        prevFocusRef.current.focus()
      }
    }
  }, [isOpen])

  const executeItem = (item) => {
    onClose()
    requestAnimationFrame(() => item.action())
  }

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((prev) => (filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0))
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault()
      executeItem(filtered[activeIndex])
    }
  }

  if (!isOpen) return null

  return (
    <div
      className={styles.backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      role="presentation"
    >
      <div
        className={styles.palette}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onKeyDown={onKeyDown}
      >
        <div className={styles.searchRow}>
          <svg className={styles.searchIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            className={styles.input}
            placeholder="Type a section, project, or action..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search commands"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-palette-list"
            aria-activedescendant={filtered[activeIndex]?.id}
          />
          <button type="button" className={styles.escBtn} onClick={onClose} aria-label="Close command palette">
            Esc
          </button>
        </div>

        <ul id="command-palette-list" className={styles.list} role="listbox" aria-label="Commands">
          {filtered.length === 0 ? (
            <li className={styles.empty}>No matching commands found.</li>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === activeIndex
              return (
                <li key={item.id} id={item.id} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    className={`${styles.item} ${isSelected ? styles.itemActive : ''}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => executeItem(item)}
                  >
                    <span className={styles.itemGroup}>{item.group}</span>
                    <span className={styles.itemLabel}>{item.label}</span>
                    <span className={styles.itemHint}>{item.hint}</span>
                  </button>
                </li>
              )
            })
          )}
        </ul>

        <div className={styles.footerHint} aria-hidden="true">
          <span>↑↓ Navigate</span>
          <span>↵ Execute</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  )
}
