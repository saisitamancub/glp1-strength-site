import { Link } from 'react-router-dom'
import { ChevronRight, BookOpen } from 'lucide-react'
import DisclaimerBanner from '../components/DisclaimerBanner'

const ARTICLES = [
  {
    to: '/education/article-1',
    num: '01',
    title: 'What GLP-1 and GLP-1/GIP medications do — and what they do not do',
    summary: 'A plain-language explanation of how these medications work, major trial results, and why benefits are population-specific.',
    refs: ['SELECT', 'SURMOUNT-1', 'ACC 2025 Guidance'],
    time: '6 min read',
  },
  {
    to: '/education/article-2',
    num: '02',
    title: 'Why muscle preservation matters during weight loss',
    summary: 'Weight loss can include both fat mass and lean mass. Evidence from body-composition substudies and what it means for everyday function.',
    refs: ['STEP 1 substudy', 'Linge et al. Circulation 2024', 'SURMOUNT-1 body composition'],
    time: '7 min read',
  },
  {
    to: '/education/article-3',
    num: '03',
    title: 'Resistance training: an important companion to weight loss',
    summary: 'What the AHA scientific statement on resistance training says, and how to prepare better questions for your clinician about exercise.',
    refs: ['AHA Resistance Training Statement, Circulation 2024'],
    time: '5 min read',
  },
  {
    to: '/education/article-4',
    num: '04',
    title: 'What to track besides weight',
    summary: 'Energy, protein patterns, training consistency, symptoms, and labs — a framework for more complete self-monitoring.',
    refs: ['AHA/ACC Prevention Guidance'],
    time: '5 min read',
  },
  {
    to: '/education/article-5',
    num: '05',
    title: 'Cardiometabolic health beyond the scale',
    summary: 'Body weight, cardiometabolic risk, and where lifestyle habits still matter even when medications are used.',
    refs: ['SELECT', 'ACC 2025', 'AHA Diet & Lifestyle'],
    time: '6 min read',
  },
  {
    to: '/education/article-6',
    num: '06',
    title: 'Side effects: organize symptoms, don\'t self-manage blindly',
    summary: 'Common side effects, how to track them, red-flag symptoms requiring urgent care, and when to contact your clinician.',
    refs: ['FDA prescribing information'],
    time: '5 min read',
  },
]

export default function Education() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <p className="section-label">Evidence-Based Education</p>
      <h1 className="text-3xl font-bold text-navy-800 mb-3">GLP-1 Education Library</h1>
      <p className="text-slate-600 mb-2 max-w-2xl">
        Each article is grounded in peer-reviewed literature and major cardiology/endocrinology society guidance. Inline citations link directly to source material.
      </p>
      <DisclaimerBanner />

      <div className="space-y-4 mt-2">
        {ARTICLES.map(({ to, num, title, summary, refs, time }) => (
          <Link
            key={to}
            to={to}
            className="card flex items-start gap-5 hover:shadow-md hover:border-teal-200 transition-all group"
          >
            <div className="shrink-0 w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-teal-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-slate-400 mb-0.5 font-mono">Article {num} · {time}</p>
              <h2 className="text-base font-semibold text-navy-800 group-hover:text-teal-700 leading-snug mb-1">{title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{summary}</p>
              <p className="text-xs text-slate-400 mt-2">Sources: {refs.join(', ')}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-teal-500 shrink-0 mt-1 transition-colors" />
          </Link>
        ))}
      </div>

      <div className="mt-10 card bg-slate-50 border-slate-200">
        <p className="text-sm text-slate-600">
          <strong>Note on citations:</strong> All claims on this site include inline numbered citations linking to primary sources. Where evidence is limited or evolving, we use language such as "evidence is evolving" or "discuss with your clinician." We do not overstate benefits or make blanket statements about risk or safety.
        </p>
      </div>
    </div>
  )
}
