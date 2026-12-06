import React, { useEffect, useRef, useState } from 'react'
import { useTheme } from '../context/ThemeContext.jsx'
import { EXPERIENCES, PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolioData.js'
import styles from './InteractiveTerminal.module.css'

const COMMAND_NAMES = ['help', 'about', 'skills', 'projects', 'experience', 'github', 'contact', 'resume', 'theme', 'clear']

const INITIAL_HISTORY = [
  {
    type: 'system',
    text: 'Portfolio Shell (simulated). Type "help" for available commands.',
  },
]

export default function InteractiveTerminal({ autoFocus = false }) {
  const [lines, setLines] = useState(INITIAL_HISTORY)
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState([])
  const [historyIdx, setHistoryIdx] = useState(-1)
  const { setTheme } = useTheme()
  const outputRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight
    }
  }, [lines])

  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus()
    }
  }, [autoFocus])

  const runCommand = (rawCmd) => {
    const trimmed = rawCmd.trim()
    if (!trimmed) return

    setCmdHistory((prev) => [trimmed, ...prev.slice(0, 29)])
    setHistoryIdx(-1)

    const [cmdRaw, ...args] = trimmed.split(/\s+/)
    const cmd = cmdRaw.toLowerCase()

    if (cmd === 'clear') {
      setLines([])
      setInput('')
      return
    }

    const responseLines = []
    switch (cmd) {
      case 'help':
        responseLines.push('Available commands:')
        responseLines.push('  help              Show this list')
        responseLines.push('  about             Profile & education overview')
        responseLines.push('  skills            Core technical skills')
        responseLines.push('  projects          List featured projects')
        responseLines.push('  experience        Internship & open-source summary')
        responseLines.push('  github            GitHub username & profile URL')
        responseLines.push('  contact           Email & social links')
        responseLines.push('  resume            Download CV PDF')
        responseLines.push('  theme <mode>      Switch dark | light | system')
        responseLines.push('  clear             Clear terminal output')
        break
      case 'about':
        responseLines.push(`${PROFILE.name} — ${PROFILE.roleHeadline}`)
        responseLines.push(PROFILE.positioning)
        responseLines.push('Education: B.Tech CSE @ NSEC, Kolkata (2023–2027 · CGPA 7.8/10)')
        break
      case 'skills':
        SKILL_GROUPS.forEach((g) => {
          responseLines.push(`[${g.title}] ${g.skills.join(', ')}`)
        })
        break
      case 'projects':
        PROJECTS.forEach((p, idx) => {
          responseLines.push(`${idx + 1}. ${p.title} (${p.tag}) — ${p.github}`)
        })
        break
      case 'experience':
        EXPERIENCES.forEach((e) => {
          responseLines.push(`• ${e.role} @ ${e.org} (${e.period})`)
        })
        break
      case 'github':
        responseLines.push(`GitHub: @${PROFILE.githubUsername}`)
        responseLines.push(`URL: ${PROFILE.githubUrl}`)
        break
      case 'contact':
        responseLines.push(`Email: ${PROFILE.email}`)
        responseLines.push(`LinkedIn: ${PROFILE.linkedinUrl}`)
        responseLines.push(`GitHub: ${PROFILE.githubUrl}`)
        break
      case 'resume': {
        responseLines.push(`Opening resume file (${PROFILE.resumeFilename})...`)
        const a = document.createElement('a')
        a.href = PROFILE.resumeUrl
        a.download = PROFILE.resumeFilename
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        break
      }
      case 'theme': {
        const next = args[0]?.toLowerCase()
        if (next === 'dark' || next === 'light' || next === 'system') {
          setTheme(next)
          responseLines.push(`Theme switched to "${next}".`)
        } else {
          responseLines.push('Usage: theme <dark|light|system>')
        }
        break
      }
      default:
        responseLines.push(`Command not found: "${cmd}". Type "help" to list valid commands.`)
    }

    setLines((prev) => [
      ...prev,
      { type: 'input', text: trimmed },
      ...responseLines.map((text) => ({ type: 'output', text })),
    ])
    setInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (cmdHistory.length === 0) return
      const nextIdx = Math.min(historyIdx + 1, cmdHistory.length - 1)
      setHistoryIdx(nextIdx)
      setInput(cmdHistory[nextIdx])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIdx <= 0) {
        setHistoryIdx(-1)
        setInput('')
      } else {
        const nextIdx = historyIdx - 1
        setHistoryIdx(nextIdx)
        setInput(cmdHistory[nextIdx])
      }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const q = input.trim().toLowerCase()
      if (!q) return
      const match = COMMAND_NAMES.find((c) => c.startsWith(q))
      if (match) setInput(match)
    }
  }

  return (
    <div className={styles.terminal} aria-label="Interactive portfolio terminal">
      <div className={styles.header}>
        <div className={styles.dots} aria-hidden="true">
          <span className={styles.dot} style={{ background: '#EF4444' }} />
          <span className={styles.dot} style={{ background: '#F59E0B' }} />
          <span className={styles.dot} style={{ background: '#10B981' }} />
        </div>
        <span className={styles.title}>sampreet@portfolio:~</span>
        <button
          type="button"
          className={styles.clearBtn}
          onClick={() => runCommand('clear')}
          aria-label="Clear terminal"
        >
          clear
        </button>
      </div>

      <div ref={outputRef} className={styles.output} role="log" aria-live="polite">
        {lines.map((line, i) => (
          <div key={i} className={line.type === 'input' ? styles.cmdRow : styles.outRow}>
            {line.type === 'input' && <span className={styles.prompt} aria-hidden="true">$ </span>}
            <span>{line.text}</span>
          </div>
        ))}
      </div>

      <form
        className={styles.inputRow}
        onSubmit={(e) => {
          e.preventDefault()
          runCommand(input)
        }}
      >
        <label htmlFor="terminal-input" className={styles.prompt}>
          <span className="sr-only">Terminal command input</span>$
        </label>
        <input
          id="terminal-input"
          ref={inputRef}
          type="text"
          className={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder='Type "help", "projects", "skills"...'
          autoComplete="off"
          spellCheck={false}
        />
      </form>

      <div className={styles.quickChips} aria-label="Quick terminal commands">
        {['help', 'projects', 'skills', 'about', 'resume'].map((c) => (
          <button key={c} type="button" className={styles.chip} onClick={() => runCommand(c)}>
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}
