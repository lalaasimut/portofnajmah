# 📁 Project Structure

Complete file structure of the portfolio website.

```
portofnajmah/
│
├── 📄 Documentation Files
│   ├── README.md                    # Project overview
│   ├── SETUP.md                     # Detailed setup guide
│   ├── QUICKSTART.md                # 5-minute quick start
│   ├── CONTRIBUTING.md              # Customization guide
│   ├── DEPLOYMENT.md                # Deployment instructions
│   ├── TESTING.md                   # Testing guide
│   ├── FAQ.md                       # Frequently asked questions
│   ├── DOCUMENTATION.md             # Documentation index
│   ├── PROJECT_SUMMARY.md           # Project summary
│   ├── CHECKLIST.md                 # Setup checklist
│   └── PROJECT_STRUCTURE.md         # This file
│
├── 🗄️ Database
│   └── supabase-schema.sql          # Complete database schema
│
├── ⚙️ Configuration Files
│   ├── .env.local.example           # Environment variables template
│   ├── .env.local                   # Your environment variables (gitignored)
│   ├── .gitignore                   # Git ignore rules
│   ├── package.json                 # Dependencies and scripts
│   ├── package-lock.json            # Locked dependencies
│   ├── tsconfig.json                # TypeScript configuration
│   ├── next.config.ts               # Next.js configuration
│   ├── postcss.config.mjs           # PostCSS configuration
│   ├── eslint.config.mjs            # ESLint configuration
│   ├── vercel.json                  # Vercel deployment config
│   └── next-env.d.ts                # Next.js TypeScript definitions
│
├── 🎨 App Directory (Next.js 14 App Router)
│   ├── layout.tsx                   # Root layout with Fireflies
│   ├── page.tsx                     # Landing page (main entry)
│   ├── globals.css                  # Global styles
│   ├── favicon.ico                  # Site favicon
│   │
│   ├── 🔐 admin/                    # Admin section
│   │   ├── login/
│   │   │   └── page.tsx             # Admin login page
│   │   └── dashboard/
│   │       └── page.tsx             # Admin dashboard with tabs
│   │
│   └── 🔌 api/                      # API Routes
│       ├── projects/
│       │   └── route.ts             # Projects CRUD API
│       ├── awards/
│       │   └── route.ts             # Awards CRUD API
│       ├── about/
│       │   └── route.ts             # About GET/PUT API
│       └── contacts/
│           └── route.ts             # Contacts GET/POST/DELETE API
│
├── 🧩 Components
│   ├── 🏠 landing/                  # Landing page sections
│   │   ├── hero.tsx                 # Hero section with animations
│   │   ├── about.tsx                # About section with bio & skills
│   │   ├── projects.tsx             # Projects showcase
│   │   ├── awards.tsx               # Awards display
│   │   └── contact.tsx              # Contact form
│   │
│   ├── 👨‍💼 admin/                    # Admin dashboard components
│   │   ├── navbar.tsx               # Admin navigation bar
│   │   ├── projects-manager.tsx     # Projects CRUD interface
│   │   ├── awards-manager.tsx       # Awards CRUD interface
│   │   ├── about-manager.tsx        # About editor
│   │   └── contacts-manager.tsx     # Messages viewer
│   │
│   └── 🎨 ui/                       # Reusable UI components
│       ├── button.tsx               # Button component
│       ├── input.tsx                # Input component
│       ├── textarea.tsx             # Textarea component
│       ├── card.tsx                 # Card components
│       └── fireflies.tsx            # Animated background effect
│
├── 📚 Lib (Utilities & Helpers)
│   ├── utils.ts                     # Utility functions (cn)
│   └── supabase/                    # Supabase clients
│       ├── client.ts                # Browser client
│       ├── server.ts                # Server client
│       └── middleware.ts            # Middleware helper
│
├── 🔒 Security
│   └── middleware.ts                # Route protection middleware
│
├── 📝 Types
│   └── index.ts                     # TypeScript type definitions
│
└── 🖼️ Public
    ├── next.svg                     # Next.js logo
    ├── vercel.svg                   # Vercel logo
    ├── file.svg                     # File icon
    ├── globe.svg                    # Globe icon
    └── window.svg                   # Window icon
```

---

## 📊 File Count by Category

### Documentation (11 files)
- Setup & guides: 5 files
- Reference: 6 files

### Source Code (42 files)
- Pages: 3 files
- Components: 15 files
- API Routes: 4 files
- Utilities: 5 files
- Configuration: 10 files
- Types: 1 file
- Middleware: 1 file
- Styles: 1 file
- Database: 1 file
- Assets: 5 files

**Total: 53+ files**

---

## 🎯 Key Directories Explained

### `/app`
Next.js 14 App Router directory. Contains:
- **Pages**: Main routes and layouts
- **API Routes**: Backend endpoints
- **Styles**: Global CSS

### `/components`
React components organized by purpose:
- **landing/**: Public-facing sections
- **admin/**: Admin dashboard components
- **ui/**: Reusable UI elements

### `/lib`
Utility functions and helpers:
- **supabase/**: Database client configurations
- **utils.ts**: Helper functions

### `/types`
TypeScript type definitions for:
- Database models
- API responses
- Component props

---

## 🔍 Important Files

### Entry Points
- `app/page.tsx` - Landing page
- `app/admin/login/page.tsx` - Admin login
- `app/admin/dashboard/page.tsx` - Admin dashboard

### Configuration
- `.env.local` - Environment variables (create from .example)
- `package.json` - Dependencies
- `tsconfig.json` - TypeScript config
- `middleware.ts` - Route protection

### Database
- `supabase-schema.sql` - Complete database setup

### Documentation
- `README.md` - Start here
- `QUICKSTART.md` - Quick setup
- `SETUP.md` - Detailed setup

---

## 📦 Dependencies Overview

### Production Dependencies
```json
{
  "@supabase/auth-helpers-nextjs": "Authentication helpers",
  "@supabase/ssr": "Server-side rendering support",
  "@supabase/supabase-js": "Supabase client",
  "clsx": "Conditional classnames",
  "framer-motion": "Animations",
  "lucide-react": "Icons",
  "next": "React framework",
  "react": "UI library",
  "react-dom": "React DOM",
  "tailwind-merge": "Tailwind utilities"
}
```

### Development Dependencies
```json
{
  "@tailwindcss/postcss": "Tailwind CSS",
  "@types/node": "Node.js types",
  "@types/react": "React types",
  "@types/react-dom": "React DOM types",
  "eslint": "Code linting",
  "eslint-config-next": "Next.js ESLint config",
  "tailwindcss": "CSS framework",
  "typescript": "Type safety"
}
```

---

## 🎨 Component Hierarchy

### Landing Page
```
app/page.tsx
├── Hero
├── About
├── Projects
├── Awards
└── Contact
```

### Admin Dashboard
```
app/admin/dashboard/page.tsx
├── AdminNavbar
└── Tabs
    ├── ProjectsManager
    ├── AwardsManager
    ├── AboutManager
    └── ContactsManager
```

### UI Components
```
components/ui/
├── Button (used everywhere)
├── Input (forms)
├── Textarea (forms)
├── Card (content containers)
└── Fireflies (background effect)
```

---

## 🔌 API Routes Structure

### Projects API (`/api/projects`)
- GET - Fetch all projects
- POST - Create project
- PUT - Update project
- DELETE - Delete project

### Awards API (`/api/awards`)
- GET - Fetch all awards
- POST - Create award
- PUT - Update award
- DELETE - Delete award

### About API (`/api/about`)
- GET - Fetch about data
- PUT - Update about data

### Contacts API (`/api/contacts`)
- GET - Fetch messages (admin)
- POST - Submit message (public)
- DELETE - Delete message (admin)

---

## 🗄️ Database Structure

### Tables
```
Supabase Database
├── projects
│   ├── id (UUID)
│   ├── title (TEXT)
│   ├── description (TEXT)
│   ├── image_url (TEXT)
│   ├── link (TEXT)
│   ├── created_at (TIMESTAMP)
│   └── updated_at (TIMESTAMP)
│
├── awards
│   ├── id (UUID)
│   ├── title (TEXT)
│   ├── year (INTEGER)
│   ├── description (TEXT)
│   ├── created_at (TIMESTAMP)
│   └── updated_at (TIMESTAMP)
│
├── contacts
│   ├── id (UUID)
│   ├── name (TEXT)
│   ├── email (TEXT)
│   ├── message (TEXT)
│   └── created_at (TIMESTAMP)
│
└── about
    ├── id (UUID)
    ├── bio_text (TEXT)
    ├── skills (JSONB)
    ├── created_at (TIMESTAMP)
    └── updated_at (TIMESTAMP)
```

---

## 🔒 Security Layers

### 1. Middleware (`middleware.ts`)
- Protects `/admin/*` routes
- Redirects unauthenticated users

### 2. API Routes
- Check authentication on protected endpoints
- Validate request data
- Return appropriate errors

### 3. Supabase RLS
- Row Level Security policies
- Public read access
- Authenticated write access

### 4. Environment Variables
- Secrets in `.env.local`
- Not committed to git
- Separate for each environment

---

## 📱 Responsive Breakpoints

### Tailwind CSS Breakpoints
```
sm:  640px  - Small devices
md:  768px  - Medium devices (tablets)
lg:  1024px - Large devices (desktops)
xl:  1280px - Extra large devices
2xl: 1536px - 2X large devices
```

### Usage in Components
```typescript
<div className="
  text-sm      // Mobile
  md:text-base // Tablet
  lg:text-lg   // Desktop
">
```

---

## 🎭 Animation System

### Framer Motion Patterns

**Fade In**
```typescript
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
```

**Slide Up**
```typescript
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
```

**Scale Pop**
```typescript
initial={{ opacity: 0, scale: 0.9 }}
animate={{ opacity: 1, scale: 1 }}
```

**Hover Effect**
```typescript
whileHover={{ scale: 1.05 }}
```

---

## 🎨 Design System

### Colors
- **Primary**: sky-400 to sky-600
- **Secondary**: blue-600
- **Accent**: sky-100
- **Background**: Gradient (sky-50 to indigo-50)
- **Text**: gray-700 to gray-900

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: Bold, gradient text
- **Body**: Regular, 16px base

### Spacing
- **Container**: max-w-7xl
- **Padding**: p-4 to p-8
- **Gap**: gap-4 to gap-8

---

## 🚀 Build Output

### Development
```
npm run dev
→ Starts dev server on port 3000
→ Hot reload enabled
→ Source maps included
```

### Production
```
npm run build
→ Creates optimized build in .next/
→ Minified and compressed
→ Ready for deployment
```

---

## 📈 Performance Optimizations

### Next.js Built-in
- ✅ Automatic code splitting
- ✅ Image optimization
- ✅ Font optimization
- ✅ Static generation
- ✅ Server-side rendering

### Custom Optimizations
- ✅ Lazy loading components
- ✅ Optimized animations
- ✅ Efficient re-renders
- ✅ API route caching

---

## 🔄 Data Flow

### Public Pages
```
User → Landing Page → API Route → Supabase → Response → Display
```

### Admin Operations
```
Admin → Login → Dashboard → Action → API Route → Auth Check → Supabase → Response → Update UI
```

### Contact Form
```
Visitor → Form → API Route → Supabase → Success Message
Admin → Dashboard → Messages Tab → API Route → Display Messages
```

---

## 📝 Naming Conventions

### Files
- Components: `kebab-case.tsx`
- Pages: `page.tsx`
- API Routes: `route.ts`
- Types: `index.ts`

### Components
- React Components: `PascalCase`
- Functions: `camelCase`
- Constants: `UPPER_SNAKE_CASE`

### CSS Classes
- Tailwind utilities
- BEM for custom classes (if any)

---

## 🎯 Quick Reference

### Start Development
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Run Production Build
```bash
npm start
```

### Type Check
```bash
npx tsc --noEmit
```

### Lint Code
```bash
npm run lint
```

---

## 📚 Related Documentation

- **Setup**: [SETUP.md](./SETUP.md)
- **Quick Start**: [QUICKSTART.md](./QUICKSTART.md)
- **Customization**: [CONTRIBUTING.md](./CONTRIBUTING.md)
- **Deployment**: [DEPLOYMENT.md](./DEPLOYMENT.md)
- **Testing**: [TESTING.md](./TESTING.md)
- **FAQ**: [FAQ.md](./FAQ.md)

---

**This structure is designed for:**
- ✅ Easy navigation
- ✅ Clear organization
- ✅ Scalability
- ✅ Maintainability
- ✅ Best practices

---

*Last Updated: 2024*