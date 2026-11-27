import React from 'react'
import styles from './TechTicker.module.css'

const techs = [
  'React', 'Next.js', 'TypeScript', 'Python', 'Django REST',
  'FastAPI', 'PostgreSQL', 'MongoDB', 'Docker', 'Redis',
  'Scikit-learn', 'Node.js', 'Express', 'Tailwind CSS', 'Git',
  'Celery', 'JWT', 'REST APIs', 'Figma', 'LLMs'
]

// Duplicate for seamless loop
const items = [...techs, ...techs]

export default function TechTicker() {
  return (
    <div className={styles.wrapper} aria-hidden="true">
      <div className={styles.fadeLeft} />
      <div className={styles.fadeRight} />
      <div className={styles.track}>
        {items.map((t, i) => (
          <span key={i} className={styles.item}>
            <span className={styles.dot} />
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
