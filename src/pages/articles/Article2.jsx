import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import CitationLink from '../../components/CitationLink'
import DisclaimerBanner from '../../components/DisclaimerBanner'

export default function Article2() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <Link to="/education" className="inline-flex items-center gap-1 text-sm text-teal-600 hover:underline mb-6">
        <ChevronLeft className="w-4 h-4" /> Back to Education
      </Link>

      <p className="section-label">Article 02 · 7 min read</p>
      <h1 className="text-2xl sm:text-3xl font-bold text-navy-800 mb-2 leading-snug">
        Why muscle preservation matters during weight loss
      </h1>
      <p className="text-slate-500 text-sm mb-6">Sources: Wilding et al. 2021, Linge et al. Circulation 2024, SURMOUNT-1 body composition 2025</p>

      <DisclaimerBanner />

      <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-sm text-amber-800">
        <strong>Evidence note:</strong> Body-composition research in GLP-1 therapy is an active area of study. The data summarized here reflect findings from published substudies and analyses. Evidence is evolving. Discuss your individual situation with your clinician.
      </div>

      <div className="prose-clinical mt-6">
        <h3>What is "lean mass" and how is it measured?</h3>
        <p>
          Body weight is composed of fat mass and "lean mass." Lean mass is not identical to skeletal muscle — it includes skeletal muscle, water (including intracellular and extracellular fluid), organ tissue, bone, and connective tissue. This distinction matters because a reduction in lean mass during weight loss does not necessarily indicate equivalent loss of functional skeletal muscle. However, it is a signal worth monitoring and discussing with your clinician.
        </p>
        <p>
          Body composition is typically assessed in research settings using methods such as dual-energy X-ray absorptiometry (DXA) or MRI. In clinical practice, access to these tools varies. Simple measures like grip strength, walking speed, and functional assessment may provide additional practical information, but interpretation should be done with a clinician.
        </p>

        <h3>What body-composition data from GLP-1 trials show</h3>
        <p>
          In the STEP 1 trial body-composition substudy, adults treated with semaglutide experienced reductions in both fat mass and lean mass, with a proportionally greater reduction in fat mass <CitationLink refKey="STEP1_BODY" />. This pattern — greater fat-mass loss relative to lean-mass loss — is generally considered more favorable than equal proportional reductions, though the functional significance depends on many individual factors.
        </p>
        <p>
          A 2024 analysis published in <em>Circulation</em> by Linge et al. examined muscle mass in the context of GLP-1 receptor agonist use and highlighted the importance of monitoring lean mass and functional outcomes alongside weight-loss metrics <CitationLink refKey="LINGE_CIRC" />. The authors' findings support ongoing discussion about strategies to support lean mass during GLP-1 therapy.
        </p>
        <p>
          In the SURMOUNT-1 body-composition analysis, tirzepatide-treated adults also experienced reductions in both fat mass and lean mass, with the majority of lost weight attributable to fat <CitationLink refKey="SURMOUNT1_BODY" />. As with semaglutide studies, the long-term functional and clinical implications of lean-mass changes in this context continue to be studied.
        </p>

        <h3>Why functional muscle matters beyond aesthetics</h3>
        <p>
          Skeletal muscle plays roles in metabolic rate, glucose utilization, physical function, fall prevention, and long-term independence. Sarcopenia — the age-related loss of muscle mass and strength — is associated with adverse health outcomes. While GLP-1 therapy-related lean-mass changes are different in context from age-related sarcopenia, the general principle that supporting muscle mass and function is beneficial is well established in the broader literature.
        </p>
        <p>
          For adults who are older, already have lower muscle mass, have functional limitations, or have other relevant medical conditions, lean-mass preservation during weight loss is an especially important topic to discuss with a clinician. This site does not determine who is at risk or provide individualized guidance — that is the role of your healthcare provider.
        </p>

        <h3>What "muscle preservation" can mean practically</h3>
        <p>
          The general strategies associated with supporting lean mass during caloric deficit or weight loss include adequate protein intake and resistance exercise — both areas that your clinician, a registered dietitian, and a qualified exercise professional can help you with. This site provides organizational tools and educational frameworks to help you track habits and prepare better questions for those conversations. It does not prescribe a specific protein target or exercise regimen.
        </p>
        <p>
          Evidence is evolving on optimal protein intake patterns, resistance training protocols, and their specific effects during GLP-1 therapy. Discuss these topics with your clinician before making significant changes to your diet or exercise routine, especially if you have cardiovascular disease, orthopedic limitations, kidney disease, or other relevant conditions.
        </p>
      </div>

      <div className="mt-10 border-t border-slate-100 pt-8">
        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide mb-3">References</p>
        <ul className="space-y-2 text-sm text-slate-600">
          <li>[6] Wilding JPH et al. "Impact of Semaglutide on Body Composition." <em>Obesity (STEP 1 substudy)</em>. 2021. <a href="https://pubmed.ncbi.nlm.nih.gov/34399031/" className="text-teal-600 hover:underline" target="_blank" rel="noopener noreferrer">Link</a></li>
          <li>[7] Linge J et al. "Muscle Mass and Glucagon-Like Peptide-1 Receptor Agonists." <em>Circulation</em>. 2024. <a href="https://www.ahajournals.org/doi/10.1161/CIRCULATIONAHA.123.067551" className="text-teal-600 hover:underline" target="_blank" rel="noopener noreferrer">Link</a></li>
          <li>[8] Look M et al. "Body composition changes during weight reduction with tirzepatide in the SURMOUNT-1 study of adults with obesity or overweight." <em>Diabetes, Obesity and Metabolism</em>. 2025. <a href="https://pubmed.ncbi.nlm.nih.gov/39996356/" className="text-teal-600 hover:underline" target="_blank" rel="noopener noreferrer">PubMed 39996356</a> · <a href="https://dom-pubs.onlinelibrary.wiley.com/doi/10.1111/dom.16275" className="text-teal-600 hover:underline" target="_blank" rel="noopener noreferrer">DOI 10.1111/dom.16275</a></li>
        </ul>
      </div>
    </div>
  )
}
