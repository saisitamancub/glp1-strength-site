import { Shield, BookOpen, Heart } from 'lucide-react'

export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <p className="section-label">About This Site</p>
      <h1 className="text-3xl font-bold text-navy-800 mb-8">About GLP-1 Strength &amp; Metabolic Support</h1>

      <div className="prose-clinical">
        <p>
          Created by a cardiology physician with an interest in cardiometabolic prevention, patient education, and practical health tools. This website is educational only.
        </p>
        <p className="font-medium text-navy-700">
          This site is independent and is not affiliated with any medication manufacturer, hospital, employer, or professional society.
        </p>
        <p>
          The goal of this site is simple: adults taking GLP-1 or GLP-1/GIP medications often have significant unmet needs around practical guidance — how to support muscle mass, how to organize side effects, what questions to ask their clinician, and how to understand the evidence behind these medications without hype in either direction.
        </p>
        <p>
          Every article on this site is grounded in peer-reviewed literature and major cardiology and endocrinology society guidance, with inline citations linking directly to source material. Where evidence is limited or evolving, this site says so explicitly. Benefits are not overstated, and limitations are not minimized.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 mt-10">
        <div className="card text-center">
          <BookOpen className="w-8 h-8 text-teal-600 mx-auto mb-3" />
          <p className="font-semibold text-navy-800 text-sm mb-1">Evidence-Based</p>
          <p className="text-xs text-slate-600">Every claim cites primary sources from peer-reviewed journals and major medical societies.</p>
        </div>
        <div className="card text-center">
          <Shield className="w-8 h-8 text-teal-600 mx-auto mb-3" />
          <p className="font-semibold text-navy-800 text-sm mb-1">Medically Responsible</p>
          <p className="text-xs text-slate-600">No prescribing, no dosing advice, no physician-patient relationship. Education only.</p>
        </div>
        <div className="card text-center">
          <Heart className="w-8 h-8 text-teal-600 mx-auto mb-3" />
          <p className="font-semibold text-navy-800 text-sm mb-1">Patient-Centered</p>
          <p className="text-xs text-slate-600">Designed to help you prepare better questions and have more productive clinician visits.</p>
        </div>
      </div>

      <div className="mt-10 card bg-slate-50 border-slate-200">
        <p className="text-sm font-semibold text-navy-800 mb-2">Disclosures</p>
        <ul className="space-y-1.5 text-sm text-slate-600">
          <li>• Independent. Not affiliated with any medication manufacturer, hospital, employer, or professional society.</li>
          <li>• References to ACC, AHA, FDA, ACSM, NEJM, and other journals are citations only — not endorsements, and this site is not affiliated with or approved by any of them.</li>
          <li>• No institutional logos are used. No endorsement is implied.</li>
          <li>• Some product links may become affiliate links in the future. If so, this will be clearly disclosed per FTC guidelines.</li>
        </ul>
      </div>
    </div>
  )
}
