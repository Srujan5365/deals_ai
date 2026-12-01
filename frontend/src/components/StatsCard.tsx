interface StatsCardProps {
  value: string | number
  label: string
  sub?: string
}

export function StatsCard({ value, label, sub }: StatsCardProps) {
  return (
    <div className="card">
      <div className="text-xs text-muted mb-1">{label}</div>
      <div className="text-4xl font-bold tracking-tight text-ink">{value}</div>
      {sub && <div className="text-xs text-muted mt-1">{sub}</div>}
    </div>
  )
}
