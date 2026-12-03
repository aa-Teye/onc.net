import { useState } from 'react'

// Uses the phone's native share sheet when available, otherwise WhatsApp.
export default function ShareButton({ title, url, text, compact = false, dark = false }) {
  const [copied, setCopied] = useState(false)
  const shareUrl = url || window.location.href
  const message = text || title

  async function share(e) {
    e.stopPropagation()
    if (navigator.share) {
      try { await navigator.share({ title, text: message, url: shareUrl }); return } catch { /* cancelled */ }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${message}\n${shareUrl}`)}`, '_blank', 'noopener')
  }

  async function copy(e) {
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch { /* ignore */ }
  }

  const base = dark
    ? 'bg-white/10 hover:bg-white/20 text-white'
    : 'bg-surface-container hover:bg-secondary/15 text-primary'

  if (compact) {
    return (
      <button onClick={share} aria-label={`Share ${title}`}
        className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${base}`}>
        <span className="material-symbols-outlined text-[18px]">share</span>
      </button>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <button onClick={share}
        className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold text-white transition-transform active:scale-95"
        style={{ background: '#25D366' }}>
        <span className="material-symbols-outlined text-[18px]">share</span> Share
      </button>
      <button onClick={copy} className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-colors ${base}`}>
        <span className="material-symbols-outlined text-[18px]">{copied ? 'check' : 'link'}</span>
        {copied ? 'Copied' : 'Copy link'}
      </button>
    </div>
  )
}
