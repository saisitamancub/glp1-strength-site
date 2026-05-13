import { REFERENCES } from '../data/references'

export default function CitationLink({ refKey }) {
  const ref = REFERENCES.find(r => r.key === refKey)
  if (!ref) return null
  return (
    <a
      href={ref.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center text-xs font-medium text-teal-700 bg-teal-50 border border-teal-100 rounded px-1.5 py-0.5 ml-0.5 hover:bg-teal-100 transition-colors"
      title={`${ref.authors} ${ref.journal} (${ref.year})`}
    >
      [{ref.id}]
    </a>
  )
}
