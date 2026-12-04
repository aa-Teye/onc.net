import { useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import ShareButton from '../components/ShareButton'
import { verseFor } from '../data/verses'
import { useSermons, timeAgo } from '../hooks/useSermons'
import { VideoLightbox } from '../components/sermons/SermonGrid'

const DAY = 86400000

export default function DailyWord() {
  const [today] = useState(() => new Date())
  const [offset, setOffset] = useState(0) // 0 = today, 1 = yesterday …
  const [playing, setPlaying] = useState(null)
  const date = new Date(today.getTime() - offset * DAY)
  const v = verseFor(date)
  const { videos } = useSermons()
  const latest = videos[0]

  const shareText = `📖 Daily Word — ${date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}\n“${v.text}” — ${v.ref} (KJV)\n\n🔥 Declare: ${v.declare}\n\nOvercomers Nation Church`

  return (
    <Layout>
      {/* Hero verse */}
      <section className="relative min-h-[80vh] flex items-center justify-center px-4 sm:px-8 pt-28 pb-20 overflow-hidden aurora" style={{ background: '#00113a' }}>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="text-secondary-fixed text-xs font-bold uppercase tracking-[0.35em]">Daily Word</span>

          {/* Day picker */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <button onClick={() => setOffset(o => Math.min(o + 1, 30))} aria-label="Previous day"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <span className="text-white font-bold text-sm sm:text-base sm:min-w-[260px]">
              {offset === 0 ? 'Today · ' : offset === 1 ? 'Yesterday · ' : ''}
              {date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
            </span>
            <button onClick={() => setOffset(o => Math.max(o - 1, 0))} disabled={offset === 0} aria-label="Next day"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center disabled:opacity-30">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>

          <blockquote key={offset} className="mt-10 text-white text-[26px] sm:text-[42px] font-black leading-tight text-balance fade-in-up" style={{ letterSpacing: '-0.02em' }}>
            <span className="gold-text">“</span>{v.text}<span className="gold-text">”</span>
          </blockquote>
          <p className="mt-6 text-secondary-fixed font-black tracking-widest uppercase">{v.ref} <span className="text-white/40">(KJV)</span></p>

          <div key={`d${offset}`} className="mt-10 mx-auto max-w-2xl rounded-2xl p-6 fade-in-up" style={{ background: 'rgba(255,224,136,0.08)', border: '1px solid rgba(255,224,136,0.25)' }}>
            <p className="text-secondary-fixed text-xs font-bold uppercase tracking-[0.25em] mb-2">Declare it today</p>
            <p className="text-white text-xl sm:text-2xl font-extrabold">{v.declare}</p>
          </div>

          <div className="mt-10 flex justify-center">
            <ShareButton title={`Daily Word — ${v.ref}`} text={shareText} url="https://overcomersnation.org/word" dark />
          </div>
        </div>
      </section>

      {/* Reflect */}
      <section className="py-[90px] px-4 sm:px-8">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
          {[
            { icon: 'menu_book', t: 'Read', d: `Read ${v.ref} slowly three times. Underline the word that stands out to you.` },
            { icon: 'self_improvement', t: 'Reflect', d: 'Ask: what is God saying to me through this verse, and what one thing will I do about it today?' },
            { icon: 'record_voice_over', t: 'Declare', d: 'Speak today’s declaration out loud morning, noon and night. Faith comes by hearing.' },
          ].map(c => (
            <div key={c.t} className="tilt-card rounded-2xl p-8 bg-surface-container-lowest border border-outline-variant/40 shadow-sm">
              <span className="material-symbols-outlined text-secondary text-4xl">{c.icon}</span>
              <h3 className="text-primary text-xl font-extrabold mt-4 mb-2">{c.t}</h3>
              <p className="text-on-surface-variant leading-relaxed">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Latest message */}
      {latest && (
        <section className="pb-[100px] px-4 sm:px-8">
          <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden grid md:grid-cols-2 bg-primary">
            <button onClick={() => setPlaying(latest)} className="relative aspect-video md:aspect-auto group" aria-label={`Play ${latest.title}`}>
              <img src={latest.thumb} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/30" />
              <span className="absolute inset-0 m-auto w-16 h-16 rounded-full flex items-center justify-center pulse-ring" style={{ background: 'linear-gradient(135deg,#735c00,#ffe088)' }}>
                <span className="material-symbols-outlined text-primary text-3xl ml-1">play_arrow</span>
              </span>
            </button>
            <div className="p-8 sm:p-10">
              <span className="text-secondary-fixed text-xs font-bold uppercase tracking-[0.25em]">Go deeper · Latest message</span>
              <h3 className="text-white text-2xl font-extrabold mt-3 leading-tight">{latest.title}</h3>
              <p className="text-white/60 text-sm mt-2">Rev. Dr. Ebenezer Okronipa · {timeAgo(latest.published)}</p>
              <Link to="/sermons" className="inline-flex items-center gap-1 mt-6 text-secondary-fixed font-bold text-sm">
                All messages <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {playing && <VideoLightbox video={playing} onClose={() => setPlaying(null)} />}
    </Layout>
  )
}
