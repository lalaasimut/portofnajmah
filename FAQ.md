# ❓ Frequently Asked Questions (FAQ)

## 🚀 Getting Started

### Q: Do I need to know coding to use this?
**A:** Basic knowledge of web development is helpful, but the setup guide is beginner-friendly. You mainly need to:
- Copy/paste configuration
- Run commands in terminal
- Edit text content through the admin dashboard

### Q: Is this really free?
**A:** Yes! All core technologies are free:
- Next.js: Free and open source
- Supabase: Free tier (up to 500MB database, 50,000 monthly active users)
- Vercel: Free tier (unlimited personal projects)

### Q: How long does setup take?
**A:** About 5-10 minutes if you follow the Quick Start guide.

### Q: Can I use this for commercial purposes?
**A:** Yes! This is open source and free to use for personal and commercial projects.

## 🔧 Technical Questions

### Q: Why Next.js 14?
**A:** Next.js 14 offers:
- App Router for better performance
- Server Components for faster loading
- Built-in optimization
- Great developer experience
- Easy deployment

### Q: Why Supabase instead of Firebase?
**A:** Supabase offers:
- PostgreSQL (more powerful than Firestore)
- Open source
- Better pricing
- SQL queries
- Row Level Security
- Easy to migrate away if needed

### Q: Can I use a different database?
**A:** Yes, but you'll need to:
- Rewrite API routes
- Update authentication logic
- Modify data fetching
- Handle migrations

### Q: Do I need TypeScript?
**A:** TypeScript is recommended for:
- Better code quality
- Fewer bugs
- Better IDE support
- Easier refactoring

But you can convert to JavaScript if needed.

### Q: Can I use this with JavaScript instead of TypeScript?
**A:** Yes, but you'll need to:
- Remove type annotations
- Rename `.tsx` to `.jsx`
- Remove `types/` folder
- Update `tsconfig.json`

## 🎨 Customization

### Q: How do I change colors?
**A:** Find and replace Tailwind classes:
- `sky-400` → your color
- `blue-600` → your color
- `sky-100` → your light color

See [CONTRIBUTING.md](./CONTRIBUTING.md) for details.

### Q: Can I add more sections?
**A:** Yes! Create new components in `components/landing/` and add to `app/page.tsx`.

### Q: How do I remove the fireflies effect?
**A:** Remove this line from `app/layout.tsx`:
```typescript
<Fireflies />
```

### Q: Can I change animations?
**A:** Yes! Edit Framer Motion properties in components. See [CONTRIBUTING.md](./CONTRIBUTING.md).

### Q: How do I add my photo?
**A:** 
1. Add image to `public/` folder
2. Edit `components/landing/hero.tsx`
3. Add Image component:
```typescript
<Image src="/your-photo.jpg" alt="Your Name" width={200} height={200} />
```

### Q: Can I use a different font?
**A:** Yes! Edit `app/layout.tsx`:
```typescript
import { YourFont } from "next/font/google";

const yourFont = YourFont({ subsets: ["latin"] });
```

## 🗄️ Database & Content

### Q: How do I backup my data?
**A:** In Supabase:
1. Go to Table Editor
2. Select table
3. Click "..." → "Export as CSV"

### Q: Can I import existing data?
**A:** Yes! In Supabase:
1. Go to Table Editor
2. Click "Insert" → "Import from CSV"

### Q: How many projects can I add?
**A:** Unlimited! Supabase free tier supports up to 500MB.

### Q: Can I add categories to projects?
**A:** Yes! See [CONTRIBUTING.md](./CONTRIBUTING.md) for adding new fields.

### Q: How do I delete sample data?
**A:** In Supabase SQL Editor:
```sql
DELETE FROM projects;
DELETE FROM awards;
```

### Q: Can visitors see my email from contact form?
**A:** No, contact messages are only visible in the admin dashboard.

## 🔐 Security & Authentication

### Q: Is my admin dashboard secure?
**A:** Yes! Protected by:
- Supabase authentication
- Middleware route protection
- Row Level Security (RLS)
- HTTPS encryption (in production)

### Q: Can I have multiple admin users?
**A:** Yes! Create more users in Supabase Authentication.

### Q: How do I reset admin password?
**A:** In Supabase:
1. Go to Authentication → Users
2. Find user
3. Click "..." → "Reset Password"

### Q: What if I forget my password?
**A:** You can reset it through Supabase dashboard or implement password reset feature.

### Q: Is my data encrypted?
**A:** Yes! Supabase encrypts data at rest and in transit.

## 🚀 Deployment

### Q: Do I need to pay for hosting?
**A:** No! Vercel free tier is perfect for personal portfolios.

### Q: Can I use my own domain?
**A:** Yes! Add custom domain in Vercel settings.

### Q: How long does deployment take?
**A:** Usually 2-3 minutes.

### Q: Can I deploy to multiple environments?
**A:** Yes! Vercel supports:
- Production (main branch)
- Preview (pull requests)
- Development (local)

### Q: What if deployment fails?
**A:** Check:
- Build logs in Vercel
- Environment variables
- TypeScript errors
- See [DEPLOYMENT.md](./DEPLOYMENT.md)

### Q: Can I deploy to my own server?
**A:** Yes! See self-hosting section in [DEPLOYMENT.md](./DEPLOYMENT.md).

## 📱 Mobile & Responsive

### Q: Is it mobile-friendly?
**A:** Yes! Fully responsive design tested on all devices.

### Q: Can I customize mobile layout?
**A:** Yes! Use Tailwind responsive classes:
```typescript
<div className="text-sm md:text-base lg:text-lg">
```

### Q: Does it work on tablets?
**A:** Yes! Optimized for all screen sizes.

## 🎯 Performance

### Q: How fast is it?
**A:** Target Lighthouse scores:
- Performance: > 90
- Accessibility: > 95
- Best Practices: > 95
- SEO: > 90

### Q: How do I improve performance?
**A:** 
- Optimize images
- Use Next.js Image component
- Enable caching
- Minimize dependencies
- See [TESTING.md](./TESTING.md)

### Q: Can it handle high traffic?
**A:** Yes! Vercel and Supabase scale automatically.

## 🐛 Troubleshooting

### Q: Site is blank/white screen
**A:** Check:
- Browser console for errors
- Environment variables
- Supabase connection
- Build succeeded

### Q: Animations not working
**A:** Check:
- Framer Motion installed
- Component has 'use client'
- Browser supports animations

### Q: Images not loading
**A:** Check:
- Image URLs are valid
- URLs are absolute (not relative)
- CORS settings

### Q: Contact form not working
**A:** Check:
- API route working
- Supabase connection
- RLS policies enabled
- Browser console for errors

### Q: Can't login to admin
**A:** Check:
- User exists in Supabase Auth
- Email/password correct
- Environment variables set
- Cookies enabled

### Q: Changes not showing
**A:** Try:
- Hard refresh (Cmd+Shift+R)
- Clear browser cache
- Restart dev server
- Delete `.next` folder

## 💰 Costs

### Q: What are the ongoing costs?
**A:** Free tier limits:
- **Supabase**: 500MB database, 50K MAU
- **Vercel**: Unlimited personal projects
- **Custom domain**: ~$10-15/year (optional)

### Q: What happens if I exceed free tier?
**A:** 
- Supabase: Upgrade to Pro ($25/month)
- Vercel: Upgrade to Pro ($20/month)
- Or optimize usage to stay in free tier

### Q: Is there a cheaper alternative?
**A:** Free tier is already very generous. For even lower costs:
- Use Netlify (similar to Vercel)
- Self-host on VPS (~$5/month)

## 🔄 Updates & Maintenance

### Q: How do I update Next.js?
**A:** 
```bash
npm update next react react-dom
```

### Q: How do I update dependencies?
**A:** 
```bash
npm update
```

### Q: Do I need to maintain this?
**A:** Minimal maintenance:
- Update content through admin dashboard
- Update dependencies occasionally
- Monitor for security updates

### Q: How do I add new features?
**A:** See [CONTRIBUTING.md](./CONTRIBUTING.md) for customization guide.

## 📧 Contact & Support

### Q: Where can I get help?
**A:** 
- Check documentation files
- Next.js Discord
- Supabase Discord
- Stack Overflow
- GitHub Issues

### Q: Can I hire someone to customize this?
**A:** Yes! Look for Next.js developers on:
- Upwork
- Fiverr
- Freelancer
- Local developer communities

### Q: How do I report bugs?
**A:** Create an issue on GitHub with:
- Description of problem
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable

### Q: Can I contribute improvements?
**A:** Yes! Pull requests welcome.

## 🎓 Learning Resources

### Q: I'm new to Next.js, where do I start?
**A:** 
- [Next.js Tutorial](https://nextjs.org/learn)
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)

### Q: I'm new to Supabase, where do I start?
**A:** 
- [Supabase Quickstart](https://supabase.com/docs/guides/getting-started)
- [Supabase YouTube Channel](https://www.youtube.com/@Supabase)

### Q: I'm new to Tailwind CSS, where do I start?
**A:** 
- [Tailwind Documentation](https://tailwindcss.com/docs)
- [Tailwind UI Components](https://tailwindui.com/components)

## 🌟 Best Practices

### Q: How often should I update content?
**A:** 
- Add new projects as you complete them
- Update skills as you learn
- Keep contact info current

### Q: Should I add analytics?
**A:** Yes! Helps you understand:
- Who visits your site
- Which projects get attention
- Where traffic comes from

### Q: How do I make my portfolio stand out?
**A:** 
- Add real, impressive projects
- Write clear descriptions
- Use high-quality images
- Keep it updated
- Show your personality

### Q: Should I include all my projects?
**A:** No! Quality over quantity:
- Show your best 5-10 projects
- Focus on recent work
- Highlight diverse skills

## 📊 SEO & Marketing

### Q: How do I improve SEO?
**A:** See [DEPLOYMENT.md](./DEPLOYMENT.md) for:
- Metadata optimization
- Sitemap
- Robots.txt
- Open Graph tags

### Q: How do I get more visitors?
**A:** 
- Share on social media
- Add to LinkedIn
- Include in resume
- Submit to portfolio directories
- Write blog posts

### Q: Should I add a blog?
**A:** Great idea! Consider:
- Adding blog section
- Using MDX for content
- Sharing technical knowledge

---

## 🤔 Still Have Questions?

Check these resources:
- [README.md](./README.md) - Overview
- [SETUP.md](./SETUP.md) - Detailed setup
- [QUICKSTART.md](./QUICKSTART.md) - Quick start
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Customization
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deployment
- [TESTING.md](./TESTING.md) - Testing

**Can't find your answer? Open an issue on GitHub!**