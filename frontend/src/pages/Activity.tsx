import { useState } from 'react'
import { Badge } from '../components/Badge'
import { ToastManager, useToast } from '../components/Toast'

const baseAudit = [
  { time: '09:13', text: 'AI proposed closing-date change', sub: '09:13 · New version R-028 · Human review required' },
  { time: '09:12', text: 'Amendment v2 received', sub: '09:12 · Email intake · Source retained' },
  { time: 'Yesterday', text: 'Deposit confirmation recorded', sub: 'Yesterday · Head Office · Sample evidence HO-108' },
]

const destinationStatus = [
  { dest: 'Asana', changeSet: 'CS-027', status: 'Acknowledged' },
  { dest: 'SkySlope', changeSet: 'CS-027', status: 'Failed · Access expired' },
  { dest: 'FUB', changeSet: 'CS-027', status: 'Acknowledged' },
  { dest: 'Calendar', changeSet: 'CS-027', status: 'Acknowledged' },
  { dest: 'TRREB', changeSet: 'Reporting task', status: 'Human confirmation pending' },
]

export default function Activity() {
  const { msg, show, dismiss } = useToast()
  const [sessionAudit, setSessionAudit] = useState<{ time: string; text: string; sub: string }[]>([])

  const audit = [...sessionAudit, ...baseAudit]

  const handleAssignFailure = () => {
    setSessionAudit(prev => [
      { time: new Date().toLocaleTimeString(), text: 'SkySlope failed update assigned to integration owner', sub: `${new Date().toLocaleTimeString()} · Deals Coordinator · Demo session` },
      ...prev,
    ])
    show('Failure assigned. Acknowledged destinations are not repeated.')
  }

  return (
    <div>
      <ToastManager message={msg} onDismiss={dismiss} />

      <div className="mb-6">
        <div className="eyebrow mb-1">Deals operations</div>
        <h1 className="text-3xl font-bold tracking-tight text-ink">Activity &amp; sync</h1>
        <p className="text-muted mt-1">Trace source versions, human decisions, and destination acknowledgements.</p>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Audit trail */}
        <div className="card">
          <h2 className="font-bold text-base mb-4">Review history</h2>
          <div className="border-l-2 border-teal-light pl-6 space-y-5">
            {audit.map((entry, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 bg-teal rounded-full" />
                <div className="font-semibold text-sm">{entry.text}</div>
                <div className="text-xs text-muted mt-0.5">{entry.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Destination status */}
        <div className="card">
          <h2 className="font-bold text-base mb-1">Destination status</h2>
          <p className="text-xs text-muted mb-3">Illustrative sync states; no systems are connected.</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  {['Destination', 'Change set', 'Status'].map(h => (
                    <th key={h} className="table-th">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {destinationStatus.map(row => (
                  <tr key={row.dest}>
                    <td className="table-td font-medium">{row.dest}</td>
                    <td className="table-td text-sm">{row.changeSet}</td>
                    <td className="table-td">
                      <Badge
                        variant={
                          row.status.includes('Failed') ? 'red'
                            : row.status === 'Acknowledged' ? 'green'
                              : 'amber'
                        }
                      >
                        {row.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex justify-between items-center border-t border-line pt-4">
            <button className="btn" onClick={handleAssignFailure}>
              Assign failed update
            </button>
          </div>
          <p className="text-xs text-muted mt-2">
            Production requires bounded retries, duplicate prevention, acknowledgement evidence, and recovery ownership.
          </p>
        </div>
      </div>

      {/* Sync health */}
      <div className="card mt-5">
        <h2 className="font-bold text-base mb-3">Integration health · All deals</h2>
        <div className="grid grid-cols-5 gap-3">
          {[
            { system: 'Asana', status: 'Connected', deals: 4, lastSync: '09:14 today' },
            { system: 'SkySlope', status: 'Error', deals: 1, lastSync: 'Failed — access expired' },
            { system: 'FUB', status: 'Connected', deals: 3, lastSync: '09:14 today' },
            { system: 'Calendar', status: 'Connected', deals: 4, lastSync: '09:14 today' },
            { system: 'TRREB', status: 'Manual', deals: 2, lastSync: 'Human task pending' },
          ].map(sys => (
            <div key={sys.system} className="border border-line rounded-lg p-3">
              <div className="font-semibold text-sm mb-1">{sys.system}</div>
              <Badge
                variant={sys.status === 'Connected' ? 'green' : sys.status === 'Error' ? 'red' : 'amber'}
                className="mb-2"
              >
                {sys.status}
              </Badge>
              <div className="text-xs text-muted">{sys.deals} deals</div>
              <div className="text-[11px] text-muted mt-0.5">{sys.lastSync}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
