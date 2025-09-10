const GITHUB_API_BASE = 'https://api.github.com'

export const fetchGitHubProfile = async (username) => {
  try {
    const response = await fetch(`${GITHUB_API_BASE}/users/${username}`)
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`GitHub user "${username}" not found`)
      } else if (response.status === 403) {
        throw new Error('GitHub API rate limit exceeded. Please try again later.')
      } else {
        throw new Error(`Failed to fetch GitHub profile (${response.status})`)
      }
    }

    const profile = await response.json()
    
    // Fetch additional data
    const [reposResponse, eventsResponse] = await Promise.allSettled([
      fetch(`${GITHUB_API_BASE}/users/${username}/repos?sort=updated&per_page=10`),
      fetch(`${GITHUB_API_BASE}/users/${username}/events/public?per_page=10`)
    ])

    let repos = []
    let recentActivity = []

    if (reposResponse.status === 'fulfilled' && reposResponse.value.ok) {
      repos = await reposResponse.value.json()
    }

    if (eventsResponse.status === 'fulfilled' && eventsResponse.value.ok) {
      recentActivity = await eventsResponse.value.json()
    }

    return {
      ...profile,
      repositories: repos,
      recentActivity: recentActivity
    }
  } catch (error) {
    if (error.message.includes('fetch')) {
      throw new Error('Unable to connect to GitHub. Please check your internet connection.')
    }
    throw error
  }
}

export const analyzeGitHubProfile = (profile) => {
  const insights = []
  const talkingPoints = []

  // Analyze activity level
  if (profile.public_repos > 50) {
    insights.push('Very active developer')
    talkingPoints.push(`Impressive ${profile.public_repos} public repositories`)
  } else if (profile.public_repos > 20) {
    insights.push('Active developer')
    talkingPoints.push(`Nice collection of ${profile.public_repos} repositories`)
  }

  // Analyze community engagement
  if (profile.followers > 100) {
    insights.push('Strong community presence')
    talkingPoints.push(`Strong following of ${profile.followers} developers`)
  }

  // Analyze bio for interests
  if (profile.bio) {
    const bio = profile.bio.toLowerCase()
    if (bio.includes('open source')) {
      insights.push('Open source advocate')
      talkingPoints.push('Shared passion for open source')
    }
    if (bio.includes('ai') || bio.includes('machine learning') || bio.includes('ml')) {
      insights.push('AI/ML enthusiast')
      talkingPoints.push('Common interest in AI/ML')
    }
    if (bio.includes('startup') || bio.includes('founder')) {
      insights.push('Entrepreneur')
      talkingPoints.push('Entrepreneurial mindset')
    }
  }

  // Analyze repositories for tech stack
  if (profile.repositories && profile.repositories.length > 0) {
    const languages = profile.repositories
      .filter(repo => repo.language)
      .map(repo => repo.language)
      .reduce((acc, lang) => {
        acc[lang] = (acc[lang] || 0) + 1
        return acc
      }, {})

    const topLanguages = Object.entries(languages)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3)
      .map(([lang]) => lang)

    if (topLanguages.length > 0) {
      talkingPoints.push(`Shared tech stack: ${topLanguages.join(', ')}`)
    }

    // Find interesting projects
    const interestingRepos = profile.repositories
      .filter(repo => repo.stargazers_count > 5 || repo.description)
      .slice(0, 3)

    interestingRepos.forEach(repo => {
      if (repo.stargazers_count > 10) {
        talkingPoints.push(`Impressive project: ${repo.name} (${repo.stargazers_count} stars)`)
      } else if (repo.description) {
        talkingPoints.push(`Interesting project: ${repo.name}`)
      }
    })
  }

  // Company information
  if (profile.company) {
    insights.push(`Works at ${profile.company}`)
    talkingPoints.push(`Experience at ${profile.company}`)
  }

  // Location for potential local connections
  if (profile.location) {
    talkingPoints.push(`Located in ${profile.location}`)
  }

  return {
    insights,
    talkingPoints,
    profile
  }
}