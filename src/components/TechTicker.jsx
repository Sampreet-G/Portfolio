import React from 'react'
import styles from './TechTicker.module.css'

const TECHS = [
  'React.js',
  'Next.js',
  'TypeScript',
  'Python',
  'Django REST',
  'FastAPI',
  'PostgreSQL',
  'MongoDB',
  'Docker',
  'Redis',
  'Celery',
  'Scikit-learn',
  'TF-IDF',
  'Node.js',
  'Express.js',
  'Tailwind CSS',
  'JWT',
  'REST APIs',
  'Gemini API',
  'Figma',
]

const ITEMS = [...TECHS, ...TECHS]

export default function TechTicker() {
  return (
    <div className={styles.wrapper} aria-hidden="true">
      <div className={styles.fadeLeft} />
      <div className={styles.fadeRight} />
      <div className={styles.track}>
        {ITEMS.map((t, i) => (
          <span key={`${t}-${i}`} className={styles.item}>
            <span className={styles.dot} />
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
