import React from 'react'
import { useReveal } from './useReveal.js'
import { EDUCATION, PROFILE, SOFT_SKILLS } from '../data/portfolioData.js'
import styles from './About.module.css'

export default function About() {
  const { ref } = useReveal()

  return (
    <section id="about" className={styles.section} ref={ref} aria-labelledby="about-heading">
      <div className={styles.inner}>
        <div className={styles.label}>
          <span className={styles.labelNum}>01.</span>
          <span>About</span>
          <div className={styles.labelLine} aria-hidden="true" />
        </div>

        <div className={styles.grid}>
          <div className={styles.textBlock}>
            <h2 id="about-heading" className={styles.heading}>
              Engineering full-stack systems &amp;{' '}
              <span className={styles.accent}>applied AI tools</span>
            </h2>

            <p className={styles.body}>
              I&apos;m a final-year B.Tech Computer Science student at{' '}
              <strong>Netaji Subhash Engineering College, Kolkata</strong> (Class of 2027 · CGPA 7.8/10),
              focused on building reliable web applications and applied machine learning solutions.
            </p>
            <p className={styles.body}>
              Across my coursework, internship, and personal projects, I enjoy working across the stack —
              from responsive <span className={styles.highlight}>React &amp; Next.js</span> interfaces to{' '}
              <span className={styles.highlight}>Django REST, FastAPI &amp; Node.js</span> backends backed by
              PostgreSQL, MongoDB, Redis, and Docker.
            </p>
            <p className={styles.body}>
              Alongside building projects like CareerCraft, ResumeAI, and PocketPath, I have solved 290+ DSA
              problems on LeetCode, contributed to 7+ open-source projects in GirlScript Summer of Code 2024,
              completed Hacktoberfest 2024 with 10+ merged PRs, and reached the Intra-College Finals of Smart India Hackathon 2025.
            </p>

            <div className={styles.edu} aria-label="Education timeline">
              {EDUCATION.map((item) => (
                <div key={item.degree} className={styles.eduItem}>
                  <div className={styles.eduDot} aria-hidden="true" />
                  <div>
                    <div className={styles.eduTitle}>{item.degree}</div>
                    <div className={styles.eduInstitution}>{item.institution}</div>
                    <div className={styles.eduSub}>
                      {item.period} · {item.score}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className={styles.imageBlock} aria-label="Developer summary card">
            <div className={styles.cardInner}>
              <div className={styles.avatar} aria-hidden="true">
                <span>{PROFILE.initials}</span>
              </div>
              <div className={styles.cardInfo}>
                <div className={styles.cardName}>{PROFILE.name}</div>
                <div className={styles.cardRole}>Full-Stack Web · Applied AI/ML</div>
                <div className={styles.cardLocation}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {PROFILE.location}
                </div>
              </div>

              <div className={styles.cardMetaBlock}>
                <div className={styles.cardMetaLabel}>Core Stack</div>
                <div className={styles.cardTags}>
                  {['Next.js', 'React', 'Python', 'Django REST', 'FastAPI', 'PostgreSQL', 'Docker'].map((t) => (
                    <span key={t} className={styles.tag}>{t}</span>
                  ))}
                </div>
              </div>

              <div className={styles.cardMetaBlock}>
                <div className={styles.cardMetaLabel}>Strengths</div>
                <div className={styles.cardTags}>
                  {SOFT_SKILLS.map((s) => (
                    <span key={s} className={styles.tag}>{s}</span>
                  ))}
                </div>
              </div>

              <div className={styles.statusBadge}>
                <span className={styles.statusDot} aria-hidden="true" />
                Open to Software &amp; AI/ML Internships
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
