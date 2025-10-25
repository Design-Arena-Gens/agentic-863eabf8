import { create } from 'zustand'

interface Document {
  id: string
  title: string
  content: string
  parent_id: string | null
  user_id: string
  is_archived: boolean
  is_published: boolean
  created_at: string
  updated_at: string
}

interface User {
  id: string
  email: string
}

interface AppState {
  user: User | null
  documents: Document[]
  currentDocument: Document | null
  sidebarOpen: boolean
  setUser: (user: User | null) => void
  setDocuments: (documents: Document[]) => void
  setCurrentDocument: (document: Document | null) => void
  toggleSidebar: () => void
  addDocument: (document: Document) => void
  updateDocument: (id: string, updates: Partial<Document>) => void
  deleteDocument: (id: string) => void
}

export const useStore = create<AppState>((set) => ({
  user: null,
  documents: [],
  currentDocument: null,
  sidebarOpen: true,
  setUser: (user) => set({ user }),
  setDocuments: (documents) => set({ documents }),
  setCurrentDocument: (document) => set({ currentDocument: document }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  addDocument: (document) => set((state) => ({ 
    documents: [...state.documents, document] 
  })),
  updateDocument: (id, updates) => set((state) => ({
    documents: state.documents.map(doc => 
      doc.id === id ? { ...doc, ...updates } : doc
    ),
    currentDocument: state.currentDocument?.id === id 
      ? { ...state.currentDocument, ...updates } 
      : state.currentDocument
  })),
  deleteDocument: (id) => set((state) => ({
    documents: state.documents.filter(doc => doc.id !== id),
    currentDocument: state.currentDocument?.id === id ? null : state.currentDocument
  })),
}))
