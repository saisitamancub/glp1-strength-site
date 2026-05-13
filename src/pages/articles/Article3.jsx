import { Link } from 'react-router-dom'
import { ChevronLeft, AlertTriangle } from 'lucide-react'
import CitationLink from '../../components/CitationLink'
import DisclaimerBanner from '../../components/DisclaimerBanner'

export default function Article3() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <Link to="/education" className="inline-flex items-center gap-1 text-sm text-teal-600 hover:underline mb-6">
        <ChevronLeft className="w-4 h-4" /> Back to Education
      </Link>

      <p className="section-label">Article 03 · 5 min read</p>
      <h1 className="text-2xl sm:text-3xl font-bold text-navy-800 mb-2 leading-snug">
        Resistance training: an important companion to weight loss
      </h1>
      <p className="text-slate-500 text-sm mb-6">Sources: AHA Resistance Training Statement (Circulation 2024), ACC Summary 2023</p>

      <DisclaimerBanner />

      <div className="mt-4 bg-red-50 border border-red-200 rounded-lg px-4 py-3 flex items-start gap-2 text-sm text-red-800">
        <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-red-500" />
        <p>
          <strong>Before starting or changing any exercise program:</strong> Discuss safety and appropriateness with your clinician, especially if you have cardiovascular disease, orthopedic limitations, frailty, pregnancy, severe symptoms, or prior exercise restrictions. This site does not prescribe exercise.
        </p>
      </div>

      <div className="prose-clinical mt-6">
        <h3>What resistance training is</h3>
        <p>
          Resistance training (also called strength training or weight training) refers to exercise that makes muscles work against a force — whether from weights, resistance bands, body weight, or machines. It is distinct from aerobic exercise (like walking, cycling, or swimming), though both forms have cardiovascular and metabolic benefits.
        </p>

        <h3>What the AHA scientific statement says</h3>
        <p>
          In 2024, the American Heart Association published a scientific statement on resistance exercise training in individuals with and without cardiovascular disease <CitationLink refKey="AHA_RESISTANCE" />. Key findings from that statement include:
        </p>
        <ul>
          <li>Resistance exercise training is associated with improvements in cardiovascular risk factors including blood pressure, lipids, insulin sensitivity, and body composition.</li>
          <li>Adults with established cardiovascular disease can often engage in resistance training safely with appropriate clearance and supervision — though individual assessment is essential.</li>
          <li>Resistance training is not a replacement for aerobic exercise; both have complementary benefits.</li>
          <li>The statement does not endorse a single "best" resistance training program — appropriate exercise varies by individual.</li>
        </ul>
        <p>
          An ACC summary of this statement highlights that resistance training is now considered an important component of cardiometabolic health — not just a tool for athletes <CitationLink refKey="ACC_RESISTANCE" />.
        </p>

        <h3>Why resistance training may be particularly relevant during GLP-1 therapy</h3>
        <p>
          When weight loss occurs, both fat mass and lean mass may decrease. Resistance training is one of the lifestyle strategies most commonly associated with supporting lean mass during caloric deficit in the broader research literature. The specific interaction between resistance training and GLP-1-therapy-related lean-mass changes is an area of ongoing research. Evidence is evolving.
        </p>
        <p>
          From a practical standpoint, maintaining or building strength during weight loss may support physical function, independence, metabolic rate, and long-term health outcomes. The degree to which any individual benefits from resistance training depends on their baseline health, training history, and other factors.
        </p>

        <h3>Questions to ask your clinician before starting resistance training</h3>
        <ul>
          <li>Is resistance training safe for me given my current health conditions?</li>
          <li>Are there any exercises, movements, or equipment I should avoid?</li>
          <li>Should I work with a physical therapist or certified exercise professional first?</li>
          <li>Are there any symptoms during exercise that should prompt me to stop and contact you?</li>
          <li>How does my current medication (including GLP-1 therapy) interact with exercise?</li>
        </ul>
        <p>
          Use the <Link to="/trackers" className="text-teal-600 hover:underline">Trackers page</Link> to log your resistance training sessions and bring that record to your clinician visit.
        </p>

        <h3>Important cautions</h3>
        <p>
          This article does not prescribe a specific workout program, frequency, load, or progression. Those decisions require individual assessment. Do not begin a new exercise program based solely on educational website content — discuss with your clinician or a qualified exercise professional first, especially if you are new to resistance training, have existing health conditions, or are experiencing symptoms on GLP-1 therapy such as fatigue, dizziness, or reduced appetite that might affect exercise tolerance.
        </p>
      </div>

      <div className="mt-10 border-t border-slate-100 pt-8">
        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide mb-3">References</p>
        <ul className="space-y-2 text-sm text-slate-600">
          <li>[9] Paluch AE et al. "Resistance Exercise Training in Individuals With and Without Cardiovascular Disease: 2023 Update." <em>Circulation</em>. 2024. <a href="https://www.ahajournals.org/doi/10.1161/CIR.0000000000001189" className="text-teal-600 hover:underline" target="_blank" rel="noopener noreferrer">Link</a></li>
          <li>[10] American College of Cardiology. "AHA Update on Resistance Exercise Training: Key Points." 2023. <a href="https://www.acc.org/latest-in-cardiology/articles/2023/12/11/12/42/aha-scientific-statement-resistance-exercise-training" className="text-teal-600 hover:underline" target="_blank" rel="noopener noreferrer">Link</a></li>
        </ul>
      </div>
    </div>
  )
}
