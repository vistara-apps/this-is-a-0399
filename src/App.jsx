import React, { useState } from 'react'
import { AppShell } from './components/AppShell'
import { DMGenerator } from './components/DMGenerator'
import { SnippetLibrary } from './components/SnippetLibrary'
import { Dashboard } from './components/Dashboard'
import { DataProvider } from './context/DataContext'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentView} />
      case 'dm-generator':
        return <DMGenerator />
      case 'snippets':
        return <SnippetLibrary />
      default:
        return <Dashboard onNavigate={setCurrentView} />
    }
  }

  return (
    <DataProvider>
      <div className="min-h-screen bg-bg dark:bg-dark-bg flex">
        <AppShell currentView={currentView} onNavigate={setCurrentView} />
        <main className="flex-1 overflow-auto">
          {renderView()}
        </main>
      </div>
    </DataProvider>
  )
}

export default App