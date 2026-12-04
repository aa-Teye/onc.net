// ── EVENTS ──────────────────────────────────────────────────────────
// To add a date: set start (and end for multi-day events) as 'YYYY-MM-DDTHH:MM'
// in Ghana time (GMT). Events without a start date show "Date TBA".
// Dated events move to "Past" automatically once they end.

export const SPECIAL_EVENTS = [
  {
    id: 'faith-convention',
    title: 'Faith Convention',
    type: 'Annual Convention',
    icon: 'auto_awesome',
    start: null,
    end: null,
    desc: 'Our flagship annual convention — a gathering of believers from across the nation and beyond to press into faith, receive the Word and experience the miraculous power of God.',
  },
  {
    id: 'pec-2026',
    title: "PEC 2026 — Prophetic Eagles' Convocation",
    type: 'Convocation · This Same Jesus',
    icon: 'groups',
    start: '2026-11-23T18:00',
    end: '2026-11-27T22:00',
    desc: 'Five glorious days under the theme THIS SAME JESUS — prophetic ministry, worship and encounters with Rev. Dr. Ebenezer Okronipa. Catch up on every session on the Sermons page.',
  },
  {
    id: 'exodus-night',
    title: 'Exodus Night',
    type: 'Special Night Service',
    icon: 'nightlight',
    start: null,
    end: null,
    desc: "A powerful night of deliverance, breakthrough and supernatural exodus — where God's people are set free from every bondage and walk into their promised inheritance.",
  },
  {
    id: 'finance-convention',
    title: 'Finance Convention',
    type: 'Kingdom Finance',
    icon: 'payments',
    start: null,
    end: null,
    desc: 'A Kingdom-focused convention on biblical prosperity, stewardship and financial dominion — equipping believers to excel in every area of economic life.',
  },
  {
    id: 'apostolic-visitation',
    title: 'Apostolic Visitation',
    type: 'Apostolic Meeting',
    icon: 'church',
    start: null,
    end: null,
    desc: 'A divine appointment of apostolic ministry — impartation, correction, commissioning and the release of apostolic grace upon the church and its members.',
  },
  {
    id: 'fathers-honour',
    title: 'Fathers Honour',
    type: 'Special Celebration',
    icon: 'favorite',
    start: null,
    end: null,
    desc: 'A special service dedicated to honouring fathers — celebrating godly fatherhood, family legacy and the spirit of sonship within the Overcomers Nation family.',
  },
]

// day: 0 = Sunday … 6 = Saturday. Times are Ghana time (GMT).
export const WEEKLY_SERVICES = [
  { id: 'sunday', title: 'Sunday Worship Service', type: 'Every Sunday', icon: 'church', day: 0, hour: 8, minute: 0, durationMin: 240, desc: 'Celebration service with worship, the Word and the miraculous. Children’s Church runs alongside.' },
  { id: 'tuesday', title: 'Tuesday Church — Teaching & Miracle Service', type: 'Every Tuesday', icon: 'menu_book', day: 2, hour: 18, minute: 30, durationMin: 150, desc: 'Midweek teaching and miracle service to keep you built up through the week.' },
  { id: 'haven', title: 'The Haven Youth', type: 'Every Friday', icon: 'diversity_3', day: 5, hour: 17, minute: 55, durationMin: 120, desc: 'Youth worship, fellowship and the Word for young overcomers.' },
]

export const CHURCH_ADDRESS = 'Overcomers Nation Church, Naa Atta Street, Tesano, Accra, Ghana'
