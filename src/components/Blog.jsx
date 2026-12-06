import React, { useMemo, useState } from 'react'
import { useReveal } from './useReveal.js'
import Modal from './Modal.jsx'
import { ARTICLES, BLOG_CATEGORIES, calculateReadingTime } from '../data/articlesData.js'
import styles from './Blog.module.css'

export default function Blog() {
  const { ref } = useReveal()
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeArticle, setActiveArticle] = useState(null)

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return ARTICLES
    return ARTICLES.filter((a) => a.category === selectedCategory)
  }, [selectedCategory])

  return (
    <section id="writing" className={styles.section} ref={ref} aria-labelledby="writing-heading">
      <div className={styles.inner}>
        <div className={styles.label}>
          <span className={styles.labelNum}>07.</span>
          <span>Notes &amp; Learning</span>
          <div className={styles.labelLine} aria-hidden="true" />
        </div>

        <h2 id="writing-heading" className={styles.heading}>
          Technical writing &amp; engineering notes
        </h2>

        {ARTICLES.length === 0 ? (
          <div className={styles.emptyCard}>
            <div className={styles.emptyBadge}>Publishing Soon</div>
            <h3 className={styles.emptyTitle}>No published articles yet</h3>
            <p className={styles.emptyDesc}>
              This section is structured to host engineering write-ups, project breakdowns, and study notes on software development and AI/ML. Planned topic areas include:
            </p>
            <div className={styles.topicList} aria-label="Planned writing topics">
              {BLOG_CATEGORIES.map((cat) => (
                <span key={cat} className={styles.topicChip}>
                  {cat}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className={styles.filterRow} role="group" aria-label="Filter articles by category">
              {['All', ...BLOG_CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`${styles.filterBtn} ${selectedCategory === cat ? styles.filterBtnActive : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={selectedCategory === cat}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className={styles.grid}>
              {filteredArticles.map((article) => (
                <article key={article.id} className={styles.card}>
                  <div className={styles.cardMeta}>
                    <span className={styles.catTag}>{article.category}</span>
                    <span className={styles.metaInfo}>
                      {article.date} · {calculateReadingTime(article.content)}
                    </span>
                  </div>
                  <h3 className={styles.cardTitle}>{article.title}</h3>
                  <p className={styles.cardSummary}>{article.summary}</p>
                  <button
                    type="button"
                    className={styles.readBtn}
                    onClick={() => setActiveArticle(article)}
                  >
                    Read Note →
                  </button>
                </article>
              ))}
            </div>
          </>
        )}
      </div>

      <Modal
        isOpen={Boolean(activeArticle)}
        onClose={() => setActiveArticle(null)}
        title={activeArticle?.title || ''}
        subtitle={
          activeArticle
            ? `${activeArticle.category} · ${activeArticle.date} · ${calculateReadingTime(activeArticle.content)}`
            : ''
        }
        maxWidth={740}
      >
        {activeArticle && (
          <div className={styles.articleBody}>
            {activeArticle.content.map((para, i) => (
              <p key={i} className={styles.articlePara}>
                {para}
              </p>
            ))}
          </div>
        )}
      </Modal>
    </section>
  )
}
