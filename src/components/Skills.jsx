import React from 'react'
import { useReveal } from './useReveal.js'
import styles from './Skills.module.css'

const skillGroups = [
  {
    title: 'Languages',
    icon: '⬡',
    color: '#818CF8',
    skills: ['Python','Java','JavaScript','TypeScript','SQL']
  },
  {
    title: 'Frontend',
    icon: '⬡',
    color: '#60A5FA',
    skills: ['React.js','Next.js','HTML5','CSS3','Tailwind CSS','Monaco Editor','Responsive Design','Figma']
  },
  {
    title: 'Backend',
    icon: '⬡',
    color: '#C084FC',
    skills: ['Node.js','Express.js','Django','Django REST Framework','FastAPI','REST APIs']
  },
  {
    title: 'AI / ML',
    icon: '⬡',
    color: '#34D399',
    skills: ['Scikit-learn','TF-IDF','Logistic Regression','Gemini API','LLM Applications','NumPy','Pandas']
  },
  {
    title: 'Databases & DevOps',
    icon: '⬡',
    color: '#FB923C',
    skills: ['PostgreSQL','MongoDB','Firebase','Redis','Celery','Docker','JWT']
  },
  {
    title: 'DSA & CS Core',
    icon: '⬡',
    color: '#F87171',
    skills: ['290+ LeetCode','Data Structures','Algorithms','OOP','DBMS','OS','Computer Networks']
  }
]

const languages = ['English (Fluent)', 'Bengali (Native)', 'Hindi (Fluent)']

export default function Skills() {
  const { ref } = useReveal()

  return (
    <section id="skills" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <div className={styles.label}>
          <span className={styles.labelNum}>02.</span>
          <span>Skills</span>
          <div className={styles.labelLine}/>
        </div>

        <h2 className={styles.heading}>What I work with</h2>

        <div className={styles.grid}>
          {skillGroups.map((g, i) => (
            <div
              key={g.title}
              className={styles.card}
              style={{ animationDelay: `${i * 0.08}s`, '--card-color': g.color }}
            >
              <div className={styles.cardHeader}>
                <span className={styles.cardIcon} style={{color: g.color}}>{g.icon}</span>
                <span className={styles.cardTitle}>{g.title}</span>
              </div>
              <div className={styles.tags}>
                {g.skills.map(s => (
                  <span key={s} className={styles.tag}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.langRow}>
          <span className={styles.langLabel}>Languages:</span>
          {languages.map(l => (
            <span key={l} className={styles.langTag}>{l}</span>
          ))}
        </div>
      </div>
    </section>
  )
}