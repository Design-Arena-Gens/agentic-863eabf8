# Notion Clone

A full-featured Notion-like collaborative workspace built with Next.js 14, Supabase, and TipTap editor.

## Features

- 🔐 **Authentication**: Secure user authentication with Supabase Auth
- 📝 **Rich Text Editor**: Powerful editor with formatting options (bold, italic, headings, lists, etc.)
- 📁 **Document Organization**: Create, edit, and organize documents with nested structure
- 💾 **Auto-save**: Automatic saving of document changes
- 🎨 **Clean UI**: Modern, responsive interface inspired by Notion
- 🔄 **Real-time Updates**: Built on Supabase for real-time capabilities

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Editor**: TipTap (ProseMirror-based)
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Supabase account and project

### Setup Instructions

1. **Clone the repository**

```bash
git clone <your-repo>
cd notion-clone
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up Supabase**

   - Create a new project at [supabase.com](https://supabase.com)
   - Go to Project Settings > API
   - Copy your project URL and anon key

4. **Configure environment variables**

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

5. **Set up the database**

   - Go to your Supabase project SQL Editor
   - Run the SQL from `supabase-schema.sql`

6. **Run the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

The application uses a single `documents` table:

- `id`: UUID (Primary Key)
- `title`: Text (Document title)
- `content`: Text (Rich text content in HTML)
- `parent_id`: UUID (For nested documents)
- `user_id`: UUID (Owner of the document)
- `is_archived`: Boolean (Soft delete)
- `is_published`: Boolean (Public/private status)
- `created_at`: Timestamp
- `updated_at`: Timestamp

## Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel --prod
```

3. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Usage

1. **Sign Up/Sign In**: Create an account or sign in with existing credentials
2. **Create Documents**: Click "New Page" to create a new document
3. **Edit Content**: Use the rich text editor with formatting toolbar
4. **Organize**: Documents are automatically saved and listed in the sidebar
5. **Delete**: Hover over documents in the sidebar to access the delete button

## Features in Detail

### Rich Text Editing
- Multiple heading levels (H1, H2, H3)
- Text formatting (bold, italic, underline, strikethrough)
- Code blocks and inline code
- Bullet and numbered lists
- Blockquotes
- Undo/Redo support

### Document Management
- Create unlimited documents
- Nested document structure support
- Real-time auto-save
- Soft delete (archive) functionality

### User Interface
- Collapsible sidebar
- Responsive design
- Clean, minimalist aesthetic
- Status indicators (saved/saving)

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main page
├── components/
│   ├── AuthModal.tsx        # Authentication modal
│   ├── Editor.tsx           # Rich text editor
│   ├── Navbar.tsx           # Top navigation
│   └── Sidebar.tsx          # Document sidebar
├── lib/
│   ├── supabase.ts          # Supabase client
│   └── store.ts             # Zustand store
└── supabase-schema.sql      # Database schema
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for your own purposes.
