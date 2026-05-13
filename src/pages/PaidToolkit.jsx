import { Link } from 'react-router-dom'
import { Eye, Check } from 'lucide-react'
import DisclaimerBanner from '../components/DisclaimerBanner'

const TOOLKIT_ITEMS = [
  { title: 'Protein Pattern Tracker', desc: 'Week-by-week protein habit log with meal-by-meal check boxes and notes column.' },
  { title: 'Strength Training Log', desc: 'Session-by-session log for recording completed resistance training sessions — not a prescribed exercise plan. Track session type, perceived effort, and how you felt.' },
  { title: 'Side-Effect Tracker', desc: 'Symptom log by date with severity scale (0–10), duration, and action taken.' },
  { title: 'Constipation / Fiber Tracker', desc: 'Daily fiber source checklist and bowel habit log to bring to appointments.' },
  { title: 'Hydration Tracker', desc: 'Daily fluid intake log with optional notes on symptoms related to hydration.' },
  { title: 'Weight & Waist Trend Worksheet', desc: 'Weekly weight and waist circumference log with trend column — not for obsessive monitoring, but for clinical-visit preparation.' },
  { title: 'Blood Pressure Log', desc: 'Home BP log for adults whose clinician has recommended self-monitoring, with space for date, time, readings, and conditions.' },
  { title: 'Lab Tracker (clinician-ordered)', desc: 'A table for recording lab values over time — for labs your clinician has ordered. Not a recommendation of which labs to get.' },
  { title: 'Doctor-Visit Prep Sheet', desc: 'Structured template: questions to ask, symptoms to report, goals to discuss, medications list, and recent changes.' },
  { title: 'Maintenance Planning Worksheet', desc: 'A reflective worksheet for thinking about long-term habit maintenance — useful for discussions about what happens beyond active weight-loss phase.' },
]

export default function PaidToolkit() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <p className="section-label">Practical Resource</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
          GLP-1 Muscle &amp; Metabolic Health Toolkit
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-2">
          Ten printable worksheets and trackers to help organize health-related habits, symptoms, and clinician-visit notes from early GLP-1 use through long-term maintenance.
        </p>
        <p className="text-slate-400 text-sm mb-8">PDF format · Printable · Educational use only</p>

        <div className="inline-flex flex-col items-center">
          <Link
            to="/trackers"
            className="btn-navy text-base px-12 py-4 inline-flex items-center gap-2"
          >
            <Eye className="w-5 h-5" />
            Preview Toolkit
          </Link>
          <p className="mt-2 text-xs text-slate-400">Full downloadable toolkit coming soon. Use the free interactive trackers now.</p>
        </div>
      </div>

      <DisclaimerBanner />

      <h2 className="text-xl font-bold text-navy-800 mb-6 mt-8">Everything in the toolkit</h2>
      <div className="grid sm:grid-cols-2 gap-4 mb-10">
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

      <div className="card bg-navy-900 text-white text-center py-10">
        <p className="text-2xl font-bold mb-1">Full Toolkit — Coming Soon</p>
        <p className="text-slate-300 text-sm mb-6">10 printable worksheets · PDF format · Educational use only</p>
        <Link
          to="/trackers"
          className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-white font-semibold px-10 py-4 rounded-lg transition-colors text-base"
        >
          <Eye className="w-5 h-5" />
          Preview Trackers Now
        </Link>
        <p className="mt-4 text-xs text-slate-500">Educational use only · Not medical advice · No treatment plan</p>
      </div>

      <div className="mt-6 card bg-amber-50 border-amber-200">
        <p className="text-sm font-semibold text-amber-800 mb-2">Important</p>
        <p className="text-sm text-amber-700 leading-relaxed">
          This toolkit is for self-organization and clinician-visit preparation. It does not prescribe medication, diagnose conditions, or replace medical care. Worksheets and trackers are educational tools to help you organize information for discussions with your own licensed clinician.
        </p>
      </div>
    </div>
  )
}
