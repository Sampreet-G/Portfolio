import React, { useEffect, useState } from 'react'
import { useReveal } from './useReveal.js'
import { PROFILE, PROJECTS } from '../data/portfolioData.js'
import styles from './GitHubActivity.module.css'

const CACHE_KEY = 'sg-github-cache-v1'
const CACHE_TTL_MS = 15 * 60 * 1000

const LANG_COLORS = {
  JavaScript: '#FBBF24',
  TypeScript: '#60A5FA',
  Python: '#34D399',
  HTML: '#FB923C',
  CSS: '#C084FC',
  Java: '#F87171',
}

function formatDate(iso) {
  if (!iso) return ''
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  } catch {
    return ''
  }
}

function summarizeEvent(ev) {
  const repo = ev.repo?.name?.replace(`${PROFILE.githubUsername}/`, '') || 'repository'
  switch (ev.type) {
    case 'PushEvent': {
      const count = ev.payload?.commits?.length || 1
      return `Pushed ${count} commit${count > 1 ? 's' : ''} to ${repo}`
    }
    case 'PullRequestEvent':
      return `${ev.payload?.action || 'Updated'} pull request in ${repo}`
    case 'CreateEvent':
      return `Created ${ev.payload?.ref_type || 'resource'} in ${repo}`
    case 'IssuesEvent':
      return `${ev.payload?.action || 'Updated'} issue in ${repo}`
    case 'WatchEvent':
      return `Starred ${repo}`
    default:
      return `Activity in ${repo}`
  }
}

export default function GitHubActivity() {
  const { ref } = useReveal()
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'fallback'
  const [profile, setProfile] = useState(null)
  const [repos, setRepos] = useState([])
  const [events, setEvents] = useState([])

  useEffect(() => {
    let active = true
    const controller = new AbortController()

    async function loadGitHub() {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY)
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw)
          if (Date.now() - cached.timestamp < CACHE_TTL_MS && cached.profile) {
            if (!active) return
            setProfile(cached.profile)
            setRepos(cached.repos || [])
            setEvents(cached.events || [])
            setStatus('ready')
            return
          }
        }
      } catch {
        // Ignore cache read failures
      }

      try {
        const user = PROFILE.githubUsername
        const [userRes, reposRes, eventsRes] = await Promise.all([
          fetch(`https://api.github.com/users/${user}`, { signal: controller.signal }),
          fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=6`, {
            signal: controller.signal,
          }),
          fetch(`https://api.github.com/users/${user}/events/public?per_page=15`, {
            signal: controller.signal,
          }),
        ])

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub API request failed')
        }

        const userData = await userRes.json()
        const reposData = await reposRes.json()
        const eventsData = eventsRes.ok ? await eventsRes.json() : []

        const cleanRepos = Array.isArray(reposData)
          ? reposData.filter((r) => !r.fork).slice(0, 6)
          : []
        const cleanEvents = Array.isArray(eventsData) ? eventsData.slice(0, 5) : []

        if (!active) return
        setProfile(userData)
        setRepos(cleanRepos)
        setEvents(cleanEvents)
        setStatus('ready')

        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({
              timestamp: Date.now(),
              profile: userData,
              repos: cleanRepos,
              events: cleanEvents,
            })
          )
        } catch {
          // Ignore storage quota errors
        }
      } catch (err) {
        if (err.name === 'AbortError' || !active) return
        setStatus('fallback')
      }
    }

    loadGitHub()
    return () => {
      active = false
      controller.abort()
    }
  }, [])

  return (
    <section id="github" className={styles.section} ref={ref} aria-labelledby="github-heading">
      <div className={styles.inner}>
        <div className={styles.label}>
          <span className={styles.labelNum}>05.</span>
          <span>GitHub Activity</span>
          <div className={styles.labelLine} aria-hidden="true" />
        </div>

        <div className={styles.headerRow}>
          <div>
            <h2 id="github-heading" className={styles.heading}>
              Open source &amp; repositories
            </h2>
            <p className={styles.subheading}>
              Live public repositories and recent activity synced from GitHub (<code>@{PROFILE.githubUsername}</code>), with safe offline fallback.
            </p>
          </div>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className={styles.profileBtn}
          >
            <GithubMark />
            View @{PROFILE.githubUsername} ↗
          </a>
        </div>

        {status === 'loading' && (
          <div className={styles.loadingGrid} aria-busy="true" aria-label="Loading GitHub repositories">
            {[1, 2, 3].map((n) => (
              <div key={n} className={styles.skeletonCard}>
                <div className={styles.skeletonLine} style={{ width: '55%' }} />
                <div className={styles.skeletonLine} style={{ width: '90%' }} />
                <div className={styles.skeletonLine} style={{ width: '70%' }} />
              </div>
            ))}
          </div>
        )}

        {status === 'ready' && profile && (
          <>
            <div className={styles.profileStrip}>
              <div className={styles.profileIdentity}>
                {profile.avatar_url && (
                  <img
                    src={profile.avatar_url}
                    alt={`${PROFILE.name} GitHub avatar`}
                    className={styles.avatar}
                    width="48"
                    height="48"
                    loading="lazy"
                  />
                )}
                <div>
                  <div className={styles.profileName}>{profile.name || PROFILE.name}</div>
                  <div className={styles.profileHandle}>@{profile.login}</div>
                </div>
              </div>

              <div className={styles.profileMetrics}>
                <div className={styles.metricBox}>
                  <span className={styles.metricNum}>{profile.public_repos}</span>
                  <span className={styles.metricLabel}>Public Repos</span>
                </div>
                <div className={styles.metricBox}>
                  <span className={styles.metricNum}>{profile.followers}</span>
                  <span className={styles.metricLabel}>Followers</span>
                </div>
                <div className={styles.metricBox}>
                  <span className={styles.metricNum}>{profile.following}</span>
                  <span className={styles.metricLabel}>Following</span>
                </div>
              </div>
            </div>

            {repos.length > 0 && (
              <div className={styles.repoGrid}>
                {repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.repoCard}
                  >
                    <div className={styles.repoTop}>
                      <span className={styles.repoName}>{repo.name}</span>
                      <span className={styles.starBadge} aria-label={`${repo.stargazers_count} stars`}>
                        ★ {repo.stargazers_count}
                      </span>
                    </div>
                    <p className={styles.repoDesc}>
                      {repo.description || 'Repository source code and documentation on GitHub.'}
                    </p>
                    <div className={styles.repoMeta}>
                      {repo.language && (
                        <span className={styles.repoLang}>
                          <span
                            className={styles.langDot}
                            style={{ background: LANG_COLORS[repo.language] || 'var(--accent)' }}
                            aria-hidden="true"
                          />
                          {repo.language}
                        </span>
                      )}
                      <span className={styles.repoUpdated}>Updated {formatDate(repo.updated_at)}</span>
                    </div>
                  </a>
                ))}
              </div>
            )}

            {events.length > 0 && (
              <div className={styles.activityBox}>
                <h3 className={styles.activityHeading}>Recent Public GitHub Activity</h3>
                <ul className={styles.activityList}>
                  {events.map((ev) => (
                    <li key={ev.id} className={styles.activityItem}>
                      <span className={styles.activityBullet} aria-hidden="true">•</span>
                      <span className={styles.activityText}>{summarizeEvent(ev)}</span>
                      <span className={styles.activityDate}>{formatDate(ev.created_at)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}

        {status === 'fallback' && (
          <div className={styles.fallbackWrap}>
            <div className={styles.fallbackNotice} role="status">
              Live GitHub API metrics could not be loaded right now (offline or rate-limited). Showing direct links to verified repositories below.
            </div>
            <div className={styles.repoGrid}>
              {PROJECTS.map((p) => (
                <a
                  key={p.id}
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.repoCard}
                >
                  <div className={styles.repoTop}>
                    <span className={styles.repoName}>{p.title}</span>
                    <span className={styles.repoArrow} aria-hidden="true">↗</span>
                  </div>
                  <p className={styles.repoDesc}>{p.description}</p>
                  <div className={styles.repoMeta}>
                    <span className={styles.repoLang}>
                      <span
                        className={styles.langDot}
                        style={{ background: `var(--cat-${p.tone})` }}
                        aria-hidden="true"
                      />
                      {p.stack[0]}
                    </span>
                    <span className={styles.repoUpdated}>{p.tag}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function GithubMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  )
}
