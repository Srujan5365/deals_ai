import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Badge, inferBadgeVariant } from '../components/Badge'
import { StatsCard } from '../components/StatsCard'
import { ToastManager, useToast } from '../components/Toast'

const deals = [
  { id: 'D-1042', address: '24 Maple Avenue', type: 'Sale', status: 'Conditional', docs: 'Review required', financial: 'Deposit short', nextAction: 'Closing date conflict', closing: 'Nov 27, 2026' },
  { id: 'D-1043', address: '18 Cedar Lane', type: 'Purchase', status: 'Firm', docs: 'Validated', financial: 'Collection pending', nextAction: 'Closing in 3 days', closing: 'Oct 14, 2026' },
  { id: 'D-1044', address: '7 Willow Court', type: 'Sale', status: 'Closed', docs: 'Missing items', financial: 'Collection pending', nextAction: 'Lawyer response needed', closing: 'Oct 8, 2026' },
  { id: 'D-1045', address: '92 Oak Street', type: 'Purchase', status: 'Conditional', docs: 'Processing', financial: 'Awaiting confirmation', nextAction: 'AI extracting documents', closing: 'Dec 4, 2026' },
]

export default function Queue() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const { msg, show, dismiss } = useToast()

  const filtered = deals.filter(d => {
    const matchSearch = `${d.address} ${d.id}`.toLowerCase().includes(search.toLowerCase())
    const matchFilter =
      filter === 'All' ||
      (filter === 'Needs review' && d.docs === 'Review required') ||
      (filter === 'Closed with open work' && d.status === 'Closed')
    return matchSearch && matchFilter
  })

  return (
    <div>
      <ToastManager message={msg} onDismiss={dismiss} />

      {/* Heading */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <div className="eyebrow mb-1">Deals operations</div>
          <h1 className="text-3xl font-bold tracking-tight text-ink">Deals queue</h1>
          <p className="text-muted mt-1">A clear view of the work that needs human attention.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/qa')}>
          Review next deal
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatsCard value="12" label="Active deals" sub="Across sale and purchase" />
        <StatsCard value="4" label="Human reviews" sub="2 critical exceptions" />
        <StatsCard value="3" label="Due within 48 hours" sub="Deposits and conditions" />
        <StatsCard value="2" label="Closed, still open" sub="Collection or documents" />
      </div>

      {/* Table card */}
      <div className="card">
        <div className="flex gap-3 flex-wrap mb-4">
          <input
            type="search"
            className="input !w-64"
            placeholder="Search address or deal ID"
            value={search}
            onChange={e => setSearch(e.target.value)}
            aria-label="Search deals"
          />
          <select
            className="input !w-auto"
            value={filter}
            onChange={e => setFilter(e.target.value)}
            aria-label="Filter queue"
          >
            <option>All</option>
            <option>Needs review</option>
            <option>Closed with open work</option>
          </select>
          <span className="text-xs text-muted self-center">Sample queue · {filtered.length} displayed records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                {['Deal / type', 'Transaction', 'Documents', 'Financial', 'Next action', 'Closing'].map(h => (
                  <th key={h} className="table-th text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center text-muted py-10">
                    No deals match this search. Try another address or filter.
                  </td>
                </tr>
              ) : (
                filtered.map(deal => (
                  <tr
                    key={deal.id}
                    className="hover:bg-teal-light cursor-pointer transition-colors"
                    onClick={() => navigate('/detail')}
                  >
                    <td className="table-td font-semibold">
                      {deal.address}
                      <span className="block text-xs text-muted font-normal">{deal.id} · {deal.type}</span>
                      {deal.id === 'D-1042' && (
                        <button
                          className="btn text-xs py-0.5 px-2 mt-1"
                          onClick={e => { e.stopPropagation(); navigate('/detail') }}
                        >
                          Open deal →
                        </button>
                      )}
                    </td>
                    <td className="table-td">
                      <Badge variant={deal.status === 'Conditional' ? 'purple' : deal.status === 'Firm' ? 'green' : 'default'}>
                        {deal.status}
                      </Badge>
                    </td>
                    <td className="table-td">
                      <Badge variant={inferBadgeVariant(deal.docs)}>{deal.docs}</Badge>
                    </td>
                    <td className="table-td">
                      <Badge variant={inferBadgeVariant(deal.financial)}>{deal.financial}</Badge>
                    </td>
                    <td className="table-td text-sm">{deal.nextAction}</td>
                    <td className="table-td text-sm">{deal.closing}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-3 gap-4 mt-5">
        <div className="card">
          <h3 className="font-semibold mb-2">Review with evidence</h3>
          <p className="text-muted text-xs mb-3">Approve individual fields against the latest applicable source.</p>
          <button className="btn" onClick={() => navigate('/qa')}>Open QA</button>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-2">Watch the deadlines</h3>
          <p className="text-muted text-xs mb-3">Review unresolved conditions before confirming firm status.</p>
          <button className="btn" onClick={() => navigate('/deadlines')}>View deadlines</button>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-2">Keep closed work visible</h3>
          <p className="text-muted text-xs mb-3">Closing does not resolve missing documents or outstanding collection.</p>
          <button className="btn" onClick={() => navigate('/finance')}>Financial review</button>
        </div>
      </div>
    </div>
  )
}
