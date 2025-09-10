import React from 'react'
import { User, Star, GitBranch, Users, MapPin, Link, Calendar, Code } from 'lucide-react'

export const GitHubProfileCard = ({ profile }) => {
  const {
    login,
    name,
    avatar_url,
    bio,
    location,
    blog,
    company,
    followers,
    following,
    public_repos,
    created_at
  } = profile

  const joinDate = new Date(created_at).toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long' 
  })

  const insights = []
  
  if (public_repos > 50) insights.push('Very active developer')
  if (followers > 100) insights.push('Strong community presence')
  if (bio?.includes('open source')) insights.push('Open source advocate')
  if (company) insights.push(`Works at ${company}`)
  
  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4 flex items-center">
        <User className="w-5 h-5 mr-2" />
        Profile Analysis
      </h2>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Avatar and Basic Info */}
        <div className="flex-shrink-0">
          <img
            src={avatar_url}
            alt={`${login}'s avatar`}
            className="w-24 h-24 rounded-full border-4 border-gray-200 dark:border-gray-700"
          />
        </div>

        {/* Profile Details */}
        <div className="flex-1 space-y-4">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
              <h3 className="text-2xl font-bold">{name || login}</h3>
              <span className="text-muted">@{login}</span>
            </div>
            
            {bio && (
              <p className="text-muted mb-3">{bio}</p>
            )}

            {/* Meta Info */}
            <div className="flex flex-wrap gap-4 text-sm text-muted">
              {company && (
                <span className="flex items-center">
                  <Users className="w-4 h-4 mr-1" />
                  {company}
                </span>
              )}
              {location && (
                <span className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  {location}
                </span>
              )}
              {blog && (
                <a 
                  href={blog.startsWith('http') ? blog : `https://${blog}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center hover:text-primary"
                >
                  <Link className="w-4 h-4 mr-1" />
                  Website
                </a>
              )}
              <span className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                Joined {joinDate}
              </span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="flex items-center justify-center mb-1">
                <Code className="w-4 h-4 mr-1 text-blue-500" />
              </div>
              <p className="text-xl font-bold">{public_repos}</p>
              <p className="text-xs text-muted">Repositories</p>
            </div>
            
            <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="flex items-center justify-center mb-1">
                <Users className="w-4 h-4 mr-1 text-green-500" />
              </div>
              <p className="text-xl font-bold">{followers}</p>
              <p className="text-xs text-muted">Followers</p>
            </div>
            
            <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="flex items-center justify-center mb-1">
                <Users className="w-4 h-4 mr-1 text-purple-500" />
              </div>
              <p className="text-xl font-bold">{following}</p>
              <p className="text-xs text-muted">Following</p>
            </div>
          </div>

          {/* AI Insights */}
          {insights.length > 0 && (
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2">
                Profile Insights
              </h4>
              <div className="flex flex-wrap gap-2">
                {insights.map((insight, index) => (
                  <span
                    key={index}
                    className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 text-sm rounded-full"
                  >
                    {insight}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}