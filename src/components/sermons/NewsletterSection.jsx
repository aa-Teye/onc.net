import { useState } from 'react'
import { sendForm } from '../../lib/sendForm'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  async function submit(e) {
    e.preventDefault()
    if (!email) return
    await sendForm('Newsletter signup (Sermons page)', { email, message: 'Please add me to the media digest.' })
    setDone(true)
  }

  return (
    <section className="w-full py-[120px] bg-surface flex flex-col items-center">
      <div className="max-w-4xl px-8 text-center w-full">
        <h3 className="text-[36px] md:text-[48px] font-extrabold text-primary mb-4 leading-tight" style={{ letterSpacing: '-0.02em' }}>
          Never Miss a Word
        </h3>
        <p className="text-[18px] text-on-surface-variant mb-8 leading-relaxed">
          Subscribe to our weekly media digest and receive the latest messages, series notes, and prophetic
          insights directly in your inbox.
        </p>
        {done ? (
          <p className="text-secondary font-bold text-lg fade-in-up">
            <span className="material-symbols-outlined align-middle mr-1">check_circle</span>
            You’re on the list — God bless you!
          </p>
        ) : (
          <form onSubmit={submit} className="flex flex-col md:flex-row gap-4 w-full">
            <input
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="flex-1 px-6 py-4 border-b-2 border-primary focus:border-secondary bg-surface-container text-base rounded-lg outline-none"
              placeholder="Email Address"
              type="email"
              aria-label="Email address"
            />
            <button type="submit" className="btn-shimmer text-primary px-10 py-4 rounded-lg text-sm font-extrabold uppercase active:scale-95 transition-transform">
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
