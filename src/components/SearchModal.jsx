import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { STATIC_INDEX, searchItems } from '../data/searchIndex'
import { useSermons } from '../hooks/useSermons'

const SUGGESTIONS = ['Service times', 'Give with MoMo', 'Youth', 'This Same Jesus', 'Verse of the day', 'Directions']

export default function SearchModal({ open, onClose }) {
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const { videos } = useSermons()

  const index = useMemo(() => [
    ...STATIC_INDEX,
    ...videos.map(v => ({
      type: 'Sermon', icon: 'play_circle', title: v.title, to: `/sermons?v=${v.id}`,
      keywords: `${v.description} ${v.topics.join(' ')} sermon message`, thumb: v.thumb,
    })),
  ], [videos])

  const results = useMemo(() => searchItems(index, q).slice(0, 12), [index, q])

  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => inputRef.current?.focus(), 30)
    document.body.style.overflow = 'hidden'
    return () => { clearTimeout(t); document.body.style.overflow = '' }
  }, [open])

  function go(item) {
    onClose()
    setQ('')
    if (item.href) {
      if (item.href.startsWith('http')) window.open(item.href, '_blank', 'noopener')
      else window.location.assign(item.href)
    } else {
      navigate(item.to)
      if (item.to.includes('#')) setTimeout(() => document.getElementById(item.to.split('#')[1])?.scrollIntoView({ behavior: 'smooth' }), 400)
    }
  }

  function onKey(e) {
    if (e.key === 'Escape') onClose()
    else if (e.key === 'ArrowDown') { e.preventDefault(); setActive(a => Math.min(a + 1, results.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(a => Math.max(a - 1, 0)) }
    else if (e.key === 'Enter' && results[active]) go(results[active])
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[1100] flex items-start justify-center px-3 pt-[10vh]"
      style={{ background: 'rgba(0,10,35,0.7)', backdropFilter: 'blur(10px)' }}
      onClick={e => e.target === e.currentTarget && onClose()} role="dialog" aria-modal="true" aria-label="Search the website">
      <div className="w-full max-w-2xl bg-surface rounded-2xl shadow-2xl overflow-hidden sheet-up" onKeyDown={onKey}>
        <div className="flex items-center gap-3 px-5 border-b border-outline-variant">
          <span className="material-symbols-outlined text-secondary">search</span>
          <input
            ref={inputRef}
            value={q}
            onChange={e => { setQ(e.target.value); setActive(0) }}
            placeholder="Search sermons, events, ministries, giving…"
            className="flex-1 py-5 bg-transparent outline-none text-base text-on-surface"
            aria-label="Search"
          />
          <kbd className="hidden sm:block text-[11px] font-bold text-on-surface-variant border border-outline-variant rounded px-1.5 py-0.5">ESC</kbd>
          <button onClick={onClose} className="sm:hidden text-on-surface-variant" aria-label="Close search">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto">
          {!q.trim() ? (
            <div className="p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-3">Try searching</p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map(s => (
                  <button key={s} onClick={() => setQ(s.replace('Give with ', ''))}
                    className="px-3 py-1.5 rounded-full bg-surface-container text-sm font-bold text-primary hover:bg-secondary/15 transition-colors">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="p-10 text-center text-on-surface-variant">
              <span className="material-symbols-outlined text-4xl text-outline block mb-2">search_off</span>
              Nothing found for “{q}”.
            </div>
          ) : (
            <ul className="py-2">
              {results.map((r, i) => (
                <li key={`${r.type}-${r.title}-${i}`}>
                  <button
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(r)}
                    className={`w-full flex items-center gap-4 px-5 py-3 text-left transition-colors ${i === active ? 'bg-secondary/10' : ''}`}
                  >
                    {r.thumb ? (
                      <img src={r.thumb} alt="" className="w-16 h-10 rounded object-cover shrink-0" loading="lazy" />
                    ) : (
                      <span className="w-10 h-10 shrink-0 rounded-xl bg-primary text-secondary-fixed flex items-center justify-center">
                        <span className="material-symbols-outlined text-[20px]">{r.icon}</span>
                      </span>
                    )}
                    <span className="flex-1 min-w-0">
                      <span className="block font-bold text-primary truncate">{r.title}</span>
                      {r.subtitle && <span className="block text-xs text-on-surface-variant truncate">{r.subtitle}</span>}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-secondary shrink-0">{r.type}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="hidden sm:flex items-center gap-4 px-5 py-2.5 border-t border-outline-variant text-[11px] text-on-surface-variant font-bold">
          <span>↑↓ to move</span><span>↵ to open</span><span className="ml-auto">Ctrl / ⌘ + K to search anytime</span>
        </div>
      </div>
    </div>
  )
}
