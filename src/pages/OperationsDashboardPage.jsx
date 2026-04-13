import React, { useState, useEffect } from 'react'
import KpiRow from '../components/dashboard/KpiRow'
import PerformanceCard from '../components/dashboard/PerformanceCard'
import TasksList from '../components/dashboard/TasksList'

const OperationsDashboardPage = () => {
  const [summaryData, setSummaryData] = useState(null)
  const [tasksData, setTasksData] = useState(null)
  const [workloadData, setWorkloadData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true)
        
        // Fetch all three endpoints in parallel
        const [summaryRes, tasksRes, workloadRes] = await Promise.all([
          fetch('/api/dashboard/summary'),
          fetch('/api/dashboard/tasks'),
          fetch('/api/dashboard/workload'),
        ])

        if (!summaryRes.ok || !tasksRes.ok || !workloadRes.ok) {
          throw new Error('Failed to fetch dashboard data')
        }

        const [summary, tasks, workload] = await Promise.all([
          summaryRes.json(),
          tasksRes.json(),
          workloadRes.json(),
        ])

        setSummaryData(summary)
        setTasksData(tasks)
        setWorkloadData(workload)
      } catch (err) {
        console.error('Error fetching dashboard data:', err)
        setError(err.message)
        // Set default/fallback data for development
        setSummaryData({
          totalProjects: 42,
          dueToday: 5,
          thisWeek: 12,
          overdue: 3,
          completed: 156,
        })
        setTasksData([
          { title: 'FINALIZE MSA REDLINES', subtitle: 'GLOBAL STEEL', status: 'pending' },
          { title: 'COMPLIANCE AUDIT', subtitle: 'APAC HUB', status: 'pending' },
          { title: 'E-SIGNATURE COLLECTION', subtitle: 'MINING LEASE', status: 'active' },
        ])
        setWorkloadData({
          user: 'Robert Chen',
          days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
          values: [2, 3, 1, 5, 2],
        })
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">OPERATIONS</h1>
          <p className="text-sm text-gray-500">Real-time contractual performance</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 text-sm text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <span>📅</span>
            JAN 2026
          </button>
          <button className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800">
            + NEW PROJECT
          </button>
        </div>
      </div>

      {/* KPIs */}
      {loading ? (
        <div className="text-center py-8 text-gray-500">Loading...</div>
      ) : (
        <>
          <KpiRow data={summaryData} />

          {/* Main Content Grid */}
          <div className="grid grid-cols-2 gap-6 mt-6">
            {/* Performance Section */}
            <PerformanceCard workloadData={workloadData} />

            {/* Tasks Section */}
            <TasksList tasks={tasksData} />
          </div>
        </>
      )}

      {error && (
        <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800">
          Note: Using fallback data. API endpoints may not be available. {error}
        </div>
      )}
    </div>
  )
}

export default OperationsDashboardPage

