import { Link } from 'react-router-dom'
import { AlertTriangle } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white mt-auto">
      <div className="border-t border-red-700 bg-red-800/90 px-4 py-3">
        <div className="max-w-5xl mx-auto flex items-start gap-2 text-sm text-red-100">
          <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-red-300" />
          <p>
            <strong>Emergency:</strong> If you experience chest pain, severe shortness of breath, fainting, severe abdominal pain, persistent vomiting, stroke-like symptoms, signs of dehydration, or any emergency symptoms, call 911 or go to the nearest emergency room immediately.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <p className="font-semibold text-white mb-1">GLP-1 Strength &amp; Metabolic Support</p>
          <p className="text-slate-400 text-sm leading-relaxed">
            Educational only. Not medical advice. No physician-patient relationship is created by use of this website.
          </p>
          <p className="text-slate-500 text-xs mt-2 leading-relaxed">
            Independent. Not affiliated with any medication manufacturer, hospital, employer, or professional society.
          </p>
        </div>

        <div>
          <p className="font-semibold text-slate-300 mb-3 text-sm uppercase tracking-wider">Pages</p>
          <ul className="space-y-1.5 text-sm text-slate-400">
            {[
              ['/', 'Home'],
              ['/education', 'Education'],
              ['/starter-guide', 'Free Starter Guide'],
              ['/toolkit', 'Paid Toolkit'],
              ['/trackers', 'Trackers'],
              ['/about', 'About'],
              ['/references', 'References'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="hover:text-teal-400 transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-semibold text-slate-300 mb-3 text-sm uppercase tracking-wider">Legal</p>
          <ul className="space-y-1.5 text-sm text-slate-400">
            {[
              ['/disclaimer', 'Disclaimer'],
              ['/privacy', 'Privacy Policy'],
              ['/terms', 'Terms of Use'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="hover:text-teal-400 transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-700 px-4 py-4">
        <p className="text-center text-xs text-slate-500 max-w-3xl mx-auto">
          Educational only · Not medical advice · No physician-patient relationship · Not affiliated with any medication manufacturer, hospital, employer, or professional society
        </p>
      </div>
    </footer>
  )
}
