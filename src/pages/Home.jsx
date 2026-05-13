import { Link } from 'react-router-dom'
import { Shield, Dumbbell, ClipboardList, HeartPulse, FlaskConical, ChevronRight } from 'lucide-react'
import CitationLink from '../components/CitationLink'

const WHAT_WE_HELP = [
  { icon: <FlaskConical className="w-5 h-5 text-teal-600" />, text: 'Protein and meal-structure tracking worksheets' },
  { icon: <Dumbbell className="w-5 h-5 text-teal-600" />, text: 'Resistance-training consistency logs' },
  { icon: <ClipboardList className="w-5 h-5 text-teal-600" />, text: 'Constipation, nausea, and side-effect organization' },
  { icon: <HeartPulse className="w-5 h-5 text-teal-600" />, text: 'Hydration and fiber habit tracking' },
  { icon: <Shield className="w-5 h-5 text-teal-600" />, text: 'Blood pressure and lab tracking (clinician-ordered)' },
  { icon: <ClipboardList className="w-5 h-5 text-teal-600" />, text: 'Doctor-visit question preparation' },
  { icon: <HeartPulse className="w-5 h-5 text-teal-600" />, text: 'Weight-maintenance planning worksheets' },
]

const WHAT_WE_DONT = [
  'Prescribe or recommend GLP-1 medications',
  'Advise on medication doses',
  'Tell users to start, stop, or change medication',
  'Replace your medical care team',
  'Provide emergency medical advice',
  'Establish a physician-patient relationship',
]

const ARTICLES = [
  { to: '/education/article-1', title: 'What GLP-1 and GLP-1/GIP medications do — and what they do not do' },
  { to: '/education/article-2', title: 'Why muscle preservation matters during weight loss' },
  { to: '/education/article-3', title: 'Resistance training: an important companion to weight loss' },
  { to: '/education/article-4', title: 'What to track besides weight' },
  { to: '/education/article-5', title: 'Cardiometabolic health beyond the scale' },
  { to: '/education/article-6', title: 'Side effects: organize symptoms, don\'t self-manage blindly' },
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy-900 via-navy-800 to-teal-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="section-label text-teal-300 mb-4">Evidence-Informed Patient Education</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6">
            On a GLP-1? Don't just lose weight —<br className="hidden sm:block" />
            <span className="text-teal-300"> protect strength, muscle,<br className="hidden sm:block" /> and cardiometabolic health.</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Evidence-informed education, trackers, and clinician-visit tools for adults using GLP-1 or GLP-1/GIP medications.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/starter-guide" className="btn-primary text-base px-8 py-4">
              Get the Free Starter Guide
            </Link>
            <Link to="/toolkit" className="btn-secondary text-base px-8 py-4 text-navy-800">
              View the Toolkit
            </Link>
          </div>
          <p className="mt-6 text-xs text-slate-400">
            Educational only · Not medical advice · No physician-patient relationship
          </p>
        </div>
      </section>

      {/* Why this matters */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <p className="section-label">Why This Matters</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-navy-800 mb-6">
          Effective medications are only part of the picture
        </h2>
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="prose-clinical">
            <p>
              GLP-1 receptor agonists and dual GLP-1/GIP receptor agonists may produce substantial weight loss in eligible adults.
              In the SELECT trial, semaglutide was associated with a significant reduction in major adverse cardiovascular events
              in a selected population — adults with overweight or obesity and established cardiovascular disease without diabetes
              <CitationLink refKey="SELECT" /><CitationLink refKey="ACC_SELECT" />.
              Whether this benefit applies to your situation is a conversation for your clinician.
            </p>
            <p>
              Weight loss from these medications may include reductions in both fat mass and lean mass, with body-composition data
              from clinical trials showing proportionally greater loss from fat mass
              <CitationLink refKey="STEP1_BODY" /><CitationLink refKey="LINGE_CIRC" />.
              The functional implications of lean-mass changes vary by individual, and the evidence is still evolving.
            </p>
            <p>
              The American Heart Association's scientific statement on resistance training supports it as beneficial
              for cardiovascular risk factors and body composition in appropriate individuals <CitationLink refKey="AHA_RESISTANCE" />.
              Many adults using GLP-1 therapy receive little practical guidance on protein habits, strength training,
              side-effect tracking, or what to bring to their next clinician visit. This site addresses that gap.
            </p>
            <p className="text-sm text-slate-500 italic">
              This site provides evidence-informed education and self-organization tools — not medical advice, and not a replacement for your clinical team.
            </p>
          </div>
          <div className="space-y-4">
            <div className="card border-l-4 border-teal-500">
              <p className="text-sm font-semibold text-navy-800 mb-1">SELECT Trial (NEJM, 2023)</p>
              <p className="text-sm text-slate-600">Semaglutide reduced major adverse cardiovascular events in adults with overweight/obesity and established CVD without diabetes. Benefit applies to this selected population; discuss applicability with your clinician. <CitationLink refKey="SELECT" /></p>
            </div>
            <div className="card border-l-4 border-teal-500">
              <p className="text-sm font-semibold text-navy-800 mb-1">SURMOUNT-1 (NEJM, 2022)</p>
              <p className="text-sm text-slate-600">Tirzepatide produced substantial weight loss in adults with obesity or overweight with weight-related comorbidities. <CitationLink refKey="SURMOUNT1" /></p>
            </div>
            <div className="card border-l-4 border-navy-500">
              <p className="text-sm font-semibold text-navy-800 mb-1">AHA Resistance Training Statement (Circulation, 2024)</p>
              <p className="text-sm text-slate-600">Resistance exercise training is supported as beneficial for cardiometabolic risk factors and body composition in appropriate individuals. <CitationLink refKey="AHA_RESISTANCE" /></p>
            </div>
          </div>
        </div>
      </section>

      {/* Education preview */}
      <section className="bg-slate-50 py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <p className="section-label">Education</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-800 mb-8">Evidence-based articles</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ARTICLES.map(({ to, title }) => (
              <Link
                key={to}
                to={to}
                className="card hover:shadow-md hover:border-teal-200 transition-all group"
              >
                <p className="text-sm font-medium text-navy-800 group-hover:text-teal-700 leading-snug">{title}</p>
                <span className="mt-3 flex items-center gap-1 text-xs text-teal-600 font-medium">
                  Read article <ChevronRight className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link to="/education" className="btn-secondary">Browse all education</Link>
          </div>
        </div>
      </section>

      {/* What this site helps with / does not do */}
      <section className="max-w-5xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12">
        <div>
          <p className="section-label">What This Site Helps With</p>
          <h2 className="text-xl font-bold text-navy-800 mb-6">Practical support tools</h2>
          <ul className="space-y-3">
            {WHAT_WE_HELP.map(({ icon, text }) => (
              <li key={text} className="flex items-start gap-3">
                <span className="mt-0.5 shrink-0">{icon}</span>
                <span className="text-slate-700 text-sm">{text}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-3 flex-wrap">
            <Link to="/trackers" className="btn-primary text-sm py-2">Open Trackers</Link>
            <Link to="/starter-guide" className="btn-secondary text-sm py-2">Free Guide</Link>
          </div>
        </div>

        <div>
          <p className="section-label text-red-600">What This Site Does NOT Do</p>
          <h2 className="text-xl font-bold text-navy-800 mb-6">Important limitations</h2>
          <ul className="space-y-3">
            {WHAT_WE_DONT.map(text => (
              <li key={text} className="flex items-start gap-3">
                <span className="mt-1 w-4 h-4 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 block" />
                </span>
                <span className="text-slate-700 text-sm">{text}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Link to="/disclaimer" className="text-sm text-teal-600 hover:underline font-medium flex items-center gap-1">
              Read full disclaimer <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Independence note */}
      <section className="border-t border-slate-100 py-5 px-4 bg-slate-50">
        <p className="text-center text-xs text-slate-500 max-w-2xl mx-auto">
          This site is independent and is not affiliated with any medication manufacturer, hospital, employer, or professional society. References to published studies and society guidance are citations only and do not imply endorsement.
        </p>
      </section>
    </div>
  )
}
