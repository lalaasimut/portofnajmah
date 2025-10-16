# ⚡ Quick Start Guide

Get your portfolio running in 5 minutes!

## 📋 Prerequisites Checklist

- [ ] Node.js 18+ installed ([Download](https://nodejs.org/))
- [ ] Supabase account ([Sign up free](https://supabase.com))
- [ ] Code editor (VS Code recommended)

## 🚀 5-Minute Setup

### Step 1: Install Dependencies (1 min)

```bash
npm install
```

### Step 2: Create Supabase Project (2 min)

1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Fill in:
   - **Name**: My Portfolio
   - **Database Password**: (save this!)
   - **Region**: Choose closest to you
4. Click "Create new project"
5. Wait ~2 minutes for setup

### Step 3: Setup Database (1 min)

1. In Supabase Dashboard, go to **SQL Editor**
2. Click "New Query"
3. Copy entire content from `supabase-schema.sql`
4. Paste and click "Run"
5. You should see "Success" messages

### Step 4: Create Admin User (30 sec)

1. Go to **Authentication** → **Users**
2. Click "Add User" → "Create new user"
3. Enter:
   - **Email**: your@email.com
   - **Password**: (choose a strong password)
4. Click "Create user"

### Step 5: Configure Environment (30 sec)

1. In Supabase, go to **Settings** → **API**
2. Copy these values:

```bash
# Copy .env.local.example to .env.local
cp .env.local.example .env.local
```

3. Edit `.env.local` and paste:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Step 6: Run! (10 sec)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

## 🎯 First Steps After Setup

### 1. Login to Admin Dashboard

1. Go to [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
2. Use the email/password you created in Step 4
3. You'll see the admin dashboard

### 2. Customize About Section

1. Click "About" tab
2. Click "Edit"
3. Update your bio
4. Add/remove skills
5. Click "Save Changes"

### 3. Add Your First Project

1. Click "Projects" tab
2. Click "Add Project"
3. Fill in:
   - **Title**: My Awesome Project
   - **Description**: What it does
   - **Image URL**: (use Unsplash for testing)
   - **Link**: Project URL
4. Click "Create"

### 4. View Your Portfolio

Click "View Site" in the top right to see your live portfolio!

## 🎨 Quick Customization

### Change Main Title

Edit `components/landing/hero.tsx`:

```typescript
<h1>Your Name Here</h1>
<p>Your tagline here</p>
```

### Change Colors

Find and replace these Tailwind classes:
- `sky-400` → your color
- `blue-600` → your color

### Add Your Photo

1. Add image to `public/` folder
2. Edit hero section to include image

## 🐛 Troubleshooting

### "Invalid API key"
- Check `.env.local` has correct Supabase keys
- Restart dev server: `Ctrl+C` then `npm run dev`

### "Cannot connect to database"
- Verify Supabase project is active
- Check URL in `.env.local` is correct

### "Authentication failed"
- Verify user exists in Supabase Auth
- Check email/password are correct

### Changes not showing
- Hard refresh: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows)
- Clear cache: Delete `.next` folder and restart

## 📚 Next Steps

- [ ] Read [SETUP.md](./SETUP.md) for detailed documentation
- [ ] Check [CONTRIBUTING.md](./CONTRIBUTING.md) for customization guide
- [ ] Add your real projects and content
- [ ] Deploy to Vercel (see README.md)

## 🎓 Learning Resources

### Next.js
- [Next.js Tutorial](https://nextjs.org/learn)
- [App Router Docs](https://nextjs.org/docs/app)

### Supabase
- [Supabase Quickstart](https://supabase.com/docs/guides/getting-started)
- [Auth Guide](https://supabase.com/docs/guides/auth)

### Tailwind CSS
- [Tailwind Docs](https://tailwindcss.com/docs)
- [Tailwind UI Components](https://tailwindui.com/components)

## 💡 Pro Tips

1. **Use Unsplash for Images**
   ```
   https://images.unsplash.com/photo-[id]?w=800&h=600&fit=crop
   ```

2. **Test on Mobile**
   - Open `http://localhost:3000` on your phone
   - Or use browser dev tools (F12 → Toggle device toolbar)

3. **Backup Your Data**
   - Export from Supabase: Table Editor → Export as CSV

4. **Version Control**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

## 🚢 Ready to Deploy?

### Deploy to Vercel (Free)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Add environment variables from `.env.local`
6. Click "Deploy"

Your portfolio will be live in ~2 minutes! 🎉

## 🆘 Need Help?

- **Setup Issues**: Check [SETUP.md](./SETUP.md)
- **Customization**: Check [CONTRIBUTING.md](./CONTRIBUTING.md)
- **General Info**: Check [README.md](./README.md)

---

**You're all set! Start building your amazing portfolio! 🚀**