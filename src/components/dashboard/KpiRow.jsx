import React from 'react'

const KpiRow = ({ data }) => {
  if (!data) return null

  const kpis = [
    { label: 'TOTAL PROJECTS', value: data.totalProjects },
    { label: 'DUE TODAY', value: data.dueToday },
    { label: 'THIS WEEK', value: data.thisWeek },
    { label: 'OVERDUE', value: data.overdue },
    { label: 'COMPLETED', value: data.completed },
  ]

  return (
    <div className="mb-6">
      <div className="grid grid-cols-5 gap-6">
        {kpis.map((kpi) => (
          <div key={kpi.label}>
            <div className="text-xs uppercase text-gray-500 mb-1">{kpi.label}</div>
            <div className="text-3xl font-bold text-gray-900">{kpi.value}</div>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-200 mt-6"></div>
    </div>
  )
}

export default KpiRow

