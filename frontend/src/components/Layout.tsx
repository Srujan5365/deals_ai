import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar'

const crumbMap: Record<string, string> = {
  '/queue': 'Deals queue',
  '/inbox': 'Intake inbox',
  '/detail': 'Deal workspace',
  '/qa': 'Human QA review',
  '/deadlines': 'Conditions & dates',
  '/finance': 'Financial review',
  '/activity': 'Activity & sync',
  '/settings': 'Settings & design',
}

export function Layout() {
  const location = useLocation()
  const crumb = crumbMap[location.pathname] || 'Deals AI'

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-white border-b border-line px-8 py-4 flex items-center justify-between gap-4 sticky top-0 z-10">
          <div className="text-sm">
            <span className="text-muted">Peggy Hill Team / </span>
            <span className="font-semibold">{crumb}</span>
          </div>
          <span className="text-[11px] font-bold text-amber bg-amber-bg px-2 py-1 rounded">
            DESIGN PROTOTYPE · SAMPLE DATA
          </span>
        </header>

        {/* Page content */}
        <main className="flex-1 p-8 max-w-[1600px] w-full">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
