/**
 * Lightweight local content structure for technical notes and learning updates.
 *
 * Add real published articles to `ARTICLES` using the structure below:
 * {
 *   id: 'unique-slug',
 *   title: 'Article Title',
 *   category: 'AI/ML', // e.g. 'Web Development' | 'React' | 'Python' | 'AI/ML' | 'Projects' | 'Interview Prep' | 'Development Lessons'
 *   date: 'YYYY-MM-DD',
 *   summary: 'Concise 1-2 sentence overview.',
 *   tags: ['React', 'Performance'],
 *   content: [
 *     'First paragraph of the article...',
 *     'Second paragraph...',
 *   ],
 * }
 */

export const BLOG_CATEGORIES = [
  'Web Development',
  'React',
  'Python',
  'AI/ML',
  'Projects',
  'Interview Prep',
  'Development Lessons',
]

export function calculateReadingTime(paragraphs = []) {
  const words = paragraphs
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
  if (words === 0) return '1 min read'
  const minutes = Math.max(1, Math.ceil(words / 200))
  return `${minutes} min read`
}

// Keep empty until real technical notes are written (no fabricated articles).
export const ARTICLES = []
