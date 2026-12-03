import { Link } from 'react-router-dom'

export default function GiveFAB() {
  return (
    <Link
      to="/give"
      aria-label="Give"
      className="fixed bottom-8 right-8 w-16 h-16 bg-secondary text-on-secondary rounded-full shadow-2xl flex items-center justify-center z-[70] active:scale-95 transition-transform pulse-ring magnetic"
    >
      <span className="material-symbols-outlined text-3xl">volunteer_activism</span>
    </Link>
  )
}
