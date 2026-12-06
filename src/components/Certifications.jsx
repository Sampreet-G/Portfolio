import React, { useMemo, useState } from 'react'
import { useReveal } from './useReveal.js'
import Modal from './Modal.jsx'
import { CERTIFICATIONS } from '../data/portfolioData.js'
import styles from './Certifications.module.css'

export default function Certifications({ selectedCertId, onSelectCert }) {
  const { ref } = useReveal()
  const [internalCertId, setInternalCertId] = useState(null)

  const activeCert = useMemo(() => {
    const id = selectedCertId !== undefined ? selectedCertId : internalCertId
    if (!id) return null
    return CERTIFICATIONS.find((c) => c.id === id) || null
  }, [selectedCertId, internalCertId])

  const openCert = (id) => {
    if (onSelectCert) {
      onSelectCert(id)
    } else {
      setInternalCertId(id)
    }
  }

  const closeCert = () => {
    if (onSelectCert) {
      onSelectCert(null)
    } else {
      setInternalCertId(null)
    }
  }

  return (
    <section id="certifications" className={styles.section} ref={ref} aria-labelledby="certifications-heading">
      <div className={styles.inner}>
        <div className={styles.label}>
          <span className={styles.labelNum}>06.</span>
          <span>Certifications</span>
          <div className={styles.labelLine} aria-hidden="true" />
        </div>

        <h2 id="certifications-heading" className={styles.heading}>
          Certifications &amp; training
        </h2>

        <div className={styles.grid}>
          {CERTIFICATIONS.map((c) => (
            <article
              key={c.id}
              className={styles.card}
              style={{
                '--cc': `var(--cat-${c.tone})`,
                '--cbg': `var(--cat-${c.tone}-bg)`,
                '--cborder': `var(--cat-${c.tone}-border)`,
              }}
            >
              <div className={styles.topRow}>
                <span className={styles.categoryTag}>{c.category}</span>
                {c.image && <span className={styles.imageReadyTag}>Certificate Ready</span>}
              </div>

              <h3 className={styles.certTitle}>{c.title}</h3>
              <div className={styles.certIssuer}>{c.issuer}</div>

              {(c.date || c.credentialId) && (
                <div className={styles.metaText}>
                  {c.date && <span>Issued {c.date}</span>}
                  {c.date && c.credentialId && <span aria-hidden="true"> · </span>}
                  {c.credentialId && <span>ID: {c.credentialId}</span>}
                </div>
              )}

              <div className={styles.actions}>
                <button
                  type="button"
                  className={styles.previewBtn}
                  onClick={() => openCert(c.id)}
                >
                  Preview Details
                </button>
                {c.link && (
                  <a
                    href={c.link}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.verifyLink}
                  >
                    Verify ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      <Modal
        isOpen={Boolean(activeCert)}
        onClose={closeCert}
        title={activeCert?.title || ''}
        subtitle={activeCert ? `${activeCert.category} · ${activeCert.issuer}` : ''}
        maxWidth={780}
      >
        {activeCert && (
          <div className={styles.modalBody}>
            {activeCert.image ? (
              <div className={styles.imageWrap}>
                <img
                  src={activeCert.image}
                  alt={`${activeCert.title} issued by ${activeCert.issuer}`}
                  className={styles.certImage}
                  loading="lazy"
                />
              </div>
            ) : (
              <div className={styles.missingAssetBox}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <circle cx="8.5" cy="9.5" r="1.5" />
                  <path d="M21 15l-5-5L5 20" />
                </svg>
                <div className={styles.missingTitle}>Certificate preview image not added yet</div>
                <p className={styles.missingDesc}>
                  Missing asset path: <code>{activeCert.missingAssetPath}</code>. Add the image file to display an inline visual preview here.
                </p>
              </div>
            )}

            <div className={styles.modalMetaGrid}>
              <div className={styles.modalMetaItem}>
                <span className={styles.modalMetaLabel}>Issuer</span>
                <span className={styles.modalMetaValue}>{activeCert.issuer}</span>
              </div>
              {activeCert.date && (
                <div className={styles.modalMetaItem}>
                  <span className={styles.modalMetaLabel}>Issue Date</span>
                  <span className={styles.modalMetaValue}>{activeCert.date}</span>
                </div>
              )}
              {activeCert.credentialId && (
                <div className={styles.modalMetaItem}>
                  <span className={styles.modalMetaLabel}>Credential ID</span>
                  <span className={styles.modalMetaValue}>{activeCert.credentialId}</span>
                </div>
              )}
            </div>

            <p className={styles.modalDetails}>{activeCert.details}</p>

            {activeCert.link && (
              <div className={styles.modalFooter}>
                <a
                  href={activeCert.link}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.modalVerifyBtn}
                >
                  Open Verification Link ↗
                </a>
              </div>
            )}
          </div>
        )}
      </Modal>
    </section>
  )
}
