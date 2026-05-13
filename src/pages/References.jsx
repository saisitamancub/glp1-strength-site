import { REFERENCES, TOPICS } from '../data/references'
import { ExternalLink } from 'lucide-react'

export default function References() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <p className="section-label">Source Library</p>
      <h1 className="text-3xl font-bold text-navy-800 mb-3">References</h1>
      <p className="text-slate-600 mb-2 max-w-2xl">
        All citations used on this site are listed below, organized by topic. Inline numbers in articles link back to these sources.
      </p>
      <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-sm text-amber-800 mb-10">
        References are provided for educational transparency. Linking to a source does not imply that this site is endorsed by, affiliated with, or approved by the publishing journal, organization, or authors.
      </div>

      {TOPICS.map(topic => {
        const refs = REFERENCES.filter(r => r.topic === topic)
        if (!refs.length) return null
        return (
          <div key={topic} className="mb-10">
            <h2 className="text-lg font-bold text-navy-800 mb-4 pb-2 border-b border-slate-100">{topic}</h2>
            <div className="space-y-3">
              {refs.map(ref => (
                <div key={ref.id} className="card flex items-start gap-4">
                  <span className="shrink-0 w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center text-teal-700 font-bold text-sm">
                    {ref.id}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-navy-800 leading-snug mb-0.5">{ref.title}</p>
                    <p className="text-xs text-slate-500 mb-1">
                      {ref.authors} · <em>{ref.journal}</em> · {ref.year}
                    </p>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-teal-600 hover:underline"
                    >
                      <ExternalLink className="w-3 h-3" /> View source
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      })}

    </div>
  )
}
