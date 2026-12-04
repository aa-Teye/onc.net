import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, lazy, Suspense } from 'react'
import './index.css'
import Home from './pages/Home'
const Sermons = lazy(() => import('./pages/Sermons'))
const Give = lazy(() => import('./pages/Give'))
const Ministries = lazy(() => import('./pages/Ministries'))
const Contact = lazy(() => import('./pages/Contact'))
const About = lazy(() => import('./pages/About'))
const Live = lazy(() => import('./pages/Live'))
const DailyWord = lazy(() => import('./pages/DailyWord'))
const NotFound = lazy(() => import('./pages/NotFound'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <img src="/images/logo.png" alt="" className="w-16 h-16 rounded-full animate-pulse" />
    </div>
  )
}

const TITLES = {
  '/': 'Overcomers Nation Church — Tesano, Accra',
  '/about': 'Events & Calendar — Overcomers Nation Church',
  '/events': 'Events & Calendar — Overcomers Nation Church',
  '/sermons': 'Sermons — Overcomers Nation Church',
  '/word': 'Daily Word — Overcomers Nation Church',
  '/ministries': 'Ministries — Overcomers Nation Church',
  '/give': 'Give — Overcomers Nation Church',
  '/contact': 'Contact & Visit — Overcomers Nation Church',
  '/live': 'Watch Live — Overcomers Nation Church',
}

function PageTitle() {
  const { pathname } = useLocation()
  useEffect(() => { document.title = TITLES[pathname] || 'Overcomers Nation Church' }, [pathname])
  return null
}

function AnimatedRoutes() {
  const { pathname } = useLocation()
  return (
    <div key={pathname} className="page-enter">
      <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/sermons" element={<Sermons />} />
        <Route path="/give" element={<Give />} />
        <Route path="/ministries" element={<Ministries />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/live" element={<Live />} />
        <Route path="/events" element={<About />} />
        <Route path="/word" element={<DailyWord />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </Suspense>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageTitle />
      <AnimatedRoutes />
    </BrowserRouter>
  )
}
