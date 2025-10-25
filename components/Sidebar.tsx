'use client'

import { useState } from 'react'
import { Plus, FileText, Trash2, ChevronRight, ChevronDown } from 'lucide-react'
import { useStore } from '@/lib/store'
import { supabase } from '@/lib/supabase'

export default function Sidebar() {
  const { sidebarOpen, documents, currentDocument, user, addDocument, setCurrentDocument, deleteDocument, updateDocument } = useStore()
  const [expandedDocs, setExpandedDocs] = useState<Set<string>>(new Set())

  const handleCreateDocument = async () => {
    if (!user) return

    const newDoc = {
      title: 'Untitled',
      content: '',
      user_id: user.id,
      is_archived: false,
      is_published: false,
      parent_id: null,
    }

    const { data, error } = await supabase
      .from('documents')
      .insert(newDoc)
      .select()
      .single()

    if (data && !error) {
      addDocument(data)
      setCurrentDocument(data)
    }
  }

  const handleDeleteDocument = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    
    if (!confirm('Are you sure you want to delete this document?')) return

    const { error } = await supabase
      .from('documents')
      .update({ is_archived: true })
      .eq('id', id)

    if (!error) {
      deleteDocument(id)
    }
  }

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setExpandedDocs(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const getChildDocuments = (parentId: string | null) => {
    return documents.filter(doc => doc.parent_id === parentId)
  }

  const renderDocument = (doc: any, level = 0) => {
    const children = getChildDocuments(doc.id)
    const hasChildren = children.length > 0
    const isExpanded = expandedDocs.has(doc.id)

    return (
      <div key={doc.id}>
        <div
          className={`flex items-center gap-2 px-3 py-2 rounded-md cursor-pointer group transition-colors ${
            currentDocument?.id === doc.id
              ? 'bg-blue-50 text-blue-700'
              : 'hover:bg-gray-100 text-gray-700'
          }`}
          style={{ paddingLeft: `${level * 1 + 0.75}rem` }}
          onClick={() => setCurrentDocument(doc)}
        >
          {hasChildren && (
            <button
              onClick={(e) => toggleExpand(doc.id, e)}
              className="p-0.5 hover:bg-gray-200 rounded"
            >
              {isExpanded ? (
                <ChevronDown size={14} />
              ) : (
                <ChevronRight size={14} />
              )}
            </button>
          )}
          {!hasChildren && <div className="w-5" />}
          <FileText size={16} className="flex-shrink-0" />
          <span className="flex-1 truncate text-sm">{doc.title}</span>
          <button
            onClick={(e) => handleDeleteDocument(doc.id, e)}
            className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-200 rounded transition-opacity"
          >
            <Trash2 size={14} />
          </button>
        </div>
        {hasChildren && isExpanded && (
          <div>
            {children.map(child => renderDocument(child, level + 1))}
          </div>
        )}
      </div>
    )
  }

  if (!sidebarOpen) return null

  const rootDocuments = getChildDocuments(null)

  return (
    <aside className="w-64 bg-gray-50 border-r border-gray-200 flex flex-col h-full">
      <div className="p-4">
        <button
          onClick={handleCreateDocument}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          <Plus size={18} />
          New Page
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2">
        <div className="space-y-1">
          {rootDocuments.length === 0 ? (
            <div className="text-center py-8 px-4">
              <p className="text-sm text-gray-500">No documents yet</p>
              <p className="text-xs text-gray-400 mt-1">Click "New Page" to create one</p>
            </div>
          ) : (
            rootDocuments.map(doc => renderDocument(doc))
          )}
        </div>
      </div>
    </aside>
  )
}
