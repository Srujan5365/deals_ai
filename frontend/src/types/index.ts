export type UserRole = 'coordinator' | 'head_office' | 'accounting' | 'admin'

export interface User {
  id: number
  email: string
  name: string
  role: UserRole
  initials: string
}

export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
}

export interface Deal {
  id: string
  address: string
  type: 'Sale' | 'Purchase'
  status: 'Conditional' | 'Firm' | 'Closed' | 'Processing'
  docs: string
  financial: string
  nextAction: string
  closing: string
  agent?: string
  assignedTo?: string
}

export interface QAField {
  name: string
  value: string
  source: string
  confidence: 'High confidence' | 'Conflict detected' | 'Review required'
  quote: string
  old?: string
}

export type BadgeVariant = 'green' | 'amber' | 'red' | 'purple' | 'default'

export interface ToastMessage {
  id: string
  text: string
}
