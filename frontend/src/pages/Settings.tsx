import { Badge } from '../components/Badge'

const connections = [
  'Asana', 'Google Drive', 'SkySlope', 'Follow Up Boss', 'Calendar', 'DocuSign', 'Lone Wolf',
]

const screens = [
  { screen: 'Deals queue', task: 'Prioritize next action', behavior: 'Independent statuses; closed records with unfinished work stay visible' },
  { screen: 'Intake inbox', task: 'Associate incoming packages', behavior: 'Match review; duplicate detection; original versions retained' },
  { screen: 'Deal workspace', task: 'Resolve missing items', behavior: 'Per-item statuses; applicability reasons; parties; amendment change sets' },
  { screen: 'Human QA', task: 'Validate source-backed proposals', behavior: 'Field editing; reviewed state; conflicts; signatures; explicit batch approval' },
  { screen: 'Conditions & dates', task: 'Confirm outcomes and dates', behavior: 'Evidence review; expired-condition exception; controlled firm gate' },
  { screen: 'Financial review', task: 'Reconcile evidence and amounts', behavior: 'Expected vs confirmed vs outstanding; role-gated receipts and payouts' },
  { screen: 'Activity & sync', task: 'Recover incomplete changes', behavior: 'Audit trail; per-target acknowledgement; failures and owners' },
  { screen: 'Settings', task: 'Manage approved rules', behavior: 'Role permissions; checklists; mappings; recipients; time zones' },
]

export default function Settings() {
  return (
    <div>
      <div className="mb-6">
        <div className="eyebrow mb-1">Deals operations</div>
        <h1 className="text-3xl font-bold tracking-tight text-ink">Settings &amp; design specification</h1>
        <p className="text-muted mt-1">Proposed MVP design · grounded in Deals documentation v1.4.</p>
      </div>

      {/* Top 3 cards */}
      <div className="grid grid-cols-3 gap-4 mb-5">
        {/* Roles */}
        <div className="card">
          <h2 className="font-bold text-base mb-3">Roles and permissions</h2>
          <div className="space-y-3">
            {[
              { role: 'Coordinator', desc: 'Intake, source review, document approval, draft communications.' },
              { role: 'Head Office', desc: 'Settled-funds confirmation.' },
              { role: 'Accounting', desc: 'Trade review, collection, direction and financial authorization.' },
              { role: 'Admin', desc: 'Approved configuration and integration ownership.' },
            ].map(r => (
              <div key={r.role}>
                <span className="text-xs font-bold text-ink">{r.role}</span>
                <p className="text-xs text-muted">{r.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted mt-3">
            Final permissions and delegation need process-owner approval. Production enforces them server-side.
          </p>
        </div>

        {/* Workflow config */}
        <div className="card">
          <h2 className="font-bold text-base mb-3">Workflow configuration</h2>
          <div className="space-y-2 text-sm">
            {[
              'Sale and purchase checklists with per-party applicability.',
              'Source precedence and critical-field gates.',
              'Follow-up intervals, stop conditions, recipient approval.',
              'Time zones and day-count rules.',
            ].map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
          <p className="text-xs text-muted mt-3">
            Lease, tax, and banking automation are separate scope.
          </p>
        </div>

        {/* Connections */}
        <div className="card">
          <h2 className="font-bold text-base mb-3">Connections</h2>
          <div className="space-y-2">
            {connections.map(sys => (
              <div key={sys} className="flex items-center justify-between">
                <span className="text-sm">{sys}</span>
                <Badge variant="amber">Proposed</Badge>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted mt-3">
            TRREB reporting remains a tracked human workflow until a supported interface is validated.
          </p>
        </div>
      </div>

      {/* UI/UX handoff table */}
      <div className="card mb-5">
        <h2 className="font-bold text-base mb-3">UI/UX handoff</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                {['Screen', 'Primary task', 'Required behavior'].map(h => (
                  <th key={h} className="table-th">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {screens.map(row => (
                <tr key={row.screen}>
                  <td className="table-td font-medium">{row.screen}</td>
                  <td className="table-td text-sm">{row.task}</td>
                  <td className="table-td text-sm text-muted">{row.behavior}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom 2 cards */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div className="card">
          <h2 className="font-bold text-base mb-3">Interaction and accessibility</h2>
          <div className="space-y-2 text-sm">
            <p>Keyboard-accessible controls, visible focus rings, labelled inputs, status text with color, and live action feedback.</p>
            <p>Desktop QA uses a source/value split view. Narrow screens stack the source above review fields.</p>
            <p>Critical edits revoke field confirmation. Production must invalidate affected approval when a new source version arrives.</p>
            <p>Errors retain entered values and offer a clear recovery path. Empty queues explain why no work is visible.</p>
          </div>
        </div>
        <div className="card">
          <h2 className="font-bold text-base mb-3">Production states to implement</h2>
          <div className="space-y-2 text-sm">
            {[
              'Loading: skeleton rows and processing progress.',
              'Unreadable source: extraction warning and manual entry with evidence.',
              'New version during review: stale-review warning and affected-field revalidation.',
              'Permission denied: explain required role and assigned owner.',
              'Failed transfer: preserve approval, show failed target and assigned retry task.',
            ].map((line, i) => (
              <p key={i}>{line}</p>
            ))}
            <p className="text-muted text-xs mt-2">
              These states are specified here; this prototype demonstrates the core QA gate and sample sync failure.
            </p>
          </div>
        </div>
      </div>

      {/* Prototype boundaries */}
      <div className="card">
        <h2 className="font-bold text-base mb-3">Prototype boundaries</h2>
        <div className="space-y-2 text-sm">
          <p>
            All names, addresses, counts, amounts and source excerpts are illustrative. UI is in English. Review changes live only in the open session. Reload resets the demo.
          </p>
          <p>
            Clickable: navigation, queue filters, source selection, field editing, human confirmations, document checks, approval gate, request drafts, and session audit trail.
          </p>
          <p>
            Design proposals require validated business rules, full document samples and integration feasibility before implementation. No email, funds, reporting, or external system changes are performed.
          </p>
        </div>
      </div>
    </div>
  )
}
