import React from 'react'
import { 
  LayoutDashboard, 
  MessageSquare, 
  BookOpen, 
  Settings,
  Sparkles
} from 'lucide-react'

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'dm-generator', label: 'Create DM', icon: MessageSquare },
  { id: 'snippets', label: 'Snippets', icon: BookOpen },
  { id: 'settings', label: 'Settings', icon: Settings }
]

export const AppShell = ({ currentView, onNavigate }) => {
  return (
    <div className="w-64 bg-surface dark:bg-dark-surface border-r border-gray-200 dark:border-gray-700 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold">ProfilePic AI</h1>
            <p className="text-xs text-muted">Craft killer DMs</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon
          const isActive = currentView === item.id
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                isActive 
                  ? 'bg-primary text-white' 
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* User info */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
          <div className="flex-1">
            <p className="text-sm font-medium">Demo User</p>
            <p className="text-xs text-muted">Free Plan</p>
          </div>
        </div>
      </div>
    </div>
  )
}