// Vercel serverless function: returns the latest videos from the
// Rev. Dr. Ebenezer Okronipa - EOM YouTube channel as JSON.
// YouTube's RSS feed can't be read from the browser (CORS), so we read it here.

const CHANNEL_ID = 'UCkY42o162qlmTwiP7HEKhrA'
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`

const decode = (s = '') =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))

const pick = (block, re) => decode((block.match(re) || [])[1] || '').trim()

export function parseFeed(xml) {
  return xml
    .split('<entry>')
    .slice(1)
    .map(entry => ({
      id: pick(entry, /<yt:videoId>([^<]+)<\/yt:videoId>/),
      title: pick(entry, /<title>([^<]*)<\/title>/),
      published: pick(entry, /<published>([^<]+)<\/published>/),
      description: pick(entry, /<media:description>([\s\S]*?)<\/media:description>/).slice(0, 400),
      views: Number(pick(entry, /views="(\d+)"/)) || 0,
    }))
    .filter(v => v.id)
}

export default async function handler(req, res) {
  try {
    const r = await fetch(FEED_URL, { headers: { 'User-Agent': 'overcomersnation.org' } })
    if (!r.ok) throw new Error(`YouTube feed returned ${r.status}`)
    const videos = parseFeed(await r.text())
    // Cache at Vercel's edge for 30 min, serve stale for a day while refreshing
    res.setHeader('Cache-Control', 's-maxage=1800, stale-while-revalidate=86400')
    res.status(200).json({ channelId: CHANNEL_ID, updated: new Date().toISOString(), videos })
  } catch (err) {
    res.setHeader('Cache-Control', 's-maxage=60')
    res.status(502).json({ error: err.message, videos: [] })
  }
}
