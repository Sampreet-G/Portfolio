import React from 'react'
import styles from './SectionDivider.module.css'

export default function SectionDivider({ flip = false }) {
  return (
    <div className={`${styles.wrapper} ${flip ? styles.flip : ''}`} aria-hidden="true">
      <div className={styles.line} />
      <div className={styles.glow} />
      <div className={styles.diamond} />
    </div>
  )
}
