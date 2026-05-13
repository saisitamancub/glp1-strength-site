import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import CitationLink from '../../components/CitationLink'
import DisclaimerBanner from '../../components/DisclaimerBanner'

const TRACK_ITEMS = [
  { cat: 'Daily habits', items: ['Energy / fatigue level (1–10 scale)', 'Protein intake pattern (did I include protein with each main meal?)', 'Hydration (approximate fluid intake)', 'Fiber sources (vegetables, legumes, whole grains)'] },
  { cat: 'Exercise', items: ['Resistance training sessions per week', 'Type of session (whole body, upper, lower, etc.)', 'Perceived effort / how you felt', 'Any pain, dizziness, or symptoms during exercise'] },
  { cat: 'Symptoms (to report to clinician)', items: ['Nausea severity (0–10)', 'Constipation / bowel habits', 'Reflux or heartburn', 'Appetite level', 'Any new or concerning symptoms'] },
  { cat: 'Clinician-ordered labs and cardiometabolic markers (discuss with your clinician first)', items: ['Blood pressure readings (if self-monitoring was advised by your clinician)', 'Waist circumference (if appropriate for your situation)', 'Clinician-ordered labs — e.g. A1c, lipids, ApoB, Lp(a) — only if ordered as part of your clinical care'] },
]

export default function Article4() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <Link to="/education" className="inline-flex items-center gap-1 text-sm text-teal-600 hover:underline mb-6">
        <ChevronLeft className="w-4 h-4" /> Back to Education
      </Link>

      <p className="section-label">Article 04 · 5 min read</p>
      <h1 className="text-2xl sm:text-3xl font-bold text-navy-800 mb-2 leading-snug">
        What to track besides weight
      </h1>
      <p className="text-slate-500 text-sm mb-6">Sources: AHA/ACC Prevention Guidance, AHA Diet & Lifestyle</p>

      <DisclaimerBanner />

      <div className="prose-clinical mt-6">
        <h3>Why weight alone is an incomplete picture</h3>
        <p>
          The scale is a single number. It does not tell you about strength, physical function, energy, symptom burden, nutrition quality, exercise consistency, cardiometabolic lab trends, or how you are doing with the habits that support long-term health. For adults using GLP-1 or GLP-1/GIP medications prescribed by their clinician — where weight loss can be substantial and body-composition changes are occurring — tracking additional data points can provide a more complete picture to share with your clinical team.
        </p>
        <p>
          The AHA diet and lifestyle recommendations emphasize that cardiometabolic health depends on multiple interconnected behaviors and measurements, not weight alone <CitationLink refKey="AHA_DIET" />. ACC and AHA prevention guidance similarly supports a multi-marker approach to risk assessment.
        </p>

        <h3>A framework for tracking — for clinician discussion</h3>
        <p>The following categories represent a starting framework. This is not a prescription of what you must measure. Use it as a prompt to prepare for your clinician visit and identify what is most relevant to your situation.</p>

        <div className="space-y-4 not-prose mb-6">
          {TRACK_ITEMS.map(({ cat, items }) => (
            <div key={cat} className="card">
              <p className="text-sm font-semibold text-navy-800 mb-2">{cat}</p>
              <ul className="space-y-1">
                {items.map(item => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h3>A note about lab values</h3>
        <p>
          This site does not tell users which labs they should get. Lab ordering is a clinical decision based on your individual medical history, risk factors, medications, and your clinician's judgment. If you are tracking labs on your own or have questions about which labs are appropriate for your situation, that is a conversation for your clinician.
        </p>
        <p>
          Some adults using GLP-1 or GLP-1/GIP medications may have clinician-ordered labs such as A1c, lipids, kidney function, or other cardiometabolic markers as part of their clinical care. Tracking these over time and bringing the values to visits can be useful for those conversations — but ordering, interpreting, and acting on lab results requires clinical judgment, not this website.
        </p>

        <h3>Use the trackers on this site</h3>
        <p>
          The <Link to="/trackers" className="text-teal-600 hover:underline">Trackers page</Link> offers local-only (browser-based) tools for tracking protein patterns, training sessions, side effects, hydration, and building a list of questions for your next clinician visit. No data is sent to a server. You can print your tracker entries to bring to appointments.
        </p>
      </div>

      <div className="mt-10 border-t border-slate-100 pt-8">
        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide mb-3">References</p>
        <ul className="space-y-2 text-sm text-slate-600">
          <li>[12] American Heart Association. "AHA Diet and Lifestyle Recommendations." Updated 2026. <a href="https://www.heart.org/en/healthy-living/healthy-eating/eat-smart/nutrition-basics/aha-diet-and-lifestyle-recommendations" className="text-teal-600 hover:underline" target="_blank" rel="noopener noreferrer">Link</a></li>
        </ul>
      </div>
    </div>
  )
}
