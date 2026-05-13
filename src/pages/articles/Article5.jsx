import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import CitationLink from '../../components/CitationLink'
import DisclaimerBanner from '../../components/DisclaimerBanner'

export default function Article5() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <Link to="/education" className="inline-flex items-center gap-1 text-sm text-teal-600 hover:underline mb-6">
        <ChevronLeft className="w-4 h-4" /> Back to Education
      </Link>

      <p className="section-label">Article 05 · 6 min read</p>
      <h1 className="text-2xl sm:text-3xl font-bold text-navy-800 mb-2 leading-snug">
        Cardiometabolic health beyond the scale
      </h1>
      <p className="text-slate-500 text-sm mb-6">Sources: SELECT (NEJM 2023), ACC 2025 Guidance, AHA Diet &amp; Lifestyle, AHA Resistance Training Statement</p>

      <DisclaimerBanner />

      <div className="prose-clinical mt-6">
        <h3>Obesity, adiposity, and cardiometabolic risk</h3>
        <p>
          Excess adiposity — particularly visceral fat — is associated with increased risk for type 2 diabetes, hypertension, dyslipidemia, obstructive sleep apnea, and cardiovascular disease. The relationship between body weight, body fat distribution, and cardiovascular risk is complex and influenced by individual factors including genetics, metabolic health, lifestyle, and comorbidities.
        </p>
        <p>
          Weight loss — whether achieved through lifestyle changes, medication, or a combination — is associated with improvements in many cardiometabolic risk factors in eligible individuals. The magnitude and durability of benefit vary by individual and method.
        </p>

        <h3>What the SELECT trial showed — and its limits</h3>
        <p>
          The SELECT trial demonstrated that in adults with overweight or obesity and established cardiovascular disease but without type 2 diabetes, semaglutide significantly reduced the composite of cardiovascular death, non-fatal myocardial infarction, and non-fatal stroke compared with placebo <CitationLink refKey="SELECT" /><CitationLink refKey="AHA_SELECT" />. This was an important finding.
        </p>
        <p>
          However, SELECT enrolled a specific population — adults with pre-existing cardiovascular disease. Cardiovascular benefits demonstrated in this group cannot be generalized to all adults taking semaglutide or all adults with obesity. Whether younger, lower-risk individuals without established CVD experience the same cardiovascular benefit is not established by SELECT. ACC guidance reinforces the importance of population-specific interpretation <CitationLink refKey="ACC_2025_GUIDANCE" />.
        </p>

        <h3>Lifestyle habits remain important</h3>
        <p>
          Lifestyle habits remain important alongside medical treatment. AHA diet and lifestyle recommendations support a dietary pattern rich in vegetables, fruits, whole grains, legumes, nuts, and lean proteins, with limited saturated fat, sodium, added sugars, and ultra-processed foods <CitationLink refKey="AHA_DIET" />. These principles support cardiometabolic health whether or not medications are part of a person's care — they are not a replacement for clinician-prescribed treatment.
        </p>
        <p>
          Physical activity, including both aerobic exercise and resistance training, contributes to cardiometabolic health beyond the effect of weight loss alone <CitationLink refKey="AHA_RESISTANCE" />. Resistance training in particular has been shown to improve blood pressure, insulin sensitivity, lipids, and body composition in appropriate individuals <CitationLink refKey="AHA_RESISTANCE" />. See <Link to="/education/article-3" className="text-teal-600 hover:underline">Article 3</Link> for more on resistance training.
        </p>

        <h3>The role of ongoing monitoring</h3>
        <p>
          Cardiometabolic health is not a single number — it is a pattern across time, involving blood pressure, glycemic markers, lipid levels, body composition, physical function, symptoms, and quality of life. Regular follow-up with a clinician, monitoring of clinician-ordered labs, and tracking symptoms and habits are all part of a comprehensive approach.
        </p>
        <p>
          This site offers tools to help organize that self-monitoring — not to interpret results or guide clinical decisions. Evidence is evolving on the long-term cardiometabolic outcomes of GLP-1 therapy beyond the populations and durations studied in current trials.
        </p>

        <h3>What to discuss with your clinician</h3>
        <ul>
          <li>Does my cardiovascular risk profile put me in the population that demonstrated benefit in SELECT or similar trials?</li>
          <li>What cardiometabolic markers should I be monitoring, and how often?</li>
          <li>How should lifestyle changes be integrated alongside my medication?</li>
          <li>What are the risks, benefits, and alternatives for my specific situation?</li>
        </ul>
      </div>

      <div className="mt-10 border-t border-slate-100 pt-8">
        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide mb-3">References</p>
        <ul className="space-y-2 text-sm text-slate-600">
          <li>[1] Lincoff AM et al. "Semaglutide and Cardiovascular Outcomes in Obesity without Diabetes." <em>NEJM</em>. 2023. <a href="https://www.nejm.org/doi/full/10.1056/NEJMoa2307563" className="text-teal-600 hover:underline" target="_blank" rel="noopener noreferrer">Link</a></li>
          <li>[3] AHA Newsroom. SELECT trial report. 2023. <a href="https://newsroom.heart.org/news/heart-medication-semaglutide-reduces-risk-of-serious-heart-events-by-20-in-adults-with-cardiovascular-disease-and-obesity" className="text-teal-600 hover:underline" target="_blank" rel="noopener noreferrer">Link</a></li>
          <li>[9] Paluch AE et al. "Resistance Exercise Training." <em>Circulation</em>. 2024. <a href="https://www.ahajournals.org/doi/10.1161/CIR.0000000000001189" className="text-teal-600 hover:underline" target="_blank" rel="noopener noreferrer">Link</a></li>
          <li>[11] ACC. "Issues Guidance on Weight Management Drugs." 2025. <a href="https://www.acc.org/latest-in-cardiology/articles/2025/03/weight-management-drugs-guidance" className="text-teal-600 hover:underline" target="_blank" rel="noopener noreferrer">Link</a></li>
          <li>[12] AHA. Diet and Lifestyle Recommendations. 2026. <a href="https://www.heart.org/en/healthy-living/healthy-eating/eat-smart/nutrition-basics/aha-diet-and-lifestyle-recommendations" className="text-teal-600 hover:underline" target="_blank" rel="noopener noreferrer">Link</a></li>
        </ul>
      </div>
    </div>
  )
}
