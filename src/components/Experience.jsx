import React from 'react'
import { useReveal } from './useReveal.js'
import { ACHIEVEMENTS, EXPERIENCES } from '../data/portfolioData.js'
import styles from './Experience.module.css'

export default function Experience({ onOpenCertificate }) {
  const { ref } = useReveal()

  return (
    <section id="experience" className={styles.section} ref={ref} aria-labelledby="experience-heading">
      <div className={styles.inner}>
        <div className={styles.label}>
          <span className={styles.labelNum}>04.</span>
          <span>Experience &amp; Achievements</span>
          <div className={styles.labelLine} aria-hidden="true" />
        </div>

        <h2 id="experience-heading" className={styles.heading}>
          Experience &amp; contributions
        </h2>

        <div className={styles.timeline}>
          {EXPERIENCES.map((e, i) => (
            <article
              key={e.id}
              className={styles.item}
              style={{
                '--ecolor': `var(--cat-${e.tone})`,
                '--ebg': `var(--cat-${e.tone}-bg)`,
                '--eborder': `var(--cat-${e.tone}-border)`,
              }}
            >
              <div className={styles.timelineLine} aria-hidden="true">
                <div className={styles.dot} />
                {i < EXPERIENCES.length - 1 && <div className={styles.line} />}
              </div>

              <div className={styles.content}>
                <div className={styles.contentHeader}>
                  <div>
                    <div className={styles.roleRow}>
                      <h3 className={styles.role}>{e.role}</h3>
                      {e.badge && <span className={styles.badgePill}>{e.badge}</span>}
                    </div>
                    <div className={styles.org}>{e.org}</div>
                  </div>
                  <div className={styles.meta}>
                    <span className={styles.period}>{e.period}</span>
                    <span className={styles.type}>{e.type}</span>
                  </div>
                </div>

                <ul className={styles.points}>
                  {e.points.map((p, j) => (
                    <li key={j} className={styles.point}>
                      <span className={styles.bullet} aria-hidden="true">▹</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>

                {e.certId && (
                  <div className={styles.certRow}>
                    <span className={styles.certBadge}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                      Certificate ID: {e.certId}
                    </span>
                    {onOpenCertificate && e.certLinkId && (
                      <button
                        type="button"
                        className={styles.previewCertBtn}
                        onClick={() => onOpenCertificate(e.certLinkId)}
                      >
                        View Certificate
                      </button>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className={styles.achievementsBlock}>
          <h3 className={styles.subHeading}>Key Achievements</h3>
          <div className={styles.achGrid}>
            {ACHIEVEMENTS.map((a) => (
              <div
                key={a.id}
                className={styles.achCard}
                style={{
                  '--acolor': `var(--cat-${a.tone})`,
                  '--abg': `var(--cat-${a.tone}-bg)`,
                  '--aborder': `var(--cat-${a.tone}-border)`,
                }}
              >
                <span className={styles.achBadge}>{a.highlight}</span>
                <h4 className={styles.achTitle}>{a.title}</h4>
                <p className={styles.achDesc}>{a.description}</p>
                {a.link && (
                  <a href={a.link} target="_blank" rel="noreferrer" className={styles.achLink}>
                    {a.linkLabel} ↗
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
