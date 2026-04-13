import React from 'react'

const TopBar = () => {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      {/* Left: Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <span className="font-medium">METAVAL</span>
        <span>›</span>
        <span>DASHBOARD</span>
      </div>

      {/* Center: Search */}
      <div className="flex-1 max-w-md mx-8">
        <input
          type="text"
          placeholder="Search..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 text-sm"
        />
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-4">
        <button className="bg-[#FF7A45] hover:bg-[#F26636] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          + NEW
        </button>
        <button className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-lg">
          <span className="text-xl">🔔</span>
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
            <span className="text-gray-600">👤</span>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium text-gray-900">Robert Chen</div>
            <div className="text-xs text-gray-500">ADMIN</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TopBar

