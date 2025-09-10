import React, { createContext, useContext, useState, useEffect } from 'react'

const DataContext = createContext()

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

export const DataProvider = ({ children }) => {
  const [generatedDMs, setGeneratedDMs] = useState(() => {
    const saved = localStorage.getItem('generatedDMs')
    return saved ? JSON.parse(saved) : []
  })

  const [snippets, setSnippets] = useState(() => {
    const saved = localStorage.getItem('snippets')
    return saved ? JSON.parse(saved) : [
      {
        id: '1',
        title: 'Networking Introduction',
        tags: ['networking', 'introduction'],
        text: 'Hi {name}, I noticed we have similar interests in {commonInterest}. Would love to connect and learn more about your work!',
        createdAt: new Date().toISOString()
      },
      {
        id: '2',
        title: 'Job Inquiry',
        tags: ['job', 'inquiry'],
        text: 'Hello {name}, I saw your work on {project} and I\'m really impressed. I\'m currently looking for opportunities in {field}. Would you be open to a brief chat?',
        createdAt: new Date().toISOString()
      }
    ]
  })

  const [user, setUser] = useState({
    id: '1',
    email: 'demo@example.com',
    subscriptionTier: 'free',
    createdAt: new Date().toISOString()
  })

  // Save to localStorage when data changes
  useEffect(() => {
    localStorage.setItem('generatedDMs', JSON.stringify(generatedDMs))
  }, [generatedDMs])

  useEffect(() => {
    localStorage.setItem('snippets', JSON.stringify(snippets))
  }, [snippets])

  const addGeneratedDM = (dm) => {
    const newDM = {
      ...dm,
      id: Date.now().toString(),
      userId: user.id,
      createdAt: new Date().toISOString(),
      status: 'draft'
    }
    setGeneratedDMs(prev => [newDM, ...prev])
    return newDM
  }

  const addSnippet = (snippet) => {
    const newSnippet = {
      ...snippet,
      id: Date.now().toString(),
      userId: user.id,
      createdAt: new Date().toISOString()
    }
    setSnippets(prev => [newSnippet, ...prev])
    return newSnippet
  }

  const updateSnippet = (id, updates) => {
    setSnippets(prev => prev.map(snippet => 
      snippet.id === id ? { ...snippet, ...updates } : snippet
    ))
  }

  const deleteSnippet = (id) => {
    setSnippets(prev => prev.filter(snippet => snippet.id !== id))
  }

  const value = {
    user,
    generatedDMs,
    snippets,
    addGeneratedDM,
    addSnippet,
    updateSnippet,
    deleteSnippet
  }

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}