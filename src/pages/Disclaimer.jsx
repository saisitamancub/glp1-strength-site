import { AlertTriangle } from 'lucide-react'

export default function Disclaimer() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <p className="section-label">Legal</p>
      <h1 className="text-3xl font-bold text-navy-800 mb-8">Disclaimer</h1>

      <div className="prose-clinical space-y-5">
        <p>
          This website provides general educational information and self-organization tools only. It does not provide medical advice, diagnosis, treatment, prescribing, medication dosing, medication adjustment, or individualized clinical recommendations. Use of this website does not create a physician-patient relationship.
        </p>

        <p>
          GLP-1 and GLP-1/GIP medications should be prescribed, dosed, and monitored by a licensed clinician. Do not start, stop, change, increase, decrease, or combine medications based on information from this website.
        </p>

        <p>
          The information on this website may not apply to your individual health situation. Always discuss medical questions, symptoms, medication side effects, exercise plans, nutrition changes, supplements, pregnancy, surgery, and medical conditions with your own licensed clinician before making changes.
        </p>

        <p>
          This website does not provide emergency medical advice or emergency care guidance. It is not a substitute for emergency medical services.
        </p>

        <p>
          This website is not affiliated with, endorsed by, or sponsored by any hospital, employer, pharmaceutical company, professional society, or medication manufacturer.
        </p>

        <p className="text-sm text-slate-500">Last reviewed: May 2026</p>
      </div>

      <div className="mt-8 bg-red-50 border border-red-300 rounded-xl p-6 flex items-start gap-3">
        <AlertTriangle className="w-6 h-6 text-red-600 mt-0.5 shrink-0" />
        <div>
          <p className="text-red-800 font-semibold mb-1">Emergency symptoms — act immediately</p>
          <p className="text-red-800 text-sm">
            If you experience chest pain, severe shortness of breath, fainting, stroke-like symptoms, severe abdominal pain, persistent vomiting, inability to keep fluids down, signs of dehydration, severe allergic reaction, confusion, severe weakness, or any emergency symptoms — seek urgent medical care or call emergency services (911) immediately. This website is not an emergency resource.
          </p>
        </div>
      </div>
    </div>
  )
}
