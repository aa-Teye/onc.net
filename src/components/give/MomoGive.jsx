import { useEffect, useState } from 'react'

// ── Church MoMo details ─────────────────────────────────────────────
const MOMO = {
  merchantId: '204122', // MTN MoMoPay merchant ID
  name: 'Overcomers Nation Church',
  numbers: ['0596322520', '0546363957'],
  whatsapp: '233546363957',
}

const NETWORKS = [
  {
    id: 'mtn',
    name: 'MTN MoMo',
    code: '*170#',
    color: '#ffcc00',
    text: '#00113a',
    copy: MOMO.merchantId,
    copyLabel: 'MoMoPay Merchant ID',
    steps: [
      'Dial *170# (we open it for you)',
      'Choose “MoMoPay & Pay Bill”, then “MoMoPay”',
      `Paste or type Merchant ID ${MOMO.merchantId}`,
      'Enter the amount and reference, then your MoMo PIN',
    ],
  },
  {
    id: 'telecel',
    name: 'Telecel Cash',
    code: '*110#',
    color: '#e60000',
    text: '#ffffff',
    copy: MOMO.numbers[0],
    copyLabel: 'Church MoMo number',
    steps: [
      'Dial *110# (we open it for you)',
      'Choose “Send Money”, then “Other Networks / MTN”',
      `Paste or type ${MOMO.numbers[0]} (${MOMO.name})`,
      'Enter the amount and reference, then your PIN',
    ],
  },
  {
    id: 'at',
    name: 'AT Money',
    code: '*110#',
    color: '#0033a0',
    text: '#ffffff',
    copy: MOMO.numbers[0],
    copyLabel: 'Church MoMo number',
    steps: [
      'Dial *110# (we open it for you)',
      'Choose “Send Money”, then “Other Networks / MTN”',
      `Paste or type ${MOMO.numbers[0]} (${MOMO.name})`,
      'Enter the amount and reference, then your PIN',
    ],
  },
]

const PURPOSES = ['Offering', 'Tithe', 'Seed / Thanksgiving', 'Partnership', 'Building Project', 'Missions & Outreach']
const QUICK = [20, 50, 100, 200, 500]

const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
const isMobile = () => /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)

async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true } catch { return false }
}

/**
 * Opens the giver's MoMo menu (USSD) on their phone with the church's
 * MoMoPay ID copied, then lets them send a WhatsApp confirmation.
 */
export function MomoGiveFlow({ defaultAmount = '', defaultPurpose = 'Offering', title = 'Give with Mobile Money', onClose }) {
  const [step, setStep] = useState('form') // form | pay | done
  const [form, setForm] = useState({ amount: defaultAmount, purpose: defaultPurpose, name: '', network: 'mtn' })
  const [copied, setCopied] = useState(false)
  const net = NETWORKS.find(n => n.id === form.network)
  const reference = `ONC ${form.purpose.split(' ')[0]}`

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  async function openMomo() {
    const ok = await copyText(net.copy)
    setCopied(ok)
    if (!isIOS()) {
      // Opens the phone dialer with the MoMo code ready — the giver just presses call
      window.location.assign(`tel:${net.code.replace('#', '%23')}`)
    }
  }

  function confirmOnWhatsApp() {
    const msg =
      `Hello Overcomers Nation 🙏\nI have just given via ${net.name}.\n\n` +
      `Name: ${form.name || '—'}\nAmount: GHS ${form.amount}\nPurpose: ${form.purpose}\nReference: ${reference}\n\nGod bless!`
    window.open(`https://wa.me/${MOMO.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
    setStep('done')
  }

  const label = 'text-xs font-bold text-on-surface-variant uppercase tracking-widest block mb-2'

  if (step === 'done') {
    return (
      <div className="text-center py-10 px-6">
        <div className="celebrate mx-auto mb-4 w-20 h-20 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#735c00,#ffe088)' }}>
          <span className="material-symbols-outlined text-primary text-[44px]">favorite</span>
        </div>
        <h3 className="text-primary text-2xl font-extrabold mb-2">Thank you!</h3>
        <p className="text-on-surface-variant text-sm leading-relaxed mb-2">
          “God loves a cheerful giver.” — 2 Corinthians 9:7
        </p>
        <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
          May the Lord multiply your seed and bless the work of your hands.
        </p>
        <button onClick={onClose} className="bg-primary text-on-primary px-8 py-3 rounded-xl text-sm font-bold">Close</button>
      </div>
    )
  }

  if (step === 'pay') {
    return (
      <div className="p-6 sm:p-8">
        <button onClick={() => setStep('form')} className="text-sm font-bold text-on-surface-variant flex items-center gap-1 mb-4 hover:text-primary">
          <span className="material-symbols-outlined text-[18px]">arrow_back</span> Back
        </button>

        <div className="rounded-2xl p-5 mb-5 text-center" style={{ background: net.color, color: net.text }}>
          <p className="text-xs font-bold uppercase tracking-widest opacity-80">{net.name}</p>
          <p className="text-4xl font-black mt-1">GHS {Number(form.amount).toLocaleString()}</p>
          <p className="text-sm font-bold mt-1 opacity-90">{form.purpose} · Ref: {reference}</p>
        </div>

        <div className="flex items-center justify-between bg-surface-container rounded-xl px-4 py-3 mb-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">{net.copyLabel}</p>
            <p className="text-xl font-black text-primary tracking-wider">{net.copy}</p>
          </div>
          <button onClick={async () => setCopied(await copyText(net.copy))}
            className="px-3 py-2 rounded-lg bg-primary text-on-primary text-xs font-bold flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">{copied ? 'check' : 'content_copy'}</span>
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        <ol className="space-y-3 mb-6">
          {net.steps.map((s, i) => (
            <li key={i} className="flex gap-3 text-sm text-on-surface">
              <span className="w-6 h-6 shrink-0 rounded-full bg-secondary text-on-primary text-xs font-black flex items-center justify-center">{i + 1}</span>
              <span className="leading-relaxed">{s}</span>
            </li>
          ))}
        </ol>

        {isMobile() && !isIOS() ? (
          <button onClick={openMomo}
            className="w-full py-4 rounded-xl text-sm font-extrabold uppercase tracking-widest flex items-center justify-center gap-2 active:scale-95 transition-transform pulse-ring"
            style={{ background: net.color, color: net.text }}>
            <span className="material-symbols-outlined">dialpad</span> Open {net.name} ({net.code})
          </button>
        ) : (
          <div className="rounded-xl border-2 border-dashed border-outline-variant p-4 text-center text-sm text-on-surface-variant">
            {isIOS()
              ? <>On iPhone, open your <strong>Phone</strong> app and dial <strong className="text-primary">{net.code}</strong> — the {net.copyLabel.toLowerCase()} is copied for you.</>
              : <>On your phone, dial <strong className="text-primary">{net.code}</strong> and follow the steps above.</>}
          </div>
        )}

        <button onClick={confirmOnWhatsApp}
          className="w-full mt-3 py-3 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 active:scale-95 transition-transform"
          style={{ background: '#25D366' }}>
          <span className="material-symbols-outlined text-[18px]">check_circle</span> I’ve paid — notify the church
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={e => { e.preventDefault(); if (Number(form.amount) >= 1) setStep('pay') }} className="p-6 sm:p-8">
      <h3 className="text-primary text-xl font-extrabold mb-1">{title}</h3>
      <p className="text-on-surface-variant text-sm mb-6">We’ll open MoMo on your phone — you just confirm with your PIN.</p>

      <label className={label}>Your network</label>
      <div className="grid grid-cols-3 gap-2 mb-5">
        {NETWORKS.map(n => (
          <button type="button" key={n.id} onClick={() => set('network', n.id)}
            className="py-3 rounded-xl text-xs font-extrabold border-2 transition-all"
            style={form.network === n.id
              ? { background: n.color, color: n.text, borderColor: n.color, transform: 'scale(1.03)' }
              : { borderColor: 'var(--color-outline-variant)', color: 'var(--color-on-surface-variant)' }}>
            {n.name}
          </button>
        ))}
      </div>

      <label className={label}>Amount (GHS) *</label>
      <div className="flex flex-wrap gap-2 mb-3">
        {QUICK.map(a => (
          <button type="button" key={a} onClick={() => set('amount', a)}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${Number(form.amount) === a ? 'bg-primary text-on-primary' : 'bg-surface-container text-primary hover:bg-secondary/15'}`}>
            {a}
          </button>
        ))}
      </div>
      <input type="number" min="1" step="any" required value={form.amount} onChange={e => set('amount', e.target.value)}
        placeholder="Or enter any amount" inputMode="decimal"
        className="w-full px-4 py-3 rounded-xl border border-outline-variant text-base outline-none focus:border-secondary transition-colors bg-surface mb-5" />

      <label className={label}>Purpose</label>
      <select value={form.purpose} onChange={e => set('purpose', e.target.value)}
        className="w-full px-4 py-3 rounded-xl border border-outline-variant text-base outline-none focus:border-secondary bg-surface mb-5">
        {[...new Set([defaultPurpose, ...PURPOSES])].map(p => <option key={p}>{p}</option>)}
      </select>

      <label className={label}>Your name (optional)</label>
      <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="So we can thank you"
        className="w-full px-4 py-3 rounded-xl border border-outline-variant text-base outline-none focus:border-secondary bg-surface" />

      <button type="submit"
        className="w-full mt-6 py-4 rounded-xl text-sm font-extrabold uppercase tracking-widest transition-all active:scale-95 btn-shimmer text-primary">
        Pay Now{form.amount ? ` — GHS ${form.amount}` : ''} →
      </button>
    </form>
  )
}

export function MomoGiveModal({ onClose, ...props }) {
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[999] flex items-end sm:items-center justify-center sm:px-4"
      style={{ background: 'rgba(0,17,58,0.85)', backdropFilter: 'blur(8px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }} role="dialog" aria-modal="true">
      <div className="bg-surface rounded-t-3xl sm:rounded-2xl w-full max-w-md shadow-2xl relative overflow-y-auto max-h-[92dvh] sheet-up">
        <button onClick={onClose} aria-label="Close"
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-surface-container text-on-surface-variant hover:bg-outline-variant transition-colors z-10">
          <span className="material-symbols-outlined text-[18px]">close</span>
        </button>
        <MomoGiveFlow onClose={onClose} {...props} />
      </div>
    </div>
  )
}
