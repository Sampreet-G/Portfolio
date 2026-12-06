import React from 'react'
import { useReveal } from './useReveal.js'
import { SKILL_GROUPS, SPOKEN_LANGUAGES } from '../data/portfolioData.js'
import styles from './Skills.module.css'

export default function Skills() {
  const { ref } = useReveal()

  return (
    <section id="skills" className={styles.section} ref={ref} aria-labelledby="skills-heading">
      <div className={styles.inner}>
        <div className={styles.label}>
          <span className={styles.labelNum}>02.</span>
          <span>Skills</span>
          <div className={styles.labelLine} aria-hidden="true" />
        </div>

        <h2 id="skills-heading" className={styles.heading}>
          Technical toolkit
        </h2>

        <div className={styles.grid}>
          {SKILL_GROUPS.map((g) => (
            <div
              key={g.title}
              className={styles.card}
              style={{
                '--card-color': `var(--cat-${g.tone})`,
                '--card-bg': `var(--cat-${g.tone}-bg)`,
                '--card-border': `var(--cat-${g.tone}-border)`,
              }}
            >
              <div className={styles.cardHeader}>
                <span className={styles.cardBadge} aria-hidden="true" />
                <h3 className={styles.cardTitle}>{g.title}</h3>
              </div>
              <div className={styles.tags}>
                {g.skills.map((s) => (
                  <span key={s} className={styles.tag}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.langRow}>
          <span className={styles.langLabel}>Spoken Languages:</span>
          <div className={styles.langList}>
            {SPOKEN_LANGUAGES.map((l) => (
              <span key={l} className={styles.langTag}>
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
