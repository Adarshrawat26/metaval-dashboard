import React from 'react'
import Sidebar from './components/layout/Sidebar'
import TopBar from './components/layout/TopBar'
import OperationsDashboardPage from './pages/OperationsDashboardPage'

function App() {
  return (
    <div className="flex min-h-screen bg-[#F7F8FA]">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <TopBar />
        <main className="flex-1 overflow-auto">
          <OperationsDashboardPage />
        </main>
      </div>
    </div>
  )
}

export default App

