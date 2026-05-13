import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import CitationLink from '../../components/CitationLink'
import DisclaimerBanner from '../../components/DisclaimerBanner'

export default function Article1() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <Link to="/education" className="inline-flex items-center gap-1 text-sm text-teal-600 hover:underline mb-6">
        <ChevronLeft className="w-4 h-4" /> Back to Education
      </Link>

      <p className="section-label">Article 01 · 6 min read</p>
      <h1 className="text-2xl sm:text-3xl font-bold text-navy-800 mb-2 leading-snug">
        What GLP-1 and GLP-1/GIP medications do — and what they do not do
      </h1>
      <p className="text-slate-500 text-sm mb-6">Sources: SELECT (NEJM 2023), SURMOUNT-1 (NEJM 2022), ACC 2025 Guidance</p>

      <DisclaimerBanner />

      <div className="prose-clinical mt-6">
        <h3>How these medications work — in plain language</h3>
        <p>
          Glucagon-like peptide-1 (GLP-1) receptor agonists are a class of medications that mimic the action of a naturally occurring gut hormone called GLP-1. This hormone is released after eating and plays a role in insulin secretion, blood sugar regulation, gastric emptying, and appetite signaling in the brain. By activating GLP-1 receptors, these medications can reduce appetite and food intake, contribute to weight loss, and improve glycemic control in people with type 2 diabetes.
        </p>
        <p>
          Dual GLP-1/GIP receptor agonists, such as tirzepatide, activate both the GLP-1 receptor and the glucose-dependent insulinotropic polypeptide (GIP) receptor. GIP is another gut-derived hormone involved in insulin secretion and potentially fat metabolism. Activating both receptors appears to produce additive weight-loss effects in clinical trials compared with GLP-1 receptor agonist monotherapy, though direct head-to-head long-term cardiovascular outcomes data are still being gathered.
        </p>

        <h3>What major trials have shown</h3>
        <p>
          Semaglutide (a GLP-1 receptor agonist) produced substantial mean weight loss in large randomized controlled trials. In the SELECT trial, adults with overweight or obesity and established cardiovascular disease but without diabetes who received semaglutide experienced a statistically significant reduction in major adverse cardiovascular events (MACE) compared with placebo <CitationLink refKey="SELECT" /><CitationLink refKey="ACC_SELECT" />. The SELECT trial enrolled a specific, higher-cardiovascular-risk population; its findings should not be generalized to all adults taking GLP-1 medications.
        </p>
        <p>
          Tirzepatide (a dual GLP-1/GIP receptor agonist) demonstrated substantial weight loss in the SURMOUNT-1 trial, which enrolled adults with obesity or overweight with at least one weight-related comorbidity but without diabetes <CitationLink refKey="SURMOUNT1" /><CitationLink refKey="ACC_SURMOUNT1" />. Cardiovascular outcome data for tirzepatide are emerging and were not the primary endpoint of SURMOUNT-1.
        </p>

        <h3>What these medications do not do</h3>
        <p>
          These medications do not eliminate the importance of nutrition quality, physical activity, sleep, and ongoing medical monitoring. Weight loss achieved with medication may be partially reversed if the medication is discontinued without supporting lifestyle habits in place. Evidence is evolving on long-term weight maintenance, lean mass preservation, and outcomes after medication discontinuation.
        </p>
        <p>
          GLP-1 and GLP-1/GIP medications are not appropriate for everyone. Contraindications, precautions, and appropriate candidates are determined by a licensed clinician based on individual history, comorbidities, and goals. This site does not recommend, prescribe, or advise on medication selection or dosing.
        </p>

        <h3>ACC 2025 guidance on weight-management drugs</h3>
        <p>
          In 2025, the American College of Cardiology issued concise clinical guidance on the use of weight-management drugs, addressing patient selection, monitoring, and integration with cardiovascular care <CitationLink refKey="ACC_2025_GUIDANCE" />. Clinicians using these medications in patients with cardiovascular disease or risk factors are encouraged to review this guidance. Patients may find it helpful to ask their clinician how this guidance applies to their individual situation.
        </p>

        <h3>Key takeaway</h3>
        <p>
          GLP-1 and GLP-1/GIP medications are a meaningful advance in the treatment of obesity and related metabolic conditions. Their cardiovascular benefits have been demonstrated in selected populations — not broadly across all users. Discuss your specific risks, benefits, and monitoring plan with your own clinician.
        </p>
      </div>

      <div className="mt-10 border-t border-slate-100 pt-8">
        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide mb-3">References</p>
        <ul className="space-y-2 text-sm text-slate-600">
          <li>[1] Lincoff AM et al. "Semaglutide and Cardiovascular Outcomes in Obesity without Diabetes." <em>NEJM</em>. 2023. <a href="https://www.nejm.org/doi/full/10.1056/NEJMoa2307563" className="text-teal-600 hover:underline" target="_blank" rel="noopener noreferrer">Link</a></li>
          <li>[2] American College of Cardiology. SELECT Clinical Trial Summary. 2024. <a href="https://www.acc.org/Latest-in-Cardiology/Clinical-Trials/2023/11/11/17/27/select" className="text-teal-600 hover:underline" target="_blank" rel="noopener noreferrer">Link</a></li>
          <li>[4] Jastreboff AM et al. "Tirzepatide Once Weekly for the Treatment of Obesity." <em>NEJM</em>. 2022. <a href="https://www.nejm.org/doi/full/10.1056/NEJMoa2206038" className="text-teal-600 hover:underline" target="_blank" rel="noopener noreferrer">Link</a></li>
          <li>[5] ACC. SURMOUNT-1 Clinical Trial Summary. 2024. <a href="https://www.acc.org/Latest-in-Cardiology/Clinical-Trials/2022/06/03/18/23/surmount-1" className="text-teal-600 hover:underline" target="_blank" rel="noopener noreferrer">Link</a></li>
          <li>[11] ACC. "Issues Guidance on Weight Management Drugs." 2025. <a href="https://www.acc.org/latest-in-cardiology/articles/2025/03/weight-management-drugs-guidance" className="text-teal-600 hover:underline" target="_blank" rel="noopener noreferrer">Link</a></li>
        </ul>
      </div>
    </div>
  )
}
