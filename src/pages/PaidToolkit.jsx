import { Link } from 'react-router-dom'
import { Clock, Check } from 'lucide-react'
import DisclaimerBanner from '../components/DisclaimerBanner'

const TOOLKIT_ITEMS = [
  {
    title: 'Protein Pattern Tracker',
    desc: 'Meal-by-meal habit-awareness worksheet; not a prescribed nutrition target.',
  },
  {
    title: 'Strength Training Log',
    desc: 'Tracks completed sessions and perceived effort; does not prescribe an exercise plan.',
  },
  {
    title: 'Side-Effect Tracker',
    desc: 'Organizes symptom timing, severity, duration, and actions to discuss with a clinician.',
  },
  {
    title: 'Constipation / Fiber Tracker',
    desc: 'Helps note bowel habits and fiber patterns without prescribing a target.',
  },
  {
    title: 'Hydration Tracker',
    desc: 'Helps observe hydration patterns without prescribing a fluid goal.',
  },
  {
    title: 'Weight & Waist Trend Worksheet',
    desc: 'Designed for clinician-visit preparation, not obsessive monitoring.',
  },
  {
    title: 'Blood Pressure Log',
    desc: 'For adults whose clinician has recommended home BP monitoring.',
  },
  {
    title: 'Lab Tracker',
    desc: 'For clinician-ordered labs only.',
  },
  {
    title: 'Clinician Visit Prep Sheet',
    desc: 'Helps organize questions, symptoms, and follow-up topics.',
  },
  {
    title: 'Maintenance Planning Worksheet',
    desc: 'Helps prepare long-term discussion points with a clinician.',
  },
]

export default function PaidToolkit() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">

      {/* Page header */}
      <div className="text-center mb-12">
        <p className="section-label">Practical Resource</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
          GLP-1 Muscle &amp; Metabolic Health Toolkit
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-2">
          Ten printable worksheets and trackers to help organize health-related habits, symptoms,
          and clinician-visit notes from early GLP-1 use through long-term maintenance.
        </p>
        <p className="text-slate-400 text-sm">PDF format · Printable · Educational use only</p>
      </div>

      {/* Coming Soon card */}
      <div className="card border-2 border-navy-100 bg-gradient-to-br from-slate-50 to-white text-center py-10 px-6 mb-4">
        <div className="w-14 h-14 rounded-full bg-navy-100 flex items-center justify-center mx-auto mb-4">
          <Clock className="w-7 h-7 text-navy-700" />
        </div>
        <h2 className="text-xl font-bold text-navy-800 mb-3">Toolkit coming soon</h2>
        <p className="text-slate-600 max-w-xl mx-auto mb-6 leading-relaxed">
          This toolkit is in preparation as a printable PDF resource. When available, it will be a
          self-organization tool for tracking habits, symptoms, and clinician-visit notes — not a
          treatment plan or clinical protocol.
        </p>
        <button
          disabled
          className="inline-flex items-center gap-2 bg-slate-200 text-slate-400 font-medium px-8 py-3 rounded-lg cursor-not-allowed select-none text-base"
          aria-disabled="true"
        >
          <Clock className="w-4 h-4" />
          Toolkit Coming Soon
        </button>
        <p className="mt-4 text-xs text-slate-400">
          This toolkit is not available for purchase yet. No payment information is collected on this website.
        </p>
      </div>

      <DisclaimerBanner />

      {/* Planned contents */}
      <div className="mt-8">
        <h2 className="text-xl font-bold text-navy-800 mb-2">Planned toolkit contents</h2>
        <p className="text-slate-500 text-sm mb-6">
          All worksheets will be organizational tools only — not clinical protocols, treatment plans,
          or prescriptions. Every tracker is designed to help organize information to share with your
          own licensed clinician.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          {TOOLKIT_ITEMS.map(({ title, desc }) => (
            <div key={title} className="card flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3.5 h-3.5 text-teal-600" />
              </div>
              <div>
                <p className="font-semibold text-navy-800 text-sm mb-1">{title}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Use trackers now callout */}
      <div className="mt-10 card bg-navy-900 text-white text-center py-8">
        <p className="text-lg font-semibold mb-2">Interactive trackers are available now</p>
        <p className="text-slate-300 text-sm mb-5 max-w-md mx-auto">
          The free Trackers page offers browser-based versions of several of these tools — for protein
          patterns, training sessions, side effects, hydration, and clinician-visit questions.
          All data stays in your browser only and is never sent to a server.
        </p>
        <Link
          to="/trackers"
          className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-white font-semibold px-8 py-3 rounded-lg transition-colors text-sm"
        >
          Open Trackers
        </Link>
      </div>

    </div>
  )
}
