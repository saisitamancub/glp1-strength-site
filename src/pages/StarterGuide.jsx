import { Clock, HeartPulse, ClipboardList, Dumbbell, Droplets, CheckSquare, AlertTriangle } from 'lucide-react'

const GUIDE_CONTENTS = [
  {
    icon: <HeartPulse className="w-5 h-5 text-teal-600" />,
    title: 'Muscle preservation overview',
    desc: 'A plain-language overview of why body composition and strength deserve attention during weight loss.',
  },
  {
    icon: <ClipboardList className="w-5 h-5 text-teal-600" />,
    title: 'Protein pattern worksheet',
    desc: 'A habit-awareness checklist for noting whether meals included a protein source. It does not prescribe a gram target.',
  },
  {
    icon: <Dumbbell className="w-5 h-5 text-teal-600" />,
    title: 'Resistance training habit tracker',
    desc: 'A simple log for completed sessions only. It does not prescribe an exercise plan.',
  },
  {
    icon: <CheckSquare className="w-5 h-5 text-teal-600" />,
    title: 'Side-effect log',
    desc: 'A structured way to note symptom timing, severity, duration, and what you plan to discuss with your clinician.',
  },
  {
    icon: <ClipboardList className="w-5 h-5 text-teal-600" />,
    title: 'Clinician-visit question sheet',
    desc: 'A visit-preparation tool to help prioritize questions for your own licensed clinician.',
  },
  {
    icon: <AlertTriangle className="w-5 h-5 text-red-500" />,
    title: 'Red-flag reminder',
    desc: 'A reminder of symptoms that should prompt urgent medical attention rather than self-management.',
  },
]

export default function StarterGuide() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">

      {/* Page header */}
      <div className="text-center mb-12">
        <p className="section-label">Free Resource</p>
        <h1 className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
          GLP-1 Muscle Preservation Starter Guide
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          A free, printable, clinician-visit-ready resource for adults using GLP-1 or GLP-1/GIP medications
          prescribed by their clinician — to help organize habits, symptoms, and questions.
        </p>
      </div>

      {/* Coming Soon card */}
      <div className="card border-2 border-teal-100 bg-gradient-to-br from-teal-50 to-white text-center py-10 px-6 mb-12">
        <div className="w-14 h-14 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-4">
          <Clock className="w-7 h-7 text-teal-600" />
        </div>
        <h2 className="text-xl font-bold text-navy-800 mb-3">Free guide coming soon</h2>
        <p className="text-slate-600 max-w-xl mx-auto mb-6 leading-relaxed">
          This free starter guide is being prepared as a printable, clinician-visit-ready resource.
          It will include simple worksheets to help organize habits, symptoms, and questions to
          discuss with your own clinician.
        </p>
        <button
          disabled
          className="inline-flex items-center gap-2 bg-slate-200 text-slate-400 font-medium px-8 py-3 rounded-lg cursor-not-allowed select-none text-base"
          aria-disabled="true"
        >
          <Clock className="w-4 h-4" />
          Coming Soon
        </button>
        <p className="mt-4 text-xs text-slate-400">
          No email signup is active yet. This page does not collect personal information.
        </p>
      </div>

      {/* What will be included */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-navy-800 mb-2">What will be included</h2>
        <p className="text-slate-500 text-sm mb-6">
          All worksheets are organizational tools only. Nothing in this guide prescribes medication,
          treatment, nutrition targets, exercise plans, or lab orders. Always discuss health decisions
          with your own licensed clinician.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          {GUIDE_CONTENTS.map(({ icon, title, desc }) => (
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
      </div>

      {/* Disclaimer box */}
      <div className="card bg-amber-50 border-amber-200">
        <p className="text-sm font-semibold text-amber-800 mb-2">Important</p>
        <p className="text-sm text-amber-700 leading-relaxed">
          This guide, when available, will be for self-organization and clinician-visit preparation only.
          It will not constitute medical advice, diagnosis, treatment, or prescribing. Worksheets and
          trackers are organizational tools — not clinical protocols. Always discuss medications, side
          effects, nutrition changes, exercise plans, and health decisions with your own licensed clinician.
        </p>
      </div>

      {/* Use trackers now callout */}
      <div className="mt-8 card bg-navy-900 text-white text-center py-8">
        <p className="text-lg font-semibold mb-2">Trackers are available now</p>
        <p className="text-slate-300 text-sm mb-5 max-w-md mx-auto">
          While the downloadable guide is being prepared, the interactive Trackers page offers
          browser-based tools for protein patterns, training logs, side effects, hydration, and
          doctor-visit questions. No data is stored or transmitted.
        </p>
        <a
          href="/trackers"
          className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-white font-semibold px-8 py-3 rounded-lg transition-colors text-sm"
        >
          Open Trackers
        </a>
      </div>

    </div>
  )
}
