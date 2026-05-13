import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Activity } from 'lucide-react'

const NAV_LINKS = [
  { to: '/education', label: 'Education' },
  { to: '/starter-guide', label: 'Free Guide' },
  { to: '/toolkit', label: 'Toolkit' },
  { to: '/trackers', label: 'Trackers' },
  { to: '/about', label: 'About' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-teal-600' : 'text-slate-600 hover:text-navy-800'
    }`

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-navy-800 font-semibold">
          <Activity className="w-5 h-5 text-teal-600" />
          <span className="hidden sm:inline">GLP-1 Strength &amp; Metabolic Support</span>
          <span className="sm:hidden">GLP-1 Support</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} className={linkClass}>{label}</NavLink>
          ))}
          <Link to="/toolkit" className="btn-primary text-sm py-2 px-4">Preview Toolkit</Link>
        </nav>

        <button
          className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 pb-4">
          <nav className="flex flex-col gap-1 pt-2">
            {NAV_LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `py-2 px-3 rounded-lg text-sm font-medium ${
                    isActive ? 'bg-teal-50 text-teal-700' : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
                onClick={() => setOpen(false)}
              >
                {label}
              </NavLink>
            ))}
            <Link
              to="/toolkit"
              className="mt-2 btn-primary text-sm justify-center"
              onClick={() => setOpen(false)}
            >
              Preview Toolkit
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
