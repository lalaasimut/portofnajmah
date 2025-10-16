-- ============================================
-- Portfolio Website Database Schema
-- For Supabase PostgreSQL
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- TABLES
-- ============================================

-- Projects Table
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  link TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Awards Table
CREATE TABLE IF NOT EXISTS awards (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  year INTEGER NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Contacts Table
CREATE TABLE IF NOT EXISTS contacts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- About Table
CREATE TABLE IF NOT EXISTS about (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  bio_text TEXT NOT NULL,
  skills JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- INITIAL DATA
-- ============================================

-- Insert default about data
INSERT INTO about (bio_text, skills) VALUES (
  'Welcome to my portfolio! I am a passionate developer creating beautiful and functional web experiences. With expertise in modern web technologies, I bring ideas to life through clean code and elegant design.',
  '["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Tailwind CSS", "PostgreSQL", "Git"]'::jsonb
) ON CONFLICT DO NOTHING;

-- Sample projects (optional - remove if you want to start fresh)
INSERT INTO projects (title, description, image_url, link) VALUES
  (
    'E-Commerce Platform',
    'A full-stack e-commerce solution with payment integration and admin dashboard.',
    'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
    'https://example.com/project1'
  ),
  (
    'Task Management App',
    'Collaborative task management tool with real-time updates and team features.',
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
    'https://example.com/project2'
  ),
  (
    'Portfolio Website',
    'Modern portfolio website with admin dashboard and CMS capabilities.',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    'https://example.com/project3'
  )
ON CONFLICT DO NOTHING;

-- Sample awards (optional - remove if you want to start fresh)
INSERT INTO awards (title, year, description) VALUES
  (
    'Best Web Developer Award',
    2024,
    'Recognized for outstanding contribution to web development and innovative solutions.'
  ),
  (
    'Innovation Excellence',
    2023,
    'Awarded for creating cutting-edge applications that solve real-world problems.'
  ),
  (
    'Community Leader',
    2023,
    'Acknowledged for mentoring and contributing to the developer community.'
  )
ON CONFLICT DO NOTHING;

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Enable RLS on all tables
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE awards ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE about ENABLE ROW LEVEL SECURITY;

-- ============================================
-- RLS POLICIES - PUBLIC READ ACCESS
-- ============================================

-- Projects: Public can read
CREATE POLICY "Public can read projects" 
ON projects FOR SELECT 
USING (true);

-- Awards: Public can read
CREATE POLICY "Public can read awards" 
ON awards FOR SELECT 
USING (true);

-- About: Public can read
CREATE POLICY "Public can read about" 
ON about FOR SELECT 
USING (true);

-- Contacts: Public can insert (submit contact form)
CREATE POLICY "Public can insert contacts" 
ON contacts FOR INSERT 
WITH CHECK (true);

-- ============================================
-- RLS POLICIES - AUTHENTICATED USERS (ADMIN)
-- ============================================

-- Projects: Authenticated users can insert
CREATE POLICY "Authenticated users can insert projects" 
ON projects FOR INSERT 
TO authenticated 
WITH CHECK (true);

-- Projects: Authenticated users can update
CREATE POLICY "Authenticated users can update projects" 
ON projects FOR UPDATE 
TO authenticated 
USING (true);

-- Projects: Authenticated users can delete
CREATE POLICY "Authenticated users can delete projects" 
ON projects FOR DELETE 
TO authenticated 
USING (true);

-- Awards: Authenticated users can insert
CREATE POLICY "Authenticated users can insert awards" 
ON awards FOR INSERT 
TO authenticated 
WITH CHECK (true);

-- Awards: Authenticated users can update
CREATE POLICY "Authenticated users can update awards" 
ON awards FOR UPDATE 
TO authenticated 
USING (true);

-- Awards: Authenticated users can delete
CREATE POLICY "Authenticated users can delete awards" 
ON awards FOR DELETE 
TO authenticated 
USING (true);

-- Contacts: Authenticated users can read
CREATE POLICY "Authenticated users can read contacts" 
ON contacts FOR SELECT 
TO authenticated 
USING (true);

-- Contacts: Authenticated users can delete
CREATE POLICY "Authenticated users can delete contacts" 
ON contacts FOR DELETE 
TO authenticated 
USING (true);

-- About: Authenticated users can update
CREATE POLICY "Authenticated users can update about" 
ON about FOR UPDATE 
TO authenticated 
USING (true);

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================

-- Index on projects created_at for sorting
CREATE INDEX IF NOT EXISTS idx_projects_created_at ON projects(created_at DESC);

-- Index on awards year for sorting
CREATE INDEX IF NOT EXISTS idx_awards_year ON awards(year DESC);

-- Index on contacts created_at for sorting
CREATE INDEX IF NOT EXISTS idx_contacts_created_at ON contacts(created_at DESC);

-- ============================================
-- FUNCTIONS
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- ============================================
-- TRIGGERS
-- ============================================

-- Trigger for projects updated_at
DROP TRIGGER IF EXISTS update_projects_updated_at ON projects;
CREATE TRIGGER update_projects_updated_at 
BEFORE UPDATE ON projects 
FOR EACH ROW 
EXECUTE FUNCTION update_updated_at_column();

-- Trigger for awards updated_at
DROP TRIGGER IF EXISTS update_awards_updated_at ON awards;
CREATE TRIGGER update_awards_updated_at 
BEFORE UPDATE ON awards 
FOR EACH ROW 
EXECUTE FUNCTION update_updated_at_column();

-- Trigger for about updated_at
DROP TRIGGER IF EXISTS update_about_updated_at ON about;
CREATE TRIGGER update_about_updated_at 
BEFORE UPDATE ON about 
FOR EACH ROW 
EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- VERIFICATION QUERIES
-- ============================================

-- Verify tables were created
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('projects', 'awards', 'contacts', 'about');

-- Verify RLS is enabled
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
AND tablename IN ('projects', 'awards', 'contacts', 'about');

-- Count initial data
SELECT 
  (SELECT COUNT(*) FROM projects) as projects_count,
  (SELECT COUNT(*) FROM awards) as awards_count,
  (SELECT COUNT(*) FROM contacts) as contacts_count,
  (SELECT COUNT(*) FROM about) as about_count;

-- ============================================
-- NOTES
-- ============================================

-- 1. After running this script, create an admin user in Supabase:
--    - Go to Authentication > Users
--    - Click "Add User"
--    - Enter email and password
--    - This user can access the admin dashboard

-- 2. To remove sample data, run:
--    DELETE FROM projects;
--    DELETE FROM awards;

-- 3. To reset the about section:
--    UPDATE about SET 
--      bio_text = 'Your bio here',
--      skills = '["Skill1", "Skill2"]'::jsonb
--    WHERE id = (SELECT id FROM about LIMIT 1);

-- ============================================
-- END OF SCHEMA
-- ============================================