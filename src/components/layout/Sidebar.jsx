import React from 'react'

const Sidebar = () => {
  const menuItems = [
    { label: 'Dashboard', icon: '📊', active: true },
    { label: 'Contracts', icon: '📄' },
    { label: 'Tender AI', icon: '⭐' },
    { label: 'Review', icon: '🛡️' },
    { label: 'Library', icon: '📊' },
    { label: 'Risk Dashboard', icon: '🛡️' },
    { label: 'Renewals', icon: '📅' },
    { label: 'Audit Logs', icon: '📊' },
    { label: 'Admin', icon: '👤' },
    { label: 'Managers', icon: '👥' },
    { label: 'Calendar', icon: '📅' },
    { label: 'Settings', icon: '⚙️' },
  ]

  return (
    <div className="w-64 bg-[#050816] min-h-screen flex flex-col text-white">
      {/* Logo */}
      <div className="px-6 py-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
          <span className="text-black text-xl">M</span>
        </div>
        <span className="text-sm font-medium">Metaval CONTRACT & PROC</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4">
        <div className="mb-6">
          <div className="text-xs uppercase text-gray-400 px-3 mb-2">MAIN</div>
          {menuItems.slice(0, 4).map((item) => (
            <div
              key={item.label}
              className={`px-3 py-2 mb-1 rounded-lg flex items-center gap-3 cursor-pointer ${
                item.active
                  ? 'bg-black text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <span>{item.icon}</span>
              <span className="text-sm">{item.label}</span>
            </div>
          ))}
        </div>

        <div className="mb-6">
          <div className="text-xs uppercase text-gray-400 px-3 mb-2">RESOURCES</div>
          {menuItems.slice(4, 7).map((item) => (
            <div
              key={item.label}
              className="px-3 py-2 mb-1 rounded-lg flex items-center gap-3 cursor-pointer text-gray-400 hover:text-white"
            >
              <span>{item.icon}</span>
              <span className="text-sm">{item.label}</span>
            </div>
          ))}
        </div>

        <div>
          <div className="text-xs uppercase text-gray-400 px-3 mb-2">SYSTEM</div>
          {menuItems.slice(7).map((item) => (
            <div
              key={item.label}
              className="px-3 py-2 mb-1 rounded-lg flex items-center gap-3 cursor-pointer text-gray-400 hover:text-white"
            >
              <span>{item.icon}</span>
              <span className="text-sm">{item.label}</span>
            </div>
          ))}
        </div>
      </nav>

      {/* Logout */}
      <div className="px-4 py-4 border-t border-gray-800">
        <div className="px-3 py-2 rounded-lg flex items-center gap-3 cursor-pointer text-gray-400 hover:text-white">
          <span>📤</span>
          <span className="text-sm">LOGOUT</span>
        </div>
      </div>
    </div>
  )
}

export default Sidebar

