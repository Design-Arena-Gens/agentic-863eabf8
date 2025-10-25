'use client'

import { useEffect, useState } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import Underline from '@tiptap/extension-underline'
import TextStyle from '@tiptap/extension-text-style'
import Color from '@tiptap/extension-color'
import { useStore } from '@/lib/store'
import { supabase } from '@/lib/supabase'
import { 
  Bold, 
  Italic, 
  Underline as UnderlineIcon, 
  Strikethrough, 
  Code, 
  List, 
  ListOrdered,
  Heading1,
  Heading2,
  Heading3,
  Quote,
  Undo,
  Redo
} from 'lucide-react'

export default function Editor() {
  const { currentDocument, updateDocument } = useStore()
  const [title, setTitle] = useState('')
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'unsaved'>('saved')

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      TextStyle,
      Color,
      Placeholder.configure({
        placeholder: 'Start writing...',
      }),
    ],
    content: currentDocument?.content || '',
    onUpdate: ({ editor }) => {
      setSaveStatus('unsaved')
      debounce(() => saveContent(editor.getHTML()))
    },
  })

  useEffect(() => {
    if (currentDocument) {
      setTitle(currentDocument.title)
      editor?.commands.setContent(currentDocument.content || '')
    }
  }, [currentDocument?.id, editor])

  const debounce = (func: Function, delay = 1000) => {
    let timeout: NodeJS.Timeout
    return (...args: any[]) => {
      clearTimeout(timeout)
      timeout = setTimeout(() => func(...args), delay)
    }
  }

  const saveContent = async (content: string) => {
    if (!currentDocument) return

    setSaveStatus('saving')
    
    const { error } = await supabase
      .from('documents')
      .update({ 
        content,
        updated_at: new Date().toISOString()
      })
      .eq('id', currentDocument.id)

    if (!error) {
      updateDocument(currentDocument.id, { content })
      setSaveStatus('saved')
    }
  }

  const saveTitle = async (newTitle: string) => {
    if (!currentDocument || newTitle === currentDocument.title) return

    const { error } = await supabase
      .from('documents')
      .update({ 
        title: newTitle,
        updated_at: new Date().toISOString()
      })
      .eq('id', currentDocument.id)

    if (!error) {
      updateDocument(currentDocument.id, { title: newTitle })
    }
  }

  if (!editor || !currentDocument) return null

  const ToolbarButton = ({ 
    onClick, 
    active, 
    icon: Icon, 
    label 
  }: { 
    onClick: () => void
    active?: boolean
    icon: any
    label: string
  }) => (
    <button
      onClick={onClick}
      className={`p-2 rounded hover:bg-gray-100 transition-colors ${
        active ? 'bg-gray-200 text-blue-600' : 'text-gray-600'
      }`}
      title={label}
      type="button"
    >
      <Icon size={18} />
    </button>
  )

  return (
    <div className="h-full flex flex-col">
      {/* Toolbar */}
      <div className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="flex items-center gap-1 p-2 overflow-x-auto">
          <ToolbarButton
            onClick={() => editor.chain().focus().undo().run()}
            icon={Undo}
            label="Undo"
          />
          <ToolbarButton
            onClick={() => editor.chain().focus().redo().run()}
            icon={Redo}
            label="Redo"
          />
          <div className="w-px h-6 bg-gray-300 mx-2" />
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
            active={editor.isActive('heading', { level: 1 })}
            icon={Heading1}
            label="Heading 1"
          />
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            active={editor.isActive('heading', { level: 2 })}
            icon={Heading2}
            label="Heading 2"
          />
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
            active={editor.isActive('heading', { level: 3 })}
            icon={Heading3}
            label="Heading 3"
          />
          <div className="w-px h-6 bg-gray-300 mx-2" />
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleBold().run()}
            active={editor.isActive('bold')}
            icon={Bold}
            label="Bold"
          />
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleItalic().run()}
            active={editor.isActive('italic')}
            icon={Italic}
            label="Italic"
          />
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            active={editor.isActive('underline')}
            icon={UnderlineIcon}
            label="Underline"
          />
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleStrike().run()}
            active={editor.isActive('strike')}
            icon={Strikethrough}
            label="Strikethrough"
          />
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleCode().run()}
            active={editor.isActive('code')}
            icon={Code}
            label="Code"
          />
          <div className="w-px h-6 bg-gray-300 mx-2" />
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            active={editor.isActive('bulletList')}
            icon={List}
            label="Bullet List"
          />
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            active={editor.isActive('orderedList')}
            icon={ListOrdered}
            label="Numbered List"
          />
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
            active={editor.isActive('blockquote')}
            icon={Quote}
            label="Quote"
          />
          <div className="flex-1" />
          <span className="text-xs text-gray-500 px-2">
            {saveStatus === 'saved' && '✓ Saved'}
            {saveStatus === 'saving' && 'Saving...'}
            {saveStatus === 'unsaved' && 'Unsaved changes'}
          </span>
        </div>
      </div>

      {/* Title */}
      <div className="px-8 pt-8">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={(e) => saveTitle(e.target.value)}
          className="w-full text-4xl font-bold border-none outline-none focus:outline-none placeholder-gray-300"
          placeholder="Untitled"
        />
      </div>

      {/* Editor */}
      <div className="flex-1 overflow-y-auto">
        <EditorContent editor={editor} />
      </div>
    </div>
  )
}
