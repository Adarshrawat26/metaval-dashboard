import React from 'react'

const TasksList = ({ tasks }) => {
  if (!tasks || tasks.length === 0) {
    return (
      <div className="bg-white rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">TASKS</h3>
        <div className="text-sm text-gray-500">No tasks available</div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">TASKS</h3>
      <div className="space-y-0">
        {tasks.map((task, index) => (
          <div key={index}>
            <div className="flex items-center justify-between py-4">
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900">{task.title}</div>
                <div className="text-xs text-gray-500 mt-1">{task.subtitle}</div>
              </div>
              <div
                className={`w-2 h-2 rounded-full ${
                  task.status === 'active' ? 'bg-black' : 'bg-gray-300'
                }`}
              ></div>
            </div>
            {index < tasks.length - 1 && <div className="border-t border-gray-100"></div>}
          </div>
        ))}
      </div>
    </div>
  )
}

export default TasksList

