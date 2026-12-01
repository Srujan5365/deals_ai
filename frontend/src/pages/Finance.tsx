import { ToastManager, useToast } from '../components/Toast'
import { Badge } from '../components/Badge'
import { StatsCard } from '../components/StatsCard'

const depositEvidence = [
  { item: 'Agent proof of deposit', state: 'Received · preserved' },
  { item: 'Head Office confirmation', state: 'Confirmed · sample reference HO-108' },
  { item: 'Top-up payment', state: 'Not confirmed' },
  { item: 'Issued deposit receipt', state: 'Not received' },
]

export default function Finance() {
  const { msg, show, dismiss } = useToast()

  return (
    <div>
      <ToastManager message={msg} onDismiss={dismiss} />

      <div className="mb-6">
        <div className="eyebrow mb-1">Deals operations</div>
        <h1 className="text-3xl font-bold tracking-tight text-ink">Financial review</h1>
        <p className="text-muted mt-1">Separate contractual amounts, confirmed funds, collection, and authorized disbursement.</p>
      </div>

      {/* Notice */}
      <div className="border-l-4 border-amber bg-amber-bg px-4 py-3 rounded-r-lg mb-5 text-sm">
        Coordinator view · Head Office confirms funds; Accounting reviews trades and authorizes financial progression under approved role rules.
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatsCard value="$40,000.00" label="Contractual deposit" />
        <StatsCard value="$39,982.50" label="Head Office confirmed" />
        <StatsCard value="$17.50" label="Outstanding difference" />
        <StatsCard value="Not issued" label="Deposit receipt" />
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Deposit evidence */}
        <div className="card">
          <h2 className="font-bold text-base mb-3">Deposit evidence · D-1042</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  {['Evidence', 'State'].map(h => (
                    <th key={h} className="table-th">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {depositEvidence.map(row => (
                  <tr key={row.item}>
                    <td className="table-td font-medium">{row.item}</td>
                    <td className="table-td">
                      <Badge
                        variant={
                          row.state.includes('Confirmed') || row.state.includes('Received')
                            ? 'green'
                            : 'amber'
                        }
                      >
                        {row.state}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted mb-3">
            The $17.50 shortage is an illustrative calculated difference, not a configured fee.
          </p>
          <div className="flex gap-2">
            <button
              className="btn"
              onClick={() => show('Draft prepared for review. No message sent.')}
            >
              Draft shortage follow-up
            </button>
            <button className="btn" disabled>Issue receipt · Authorized role</button>
          </div>
        </div>

        {/* Trade and collection */}
        <div className="card">
          <h2 className="font-bold text-base mb-4">Trade and collection controls</h2>
          <div className="space-y-4">
            <div className="py-3 border-b border-line">
              <div className="font-semibold text-sm">Trade v3</div>
              <p className="text-sm mt-0.5">Accounting review pending · Agent signing pending.</p>
              <p className="text-xs text-muted mt-0.5">
                Gross commission, splits, deductions, and net payout require separate values.
              </p>
            </div>
            <div className="py-3 border-b border-line">
              <div className="font-semibold text-sm">Closed purchase · D-1043</div>
              <p className="text-sm mt-0.5">Collection pending · Follow up with listing brokerage after approved 7-day rule.</p>
            </div>
            <div className="py-3 border-b border-line">
              <div className="font-semibold text-sm">Balance to vendor</div>
              <p className="text-sm mt-0.5">Direction review needed. Changed payee requires reviewed lawyer evidence.</p>
            </div>
          </div>
          <button className="btn mt-4" disabled>Authorize payout · Accounting only</button>
          <p className="text-xs text-muted mt-2">
            This design tracks evidence and approvals. Payment execution is outside the prototype.
          </p>
        </div>
      </div>

      {/* Collection summary */}
      <div className="card mt-5">
        <h2 className="font-bold text-base mb-3">Collection overview</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                {['Deal', 'Type', 'Amount', 'Status', 'Action'].map(h => (
                  <th key={h} className="table-th">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { deal: 'D-1042 · 24 Maple Ave', type: 'Sale deposit', amount: '$40,000.00', status: 'Short $17.50', action: 'Follow up' },
                { deal: 'D-1043 · 18 Cedar Lane', type: 'Commission', amount: 'Pending trade', status: 'Collection pending', action: 'Monitor' },
                { deal: 'D-1044 · 7 Willow Court', type: 'Sale proceeds', amount: '$TBD', status: 'Lawyer holding', action: 'Confirm' },
              ].map((row, i) => (
                <tr key={i}>
                  <td className="table-td font-medium">{row.deal}</td>
                  <td className="table-td text-sm">{row.type}</td>
                  <td className="table-td text-sm">{row.amount}</td>
                  <td className="table-td">
                    <Badge variant={row.status.includes('Short') || row.status.includes('holding') ? 'amber' : 'default'}>
                      {row.status}
                    </Badge>
                  </td>
                  <td className="table-td text-sm text-teal">{row.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
