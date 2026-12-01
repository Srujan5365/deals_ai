import { useNavigate } from 'react-router-dom'
import { Badge } from '../components/Badge'
import { StatsCard } from '../components/StatsCard'
import { ToastManager, useToast } from '../components/Toast'

const conditions = [
  { name: 'Financing', due: 'Oct 15 · 18:00', outcome: 'No outcome received' },
  { name: 'Inspection', due: 'Oct 15 · 18:00', outcome: 'Waiver received · Review pending' },
]

const timelineEvents = [
  { date: 'Oct 15 · Condition outcomes due', desc: 'Coordinator monitors received evidence.' },
  { date: 'Day after due date · Follow-up', desc: 'Draft request if still unresolved. Day-count convention needs confirmation.' },
  { date: 'Nov 20 · Pre-closing reminder', desc: 'Proposed from amended closing date. Awaiting QA.' },
  { date: 'Nov 27 · Closing', desc: 'Date does not automatically confirm completion.' },
]

export default function Deadlines() {
  const navigate = useNavigate()
  const { msg, show, dismiss } = useToast()

  return (
    <div>
      <ToastManager message={msg} onDismiss={dismiss} />

      <div className="mb-6">
        <div className="eyebrow mb-1">Deals operations</div>
        <h1 className="text-3xl font-bold tracking-tight text-ink">Conditions &amp; dates</h1>
        <p className="text-muted mt-1">Monitor contractual dates and review condition outcomes before progressing.</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatsCard value="1" label="Due today" />
        <StatsCard value="2" label="Outcome unresolved" />
        <StatsCard value="3" label="Closing this week" />
        <StatsCard value="1" label="Amendment review" />
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Conditions table */}
        <div className="card">
          <h2 className="font-bold text-base mb-3">24 Maple Avenue · Conditions</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  {['Condition', 'Due', 'Outcome'].map(h => (
                    <th key={h} className="table-th">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {conditions.map(c => (
                  <tr key={c.name}>
                    <td className="table-td font-medium">{c.name}</td>
                    <td className="table-td text-sm">{c.due}</td>
                    <td className="table-td">
                      <Badge variant="amber">{c.outcome}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="py-4 border-t border-line">
            <div className="font-semibold text-sm mb-2">Firm confirmation gate</div>
            <p className="text-xs text-muted mb-3">
              Review exact APS condition wording, dates, signatures, and all required outcomes. An expired condition requires owner review.
            </p>
            <div className="flex gap-2">
              <button
                className="btn"
                onClick={() => {
                  navigate('/qa')
                  show('Prototype uses the amendment review batch. Production opens the selected outcome batch.')
                }}
              >
                Review outcome documents
              </button>
              <button className="btn" disabled>Confirm firm</button>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="card">
          <h2 className="font-bold text-base mb-4">Upcoming work</h2>
          <div className="border-l-2 border-teal-light pl-6 space-y-6">
            {timelineEvents.map((e, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 bg-teal rounded-full" />
                <div className="font-semibold text-sm">{e.date}</div>
                <p className="text-xs text-muted mt-0.5">{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Additional deals conditions */}
      <div className="card mt-5">
        <h2 className="font-bold text-base mb-3">Other active conditions</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                {['Deal', 'Condition', 'Due', 'Status', 'Owner'].map(h => (
                  <th key={h} className="table-th">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { deal: '92 Oak Street · D-1045', condition: 'Financing', due: 'Dec 1 · 18:00', status: 'Awaiting', owner: 'Buyer agent' },
                { deal: '92 Oak Street · D-1045', condition: 'Inspection', due: 'Dec 1 · 18:00', status: 'Awaiting', owner: 'Buyer' },
                { deal: '18 Cedar Lane · D-1043', condition: 'None — Firm', due: 'N/A', status: 'Completed', owner: 'Coordinator' },
              ].map((row, i) => (
                <tr key={i}>
                  <td className="table-td font-medium">{row.deal}</td>
                  <td className="table-td">{row.condition}</td>
                  <td className="table-td text-sm">{row.due}</td>
                  <td className="table-td">
                    <Badge variant={row.status === 'Completed' ? 'green' : 'amber'}>{row.status}</Badge>
                  </td>
                  <td className="table-td text-sm">{row.owner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
