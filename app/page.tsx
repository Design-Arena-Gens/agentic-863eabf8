'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { useStore } from '@/lib/store'
import Sidebar from '@/components/Sidebar'
import Editor from '@/components/Editor'
import Navbar from '@/components/Navbar'
import AuthModal from '@/components/AuthModal'
import { supabase } from '@/lib/supabase'

export default function Home() {
  const { user, setUser, setDocuments, currentDocument } = useStore()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser({ id: session.user.id, email: session.user.email || '' })
        loadDocuments(session.user.id)
      } else {
        setShowAuthModal(true)
      }
      setLoading(false)
    })

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser({ id: session.user.id, email: session.user.email || '' })
        setShowAuthModal(false)
        loadDocuments(session.user.id)
      } else {
        setUser(null)
        setShowAuthModal(true)
      }
    })

    return () => subscription.unsubscribe()
  }, [setUser])

  const loadDocuments = async (userId: string) => {
    const { data, error } = await supabase
      .from('documents')
      .select('*')
      .eq('user_id', userId)
      .eq('is_archived', false)
      .order('updated_at', { ascending: false })

    if (data && !error) {
      setDocuments(data)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (showAuthModal || !user) {
    return <AuthModal />
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto bg-white">
          {currentDocument ? (
            <Editor />
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <h2 className="text-2xl font-semibold text-gray-700 mb-2">
                  Welcome to your workspace
                </h2>
                <p className="text-gray-500">
                  Select a document from the sidebar or create a new one
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
