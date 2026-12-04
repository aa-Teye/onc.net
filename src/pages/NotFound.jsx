import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

export default function NotFound() {
  return (
    <Layout showFloating={false}>
      <section className="min-h-[80vh] flex items-center justify-center px-6 pt-24 text-center aurora" style={{ background: '#00113a' }}>
        <div className="relative z-10">
          <p className="gold-text text-[96px] sm:text-[140px] font-black leading-none">404</p>
          <h1 className="text-white text-2xl sm:text-3xl font-extrabold mt-4">This page could not be found</h1>
          <p className="text-white/70 mt-3">“Seek, and ye shall find” — but not this one. Let’s get you home.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/" className="btn-shimmer text-primary px-8 py-3 rounded-xl font-extrabold text-sm uppercase tracking-widest">Go Home</Link>
            <Link to="/sermons" className="px-8 py-3 rounded-xl font-bold text-sm text-white border border-white/30 hover:bg-white/10">Watch Sermons</Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
