import { Link } from 'react-router-dom'
import { ChevronLeft, AlertTriangle, Phone } from 'lucide-react'
import CitationLink from '../../components/CitationLink'
import DisclaimerBanner from '../../components/DisclaimerBanner'

const RED_FLAGS = [
  'Severe abdominal pain',
  'Persistent vomiting or inability to keep fluids down',
  'Signs of dehydration (extreme thirst, dark urine, dizziness, confusion, no urination)',
  'Chest pain or pressure',
  'Severe shortness of breath',
  'Fainting or loss of consciousness',
  'Stroke-like symptoms (facial droop, arm weakness, speech difficulty)',
  'Severe allergic reaction (hives, swelling of face/throat, difficulty breathing)',
  'Severe unexplained weakness or confusion',
  'Any symptom you feel is an emergency',
]

const COMMON_SIDE_EFFECTS = [
  { effect: 'Nausea', note: 'Very common, often improves over time. Note severity and duration. Contact clinician if severe or persistent.' },
  { effect: 'Vomiting', note: 'Can be related to nausea or gastric emptying changes. Persistent vomiting warrants medical contact.' },
  { effect: 'Constipation', note: 'A frequently reported side effect. Hydration, fiber, and physical activity may help — but discuss with your clinician.' },
  { effect: 'Diarrhea', note: 'Less common than constipation but reported. Monitor for dehydration if persistent.' },
  { effect: 'Reduced appetite', note: 'Expected with these medications. Reduced appetite should not lead to inadequate protein or fluid intake.' },
  { effect: 'Reflux / heartburn', note: 'May occur due to effects on gastric emptying. Report to clinician if new or worsening.' },
  { effect: 'Fatigue', note: 'Can occur, particularly with caloric reduction. Monitor energy levels and report significant fatigue.' },
  { effect: 'Injection site reactions', note: 'Redness, itching, or swelling at injection site. Severe or spreading reactions warrant medical evaluation.' },
]

export default function Article6() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <Link to="/education" className="inline-flex items-center gap-1 text-sm text-teal-600 hover:underline mb-6">
        <ChevronLeft className="w-4 h-4" /> Back to Education
      </Link>

      <p className="section-label">Article 06 · 5 min read</p>
      <h1 className="text-2xl sm:text-3xl font-bold text-navy-800 mb-2 leading-snug">
        Side effects: organize symptoms, don't self-manage blindly
      </h1>
      <p className="text-slate-500 text-sm mb-6">Sources: FDA prescribing information for semaglutide and tirzepatide</p>

      <div className="bg-red-600 text-white rounded-xl p-5 mb-6 flex items-start gap-3">
        <AlertTriangle className="w-6 h-6 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-lg mb-1">Emergency symptoms — act now</p>
          <p className="text-red-100 text-sm mb-2">If you experience any of the following, seek urgent medical care immediately or call 911:</p>
          <ul className="space-y-0.5">
            {RED_FLAGS.map(flag => (
              <li key={flag} className="text-sm text-red-100 flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-300 shrink-0" />
                {flag}
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center gap-2 text-white font-semibold">
            <Phone className="w-4 h-4" />
            <span>Call 911 or go to the nearest emergency room. Do not use this website in an emergency.</span>
          </div>
        </div>
      </div>

      <DisclaimerBanner />

      <div className="prose-clinical mt-4">
        <h3>Why tracking symptoms matters</h3>
        <p>
          Side effects from GLP-1 and GLP-1/GIP medications are common, particularly during dose escalation. Tracking symptom type, severity, timing, and triggers can help you and your clinician identify patterns, adjust the management plan, and determine whether dose timing or food choices are contributing. This site's <Link to="/trackers" className="text-teal-600 hover:underline">side-effect tracker</Link> is designed to help you organize this information — not to interpret or treat it.
        </p>

        <h3>Common side effects (as reported in FDA prescribing information)</h3>
        <p className="text-sm text-slate-500 mb-3">
          The following are commonly reported adverse effects based on FDA-approved prescribing information for GLP-1 and GLP-1/GIP receptor agonists <CitationLink refKey="FDA_LABELS" />. This list is not exhaustive. Your actual prescribing information is the authoritative source — review it with your clinician or pharmacist.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-3 mb-6">
        {COMMON_SIDE_EFFECTS.map(({ effect, note }) => (
          <div key={effect} className="card">
            <p className="text-sm font-semibold text-navy-800 mb-1">{effect}</p>
            <p className="text-xs text-slate-600 leading-relaxed">{note}</p>
          </div>
        ))}
      </div>

      <div className="prose-clinical">
        <h3>Self-management vs. medical management</h3>
        <p>
          Some general comfort measures for mild nausea (eating slowly, avoiding large meals, staying upright after eating, staying hydrated) are commonly discussed. However, this site does not prescribe or recommend specific interventions for medication side effects. What is appropriate for you depends on your overall health, other medications, and clinical context.
        </p>
        <p>
          <strong>Do not stop, reduce, or delay your medication based on side effects without first contacting your prescribing clinician.</strong> Dose adjustments, timing changes, or supportive strategies should be made with your clinical team's guidance.
        </p>

        <h3>When to contact your clinician (non-emergency)</h3>
        <ul>
          <li>Side effects are persistent and not improving after several days</li>
          <li>Nausea or vomiting is affecting your ability to eat or drink adequately</li>
          <li>You are losing weight faster than expected or feel very weak</li>
          <li>You develop new or unexplained symptoms</li>
          <li>You have concerns about your medication or its side effects</li>
        </ul>
        <p>
          Use the <Link to="/trackers" className="text-teal-600 hover:underline">side-effect tracker</Link> to log symptoms by date and severity so you arrive at your appointment with organized data, not a vague recollection.
        </p>
      </div>

      <div className="mt-10 border-t border-slate-100 pt-8">
        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide mb-3">References</p>
        <ul className="space-y-2 text-sm text-slate-600">
          <li>[13] U.S. Food and Drug Administration. FDA prescribing information — semaglutide and tirzepatide. <a href="https://www.fda.gov/drugs/drug-approvals-and-databases/drugsfda-fda-approved-drug-products" className="text-teal-600 hover:underline" target="_blank" rel="noopener noreferrer">FDA Drug Database</a></li>
        </ul>
      </div>
    </div>
  )
}
