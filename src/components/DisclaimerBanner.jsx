import { Info } from 'lucide-react'

export default function DisclaimerBanner() {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3 my-6">
      <Info className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
      <p className="text-sm text-amber-800 leading-relaxed">
        <strong>Educational only.</strong> This information does not constitute medical advice, diagnosis, or treatment. It does not replace your clinician. Always discuss medications, exercise plans, symptoms, and health decisions with your own licensed healthcare provider.
      </p>
    </div>
  )
}
