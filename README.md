# 🌟 Professional Portfolio Website

A modern, elegant portfolio website built with Next.js 14, TypeScript, Tailwind CSS, and Supabase.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)
![Supabase](https://img.shields.io/badge/Supabase-Backend-green)

## ✨ Features

### 🎨 Landing Page
- **Hero Section** - Eye-catching introduction with smooth animations
- **About Section** - Personal bio and skills showcase
- **Projects Section** - Portfolio of your work with images and links
- **Awards Section** - Display your achievements and recognition
- **Contact Form** - Let visitors reach out to you

### 🔐 Admin Dashboard
- Secure authentication with Supabase Auth
- Full CRUD operations for all content
- Intuitive interface for managing:
  - Projects (add, edit, delete)
  - Awards (add, edit, delete)
  - About section (edit bio and skills)
  - Contact messages (view and delete)

### 🎭 Design Features
- **Sky-blue gradient theme** - Professional and calming color scheme
- **Fireflies animation** - Beautiful animated background effect
- **Framer Motion animations** - Smooth fade, pop, and slide effects
- **Fully responsive** - Perfect on desktop, tablet, and mobile
- **Modern UI** - Clean and professional design with Tailwind CSS

## 🚀 Quick Start

### Prerequisites
- Node.js 18 or higher
- A Supabase account (free tier works perfectly)

### Installation

1. **Clone or download this repository**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup Supabase** (see [SETUP.md](./SETUP.md) for detailed instructions)
   - Create a new Supabase project
   - Run the SQL schema (provided in SETUP.md)
   - Create an admin user

4. **Configure environment variables**
   - Copy `.env.local.example` to `.env.local`
   - Add your Supabase credentials

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   - Landing page: [http://localhost:3000](http://localhost:3000)
   - Admin login: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

## 📁 Project Structure

```
portofnajmah/
├── app/
│   ├── admin/
│   │   ├── dashboard/          # Admin dashboard
│   │   │   └── page.tsx
│   │   └── login/              # Admin login
│   │       └── page.tsx
│   ├── api/                    # API routes
│   │   ├── about/
│   │   │   └── route.ts
│   │   ├── awards/
│   │   │   └── route.ts
│   │   ├── contacts/
│   │   │   └── route.ts
│   │   └── projects/
│   │       └── route.ts
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Landing page
├── components/
│   ├── admin/                  # Admin components
│   │   ├── about-manager.tsx
│   │   ├── awards-manager.tsx
│   │   ├── contacts-manager.tsx
│   │   ├── navbar.tsx
│   │   └── projects-manager.tsx
│   ├── landing/                # Landing page sections
│   │   ├── about.tsx
│   │   ├── awards.tsx
│   │   ├── contact.tsx
│   │   ├── hero.tsx
│   │   └── projects.tsx
│   └── ui/                     # Reusable UI components
│       ├── button.tsx
│       ├── card.tsx
│       ├── fireflies.tsx
│       ├── input.tsx
│       └── textarea.tsx
├── lib/
│   ├── supabase/               # Supabase clients
│   │   ├── client.ts           # Browser client
│   │   ├── middleware.ts       # Middleware helper
│   │   └── server.ts           # Server client
│   └── utils.ts                # Utility functions
├── types/
│   └── index.ts                # TypeScript types
├── middleware.ts               # Route protection
├── .env.local.example          # Environment variables template
├── SETUP.md                    # Detailed setup guide
└── package.json
```

## 🗄️ Database Schema

### Tables
- **projects** - Portfolio projects with images and links
- **awards** - Achievements and recognition
- **contacts** - Messages from visitors
- **about** - Bio and skills information
- **users** - Admin authentication (managed by Supabase Auth)

## 🔌 API Routes

All API routes support authentication for protected operations.

### Projects (`/api/projects`)
- `GET` - Fetch all projects (public)
- `POST` - Create new project (authenticated)
- `PUT` - Update project (authenticated)
- `DELETE` - Delete project (authenticated)

### Awards (`/api/awards`)
- `GET` - Fetch all awards (public)
- `POST` - Create new award (authenticated)
- `PUT` - Update award (authenticated)
- `DELETE` - Delete award (authenticated)

### About (`/api/about`)
- `GET` - Fetch about data (public)
- `PUT` - Update about data (authenticated)

### Contacts (`/api/contacts`)
- `GET` - Fetch all messages (authenticated)
- `POST` - Submit new message (public)
- `DELETE` - Delete message (authenticated)

## 🎨 Customization

### Colors
The theme uses sky-blue gradients. To customize, edit the Tailwind classes in components:
- Primary: `sky-400` to `blue-600`
- Accents: `sky-100`, `sky-500`, etc.

### Animations
Framer Motion animations can be customized in each component:
- Adjust `duration`, `delay`, and `transition` properties
- Modify `initial` and `animate` states

### Fireflies Effect
Customize the fireflies in `components/ui/fireflies.tsx`:
- Change `fireflyCount` for more/fewer particles
- Adjust colors and opacity
- Modify movement speed

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
5. Deploy!

Vercel will automatically:
- Build your Next.js app
- Set up continuous deployment
- Provide a production URL

## 🔒 Security

- All admin routes are protected by middleware
- Supabase Row Level Security (RLS) is enabled
- Environment variables keep credentials secure
- Authentication tokens are handled securely

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📚 Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)

## 🤝 Contributing

Feel free to customize this portfolio for your own use!

## 📝 License

This project is open source and available for personal and commercial use.

---

**Built with ❤️ using Next.js and Supabase**

For detailed setup instructions, see [SETUP.md](./SETUP.md)