import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { getEvents, googleCalendarUrl, downloadIcs, fmtDate, fmtTime } from '../../lib/calendar'

function useNow(ms = 1000) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), ms)
    return () => clearInterval(t)
  }, [ms])
  return now
}

function CalendarButtons({ ev, dark }) {
  const cls = dark
    ? 'bg-white/10 hover:bg-white/20 text-white'
    : 'bg-surface-container hover:bg-secondary/15 text-primary'
  return (
    <div className="flex flex-wrap gap-2">
      <a href={googleCalendarUrl(ev)} target="_blank" rel="noopener noreferrer"
        className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-colors ${cls}`}>
        <span className="material-symbols-outlined text-[16px]">event</span> Google Calendar
      </a>
      <button onClick={() => downloadIcs(ev)}
        className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-colors ${cls}`}>
        <span className="material-symbols-outlined text-[16px]">download</span> Apple / Outlook
      </button>
    </div>
  )
}

function Countdown({ to, now }) {
  const ms = Math.max(0, to - now)
  const parts = [
    ['Days', Math.floor(ms / 86400000)],
    ['Hrs', Math.floor(ms / 3600000) % 24],
    ['Min', Math.floor(ms / 60000) % 60],
    ['Sec', Math.floor(ms / 1000) % 60],
  ]
  return (
    <div className="flex gap-2 sm:gap-3">
      {parts.map(([l, v]) => (
        <div key={l} className="flex flex-col items-center justify-center w-16 sm:w-20 h-16 sm:h-20 rounded-xl"
          style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,224,136,0.25)' }}>
          <span className="text-white text-2xl sm:text-3xl font-black tabular-nums">{String(v).padStart(2, '0')}</span>
          <span className="text-secondary-fixed text-[10px] font-bold uppercase tracking-widest">{l}</span>
        </div>
      ))}
    </div>
  )
}

function DateBadge({ d }) {
  return (
    <div className="flex flex-col items-center justify-center w-14 h-14 rounded-xl flex-shrink-0" style={{ background: '#00113a' }}>
      <span className="text-secondary-fixed text-[10px] font-black uppercase tracking-widest">
        {d ? d.toLocaleDateString('en-GB', { month: 'short', timeZone: 'Africa/Accra' }) : 'TBA'}
      </span>
      <span className="text-white text-[22px] font-black leading-none">
        {d ? d.toLocaleDateString('en-GB', { day: 'numeric', timeZone: 'Africa/Accra' }) : '—'}
      </span>
    </div>
  )
}

function EventCard({ ev, past }) {
  return (
    <div className={`group tilt-card bg-surface rounded-xl p-6 border border-outline-variant/30 hover:border-secondary/50 hover:shadow-xl transition-all duration-300 flex flex-col ${past ? 'opacity-80' : ''}`}>
      <div className="flex items-start justify-between mb-5 gap-3">
        <DateBadge d={ev.startDate} />
        <span className="text-[10px] font-bold uppercase tracking-wide text-secondary bg-secondary/10 px-2 py-1 rounded-full text-right leading-snug">
          {ev.type}
        </span>
      </div>
      <h4 className="text-[18px] font-extrabold text-primary mb-2 group-hover:text-secondary transition-colors leading-tight">
        {ev.title}
      </h4>
      {ev.startDate ? (
        <p className="text-xs font-bold text-on-surface-variant mb-3 flex items-center gap-1">
          <span className="material-symbols-outlined text-[16px] text-secondary">schedule</span>
          {fmtDate(ev.startDate)}{ev.endDate && fmtDate(ev.endDate) !== fmtDate(ev.startDate) ? ` – ${fmtDate(ev.endDate)}` : ''} · {fmtTime(ev.startDate)}
        </p>
      ) : (
        <p className="text-xs font-bold text-on-surface-variant mb-3">Date to be announced</p>
      )}
      <p className="text-sm text-on-surface-variant leading-relaxed mb-5 flex-1">{ev.desc}</p>
      {past ? (
        <Link to="/sermons" className="text-sm font-bold text-secondary flex items-center gap-1">
          Watch the sessions <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </Link>
      ) : ev.startDate ? (
        <CalendarButtons ev={ev} />
      ) : (
        <a href={`https://wa.me/233546363957?text=${encodeURIComponent(`Hello! Please let me know when ${ev.title} is happening.`)}`}
          target="_blank" rel="noopener noreferrer"
          className="text-sm font-bold text-secondary flex items-center gap-1">
          <span className="material-symbols-outlined text-[18px]">notifications_active</span> Notify me on WhatsApp
        </a>
      )}
    </div>
  )
}

export default function EventsSection() {
  const now = useNow(1000)
  const [tab, setTab] = useState('upcoming')
  // Recompute the list once a minute — the countdown ticks every second
  const minute = Math.floor(now.getTime() / 60000)
  const { upcoming, tba, past, weekly } = useMemo(() => getEvents(new Date(minute * 60000)), [minute])

  const next = upcoming[0] || weekly[0]
  const tabs = [
    { id: 'upcoming', label: 'Special Events', count: upcoming.length + tba.length },
    { id: 'weekly', label: 'Weekly Services', count: weekly.length },
    { id: 'past', label: 'Past', count: past.length },
  ]
  const list = tab === 'upcoming' ? [...upcoming, ...tba] : tab === 'weekly' ? weekly : past

  return (
    <section id="events" className="py-[100px] px-4 sm:px-8 bg-surface-container-low">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center mb-12">
          <span className="text-secondary text-xs font-bold uppercase tracking-[0.3em]">Mark Your Calendar</span>
          <h2 className="text-[26px] sm:text-[40px] md:text-[52px] font-extrabold text-primary mt-3 leading-tight" style={{ letterSpacing: '-0.02em' }}>
            Upcoming Events
          </h2>
          <p className="text-on-surface-variant mt-4 max-w-xl mx-auto text-base leading-relaxed">
            From conferences to special services — there is always something happening at Overcomers Nation.
          </p>
        </div>

        {/* Next up — big countdown card */}
        {next && (
          <div className="relative overflow-hidden rounded-3xl p-6 sm:p-10 mb-12 grid md:grid-cols-[1fr_auto] gap-8 items-center aurora"
            style={{ background: '#00113a' }}>
            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 text-secondary-fixed text-xs font-bold uppercase tracking-[0.25em]">
                <span className="w-2 h-2 rounded-full bg-secondary-fixed animate-pulse" /> Next up
              </span>
              <h3 className="text-white text-2xl sm:text-4xl font-black mt-3 leading-tight">{next.title}</h3>
              <p className="text-white/70 mt-2 font-bold">
                {fmtDate(next.startDate, { weekday: 'long', month: 'long' })} · {fmtTime(next.startDate)} · Tesano, Accra
              </p>
              <div className="mt-6"><CalendarButtons ev={next} dark /></div>
            </div>
            <div className="relative z-10"><Countdown to={next.startDate} now={now} /></div>
          </div>
        )}

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1 rounded-full bg-surface-container gap-1 overflow-x-auto max-w-full">
            {tabs.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`px-4 sm:px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${tab === t.id ? 'bg-primary text-on-primary shadow-lg' : 'text-on-surface-variant hover:text-primary'}`}>
                {t.label} <span className="opacity-60">({t.count})</span>
              </button>
            ))}
          </div>
        </div>

        <div key={tab} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 fade-in-up">
          {list.length ? list.map(ev => <EventCard key={ev.id} ev={ev} past={tab === 'past'} />) : (
            <p className="col-span-full text-center text-on-surface-variant py-10">Nothing here yet — check back soon.</p>
          )}
        </div>
      </div>
    </section>
  )
}
