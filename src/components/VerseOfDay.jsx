import { useState } from 'react'
import { Link } from 'react-router-dom'
import { verseFor } from '../data/verses'
import ShareButton from './ShareButton'

export default function VerseOfDay() {
  const [today] = useState(() => new Date())
  const v = verseFor(today)

  return (
    <section className="relative py-16 sm:py-20 px-4 sm:px-8 overflow-hidden aurora" style={{ background: '#00113a' }}>
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <span className="inline-flex items-center gap-2 text-secondary-fixed text-xs font-bold uppercase tracking-[0.3em]">
          <span className="material-symbols-outlined text-[18px]">auto_stories</span>
          Verse of the Day · {today.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
        </span>
        <blockquote className="mt-6 text-white text-[22px] sm:text-[32px] font-extrabold leading-snug text-balance" style={{ letterSpacing: '-0.01em' }}>
          <span className="gold-text">“</span>{v.text}<span className="gold-text">”</span>
        </blockquote>
        <p className="mt-4 text-secondary-fixed font-black tracking-widest uppercase text-sm">{v.ref} <span className="text-white/40 font-bold">(KJV)</span></p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <ShareButton
            title={`Verse of the Day — ${v.ref}`}
            text={`📖 Verse of the Day\n“${v.text}” — ${v.ref}\n\nDeclare: ${v.declare}`}
            url="https://overcomersnation.org/word"
            dark
          />
          <Link to="/word" className="px-5 py-2 rounded-full text-sm font-bold text-primary bg-secondary-fixed hover:brightness-105 transition flex items-center gap-1 magnetic">
            Today’s Daily Word <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
