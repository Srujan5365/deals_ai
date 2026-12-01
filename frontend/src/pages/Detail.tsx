import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '../components/Badge'
import { ToastManager, useToast } from '../components/Toast'

type Tab = 'documents' | 'parties' | 'changeset'

const docChecklist = [
  { name: 'Accepted APS', status: 'Validated', source: 'Email · v1' },
  { name: 'Confirmation of Cooperation', status: 'Validated', source: 'Email · v1' },
  { name: 'Amendment', status: 'Received pending review', source: 'Email · v2' },
  { name: 'Deposit receipt', status: 'Not received', source: 'Pending Head Office' },
  { name: 'Lawyer details', status: 'Correction required', source: 'Email' },
  { name: 'Seller FINTRAC', status: 'Applicability review', source: 'Listing folder' },
]

const changeDestinations = [
  { dest: 'Asana', change: 'Closing date field', status: 'Awaiting QA' },
  { dest: 'Calendar', change: 'Replace closing + one-week reminder', status: 'Awaiting QA' },
  { dest: 'SkySlope', change: 'Closing date + amendment version', status: 'Awaiting QA' },
  { dest: 'FUB', change: 'Closing date', status: 'Awaiting QA' },
  { dest: 'TRREB', change: 'Prepare reporting review task', status: 'Human task required' },
]

export default function Detail() {
  const navigate = useNavigate()
  const { msg, show, dismiss } = useToast()
  const [tab, setTab] = useState<Tab>('documents')
  const [requested, setRequested] = useState(false)

  return (
    <div>
      <ToastManager message={msg} onDismiss={dismiss} />

      {/* Deal header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <div className="eyebrow mb-1">Deals operations</div>
          <h1 className="text-3xl font-bold tracking-tight text-ink">24 Maple Avenue</h1>
          <p className="text-muted mt-1">D-1042 · Sale · Agent: Jordan Lee · Assigned to: Deals Coordinator</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/qa')}>
          Open QA review
        </button>
      </div>

      {/* Status bar */}
      <div className="flex flex-wrap gap-2 mb-5">
        <Badge variant="purple">Transaction: Conditional</Badge>
        <Badge variant="amber">Documents: Review required</Badge>
        <Badge variant="red">Financial: Deposit short</Badge>
        <Badge variant="amber">Processing: Human review</Badge>
      </div>

      {/* Tabs */}
      <div className="flex gap-5 border-b border-line mb-5">
        {([['documents', 'Documents'], ['parties', 'Parties'], ['changeset', 'Change Set']] as [Tab, string][]).map(([t, l]) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`pb-3 text-sm border-b-2 transition-colors ${tab === t ? 'border-teal text-teal font-medium' : 'border-transparent text-muted hover:text-ink'}`}
          >
            {l}
          </button>
        ))}
      </div>

      {tab === 'documents' && (
        <div className="grid grid-cols-2 gap-5">
          {/* Doc checklist */}
          <div className="card">
            <h2 className="font-bold text-base mb-1">Document checklist</h2>
            <p className="text-xs text-muted mb-3">Sale baseline · inherited listing items require applicability review</p>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    {['Document', 'Review status', 'Source'].map(h => (
                      <th key={h} className="table-th">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {docChecklist.map(doc => (
                    <tr key={doc.name}>
                      <td className="table-td font-medium">{doc.name}</td>
                      <td className="table-td">
                        <Badge variant={doc.status === 'Validated' ? 'green' : doc.status === 'Correction required' ? 'red' : 'amber'}>
                          {doc.status}
                        </Badge>
                      </td>
                      <td className="table-td text-xs text-muted">{doc.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Outstanding work */}
          <div className="card">
            <h2 className="font-bold text-base mb-3">Outstanding work</h2>
            <div className="border-l-4 border-amber bg-amber-bg px-4 py-3 rounded-r-lg mb-4 text-sm">
              2 blocking items for this change: closing-date review and amendment signature review.
            </div>
            {[
              { title: 'Buyer lawyer contact', desc: 'Email address not yet verified. Owner: Coordinator.' },
              { title: 'Deposit shortage', desc: '$17.50 outstanding. Separate from document approval.' },
              { title: 'Listing handoff', desc: 'Confirmed listing identity linked. Preserve inherited source versions.' },
            ].map(item => (
              <div key={item.title} className="py-3 border-b border-line last:border-0">
                <div className="font-semibold text-sm">{item.title}</div>
                <div className="text-xs text-muted mt-0.5">{item.desc}</div>
              </div>
            ))}
            <button
              className="btn btn-primary mt-4"
              onClick={() => {
                setRequested(true)
                show('Draft created. No email has been sent.')
              }}
            >
              {requested ? 'Request drafted' : 'Draft missing-item request'}
            </button>
          </div>
        </div>
      )}

      {tab === 'parties' && (
        <div>
          <div className="grid grid-cols-3 gap-4 mb-5">
            {[
              { role: 'Seller', name: 'Morgan Ellis', note: 'Listing identity linked' },
              { role: 'Buyer', name: 'Casey Rivera', note: 'Buyer agent confirmed' },
              { role: 'Legal contacts', name: 'Buyer lawyer: Pending', note: 'Seller lawyer: Verified' },
            ].map(p => (
              <div key={p.role} className="card">
                <div className="eyebrow mb-2">{p.role}</div>
                <div className="font-bold text-base">{p.name}</div>
                <div className="text-xs text-muted mt-1">{p.note}</div>
                <Badge className="mt-2">Sample contact record</Badge>
              </div>
            ))}
          </div>
          <div className="border-l-4 border-amber bg-amber-bg px-4 py-3 rounded-r-lg text-sm">
            Separation, estate and multiple-representation cases need individual party requirements and reviewed recipient packages.
          </div>
        </div>
      )}

      {tab === 'changeset' && (
        <div className="card">
          <h2 className="font-bold text-base mb-3">Amendment change set</h2>
          <p className="text-sm mb-4">
            Closing date: <del className="text-muted">November 20, 2026</del> → <strong>November 27, 2026</strong>
          </p>
          <p className="text-xs text-muted mb-4">
            Approval releases this specific version for transfer. Destination acknowledgements remain separate.
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  {['Destination', 'Proposed change', 'Status'].map(h => (
                    <th key={h} className="table-th">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {changeDestinations.map(row => (
                  <tr key={row.dest}>
                    <td className="table-td font-medium">{row.dest}</td>
                    <td className="table-td text-sm">{row.change}</td>
                    <td className="table-td">
                      <Badge variant="amber">{row.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button className="btn btn-primary" onClick={() => navigate('/qa')}>
            Review amendment
          </button>
        </div>
      )}
    </div>
  )
}
