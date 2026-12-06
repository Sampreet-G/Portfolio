import React, { useMemo, useState } from 'react'
import { useReveal } from './useReveal.js'
import Modal from './Modal.jsx'
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData.js'
import styles from './Projects.module.css'

function ProjectSchematic({ project }) {
  const nodes = project.architecture.slice(0, 3)
  return (
    <div className={styles.previewBox} aria-hidden="true">
      <div className={styles.previewHeader}>
        <span className={styles.previewLabel}>Architecture Flow</span>
        <span className={styles.previewStackBadge}>{project.stack[0]}</span>
      </div>
      <div className={styles.flowRow}>
        {nodes.map((node, idx) => (
          <React.Fragment key={node.label}>
            <div className={styles.flowNode}>
              <span className={styles.flowNodeTitle}>{node.label}</span>
              <span className={styles.flowNodeDetail}>{node.detail}</span>
            </div>
            {idx < nodes.length - 1 && (
              <svg className={styles.flowArrow} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}

export default function Projects({ selectedProjectId, onSelectProject }) {
  const { ref } = useReveal()
  const [activeCategory, setActiveCategory] = useState('All')
  const [internalSelected, setInternalSelected] = useState(null)

  const activeModalProject = useMemo(() => {
    const id = selectedProjectId !== undefined ? selectedProjectId : internalSelected
    if (!id) return null
    return PROJECTS.find((p) => p.id === id) || null
  }, [selectedProjectId, internalSelected])

  const openProject = (id) => {
    if (onSelectProject) {
      onSelectProject(id)
    } else {
      setInternalSelected(id)
    }
  }

  const closeProject = () => {
    if (onSelectProject) {
      onSelectProject(null)
    } else {
      setInternalSelected(null)
    }
  }

  const categoryCounts = useMemo(() => {
    const counts = { All: PROJECTS.length }
    for (const cat of PROJECT_CATEGORIES) {
      if (cat === 'All') continue
      counts[cat] = PROJECTS.filter((p) => p.categories.includes(cat)).length
    }
    return counts
  }, [])

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS
    return PROJECTS.filter((p) => p.categories.includes(activeCategory))
  }, [activeCategory])

  return (
    <section id="projects" className={styles.section} ref={ref} aria-labelledby="projects-heading">
      <div className={styles.inner}>
        <div className={styles.label}>
          <span className={styles.labelNum}>03.</span>
          <span>Projects</span>
          <div className={styles.labelLine} aria-hidden="true" />
        </div>

        <div className={styles.headingRow}>
          <div>
            <h2 id="projects-heading" className={styles.heading}>
              Selected projects
            </h2>
            <p className={styles.subheading}>
              Full-stack web applications and ML pipelines. Click any project to inspect its architecture, features, and technical notes.
            </p>
          </div>

          <div className={styles.filterGroup} role="group" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  className={`${styles.filterBtn} ${isSelected ? styles.filterBtnActive : ''}`}
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={isSelected}
                >
                  <span>{cat}</span>
                  <span className={styles.filterCount}>{categoryCounts[cat]}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className={styles.grid}>
          {filteredProjects.map((p) => (
            <article
              key={p.id}
              className={`${styles.card} ${p.featured ? styles.featured : ''}`}
              style={{
                '--pcolor': `var(--cat-${p.tone})`,
                '--pbg': `var(--cat-${p.tone}-bg)`,
                '--pborder': `var(--cat-${p.tone}-border)`,
              }}
            >
              <div className={styles.cardTop}>
                <div className={styles.cardMeta}>
                  <div className={styles.badgeGroup}>
                    <span className={styles.tag}>{p.tag}</span>
                    {p.featured && (
                      <span className={styles.featuredBadge}>
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
                        </svg>
                        Featured
                      </span>
                    )}
                  </div>

                  <div className={styles.cardLinks}>
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.iconLink}
                        aria-label={`${p.title} GitHub repository`}
                        title="GitHub repository"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                        </svg>
                      </a>
                    )}
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.iconLink}
                        aria-label={`${p.title} live demo`}
                        title="Live demo"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>

                <ProjectSchematic project={p} />

                <h3 className={styles.title}>{p.title}</h3>
                <p className={styles.subtitle}>{p.subtitle}</p>
                <p className={styles.desc}>{p.description}</p>

                <ul className={styles.highlights}>
                  {p.features.slice(0, 3).map((h, i) => (
                    <li key={i} className={styles.highlight}>
                      <span className={styles.bullet} aria-hidden="true">▹</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.cardFooter}>
                <div className={styles.stack}>
                  {p.stack.map((s) => (
                    <span key={s} className={styles.stackTag}>
                      {s}
                    </span>
                  ))}
                </div>

                <div className={styles.cardActions}>
                  <button
                    type="button"
                    className={styles.detailBtn}
                    onClick={() => openProject(p.id)}
                  >
                    View Case Study
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Modal
        isOpen={Boolean(activeModalProject)}
        onClose={closeProject}
        title={activeModalProject?.title || ''}
        subtitle={activeModalProject ? `${activeModalProject.tag} · ${activeModalProject.subtitle}` : ''}
        maxWidth={820}
      >
        {activeModalProject && (
          <div className={styles.modalContent}>
            <div className={styles.modalActionBar}>
              {activeModalProject.github && (
                <a
                  href={activeModalProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.modalBtnPrimary}
                >
                  View GitHub Repository ↗
                </a>
              )}
              {activeModalProject.live ? (
                <a
                  href={activeModalProject.live}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.modalBtnSecondary}
                >
                  Open Live Demo ↗
                </a>
              ) : (
                <span className={styles.noLiveBadge}>Source-only repository (no public demo hosted)</span>
              )}
            </div>

            <div className={styles.modalSection}>
              <h4 className={styles.modalSectionTitle}>Overview</h4>
              <p className={styles.modalText}>{activeModalProject.overview}</p>
            </div>

            <div className={styles.twoCol}>
              <div className={styles.modalCard}>
                <h4 className={styles.modalSectionTitle}>Problem Statement</h4>
                <p className={styles.modalText}>{activeModalProject.problem}</p>
              </div>
              <div className={styles.modalCard}>
                <h4 className={styles.modalSectionTitle}>Solution Approach</h4>
                <p className={styles.modalText}>{activeModalProject.solution}</p>
              </div>
            </div>

            <div className={styles.modalSection}>
              <h4 className={styles.modalSectionTitle}>Architecture &amp; Workflow</h4>
              <div className={styles.archGrid}>
                {activeModalProject.architecture.map((step, i) => (
                  <div key={step.label} className={styles.archNode}>
                    <span className={styles.archStep}>0{i + 1}</span>
                    <div className={styles.archLabel}>{step.label}</div>
                    <div className={styles.archDetail}>{step.detail}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.modalSection}>
              <h4 className={styles.modalSectionTitle}>Key Features</h4>
              <ul className={styles.modalList}>
                {activeModalProject.features.map((feat, i) => (
                  <li key={i}>{feat}</li>
                ))}
              </ul>
            </div>

            <div className={styles.twoCol}>
              <div className={styles.modalCard}>
                <h4 className={styles.modalSectionTitle}>Key Technical Challenge</h4>
                <p className={styles.modalText}>{activeModalProject.challenges}</p>
              </div>
              <div className={styles.modalCard}>
                <h4 className={styles.modalSectionTitle}>Planned Improvements</h4>
                <p className={styles.modalText}>{activeModalProject.futureImprovements}</p>
              </div>
            </div>

            <div className={styles.modalSection}>
              <h4 className={styles.modalSectionTitle}>Technologies Used</h4>
              <div className={styles.stack}>
                {activeModalProject.stack.map((tech) => (
                  <span key={tech} className={styles.stackTag}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
