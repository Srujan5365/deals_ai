import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '../components/Badge'
import { ToastManager, useToast } from '../components/Toast'

const packages = [
  {
    id: 1,
    from: 'Jordan Lee',
    subject: 'Amendment — 24 Maple Avenue',
    received: 'Today · 09:12 · 1 attachment',
    match: 'Matched to D-1042',
    status: 'Ready',
    attachments: [{ name: 'Amendment.pdf', type: 'Amendment', version: 'v2 · New' }],
  },
  {
    id: 2,
    from: 'Agent submission',
    subject: 'Purchase package — 92 Oak Street',
    received: 'Today · 08:45 · 4 attachments',
    match: 'New deal candidate',
    status: 'Ready',
    attachments: [
      { name: 'APS.pdf', type: 'Agreement of Purchase and Sale', version: 'v1 · New' },
      { name: 'CCR.pdf', type: 'Confirmation of Cooperation', version: 'v1 · New' },
      { name: 'Schedule B.pdf', type: 'Schedule', version: 'v1 · New' },
    ],
  },
  {
    id: 3,
    from: 'Lawyer office',
    subject: 'Completion confirmation',
    received: 'Yesterday · 16:20 · 1 attachment',
    match: 'Needs manual match',
    status: 'Needs match',
    attachments: [{ name: 'Completion_Confirmation.pdf', type: 'Closing document', version: 'v1 · New' }],
  },
]

export default function Inbox() {
  const navigate = useNavigate()
  const { msg, show, dismiss } = useToast()
  const [selected, setSelected] = useState(packages[0])

  return (
    <div>
      <ToastManager message={msg} onDismiss={dismiss} />

      {/* Heading */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <div className="eyebrow mb-1">Deals operations</div>
          <h1 className="text-3xl font-bold tracking-tight text-ink">Intake inbox</h1>
          <p className="text-muted mt-1">Associate new arrivals with a deal before processing.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Package list */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-base">Incoming packages</h2>
            <Badge variant="green">3 new</Badge>
          </div>

          <div className="divide-y divide-line">
            {packages.map(pkg => (
              <div
                key={pkg.id}
                className={`py-4 cursor-pointer transition-colors ${selected.id === pkg.id ? 'bg-teal-light -mx-5 px-5 rounded' : ''}`}
                onClick={() => setSelected(pkg)}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-sm">{pkg.from}</span>
                  <Badge variant={pkg.status === 'Needs match' ? 'amber' : 'green'}>{pkg.status}</Badge>
                </div>
                <div className="text-sm text-ink">{pkg.subject}</div>
                <div className="text-xs text-muted mt-0.5">{pkg.received} · {pkg.match}</div>
                <div className="mt-2">
                  {pkg.status === 'Needs match' ? (
                    <button
                      className="btn text-xs py-1"
                      onClick={e => {
                        e.stopPropagation()
                        show('Select an existing deal or create a new record after confirming the parties and address.')
                      }}
                    >
                      Resolve match
                    </button>
                  ) : (
                    <button
                      className="btn text-xs py-1"
                      onClick={e => { e.stopPropagation(); navigate('/detail') }}
                    >
                      Review package
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected package detail */}
        <div className="card">
          <div className="eyebrow mb-1">Selected package</div>
          <h2 className="font-bold text-base mb-1">{selected.subject}</h2>
          <p className="text-muted text-xs mb-4">Original message and document versions are retained.</p>

          {selected.id === 1 && (
            <div className="border-l-4 border-amber bg-amber-bg px-4 py-3 rounded-r-lg mb-4 text-sm">
              AI proposes a closing-date change. Confirm it in QA before any calendar or system update.
            </div>
          )}

          {/* Attachments table */}
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  {['Attachment', 'Classification', 'Version'].map(h => (
                    <th key={h} className="table-th">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {selected.attachments.map(att => (
                  <tr key={att.name}>
                    <td className="table-td font-medium">{att.name}</td>
                    <td className="table-td">{att.type}</td>
                    <td className="table-td"><Badge variant="green">{att.version}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Associated deal */}
          <div className="py-3 border-t border-line">
            <div className="text-xs font-semibold mb-1">Associated deal</div>
            <div className="text-sm text-ink">
              {selected.match.includes('Matched') ? 'D-1042 · 24 Maple Avenue · Sale' : selected.match}
            </div>
            <div className="text-xs text-muted mt-0.5">
              {selected.match.includes('Matched')
                ? 'Match basis: address + parties. Review ambiguous matches manually.'
                : 'Manual match required. Search by address or parties.'}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-4 border-t border-line mt-2">
            <Badge variant="green">Duplicate check: Clear</Badge>
            <button className="btn btn-primary" onClick={() => navigate('/qa')}>
              Review extracted change
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
