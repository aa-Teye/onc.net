import { SPECIAL_EVENTS, WEEKLY_SERVICES } from './events'

// Everything the site search (Ctrl+K / search icon) can find, apart from
// sermons, which come live from YouTube.
export const STATIC_INDEX = [
  // Pages
  { type: 'Page', icon: 'home', title: 'Home', to: '/', keywords: 'welcome overcomers nation church tesano accra ghana' },
  { type: 'Page', icon: 'event', title: 'Events & Calendar', to: '/about', keywords: 'events calendar convention conference programmes about' },
  { type: 'Page', icon: 'play_circle', title: 'Sermons', to: '/sermons', keywords: 'messages preaching teaching videos youtube watch' },
  { type: 'Page', icon: 'auto_stories', title: 'Daily Word — Verse of the Day', to: '/word', keywords: 'bible verse devotional scripture declaration daily word' },
  { type: 'Page', icon: 'diversity_3', title: 'Ministries', to: '/ministries', keywords: 'groups youth children men women join serve' },
  { type: 'Page', icon: 'volunteer_activism', title: 'Give', to: '/give', keywords: 'give tithe offering seed donate momo mobile money bank partnership' },
  { type: 'Page', icon: 'mail', title: 'Contact Us', to: '/contact', keywords: 'contact phone email location address map directions visit prayer counseling' },
  { type: 'Page', icon: 'live_tv', title: 'Watch Live', to: '/live', keywords: 'live stream online service watch now' },

  // Ministries
  { type: 'Ministry', icon: 'groups', title: 'The Haven (Youth)', to: '/ministries', keywords: 'youth young people teens friday' },
  { type: 'Ministry', icon: 'child_care', title: "ONC Children's Church", to: '/ministries', keywords: 'children kids sunday school' },
  { type: 'Ministry', icon: 'man', title: 'The Faithful Men', to: '/ministries', keywords: 'men fathers brothers' },
  { type: 'Ministry', icon: 'elderly', title: 'The Flourishing Group (55+)', to: '/ministries', keywords: 'seniors elderly older adults 55' },
  { type: 'Ministry', icon: 'woman', title: 'Covered Women Network', to: '/ministries', keywords: 'women ladies sisters retreat' },
  { type: 'Ministry', icon: 'school', title: 'ONBI — Bible Institute', to: '/contact', keywords: 'onbi bible school institute enrolment training study' },
  { type: 'Ministry', icon: 'travel_explore', title: 'Encounter Jesus Outreach', to: '/about', keywords: 'outreach evangelism missions community' },

  // Quick answers
  { type: 'Info', icon: 'schedule', title: 'Service times', to: '/about', keywords: 'service time sunday 8am tuesday 6:30pm friday when', subtitle: 'Sun 8:00 AM · Tue 6:30 PM · Fri (Youth) 5:55 PM' },
  { type: 'Info', icon: 'location_on', title: 'Where we are', href: 'https://www.google.com/maps/search/?api=1&query=Overcomers+Nation+Church+Naa+Atta+Street+Tesano+Accra+Ghana', keywords: 'location address directions map tesano naa atta street', subtitle: 'Naa Atta Street, Tesano, Accra' },
  { type: 'Info', icon: 'smartphone', title: 'MoMo giving number', to: '/give', keywords: 'momo mobile money merchant 204122 number pay', subtitle: 'MoMoPay 204122 · 059 632 2520' },
  { type: 'Info', icon: 'call', title: 'Call the church', href: 'tel:0546363957', keywords: 'phone call number telephone', subtitle: '054 636 3957' },
  { type: 'Info', icon: 'chat', title: 'Chat on WhatsApp', href: 'https://wa.me/233546363957', keywords: 'whatsapp chat message' },

  // Events
  ...SPECIAL_EVENTS.map(e => ({ type: 'Event', icon: e.icon, title: e.title, to: '/about#events', keywords: `${e.type} ${e.desc}` })),
  ...WEEKLY_SERVICES.map(s => ({ type: 'Service', icon: s.icon, title: s.title, to: '/about#events', keywords: `${s.type} ${s.desc}` })),
]

// Simple scoring: every word typed must appear; title matches rank higher.
export function searchItems(items, query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return []
  return items
    .map(it => {
      const title = it.title.toLowerCase()
      const hay = `${title} ${(it.keywords || '').toLowerCase()} ${(it.subtitle || '').toLowerCase()}`
      if (!words.every(w => hay.includes(w))) return null
      let score = 0
      for (const w of words) {
        if (title.startsWith(w)) score += 6
        else if (title.includes(w)) score += 3
        else score += 1
      }
      return { ...it, score }
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
}
