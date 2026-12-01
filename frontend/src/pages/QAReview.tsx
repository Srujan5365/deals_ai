import { useState } from 'react'
import { Badge } from '../components/Badge'
import { ToastManager, useToast } from '../components/Toast'
import type { QAField } from '../types'

type QATab = 'fields' | 'checks' | 'approval'

const fields: QAField[] = [
  {
    name: 'Purchase price',
    value: '875,000.00',
    source: 'APS · v1 · page 1 · Purchase price',
    confidence: 'High confidence',
    quote: 'The purchase price is EIGHT HUNDRED AND SEVENTY-FIVE THOUSAND DOLLARS ($875,000.00).',
  },
  {
    name: 'Closing date',
    value: '2026-11-27',
    source: 'Amendment · v2 · page 1 · Completion date',
    confidence: 'Conflict detected',
    quote: 'The completion date is amended from November 20, 2026 to November 27, 2026.',
    old: '2026-11-20',
  },
  {
    name: 'Contractual deposit',
    value: '40,000.00',
    source: 'APS · v1 · page 1 · Deposit',
    confidence: 'High confidence',
    quote: 'The Buyer agrees to submit a deposit of FORTY THOUSAND DOLLARS ($40,000.00).',
  },
  {
    name: 'Acceptance date / time',
    value: '2026-10-09 17:30',
    source: 'APS · v1 · page 6 · Acceptance',
    confidence: 'Review required',
    quote: 'Accepted on October 9, 2026 at 5:30 PM.',
  },
]

const docChecks = [
  'Amendment parties and property match this deal',
  'Required signatures and initials are present',
  'New closing date is explicit in the amendment',
  'Acceptance date / time has been confirmed with the responsible owner',
]

const approvalDestinations = [
  { dest: 'Asana', change: 'approved mapped fields', status: 'Pending' },
  { dest: 'SkySlope', change: 'date and document version', status: 'Pending' },
  { dest: 'FUB', change: 'closing date', status: 'Pending' },
  { dest: 'Calendar', change: 'replace existing events', status: 'Pending' },
  { dest: 'TRREB', change: 'assigned human reporting task', status: 'Pending' },
]

export default function QAReview() {
  const { msg, show, dismiss } = useToast()
  const [tab, setTab] = useState<QATab>('fields')
  const [selectedField, setSelectedField] = useState(0)
  const [fieldValues, setFieldValues] = useState(fields.map(f => f.value))
  const [reviewed, setReviewed] = useState<Set<number>>(new Set())
  const [checks, setChecks] = useState<Set<number>>(new Set())
  const [approved, setApproved] = useState(false)
  const [correction, setCorrection] = useState('')
  const [auditLog, setAuditLog] = useState<string[]>([])

  const log = (text: string) => setAuditLog(prev => [text, ...prev])

  const handleEditField = (i: number, val: string) => {
    const updated = [...fieldValues]
    updated[i] = val
    setFieldValues(updated)
    setReviewed(prev => { const s = new Set(prev); s.delete(i); return s })
    log(`Edited ${fields[i].name}; confirmation reset`)
    show('Value updated. Confirm it again against the source.')
  }

  const handleReviewField = (i: number) => {
    if (!fieldValues[i].trim()) { show('Enter a value before confirming.'); return }
    setReviewed(prev => new Set([...prev, i]))
    log(`Human reviewed ${fields[i].name}`)
  }

  const handleToggleCheck = (i: number, on: boolean) => {
    setChecks(prev => { const s = new Set(prev); on ? s.add(i) : s.delete(i); return s })
  }

  const handleApprove = () => {
    if (reviewed.size !== 4 || checks.size !== 4) return
    setApproved(true)
    log('Approved amendment v2 data change set · R-028')
    setTab('approval')
    show('Approved for transfer in this demo. No external system updated.')
  }

  const handleCorrection = () => {
    if (!correction.trim()) { show('Add the correction or clarification needed.'); return }
    log(`Correction request drafted: ${correction}`)
    show('Correction draft recorded. No message sent.')
    setCorrection('')
  }

  const confidenceBadge = (confidence: QAField['confidence']) => {
    if (confidence === 'High confidence') return <Badge variant="purple">{confidence}</Badge>
    if (confidence === 'Conflict detected') return <Badge variant="red">{confidence}</Badge>
    return <Badge variant="amber">{confidence}</Badge>
  }

  return (
    <div>
      <ToastManager message={msg} onDismiss={dismiss} />

      {/* Heading */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <div className="eyebrow mb-1">Deals operations</div>
          <h1 className="text-3xl font-bold tracking-tight text-ink">Human QA review</h1>
          <p className="text-muted mt-1">D-1042 · 24 Maple Avenue · Amendment v2 · Review batch R-028</p>
        </div>
        <Badge variant={approved ? 'green' : 'amber'}>
          {approved ? 'Approved for transfer' : 'Approval blocked'}
        </Badge>
      </div>

      {/* Notice */}
      <div className="border-l-4 border-amber bg-amber-bg px-4 py-3 rounded-r-lg mb-5 text-sm">
        {approved
          ? 'Reviewed data is approved in this demo. External updates and firm confirmation remain separate actions.'
          : 'Resolve source conflicts, review every critical field, and validate document checks before approving this batch.'}
      </div>

      {/* Tabs */}
      <div className="flex gap-5 border-b border-line mb-5">
        {([['fields', 'Extracted fields'], ['checks', 'Document checks'], ['approval', 'Approval summary']] as [QATab, string][]).map(([t, l]) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`pb-3 text-sm border-b-2 transition-colors ${tab === t ? 'border-teal text-teal font-medium' : 'border-transparent text-muted hover:text-ink'}`}
          >
            {l}
          </button>
        ))}
      </div>

      {/* Fields tab */}
      {tab === 'fields' && (
        <div className="grid grid-cols-2 gap-5">
          {/* Source evidence panel */}
          <div className="card">
            <div className="flex items-center justify-between bg-[#f1f4f6] -mx-5 -mt-5 px-5 py-3 rounded-t-xl mb-4 text-xs">
              <span className="text-muted">Source evidence · {fields[selectedField].source}</span>
              <Badge>Original retained</Badge>
            </div>
            {/* Paper */}
            <div className="bg-[#fffdf8] border border-[#e1dfd8] rounded-lg p-8 min-h-72 font-serif">
              <p className="text-xs text-muted text-center mb-4">ILLUSTRATIVE SOURCE EXCERPT · NOT AN ACTUAL CONTRACT</p>
              <h2 className="text-center text-base font-bold leading-relaxed mb-4">
                {selectedField === 1 ? 'AMENDMENT TO AGREEMENT' : 'AGREEMENT OF PURCHASE AND SALE'}
              </h2>
              <p className="text-sm mb-1">Property: 24 Maple Avenue</p>
              <p className="text-sm mb-4">Buyer: Casey Rivera &nbsp;&nbsp; Seller: Morgan Ellis</p>
              <hr className="border-[#ddd] my-6" />
              <p className="text-sm leading-loose">
                <span className="bg-yellow-100 px-1 py-0.5 rounded">{fields[selectedField].quote}</span>
              </p>
              <p className="text-xs text-muted mt-8">Signatures and initials must be checked in the complete original document.</p>
            </div>
            <p className="text-xs text-muted mt-2">Production viewer: full PDF, page navigation, zoom, highlighted bounding boxes, and version comparison.</p>
          </div>

          {/* Field review panel */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-base">Proposed values</h2>
              <Badge variant={reviewed.size === 4 ? 'green' : 'amber'}>{reviewed.size}/4 reviewed</Badge>
            </div>

            <div className="space-y-0">
              {fields.map((f, i) => (
                <div key={f.name} className="py-4 border-b border-line last:border-0">
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor={`field-${i}`} className="text-xs font-semibold">{f.name}</label>
                    {reviewed.has(i)
                      ? <Badge variant="green">Human reviewed</Badge>
                      : i === 1
                        ? <Badge variant="red">{f.confidence}</Badge>
                        : confidenceBadge(f.confidence)}
                  </div>
                  {f.old && (
                    <p className="text-xs text-muted mb-1">
                      Previously approved: {f.old} · New amendment takes precedence after review.
                    </p>
                  )}
                  <input
                    id={`field-${i}`}
                    type="text"
                    className="input mb-1"
                    value={fieldValues[i]}
                    disabled={approved}
                    onChange={e => handleEditField(i, e.target.value)}
                  />
                  <p className="text-xs text-muted mb-2">{f.source}</p>
                  <div className="flex gap-2">
                    <button className="btn text-xs py-1" onClick={() => setSelectedField(i)}>
                      View source
                    </button>
                    <button
                      className="btn text-xs py-1"
                      disabled={approved}
                      onClick={() => handleReviewField(i)}
                    >
                      {reviewed.has(i) ? 'Reviewed ✓' : 'Confirm value'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Checks tab */}
      {tab === 'checks' && (
        <div className="grid grid-cols-2 gap-5">
          <div className="card">
            <h2 className="font-bold text-base mb-4">Required human checks</h2>
            <div className="space-y-3">
              {docChecks.map((check, i) => (
                <label key={i} className="flex gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-0.5 w-4 h-4 accent-teal"
                    checked={checks.has(i)}
                    disabled={approved}
                    onChange={e => handleToggleCheck(i, e.target.checked)}
                  />
                  <div>
                    <div className="text-sm">{check}</div>
                    <div className="text-xs text-muted">Record validation against the full source document.</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 className="font-bold text-base mb-4">Exceptions and corrections</h2>
            <div className="space-y-3 mb-4">
              <div className="py-3 border-b border-line">
                <div className="font-semibold text-sm">Closing date conflict</div>
                <p className="text-sm mt-1">APS v1: November 20 → Amendment v2: November 27.</p>
                <div className="mt-1">
                  <Badge variant={reviewed.has(1) ? 'green' : 'red'}>
                    {reviewed.has(1) ? 'Source conflict resolved' : 'Human resolution required'}
                  </Badge>
                </div>
              </div>
              <div className="py-3">
                <div className="font-semibold text-sm">Acceptance time zone</div>
                <p className="text-xs text-muted mt-0.5">No time zone is supplied in this sample. Confirm interpretation before scheduling.</p>
              </div>
            </div>
            <label className="block text-xs font-semibold mb-1.5">Correction / clarification note</label>
            <textarea
              className="input resize-none"
              rows={3}
              placeholder="Describe the issue and the evidence needed…"
              value={correction}
              onChange={e => setCorrection(e.target.value)}
            />
            <button className="btn mt-3" onClick={handleCorrection}>
              Create correction request
            </button>
          </div>
        </div>
      )}

      {/* Approval tab */}
      {tab === 'approval' && (
        <div className="grid grid-cols-2 gap-5">
          <div className="card">
            <h2 className="font-bold text-base mb-3">Approval readiness</h2>
            <table className="w-full text-left border-collapse">
              <tbody>
                {[
                  ['Critical fields', `${reviewed.size} of 4 reviewed`],
                  ['Document checks', `${checks.size} of 4 completed`],
                  ['Blocking review items', `${8 - reviewed.size - checks.size} remaining`],
                  ['Approved document version', 'Amendment v2'],
                  ['Permitted effect', 'Release approved data change set'],
                ].map(([gate, result]) => (
                  <tr key={gate}>
                    <td className="table-td font-medium text-sm">{gate}</td>
                    <td className="table-td text-sm">{result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs text-muted mt-3">
              This approval does not confirm firm status, settled deposits, receipt issuance, closing, or payout authorization.
            </p>
          </div>

          <div className="card">
            <h2 className="font-bold text-base mb-3">Downstream impact</h2>
            <p className="text-sm mb-3">Closing date and related calendar events will require updates.</p>
            <div className="space-y-2">
              {approvalDestinations.map(d => (
                <div key={d.dest} className="flex items-center gap-2">
                  <Badge variant="amber">{d.status}</Badge>
                  <span className="text-sm">{d.dest} · {d.change}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted mt-3">Live integration feasibility and field mappings remain to be validated.</p>
          </div>
        </div>
      )}

      {/* Bottom action bar */}
      <div className="flex items-center justify-between gap-4 border-t border-line pt-4 mt-6 flex-wrap">
        <span className="text-xs text-muted">
          Reviewer: Deals Coordinator · Batch version R-028 · {reviewed.size + checks.size}/8 checks complete
        </span>
        <div className="flex gap-2">
          <button
            className="btn"
            onClick={() => { log('QA draft saved'); show('Review draft saved for this session.') }}
          >
            Save review draft
          </button>
          <button
            className="btn btn-primary"
            disabled={reviewed.size !== 4 || checks.size !== 4 || approved}
            onClick={handleApprove}
          >
            {approved ? 'Approved ✓' : 'Approve data change set'}
          </button>
        </div>
      </div>
    </div>
  )
}
