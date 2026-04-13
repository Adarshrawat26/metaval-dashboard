import React, { useState } from 'react'

const PerformanceCard = ({ workloadData }) => {
  const [selectedProject, setSelectedProject] = useState('GLOBAL STEEL EXPANSION')
  const [selectedTeamMember, setSelectedTeamMember] = useState('Robert Chen')

  const teamMembers = ['Robert Chen', 'Sarah Miller', 'John Smith']

  // Default data if not provided
  const defaultWorkload = {
    user: 'Robert Chen',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    values: [2, 3, 1, 5, 2],
  }

  const workload = workloadData || defaultWorkload

  // Find max value for scaling
  const maxValue = Math.max(...workload.values, 1)

  return (
    <div className="bg-white rounded-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">PERFORMANCE</h3>
        <button className="px-4 py-2 text-sm text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
          {selectedProject}
          <span>▼</span>
        </button>
      </div>

      {/* Content */}
      <div className="grid grid-cols-2 gap-8">
        {/* Team List */}
        <div>
          <div className="text-xs uppercase text-gray-500 mb-4">TEAM</div>
          <div className="space-y-2">
            {teamMembers.map((member) => (
              <div
                key={member}
                onClick={() => setSelectedTeamMember(member)}
                className={`px-4 py-2 rounded-lg cursor-pointer transition-colors ${
                  selectedTeamMember === member
                    ? 'bg-black text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {member}
              </div>
            ))}
          </div>
        </div>

        {/* Workload Chart */}
        <div>
          <div className="text-xs uppercase text-gray-500 mb-4">
            WORKLOAD: {workload.user.toUpperCase()}
          </div>
          <div className="flex items-end justify-between gap-2 h-40">
            {workload.days.map((day, index) => {
              const value = workload.values[index] || 0
              const height = (value / maxValue) * 100
              const isThursday = day === 'Thu'

              return (
                <div key={day} className="flex-1 flex flex-col items-center">
                  <div className="w-full flex items-end justify-center" style={{ height: '120px' }}>
                    <div
                      className={`w-full rounded-t ${
                        isThursday ? 'bg-black' : 'bg-gray-300'
                      }`}
                      style={{ height: `${height}%`, minHeight: '8px' }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-500 mt-2">{day}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PerformanceCard

