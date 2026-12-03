// Sends website form submissions to the church.
//
// • With a Web3Forms key (free — get one at https://web3forms.com using the church
//   email, then add VITE_WEB3FORMS_KEY in Vercel → Settings → Environment Variables)
//   messages are emailed to the church inbox.
// • Without a key, the message opens in WhatsApp, already written, ready to send
//   to the church line — so nothing is ever lost.

const KEY = import.meta.env.VITE_WEB3FORMS_KEY
export const CHURCH_WHATSAPP = '233546363957'

export async function sendForm(subject, fields) {
  if (KEY) {
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: KEY, subject: `[Website] ${subject}`, from_name: 'overcomersnation.org', ...fields }),
      })
      const json = await r.json()
      if (json.success) return 'sent'
    } catch { /* fall through to WhatsApp */ }
  }

  const lines = Object.entries(fields)
    .filter(([, v]) => v)
    .map(([k, v]) => `*${k[0].toUpperCase() + k.slice(1)}:* ${v}`)
  const text = `🙏 ${subject} (from the website)\n\n${lines.join('\n')}`
  window.open(`https://wa.me/${CHURCH_WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  return 'whatsapp'
}
