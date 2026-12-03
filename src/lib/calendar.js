import { CHURCH_ADDRESS, SPECIAL_EVENTS, WEEKLY_SERVICES } from '../data/events'

// Ghana is GMT all year, so times written as 'YYYY-MM-DDTHH:MM' are UTC.
export const parseGh = s => (s ? new Date(`${s}:00Z`) : null)

export function nextOccurrence(svc, from = new Date()) {
  const d = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate(), svc.hour, svc.minute))
  let diff = (svc.day - d.getUTCDay() + 7) % 7
  const end = new Date(d.getTime() + svc.durationMin * 60000)
  if (diff === 0 && end <= from) diff = 7
  d.setUTCDate(d.getUTCDate() + diff)
  return d
}

export function getEvents(now = new Date()) {
  const special = SPECIAL_EVENTS.map(e => {
    const start = parseGh(e.start)
    const end = parseGh(e.end) || (start ? new Date(start.getTime() + 3 * 3600000) : null)
    return { ...e, startDate: start, endDate: end, recurring: false }
  })
  const weekly = WEEKLY_SERVICES.map(s => {
    const start = nextOccurrence(s, now)
    return { ...s, startDate: start, endDate: new Date(start.getTime() + s.durationMin * 60000), recurring: true }
  }).sort((a, b) => a.startDate - b.startDate)

  return {
    upcoming: special.filter(e => e.endDate && e.endDate > now).sort((a, b) => a.startDate - b.startDate),
    tba: special.filter(e => !e.startDate),
    past: special.filter(e => e.endDate && e.endDate <= now).sort((a, b) => b.startDate - a.startDate),
    weekly,
  }
}

// Is a service running right now? (used for the "We're live" banner)
export function currentService(now = new Date()) {
  return getEvents(now).weekly.find(s => s.startDate <= now && now < s.endDate) || null
}

const stamp = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

export function googleCalendarUrl(ev) {
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: ev.title,
    dates: `${stamp(ev.startDate)}/${stamp(ev.endDate)}`,
    details: `${ev.desc}\n\nhttps://overcomersnation.org`,
    location: CHURCH_ADDRESS,
  })
  if (ev.recurring) p.set('recur', 'RRULE:FREQ=WEEKLY')
  return `https://calendar.google.com/calendar/render?${p}`
}

export function downloadIcs(ev) {
  const esc = s => s.replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n')
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Overcomers Nation Church//EN', 'BEGIN:VEVENT',
    `UID:${ev.id}-${stamp(ev.startDate)}@overcomersnation.org`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(ev.startDate)}`,
    `DTEND:${stamp(ev.endDate)}`,
    ev.recurring ? 'RRULE:FREQ=WEEKLY' : null,
    `SUMMARY:${esc(ev.title)}`,
    `DESCRIPTION:${esc(ev.desc)}`,
    `LOCATION:${esc(CHURCH_ADDRESS)}`,
    'BEGIN:VALARM', 'TRIGGER:-PT1H', 'ACTION:DISPLAY', `DESCRIPTION:${esc(ev.title)}`, 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR',
  ].filter(Boolean).join('\r\n')
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: `${ev.id}.ics` })
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export const fmtDate = (d, opts = {}) =>
  d.toLocaleDateString('en-GB', { timeZone: 'Africa/Accra', weekday: 'short', day: 'numeric', month: 'short', ...opts })
export const fmtTime = d =>
  d.toLocaleTimeString('en-GB', { timeZone: 'Africa/Accra', hour: 'numeric', minute: '2-digit', hour12: true })
