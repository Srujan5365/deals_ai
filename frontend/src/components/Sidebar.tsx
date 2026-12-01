import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { path: '/queue', icon: '▦', label: 'Deals queue' },
  { path: '/inbox', icon: '↙', label: 'Intake inbox' },
  { path: '/detail', icon: '▤', label: 'Deal workspace' },
  { path: '/qa', icon: '✓', label: 'Human QA review' },
  { path: '/deadlines', icon: '◷', label: 'Conditions & dates' },
  { path: '/finance', icon: '$', label: 'Financial review' },
  { path: '/activity', icon: '↻', label: 'Activity & sync' },
  { path: '/settings', icon: '⚙', label: 'Settings & design' },
]

const roleLabels: Record<string, string> = {
  coordinator: 'Deals Coordinator',
  head_office: 'Head Office',
  accounting: 'Accounting',
  admin: 'Admin',
}

export function Sidebar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <aside className="bg-nav text-[#b9cecd] flex flex-col h-screen sticky top-0 w-56">
      {/* Brand */}
      <div className="px-4 py-6 border-b border-[#1e3d42]">
        <div className="text-[11px] font-black tracking-[2px] text-white leading-tight uppercase">The Peggy Hill Team</div>
        <div className="text-[10px] tracking-[3px] text-[#85aaa6] font-medium mt-0.5">DEALS AI</div>
      </div>

      {/* Nav group */}
      <div className="flex-1 overflow-y-auto py-4">
        <div className="px-4 mb-2 text-[10px] tracking-[2px] text-[#7da4a0] uppercase font-medium">Workspace</div>
        <nav>
          {navItems.map(({ path, icon, label }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `flex items-center gap-3 w-full px-4 py-2.5 text-sm text-left transition-colors rounded-sm mx-0 ${
                  isActive
                    ? 'bg-[#275052] text-white'
                    : 'text-[#b9cecd] hover:bg-[#1e3d42] hover:text-white'
                }`
              }
            >
              <span className="w-5 text-center text-base">{icon}</span>
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Profile */}
      <div className="border-t border-[#1e3d42] px-4 py-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-[#d8ece6] text-[#1d5250] flex items-center justify-center text-xs font-bold flex-shrink-0">
            {user?.initials || 'DC'}
          </div>
          <div className="min-w-0">
            <div className="text-xs font-medium text-white truncate">{user?.name || 'Deals Coordinator'}</div>
            <div className="text-[11px] text-[#7da4a0] truncate">{roleLabels[user?.role || ''] || 'Coordinator'}</div>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full text-left text-[11px] text-[#7da4a0] hover:text-white transition-colors py-1"
        >
          Sign out
        </button>
      </div>
    </aside>
  )
}
