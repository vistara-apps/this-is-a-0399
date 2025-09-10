import React, { useState } from 'react'
import { Search, User, Star, GitBranch, Calendar, MessageSquare, Copy, RefreshCw, Sparkles } from 'lucide-react'
import { GitHubProfileCard } from './GitHubProfileCard'
import { useData } from '../context/DataContext'
import { generateDM } from '../services/aiService'
import { fetchGitHubProfile } from '../services/githubService'

const goals = [
  { id: 'networking', label: 'Networking', description: 'Connect and build relationships' },
  { id: 'job', label: 'Job Inquiry', description: 'Explore job opportunities' },
  { id: 'collaboration', label: 'Collaboration', description: 'Propose working together' },
  { id: 'mentorship', label: 'Mentorship', description: 'Seek guidance or advice' },
  { id: 'feedback', label: 'Feedback', description: 'Ask for input on your work' }
]

export const DMGenerator = () => {
  const [username, setUsername] = useState('')
  const [profileData, setProfileData] = useState(null)
  const [selectedGoal, setSelectedGoal] = useState('')
  const [customContext, setCustomContext] = useState('')
  const [generatedDM, setGeneratedDM] = useState('')
  const [loading, setLoading] = useState(false)
  const [analyzing, setAnalyzing] = useState(false)
  const [generating, setGenerating] = useState(false)
  const [error, setError] = useState('')

  const { addGeneratedDM } = useData()

  const handleAnalyzeProfile = async () => {
    if (!username.trim()) return

    setAnalyzing(true)
    setError('')
    
    try {
      const profile = await fetchGitHubProfile(username.trim())
      setProfileData(profile)
    } catch (err) {
      setError(err.message)
      setProfileData(null)
    } finally {
      setAnalyzing(false)
    }
  }

  const handleGenerateDM = async () => {
    if (!profileData || !selectedGoal) return

    setGenerating(true)
    setError('')

    try {
      const dm = await generateDM(profileData, selectedGoal, customContext)
      setGeneratedDM(dm)
      
      // Save to data store
      addGeneratedDM({
        targetGithubUsername: profileData.login,
        goal: selectedGoal,
        generatedText: dm,
        profileData: profileData
      })
    } catch (err) {
      setError(err.message)
    } finally {
      setGenerating(false)
    }
  }

  const handleCopyDM = async () => {
    try {
      await navigator.clipboard.writeText(generatedDM)
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const handleReset = () => {
    setUsername('')
    setProfileData(null)
    setSelectedGoal('')
    setCustomContext('')
    setGeneratedDM('')
    setError('')
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold mb-2">DM Generator</h1>
        <p className="text-muted text-lg">Analyze a GitHub profile and generate personalized outreach messages</p>
      </div>

      {/* Step 1: GitHub Profile Input */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <User className="w-5 h-5 mr-2" />
          Step 1: Enter GitHub Username
        </h2>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Enter GitHub username (e.g., octocat)"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary"
              onKeyPress={(e) => e.key === 'Enter' && handleAnalyzeProfile()}
            />
          </div>
          <button
            onClick={handleAnalyzeProfile}
            disabled={!username.trim() || analyzing}
            className="btn-primary flex items-center justify-center min-w-[120px]"
          >
            {analyzing ? (
              <RefreshCw className="w-4 h-4 animate-spin mr-2" />
            ) : (
              <Search className="w-4 h-4 mr-2" />
            )}
            {analyzing ? 'Analyzing...' : 'Analyze'}
          </button>
        </div>

        {error && (
          <div className="mt-4 p-3 bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-300 rounded-lg">
            {error}
          </div>
        )}
      </div>

      {/* Step 2: Profile Analysis Results */}
      {profileData && (
        <div className="animate-slide-up">
          <GitHubProfileCard profile={profileData} />
        </div>
      )}

      {/* Step 3: Goal Selection */}
      {profileData && (
        <div className="card animate-slide-up">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <MessageSquare className="w-5 h-5 mr-2" />
            Step 2: Select Your Goal
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {goals.map((goal) => (
              <button
                key={goal.id}
                onClick={() => setSelectedGoal(goal.id)}
                className={`p-4 rounded-lg border-2 text-left transition-colors ${
                  selectedGoal === goal.id
                    ? 'border-primary bg-primary/10'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <h3 className="font-semibold mb-1">{goal.label}</h3>
                <p className="text-sm text-muted">{goal.description}</p>
              </button>
            ))}
          </div>

          {/* Custom Context */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Additional Context (Optional)
            </label>
            <textarea
              value={customContext}
              onChange={(e) => setCustomContext(e.target.value)}
              placeholder="Add any specific details, projects you want to mention, or personal context..."
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="mt-6">
            <button
              onClick={handleGenerateDM}
              disabled={!selectedGoal || generating}
              className="btn-primary flex items-center justify-center min-w-[150px]"
            >
              {generating ? (
                <RefreshCw className="w-4 h-4 animate-spin mr-2" />
              ) : (
                <Sparkles className="w-4 h-4 mr-2" />
              )}
              {generating ? 'Generating...' : 'Generate DM'}
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Generated DM */}
      {generatedDM && (
        <div className="card animate-slide-up">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold flex items-center">
              <MessageSquare className="w-5 h-5 mr-2" />
              Generated DM
            </h2>
            <div className="flex space-x-2">
              <button
                onClick={handleCopyDM}
                className="btn-outline flex items-center"
              >
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </button>
              <button
                onClick={handleGenerateDM}
                disabled={generating}
                className="btn-secondary flex items-center"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${generating ? 'animate-spin' : ''}`} />
                Regenerate
              </button>
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-4">
            <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
              {generatedDM}
            </pre>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleReset}
              className="btn-outline flex-1"
            >
              Create Another DM
            </button>
            <button
              onClick={() => {
                // Navigate to snippets or save as snippet functionality
                alert('DM saved to your history!')
              }}
              className="btn-secondary flex-1"
            >
              Save to Snippets
            </button>
          </div>
        </div>
      )}
    </div>
  )
}