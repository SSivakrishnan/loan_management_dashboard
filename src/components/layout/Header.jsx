import { Bell, Settings } from 'lucide-react'

const Header = ({ title, subtitle }) => {
  return (
    <div className="bg-white border-b border-gray-200 px-8 py-6 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
        {subtitle && (
          <p className="text-sm text-gray-600 mt-1 flex items-center gap-1">
            {subtitle}
            <span className="inline-block">👋</span>
          </p>
        )}
      </div>
      <div className="flex items-center gap-4">
        <button className="w-10 h-10 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors">
          <Bell size={20} className="text-gray-600" />
        </button>
        <button className="w-10 h-10 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors">
          <Settings size={20} className="text-gray-600" />
        </button>
      </div>
    </div>
  )
}

export default Header
