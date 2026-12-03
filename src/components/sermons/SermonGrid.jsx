import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useSermons, timeAgo, SERMON_TOPICS } from '../../hooks/useSermons'
import { YT_CHANNEL_URL } from '../../data/sermonsFallback'
import ShareButton from '../ShareButton'

export function VideoLightbox({ video, onClose }) {
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4 fade-in-up"
      style={{ background: 'rgba(0,10,35,0.92)', backdropFilter: 'blur(10px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
    >
      <div className="w-full max-w-5xl">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-white font-bold text-base md:text-xl leading-snug">{video.title}</h3>
          <button onClick={onClose} aria-label="Close video"
            className="w-10 h-10 shrink-0 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <div className="aspect-video rounded-xl overflow-hidden bg-black shadow-2xl">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`}
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
            title={video.title}
          />
        </div>
        <div className="flex flex-wrap items-center gap-3 mt-4">
          <ShareButton title={video.title} url={video.url} dark />
          <a href={video.url} target="_blank" rel="noopener noreferrer"
            className="text-white/70 hover:text-white text-sm font-bold flex items-center gap-1">
            <span className="material-symbols-outlined text-[18px]">open_in_new</span> Open on YouTube
          </a>
        </div>
      </div>
    </div>
  )
}

function SermonCard({ s, onPlay, isNew }) {
  return (
    <article className="group tilt-card">
      <button
        onClick={() => onPlay(s)}
        className="relative block w-full aspect-video overflow-hidden rounded-xl mb-4 bg-primary text-left"
        aria-label={`Play ${s.title}`}
      >
        <img
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          alt=""
          loading="lazy"
          src={s.thumb}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full flex items-center justify-center shadow-xl scale-90 opacity-90 group-hover:scale-110 group-hover:opacity-100 transition-all duration-300"
            style={{ background: 'linear-gradient(135deg, #735c00, #ffe088)', boxShadow: '0 0 30px rgba(255,224,136,0.5)' }}>
            <span className="material-symbols-outlined text-primary text-[32px] ml-1">play_arrow</span>
          </div>
        </div>
        {isNew && (
          <span className="absolute top-3 left-3 bg-secondary text-on-primary px-2 py-0.5 rounded text-[10px] font-bold uppercase">
            New
          </span>
        )}
        <span className="absolute bottom-3 right-3 text-white/90 text-[11px] font-bold bg-black/50 px-2 py-0.5 rounded">
          {s.views.toLocaleString()} views
        </span>
      </button>

      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap gap-1.5">
          {s.topics.slice(0, 2).map(t => (
            <span key={t} className="bg-secondary/10 text-secondary px-2 py-0.5 rounded-full text-[10px] font-bold uppercase">{t}</span>
          ))}
        </div>
        <h4
          className="text-[18px] sm:text-[20px] font-bold group-hover:text-secondary transition-colors leading-tight cursor-pointer"
          onClick={() => onPlay(s)}
        >
          {s.title}
        </h4>
        <div className="flex items-center justify-between gap-3">
          <span className="text-outline text-xs font-bold uppercase">{timeAgo(s.published)}</span>
          <ShareButton title={s.title} url={s.url} compact />
        </div>
      </div>
    </article>
  )
}

export default function SermonGrid() {
  const { videos, live } = useSermons()
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const [topic, setTopic] = useState('All')
  const [shown, setShown] = useState(6)
  const [playing, setPlaying] = useState(null)

  const [now] = useState(() => Date.now())
  // A link like /sermons?v=VIDEO_ID (used by site search) opens that video straight away
  const linked = params.get('v') ? videos.find(x => x.id === params.get('v')) : null
  const current = playing || linked

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return videos.filter(v =>
      (topic === 'All' || v.topics.includes(topic)) &&
      (!q || `${v.title} ${v.description}`.toLowerCase().includes(q))
    )
  }, [videos, query, topic])

  const weekAgo = now - 7 * 86400000

  function close() {
    setPlaying(null)
    if (params.get('v')) { params.delete('v'); setParams(params, { replace: true }) }
  }

  return (
    <section id="archive" className="w-full py-[100px]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-8">
        <div className="flex justify-between items-end mb-8 gap-4 flex-wrap">
          <div>
            <span className="text-secondary text-sm font-bold uppercase tracking-widest flex items-center gap-2">
              {live && <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />}
              {live ? 'Updated automatically from YouTube' : 'Recent Archives'}
            </span>
            <h3 className="text-[36px] md:text-[48px] font-extrabold text-primary leading-tight" style={{ letterSpacing: '-0.02em' }}>
              Latest Messages
            </h3>
          </div>
          <a href={YT_CHANNEL_URL} target="_blank" rel="noopener noreferrer"
            className="text-primary text-sm font-bold flex items-center gap-1 hover:text-secondary transition-colors">
            VIEW ALL ON YOUTUBE <span className="material-symbols-outlined">arrow_forward</span>
          </a>
        </div>

        {/* Search + topic filters */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 mb-10">
          <div className="relative w-full md:w-80 shrink-0">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
            <input
              value={query}
              onChange={e => { setQuery(e.target.value); setShown(6) }}
              className="w-full pl-10 pr-4 py-3 bg-surface-container-lowest border border-outline-variant focus:border-secondary rounded-xl text-base outline-none transition-colors"
              placeholder="Search messages…"
              type="search"
              aria-label="Search messages"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {['All', ...SERMON_TOPICS].map(t => (
              <button key={t} onClick={() => { setTopic(t); setShown(6) }}
                className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                  topic === t ? 'bg-primary text-on-primary shadow-lg' : 'bg-surface-container text-on-surface-variant hover:bg-surface-variant'
                }`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 text-on-surface-variant">
            <span className="material-symbols-outlined text-5xl text-outline block mb-3">search_off</span>
            No messages match “{query}”. Try another word.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {filtered.slice(0, shown).map(s => (
              <SermonCard key={s.id} s={s} onPlay={setPlaying} isNew={new Date(s.published) > weekAgo} />
            ))}
          </div>
        )}

        {shown < filtered.length && (
          <div className="text-center mt-14">
            <button onClick={() => setShown(n => n + 6)}
              className="btn-shimmer text-primary px-10 py-4 rounded-xl text-sm font-extrabold uppercase tracking-widest active:scale-95 transition-transform">
              Load more messages
            </button>
          </div>
        )}
      </div>

      {current && <VideoLightbox video={current} onClose={close} />}
    </section>
  )
}
