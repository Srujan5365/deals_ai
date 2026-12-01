import type { BadgeVariant } from '../types'

interface BadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
  className?: string
}

const variantClasses: Record<BadgeVariant, string> = {
  green: 'bg-teal-light text-teal-dark',
  amber: 'bg-amber-bg text-amber',
  red: 'bg-danger-bg text-danger',
  purple: 'bg-purple-bg text-purple',
  default: 'bg-[#eef2f6] text-[#506072]',
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-block text-[11px] font-semibold px-2 py-1 rounded-md ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  )
}

export function inferBadgeVariant(text: string): BadgeVariant {
  const t = text.toLowerCase()
  if (t.includes('validated') || t.includes('approved') || t.includes('acknowledged') || t.includes('high confidence') || t.includes('firm') || t.includes('confirmed') || t.includes('complete') || t.includes('received')) return 'green'
  if (t.includes('conflict') || t.includes('short') || t.includes('failed') || t.includes('missing') || t.includes('error') || t.includes('required') || t.includes('correction')) return 'red'
  if (t.includes('conditional') || t.includes('processing')) return 'purple'
  if (t.includes('pending') || t.includes('review') || t.includes('awaiting') || t.includes('collection') || t.includes('draft') || t.includes('proposed')) return 'amber'
  return 'default'
}
