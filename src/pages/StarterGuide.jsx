import { Clock, CheckSquare, ClipboardList, Droplets, Dumbbell, AlertTriangle, HeartPulse } from 'lucide-react'
import DisclaimerBanner from '../components/DisclaimerBanner'

const SECTIONS = [
  { icon: <HeartPulse className="w-5 h-5 text-teal-600" />, title: 'Why muscle preservation matters', desc: 'An overview of body-composition changes during weight loss with GLP-1 therapy and why lean mass deserves attention alongside fat loss.' },
  { icon: <ClipboardList className="w-5 h-5 text-teal-600" />, title: 'Weekly protein pattern worksheet', desc: 'A simple checklist for tracking whether each main meal included a protein source — not a prescribed gram target, but a habit-awareness tool.' },
  { icon: <Dumbbell className="w-5 h-5 text-teal-600" />, title: 'Resistance training habit tracker', desc: 'Log resistance training sessions by day. Track type of session and how you felt. Bring to your clinician or trainer.' },
  { icon: <Droplets className="w-5 h-5 text-teal-600" />, title: 'Constipation / fiber / hydration tracker', desc: 'Daily log for bowel habits, approximate fiber intake, and fluid intake. Useful for identifying patterns to discuss with your clinician.' },
  { icon: <CheckSquare className="w-5 h-5 text-teal-600" />, title: 'Side-effect log', desc: 'Track nausea, constipation, fatigue, and other symptoms by date, severity, and duration.' },
  { icon: <ClipboardList className="w-5 h-5 text-teal-600" />, title: 'Doctor-visit question sheet', desc: 'Blank template for building your question list before each appointment. Helps you prioritize what to ask during a clinician visit.' },
  { icon: <AlertTriangle className="w-5 h-5 text-red-500" />, title: 'Red-flag symptom reminder', desc: 'A clear, printable reminder of symptoms that require urgent medical attention — not for self-management, but for recognition and action.' },
]

export default function StarterGuide() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <p className="section-label">Free Resource</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
          GLP-1 Muscle Preservation Starter Guide
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
          A practical, clinician-visit-ready collection of worksheets and trackers to help adults using GLP-1 or GLP-1/GIP medications prescribed by their clinician organize their habits, symptoms, and questions.
        </p>
        <span className="inline-flex items-center gap-2 bg-slate-200 text-slate-500 font-medium px-10 py-4 rounded-lg text-base cursor-default select-none">
          <Clock className="w-5 h-5" />
          Coming Soon
        </span>
        <p className="mt-3 text-xs text-slate-400">Free guide in preparation — check back soon.</p>
      </div>

      <DisclaimerBanner />

      <h2 className="text-xl font-bold text-navy-800 mb-6 mt-8">What's inside the guide</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {SECTIONS.map(({ icon, title, desc }) => (
          <div key={title} className="card flex items-start gap-4">
            <div className="shrink-0 w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center">
              {icon}
            </div>
            <div>
              <p className="font-semibold text-navy-800 text-sm mb-1">{title}</p>
              <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 card bg-amber-50 border-amber-200">
        <p className="text-sm font-semibold text-amber-800 mb-2">Guide disclaimer</p>
        <p className="text-sm text-amber-700 leading-relaxed">
          This guide is for self-organization and clinician-visit preparation only. It does not constitute medical advice, diagnosis, treatment, or prescribing. The worksheets and trackers are educational tools — not clinical protocols. Always discuss medications, side effects, nutrition changes, and exercise plans with your own licensed clinician.
        </p>
      </div>

      <div className="mt-8 text-center">
        <span className="inline-flex items-center gap-2 bg-slate-200 text-slate-500 font-medium px-10 py-4 rounded-lg text-base cursor-default select-none">
          <Clock className="w-5 h-5" />
          Coming Soon
        </span>
        <p className="mt-2 text-xs text-slate-400">Free guide in preparation. Use the interactive trackers in the meantime.</p>
      </div>
    </div>
  )
}
