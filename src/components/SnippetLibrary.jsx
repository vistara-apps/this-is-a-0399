import React, { useState } from 'react'
import { Plus, Search, Edit2, Trash2, Copy, Tag } from 'lucide-react'
import { useData } from '../context/DataContext'

export const SnippetLibrary = () => {
  const { snippets, addSnippet, updateSnippet, deleteSnippet } = useData()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTag, setSelectedTag] = useState('')
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingSnippet, setEditingSnippet] = useState(null)

  // Get all unique tags
  const allTags = [...new Set(snippets.flatMap(snippet => snippet.tags))]

  // Filter snippets
  const filteredSnippets = snippets.filter(snippet => {
    const matchesSearch = snippet.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         snippet.text.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTag = !selectedTag || snippet.tags.includes(selectedTag)
    return matchesSearch && matchesTag
  })

  const handleCopySnippet = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold mb-2">Snippet Library</h1>
          <p className="text-muted text-lg">Manage your DM templates and snippets</p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="btn-primary flex items-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Snippet
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted w-4 h-4" />
          <input
            type="text"
            placeholder="Search snippets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Tag Filter */}
        <select
          value={selectedTag}
          onChange={(e) => setSelectedTag(e.target.value)}
          className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="">All Tags</option>
          {allTags.map(tag => (
            <option key={tag} value={tag}>{tag}</option>
          ))}
        </select>
      </div>

      {/* Snippets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSnippets.map((snippet) => (
          <SnippetCard
            key={snippet.id}
            snippet={snippet}
            onEdit={setEditingSnippet}
            onDelete={deleteSnippet}
            onCopy={handleCopySnippet}
          />
        ))}
      </div>

      {filteredSnippets.length === 0 && (
        <div className="text-center py-12">
          <Tag className="w-12 h-12 text-muted mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No snippets found</h3>
          <p className="text-muted mb-4">
            {searchTerm || selectedTag 
              ? 'Try adjusting your search or filters' 
              : 'Create your first snippet to get started'
            }
          </p>
          <button
            onClick={() => setShowCreateForm(true)}
            className="btn-primary"
          >
            Create Snippet
          </button>
        </div>
      )}

      {/* Create/Edit Form Modal */}
      {(showCreateForm || editingSnippet) && (
        <SnippetForm
          snippet={editingSnippet}
          onSave={(data) => {
            if (editingSnippet) {
              updateSnippet(editingSnippet.id, data)
            } else {
              addSnippet(data)
            }
            setShowCreateForm(false)
            setEditingSnippet(null)
          }}
          onCancel={() => {
            setShowCreateForm(false)
            setEditingSnippet(null)
          }}
        />
      )}
    </div>
  )
}

const SnippetCard = ({ snippet, onEdit, onDelete, onCopy }) => {
  return (
    <div className="card group">
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-lg">{snippet.title}</h3>
        <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onCopy(snippet.text)}
            className="p-1 text-gray-500 hover:text-primary transition-colors"
            title="Copy to clipboard"
          >
            <Copy className="w-4 h-4" />
          </button>
          <button
            onClick={() => onEdit(snippet)}
            className="p-1 text-gray-500 hover:text-primary transition-colors"
            title="Edit snippet"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(snippet.id)}
            className="p-1 text-gray-500 hover:text-red-500 transition-colors"
            title="Delete snippet"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <p className="text-sm text-muted mb-4 line-clamp-3">
        {snippet.text}
      </p>

      {snippet.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {snippet.tags.map((tag, index) => (
            <span
              key={index}
              className="inline-block px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="text-xs text-muted">
        Created {new Date(snippet.createdAt).toLocaleDateString()}
      </div>
    </div>
  )
}

const SnippetForm = ({ snippet, onSave, onCancel }) => {
  const [title, setTitle] = useState(snippet?.title || '')
  const [text, setText] = useState(snippet?.text || '')
  const [tagsInput, setTagsInput] = useState(snippet?.tags?.join(', ') || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    const tags = tagsInput.split(',').map(tag => tag.trim()).filter(Boolean)
    
    onSave({
      title: title.trim(),
      text: text.trim(),
      tags
    })
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-dark-surface rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">
          {snippet ? 'Edit Snippet' : 'Create New Snippet'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter snippet title..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Content</label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              required
              rows={8}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter your message template..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Tags</label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="networking, job, collaboration (comma-separated)"
            />
          </div>

          <div className="flex space-x-4 pt-4">
            <button
              type="submit"
              disabled={!title.trim() || !text.trim()}
              className="btn-primary flex-1"
            >
              {snippet ? 'Update Snippet' : 'Create Snippet'}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="btn-outline flex-1"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}