# Setup Guide - Portfolio Website

## 📋 Prerequisites

- Node.js 18+ installed
- Supabase account (free tier works)
- Git (optional)

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to be ready (takes ~2 minutes)

### 3. Create Database Tables

Go to your Supabase project → SQL Editor and run these queries:

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Projects Table
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  link TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Awards Table
CREATE TABLE awards (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  year INTEGER NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Contacts Table
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- About Table
CREATE TABLE about (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  bio_text TEXT NOT NULL,
  skills JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default about data
INSERT INTO about (bio_text, skills) VALUES (
  'Welcome to my portfolio! I am a passionate developer.',
  '["JavaScript", "TypeScript", "React", "Next.js", "Node.js"]'::jsonb
);

-- Enable Row Level Security (RLS)
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE awards ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE about ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Public can read projects" ON projects FOR SELECT USING (true);
CREATE POLICY "Public can read awards" ON awards FOR SELECT USING (true);
CREATE POLICY "Public can read about" ON about FOR SELECT USING (true);
CREATE POLICY "Public can insert contacts" ON contacts FOR INSERT WITH CHECK (true);

-- Create policies for authenticated users (admin)
CREATE POLICY "Authenticated users can insert projects" ON projects FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update projects" ON projects FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete projects" ON projects FOR DELETE TO authenticated USING (true);

CREATE POLICY "Authenticated users can insert awards" ON awards FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update awards" ON awards FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete awards" ON awards FOR DELETE TO authenticated USING (true);

CREATE POLICY "Authenticated users can read contacts" ON contacts FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete contacts" ON contacts FOR DELETE TO authenticated USING (true);

CREATE POLICY "Authenticated users can update about" ON about FOR UPDATE TO authenticated USING (true);
```

### 4. Setup Authentication

1. In Supabase Dashboard → Authentication → Providers
2. Enable Email provider
3. Go to Authentication → Users
4. Click "Add User" → "Create new user"
5. Enter your admin email and password

### 5. Configure Environment Variables

1. Copy `.env.local.example` to `.env.local`
2. Get your Supabase credentials:
   - Go to Project Settings → API
   - Copy `Project URL` → paste as `NEXT_PUBLIC_SUPABASE_URL`
   - Copy `anon public` key → paste as `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Copy `service_role` key → paste as `SUPABASE_SERVICE_ROLE_KEY`

Your `.env.local` should look like:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 7. Access Admin Dashboard

1. Go to [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
2. Login with the email and password you created in Supabase
3. You'll be redirected to the admin dashboard

## 📁 Project Structure

```
portofnajmah/
├── app/
│   ├── admin/              # Admin dashboard pages
│   │   ├── dashboard/      # Main admin dashboard
│   │   └── login/          # Admin login page
│   ├── api/                # API routes
│   │   ├── about/
│   │   ├── awards/
│   │   ├── contacts/
│   │   └── projects/
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Landing page
├── components/             # React components
│   ├── admin/              # Admin-specific components
│   ├── landing/            # Landing page sections
│   └── ui/                 # Reusable UI components
├── lib/                    # Utility functions
│   ├── supabase/           # Supabase clients
│   └── utils.ts            # Helper functions
├── types/                  # TypeScript types
└── middleware.ts           # Route protection
```

## 🎨 Features

### Landing Page
- ✨ Hero section with animated background
- 👤 About section with bio and skills
- 💼 Projects showcase
- 🏆 Awards section
- 📧 Contact form

### Admin Dashboard
- 🔐 Secure authentication
- ➕ Add/Edit/Delete projects
- 🏆 Manage awards
- 📝 Edit about section
- 📬 View contact messages

### Design Features
- 🎭 Framer Motion animations
- 🌟 Fireflies background effect
- 🎨 Sky-blue gradient theme
- 📱 Fully responsive
- ⚡ Fast and optimized

## 🚢 Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables from `.env.local`
5. Deploy!

## 🔧 Troubleshooting

### "Invalid API key" error
- Check that your Supabase URL and keys are correct in `.env.local`
- Make sure there are no extra spaces or quotes

### "Authentication required" error
- Make sure you're logged in to access admin routes
- Check that RLS policies are set up correctly

### Database connection issues
- Verify your Supabase project is active
- Check that tables are created correctly
- Ensure RLS policies are enabled

## 📚 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 🤝 Support

For issues or questions, please check:
- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

Made with ❤️ using Next.js and Supabase