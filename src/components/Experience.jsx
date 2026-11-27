import React from 'react'
import { useReveal } from './useReveal.js'
import styles from './Experience.module.css'

const experience = [
  {
    role: 'Python with AI Intern',
    org: 'EWB Edutech Private Limited',
    period: 'Sep 2026 – Oct 2026',
    type: 'Internship · Remote',
    color: 'var(--accent)',
    badge: 'Internship',
    certId: 'EWB/INT/2026/01620',
    points: [
      'Completed a 1-month intensive internship in Python with AI, building applied ML workflows and AI-integrated tools',
      'Worked on AI-driven Python projects covering data processing, model training, and practical deployment techniques',
      'Earned a verified certificate (ID: EWB/INT/2026/01620) on 23 October 2026',
    ]
  },
  {
    role: 'Smart India Hackathon 2025',
    org: 'Intra-College Finalist',
    period: 'SIH 2025',
    type: 'Hackathon',
    color: 'var(--clr-blue)',
    points: [
      'Selected as Intra-College Finalist for developing an innovative software solution addressing a national-level problem statement',
      'Led frontend development and UI/UX design for the team\'s submission',
      'Delivered a functional, deployed product under strict hackathon time constraints',
    ]
  },
  {
    role: 'Open Source Contributor',
    org: 'GirlScript Summer of Code Extended',
    period: 'Oct 2024 – Nov 2024',
    type: 'Part-time · Remote',
    color: 'var(--clr-purple)',
    points: [
      'Contributed to 7+ open-source repositories during the GSSoC Extended 2024 program',
      'Submitted and merged pull requests covering bug fixes, UI enhancements, and documentation improvements',
      'Worked asynchronously with maintainers, improving collaborative development skills in a production-like environment',
    ]
  },
  {
    role: 'Open Source Contributor',
    org: 'Hacktoberfest 2024',
    period: 'Oct 2024',
    type: 'Remote',
    color: 'var(--clr-orange)',
    points: [
      'Successfully completed Hacktoberfest 2024 with 10+ accepted pull requests to open source GitHub repositories',
      'Contributed to JavaScript/React and Python repositories with feature additions and bug fixes',
      'Practiced atomic, well-described commits and navigating unfamiliar production codebases',
    ]
  }
]

export default function Experience() {
  const { ref } = useReveal()

  return (
    <section id="experience" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <div className={styles.label}>
          <span className={styles.labelNum}>04.</span>
          <span>Experience</span>
          <div className={styles.labelLine}/>
        </div>
        <h2 className={styles.heading}>Where I've contributed</h2>

        <div className={styles.timeline}>
          {experience.map((e, i) => (
            <div key={i} className={styles.item} style={{'--ecolor': e.color, animationDelay:`${i*0.12}s`}}>
              <div className={styles.timelineLine}>
                <div className={styles.dot} style={{background: e.color}}/>
                {i < experience.length - 1 && <div className={styles.line}/>}
              </div>
              <div className={styles.content}>
                <div className={styles.contentHeader}>
                  <div>
                    <div className={styles.roleRow}>
                      <h3 className={styles.role}>{e.role}</h3>
                      {e.badge && (
                        <span className={styles.badgePill} style={{background: e.color + '22', color: e.color, borderColor: e.color + '55'}}>
                          {e.badge}
                        </span>
                      )}
                    </div>
                    <div className={styles.org} style={{color: e.color}}>{e.org}</div>
                  </div>
                  <div className={styles.meta}>
                    <span className={styles.period}>{e.period}</span>
                    <span className={styles.type}>{e.type}</span>
                  </div>
                </div>
                <ul className={styles.points}>
                  {e.points.map((p, j) => (
                    <li key={j} className={styles.point}>
                      <span className={styles.bullet} style={{color: e.color}}>▹</span>
                      {p}
                    </li>
                  ))}
                </ul>
                {e.certId && (
                  <div className={styles.certBadge}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                    Verified Certificate · {e.certId}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}