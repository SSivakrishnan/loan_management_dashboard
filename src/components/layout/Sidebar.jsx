import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  FilePlus,
  TrendingUp,
  Star,
  FileText,
  Ticket,
  HelpCircle,
  X
} from 'lucide-react'
import { useState } from 'react'

const Sidebar = () => {
  const [showSupport, setShowSupport] = useState(true)

  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/create-loan', label: 'Create New Loan', icon: FilePlus },
    { path: '/analysed-loans', label: 'Analysed Loans', icon: TrendingUp },
    { path: '/requests', label: 'Requests', icon: Star },
    { path: '/documents', label: 'Documents', icon: FileText },
  ]

  const activeTickets = ['#PR013034', '#PR030456']

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col fixed left-0 top-0">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">P</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              Prudent<span className="text-primary-600">AI</span>
            </h1>
            <p className="text-xs text-gray-500">Income Intelligence Platform</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`
                }
              >
                <item.icon size={20} />
                <span className="text-sm font-medium">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <h3 className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Active Tickets
          </h3>
          <ul className="space-y-1">
            {activeTickets.map((ticket) => (
              <li key={ticket}>
                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                  <Ticket size={20} />
                  <span className="text-sm font-medium">{ticket}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {showSupport && (
          <div className="mt-6 mx-3 p-4 bg-gray-50 rounded-lg relative">
            <button
              onClick={() => setShowSupport(false)}
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
            >
              <X size={16} />
            </button>
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                <HelpCircle size={20} className="text-gray-600" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-gray-900 mb-1">Need Support</h4>
                <p className="text-xs text-gray-600">
                  Trouble processing any of the loans? Get assistance here
                </p>
              </div>
            </div>
            <div className="pt-3 border-t border-gray-200">
              <p className="text-xs text-gray-600 mb-2">Still using Prudent AI Lite?</p>
              <p className="text-xs text-gray-500 mb-3">You can do a lot more</p>
              <a href="#" className="text-xs text-primary-600 hover:text-primary-700 font-medium underline">
                Contact Admin
              </a>
            </div>
          </div>
        )}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
            <span className="text-primary-700 font-semibold text-sm">RG</span>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-1">
              <p className="text-sm font-semibold text-gray-900">Robert Greene</p>
              <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            <p className="text-xs text-gray-500">robert@yourorg.com</p>
          </div>
          <button className="text-gray-400 hover:text-gray-600">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M6 10L8 12L14 6" stroke="none"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
