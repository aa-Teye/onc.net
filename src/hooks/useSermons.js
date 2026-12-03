import { useEffect, useState } from 'react'
import { SERMONS_FALLBACK } from '../data/sermonsFallback'

// Topic tags worked out from each video's title/description
const TOPICS = [
  { name: 'Jesus', re: /jesus|christ|sovereign/i },
  { name: 'Faith', re: /faith|miracul|believ/i },
  { name: 'Church', re: /church|pastor|gossip|grow/i },
  { name: 'Prayer', re: /pray|prophetic push/i },
  { name: 'Love & Life', re: /love|neighbou?r|fruitful|useful|life/i },
  { name: 'PEC 2026', re: /pec|convocation/i },
]

const cleanTitle = t =>
  t.replace(/\s*\|\s*OVERCOMERS NATION CHURCH\s*$/i, '').replace(/\s+/g, ' ').trim()

export function enrich(v) {
  const text = `${v.title} ${v.description}`
  return {
    ...v,
    title: cleanTitle(v.title),
    topics: TOPICS.filter(t => t.re.test(text)).map(t => t.name),
    thumb: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
    url: `https://www.youtube.com/watch?v=${v.id}`,
  }
}

export const SERMON_TOPICS = TOPICS.map(t => t.name)

let cache = null // shared between components so we only fetch once per visit

export function useSermons() {
  const [state, setState] = useState(
    () => cache || { videos: SERMONS_FALLBACK.map(enrich), live: false, loading: true }
  )

  useEffect(() => {
    if (cache) return
    let cancelled = false
    fetch('/api/sermons')
      .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(data => {
        if (!data.videos?.length) throw new Error('empty')
        cache = { videos: data.videos.map(enrich), live: true, loading: false }
        if (!cancelled) setState(cache)
      })
      .catch(() => {
        if (!cancelled) setState(s => ({ ...s, loading: false }))
      })
    return () => { cancelled = true }
  }, [])

  return state
}

export function timeAgo(iso) {
  const days = Math.floor((Date.now() - new Date(iso)) / 86400000)
  if (days < 1) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days} days ago`
  if (days < 30) return `${Math.floor(days / 7)} week${days < 14 ? '' : 's'} ago`
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}
