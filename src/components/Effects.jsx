import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { currentService } from '../lib/calendar'

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const finePointer = () => window.matchMedia('(pointer: fine)').matches

/** Gold reading-progress bar along the top of the page */
export function ScrollProgress() {
  useEffect(() => {
    const bar = document.getElementById('scroll-progress')
    let raf = 0
    const update = () => {
      raf = 0
      const h = document.documentElement.scrollHeight - window.innerHeight
      bar.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])
  return <div id="scroll-progress" className="scroll-progress" aria-hidden="true" />
}

/** Floating "back to top" button with a progress ring */
export function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' })}
      aria-label="Back to top"
      className="fixed right-6 bottom-24 z-[79] w-11 h-11 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 hover:-translate-y-1"
      style={{
        background: '#00113a', color: '#ffe088', border: '1px solid rgba(255,224,136,0.4)',
        opacity: show ? 1 : 0, pointerEvents: show ? 'auto' : 'none', transform: show ? 'none' : 'translateY(12px)',
      }}
    >
      <span className="material-symbols-outlined">arrow_upward</span>
    </button>
  )
}

/** "We're live now" pill that appears during service times */
export function LiveNowBanner() {
  const { pathname } = useLocation()
  const [svc, setSvc] = useState(() => currentService())
  const [dismissed, setDismissed] = useState(false)
  useEffect(() => {
    const t = setInterval(() => setSvc(currentService()), 60000)
    return () => clearInterval(t)
  }, [])
  if (!svc || dismissed || pathname === '/live') return null
  return (
    <div className="fixed top-[76px] left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-24px)] sm:w-auto sheet-down">
      <div className="flex items-center gap-3 pl-4 pr-2 py-2 rounded-full shadow-2xl text-white"
        style={{ background: 'linear-gradient(135deg,#b91c1c,#ef4444)' }}>
        <span className="relative flex w-2.5 h-2.5">
          <span className="absolute inline-flex w-full h-full rounded-full bg-white opacity-75 animate-ping" />
          <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-white" />
        </span>
        <span className="text-sm font-bold truncate">{svc.title} is happening now</span>
        <Link to="/live" className="ml-auto px-4 py-1.5 rounded-full bg-white text-red-700 text-xs font-extrabold uppercase tracking-wider whitespace-nowrap">
          Watch live
        </Link>
        <button onClick={() => setDismissed(true)} aria-label="Dismiss" className="w-7 h-7 rounded-full hover:bg-white/20 flex items-center justify-center">
          <span className="material-symbols-outlined text-[18px]">close</span>
        </button>
      </div>
    </div>
  )
}

/**
 * Site-wide interactive effects (desktop with mouse only, and never when the
 * visitor has asked their device to reduce motion):
 *  • soft gold spotlight that follows the cursor
 *  • 3D tilt + shine on any element with class "tilt-card"
 *  • "magnetic" pull on elements with class "magnetic"
 */
export function InteractiveEffects() {
  useEffect(() => {
    if (reduceMotion() || !finePointer()) return
    const root = document.documentElement
    root.classList.add('fx-on')
    let raf = 0
    let last = null

    const frame = () => {
      raf = 0
      const e = last
      root.style.setProperty('--mx', `${e.clientX}px`)
      root.style.setProperty('--my', `${e.clientY}px`)

      const card = e.target.closest?.('.tilt-card')
      document.querySelectorAll('.tilt-card.tilting').forEach(c => {
        if (c !== card) { c.classList.remove('tilting'); c.style.transform = '' }
      })
      if (card) {
        const r = card.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        card.classList.add('tilting')
        card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`
        card.style.setProperty('--sx', `${(x + 0.5) * 100}%`)
        card.style.setProperty('--sy', `${(y + 0.5) * 100}%`)
      }

      const mag = e.target.closest?.('.magnetic')
      document.querySelectorAll('.magnetic.pulled').forEach(m => {
        if (m !== mag) { m.classList.remove('pulled'); m.style.transform = '' }
      })
      if (mag) {
        const r = mag.getBoundingClientRect()
        const dx = e.clientX - (r.left + r.width / 2)
        const dy = e.clientY - (r.top + r.height / 2)
        mag.classList.add('pulled')
        mag.style.transform = `translate(${dx * 0.18}px, ${dy * 0.25}px)`
      }
    }

    const onMove = e => { last = e; if (!raf) raf = requestAnimationFrame(frame) }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
      root.classList.remove('fx-on')
    }
  }, [])

  return <div className="cursor-glow" aria-hidden="true" />
}
