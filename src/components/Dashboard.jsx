import React from 'react'
import { MessageSquare, BookOpen, TrendingUp, Users } from 'lucide-react'
import { useData } from '../context/DataContext'

export const Dashboard = ({ onNavigate }) => {
  const { generatedDMs, snippets } = useData()

  const stats = [
    {
      label: 'DMs Generated',
      value: generatedDMs.length,
      icon: MessageSquare,
      color: 'bg-blue-500'
    },
    {
      label: 'Saved Snippets',
      value: snippets.length,
      icon: BookOpen,
      color: 'bg-green-500'
    },
    {
      label: 'Success Rate',
      value: '87%',
      icon: TrendingUp,
      color: 'bg-purple-500'
    },
    {
      label: 'Profiles Analyzed',
      value: generatedDMs.length,
      icon: Users,
      color: 'bg-orange-500'
    }
  ]

  const recentDMs = generatedDMs.slice(0, 5)

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted text-lg">Welcome back! Here's your outreach overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Generate New DM */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <button
              onClick={() => onNavigate('dm-generator')}
              className="w-full btn-primary text-left p-4 rounded-lg flex items-center justify-between"
            >
              <div>
                <h3 className="font-semibold">Generate New DM</h3>
                <p className="text-sm opacity-90">Analyze a GitHub profile and create personalized outreach</p>
              </div>
              <MessageSquare className="w-5 h-5" />
            </button>
            
            <button
              onClick={() => onNavigate('snippets')}
              className="w-full btn-outline text-left p-4 rounded-lg flex items-center justify-between"
            >
              <div>
                <h3 className="font-semibold">Browse Snippets</h3>
                <p className="text-sm text-muted">View and manage your saved message templates</p>
              </div>
              <BookOpen className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Recent DMs</h2>
          {recentDMs.length > 0 ? (
            <div className="space-y-3">
              {recentDMs.map((dm) => (
                <div key={dm.id} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium">@{dm.targetGithubUsername}</h3>
                    <span className="text-xs text-muted">
                      {new Date(dm.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-muted line-clamp-2">
                    {dm.generatedText.substring(0, 100)}...
                  </p>
                  <div className="mt-2">
                    <span className="inline-block px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded">
                      {dm.goal}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <MessageSquare className="w-12 h-12 text-muted mx-auto mb-3" />
              <p className="text-muted">No DMs generated yet</p>
              <button
                onClick={() => onNavigate('dm-generator')}
                className="mt-2 btn-primary"
              >
                Create Your First DM
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}