import React from 'react'
import { useReveal } from './useReveal.js'
import styles from './Certifications.module.css'

const certs = [
  { title: 'Machine Learning with Python', issuer: 'IBM / Coursera', icon: '🤖', color: '#818CF8', link: null },
  { title: 'Supervised Machine Learning: Regression & Classification', issuer: 'DeepLearning.AI / Coursera', icon: '🧠', color: '#C084FC', link: 'https://coursera.org/verify/XDWOVOYWNHLC' },
  { title: 'Software Development Job Simulation', issuer: 'Citi Technology / Forage', icon: '💼', color: '#34D399', link: null },
  { title: 'Cyber Suraksha Program (40 hrs)', issuer: 'Tata Strive & Microsoft', icon: '🔐', color: '#FB923C', link: null },
  { title: 'Smart India Hackathon 2025 — Intra-College Finalist', issuer: 'Ministry of Education, India', icon: '🏆', color: '#FBBF24', link: null },
]

export default function Certifications() {
  const { ref } = useReveal()

  return (
    <section id="certifications" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <div className={styles.label}>
          <span className={styles.labelNum}>05.</span>
          <span>Certifications</span>
          <div className={styles.labelLine}/>
        </div>
        <h2 className={styles.heading}>Credentials & Achievements</h2>

        <div className={styles.grid}>
          {certs.map((c, i) => (
            <div key={i} className={styles.card} style={{'--cc': c.color, animationDelay:`${i*0.08}s`}}>
              <div className={styles.iconRow}>
                <span className={styles.icon}>{c.icon}</span>
                {c.link && (
                  <a href={c.link} target="_blank" rel="noreferrer" className={styles.verifyLink}>
                    Verify ↗
                  </a>
                )}
              </div>
              <div className={styles.certTitle}>{c.title}</div>
              <div className={styles.certIssuer} style={{color: c.color}}>{c.issuer}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}