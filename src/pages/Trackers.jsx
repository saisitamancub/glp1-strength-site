import { useState } from 'react'
import { AlertTriangle, Printer, Plus, Trash2 } from 'lucide-react'

// ── Protein Tracker ──────────────────────────────────────────────────────────
function ProteinTracker() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const meals = ['Breakfast', 'Lunch', 'Dinner', 'Snack']
  const [checked, setChecked] = useState({})
  const toggle = key => setChecked(p => ({ ...p, [key]: !p[key] }))
  return (
    <div>
      <p className="text-sm text-slate-600 mb-4">Check each meal where you included a protein source. This is a habit-awareness tool, not a calorie counter.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              <th className="text-left py-2 pr-4 text-slate-500 font-medium">Meal</th>
              {days.map(d => <th key={d} className="text-center px-2 py-2 text-slate-500 font-medium">{d}</th>)}
            </tr>
          </thead>
          <tbody>
            {meals.map(meal => (
              <tr key={meal} className="border-t border-slate-100">
                <td className="py-2 pr-4 text-slate-700 font-medium">{meal}</td>
                {days.map(day => {
                  const key = `${meal}-${day}`
                  return (
                    <td key={day} className="text-center px-2 py-2">
                      <button
                        onClick={() => toggle(key)}
                        className={`w-6 h-6 rounded border-2 transition-colors ${checked[key] ? 'bg-teal-500 border-teal-500 text-white' : 'border-slate-300 hover:border-teal-400'}`}
                        aria-label={`${meal} ${day}`}
                      >
                        {checked[key] && <span className="text-xs">✓</span>}
                      </button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-400 mt-3">Habit-awareness tool only — not a calorie counter or prescribed gram target. Data stays in your browser only and is not sent to any server.</p>
    </div>
  )
}

// ── Training Log ─────────────────────────────────────────────────────────────
function TrainingLog() {
  const [sessions, setSessions] = useState([{ day: '', type: '', effort: '', notes: '' }])
  const update = (i, field, val) => setSessions(s => s.map((r, idx) => idx === i ? { ...r, [field]: val } : r))
  const add = () => setSessions(s => [...s, { day: '', type: '', effort: '', notes: '' }])
  const remove = i => setSessions(s => s.filter((_, idx) => idx !== i))
  return (
    <div>
      <p className="text-sm text-slate-600 mb-4">Log completed resistance training sessions. This does not prescribe an exercise plan — discuss exercise safety and appropriateness with your clinician before starting or changing a routine.</p>
      <div className="space-y-3">
        {sessions.map((s, i) => (
          <div key={i} className="grid grid-cols-2 sm:grid-cols-4 gap-2 items-start p-3 bg-slate-50 rounded-lg">
            <input className="input-field" placeholder="Day / Date" value={s.day} onChange={e => update(i, 'day', e.target.value)} />
            <select className="input-field" value={s.type} onChange={e => update(i, 'type', e.target.value)}>
              <option value="">Session type</option>
              <option>Full body</option><option>Upper body</option><option>Lower body</option>
              <option>Core / stability</option><option>Other</option>
            </select>
            <select className="input-field" value={s.effort} onChange={e => update(i, 'effort', e.target.value)}>
              <option value="">Effort (1–10)</option>
              {[...Array(10)].map((_, n) => <option key={n+1}>{n+1}</option>)}
            </select>
            <div className="flex gap-2">
              <input className="input-field flex-1" placeholder="Notes / symptoms" value={s.notes} onChange={e => update(i, 'notes', e.target.value)} />
              {sessions.length > 1 && <button onClick={() => remove(i)} className="text-slate-400 hover:text-red-500 p-1"><Trash2 className="w-4 h-4" /></button>}
            </div>
          </div>
        ))}
      </div>
      <button onClick={add} className="mt-3 inline-flex items-center gap-1 text-sm text-teal-600 hover:underline">
        <Plus className="w-4 h-4" /> Add session
      </button>
    </div>
  )
}

// ── Side-Effect Tracker ───────────────────────────────────────────────────────
function SideEffectTracker() {
  const symptoms = ['Nausea', 'Vomiting', 'Constipation', 'Diarrhea', 'Fatigue', 'Reflux', 'Reduced appetite', 'Other']
  const [log, setLog] = useState([{ date: '', symptom: '', severity: '', notes: '' }])
  const update = (i, field, val) => setLog(l => l.map((r, idx) => idx === i ? { ...r, [field]: val } : r))
  const add = () => setLog(l => [...l, { date: '', symptom: '', severity: '', notes: '' }])
  const remove = i => setLog(l => l.filter((_, idx) => idx !== i))
  return (
    <div>
      <p className="text-sm text-slate-600 mb-3">Log symptoms by date and severity to share with your clinician. Contact your clinician for any concerning, severe, persistent, or worsening symptoms — do not rely on this tracker to manage symptoms.</p>
      <div className="space-y-2">
        {log.map((entry, i) => (
          <div key={i} className="grid grid-cols-2 sm:grid-cols-4 gap-2 items-start p-3 bg-slate-50 rounded-lg">
            <input type="date" className="input-field" value={entry.date} onChange={e => update(i, 'date', e.target.value)} />
            <select className="input-field" value={entry.symptom} onChange={e => update(i, 'symptom', e.target.value)}>
              <option value="">Symptom</option>
              {symptoms.map(s => <option key={s}>{s}</option>)}
            </select>
            <select className="input-field" value={entry.severity} onChange={e => update(i, 'severity', e.target.value)}>
              <option value="">Severity (0–10)</option>
              {[...Array(11)].map((_, n) => <option key={n}>{n}</option>)}
            </select>
            <div className="flex gap-2">
              <input className="input-field flex-1" placeholder="Notes" value={entry.notes} onChange={e => update(i, 'notes', e.target.value)} />
              {log.length > 1 && <button onClick={() => remove(i)} className="text-slate-400 hover:text-red-500 p-1"><Trash2 className="w-4 h-4" /></button>}
            </div>
          </div>
        ))}
      </div>
      <button onClick={add} className="mt-3 inline-flex items-center gap-1 text-sm text-teal-600 hover:underline">
        <Plus className="w-4 h-4" /> Add entry
      </button>
    </div>
  )
}

// ── Hydration / Fiber Tracker ─────────────────────────────────────────────────
function HydrationTracker() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const [data, setData] = useState(days.reduce((a, d) => ({ ...a, [d]: { fluid: '', fiber: '' } }), {}))
  const update = (day, field, val) => setData(p => ({ ...p, [day]: { ...p[day], [field]: val } }))
  return (
    <div>
      <p className="text-sm text-slate-600 mb-4">Approximate daily fluid intake and fiber sources — a habit-awareness log, not a prescribed fluid or fiber target. Discuss hydration and nutrition goals with your clinician or a registered dietitian.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="text-left py-2 text-slate-500 font-medium pr-4">Day</th>
              <th className="text-left py-2 text-slate-500 font-medium pr-4">Fluids (cups/oz estimate)</th>
              <th className="text-left py-2 text-slate-500 font-medium">Fiber sources today</th>
            </tr>
          </thead>
          <tbody>
            {days.map(day => (
              <tr key={day} className="border-t border-slate-100">
                <td className="py-2 pr-4 font-medium text-slate-700">{day}</td>
                <td className="py-1 pr-4"><input className="input-field w-28" placeholder="e.g. 8 cups" value={data[day].fluid} onChange={e => update(day, 'fluid', e.target.value)} /></td>
                <td className="py-1"><input className="input-field w-full max-w-xs" placeholder="e.g. salad, beans, apple" value={data[day].fiber} onChange={e => update(day, 'fiber', e.target.value)} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ── Doctor Questions ──────────────────────────────────────────────────────────
function DoctorQuestions() {
  const [questions, setQuestions] = useState([''])
  const update = (i, val) => setQuestions(q => q.map((v, idx) => idx === i ? val : v))
  const add = () => setQuestions(q => [...q, ''])
  const remove = i => setQuestions(q => q.filter((_, idx) => idx !== i))
  return (
    <div>
      <p className="text-sm text-slate-600 mb-4">Build your question list before your next appointment — for visit preparation only. Print and bring it with you.</p>
      <div className="space-y-2">
        {questions.map((q, i) => (
          <div key={i} className="flex gap-2 items-center">
            <span className="text-slate-400 text-sm w-5 shrink-0">{i + 1}.</span>
            <input
              className="input-field flex-1"
              placeholder="Enter a question for your clinician..."
              value={q}
              onChange={e => update(i, e.target.value)}
            />
            {questions.length > 1 && (
              <button onClick={() => remove(i)} className="text-slate-400 hover:text-red-500 p-1"><Trash2 className="w-4 h-4" /></button>
            )}
          </div>
        ))}
      </div>
      <button onClick={add} className="mt-3 inline-flex items-center gap-1 text-sm text-teal-600 hover:underline">
        <Plus className="w-4 h-4" /> Add question
      </button>
      <div className="mt-4 p-3 bg-teal-50 rounded-lg text-sm text-teal-800">
        <strong>Tip:</strong> Common topics: medication side effects, dose timing, lab results, exercise safety, protein intake goals, blood pressure monitoring.
      </div>
    </div>
  )
}

// ── Main Trackers Page ────────────────────────────────────────────────────────
const TABS = [
  { id: 'protein', label: 'Protein Pattern', component: <ProteinTracker /> },
  { id: 'training', label: 'Training Log', component: <TrainingLog /> },
  { id: 'symptoms', label: 'Side Effects', component: <SideEffectTracker /> },
  { id: 'hydration', label: 'Hydration / Fiber', component: <HydrationTracker /> },
  { id: 'questions', label: 'Doctor Questions', component: <DoctorQuestions /> },
]

export default function Trackers() {
  const [activeTab, setActiveTab] = useState('protein')
  const active = TABS.find(t => t.id === activeTab)

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <p className="section-label">Interactive Tools</p>
      <h1 className="text-3xl font-bold text-navy-800 mb-3">Habit Trackers</h1>
      <p className="text-slate-600 mb-2">Tracker data stays in your browser only and is not sent to a server. Print entries to bring to appointments.</p>

      <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3 mb-6">
        <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />
        <p className="text-sm text-red-800">
          <strong>Do not enter emergency symptoms here.</strong> If you are experiencing chest pain, severe abdominal pain, persistent vomiting, fainting, severe shortness of breath, or any emergency — call 911 or go to the nearest emergency room immediately.
        </p>
      </div>

      {/* Tab nav */}
      <div className="flex flex-wrap gap-2 mb-6">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === id ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Active tracker */}
      <div className="card">
        <h2 className="text-lg font-bold text-navy-800 mb-4">{active.label}</h2>
        {active.component}
      </div>

      {/* Print button */}
      <div className="mt-6 flex justify-end">
        <button
          onClick={() => window.print()}
          className="btn-secondary text-sm py-2 flex items-center gap-2"
        >
          <Printer className="w-4 h-4" />
          Print / Save as PDF
        </button>
      </div>

      <p className="text-xs text-slate-400 mt-4 text-center">
        Tracker data stays in your browser only and is never sent to any server. Refreshing the page will clear entries. This site does not store or transmit health data.
      </p>

      <style>{`
        .input-field {
          border: 1px solid #e2e8f0;
          border-radius: 0.5rem;
          padding: 0.375rem 0.625rem;
          font-size: 0.875rem;
          color: #1e293b;
          background: white;
          width: 100%;
        }
        .input-field:focus {
          outline: 2px solid #0d9488;
          outline-offset: 1px;
        }
        @media print {
          nav, footer, button, .no-print { display: none !important; }
        }
      `}</style>
    </div>
  )
}
