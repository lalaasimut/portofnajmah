# 🚀 Deployment Guide

Complete guide to deploy your portfolio to production.

## 📋 Pre-Deployment Checklist

### Code Quality
- [ ] All TypeScript errors resolved (`npx tsc --noEmit`)
- [ ] No console errors in browser
- [ ] All features tested locally
- [ ] Build succeeds (`npm run build`)
- [ ] No unused dependencies

### Content
- [ ] About section updated with your info
- [ ] Real projects added (not sample data)
- [ ] Real awards added (or removed if none)
- [ ] Contact form tested
- [ ] All images load correctly
- [ ] All links work

### Configuration
- [ ] `.env.local` configured correctly
- [ ] `.env.local` NOT committed to git
- [ ] `.gitignore` includes sensitive files
- [ ] Supabase RLS policies enabled
- [ ] Admin user created in Supabase

### Performance
- [ ] Images optimized
- [ ] Lighthouse score > 90
- [ ] Mobile responsive
- [ ] Fast load time (< 3s)

## 🌐 Deploy to Vercel (Recommended)

### Step 1: Prepare Repository

```bash
# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Portfolio website"

# Create GitHub repository and push
git remote add origin https://github.com/yourusername/portfolio.git
git branch -M main
git push -u origin main
```

### Step 2: Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with GitHub
3. Click "Add New Project"
4. Import your repository
5. Configure project:
   - **Framework Preset**: Next.js
   - **Root Directory**: ./
   - **Build Command**: `npm run build`
   - **Output Directory**: .next

### Step 3: Add Environment Variables

In Vercel project settings, add:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
```

**Important**: Update `NEXT_PUBLIC_APP_URL` with your Vercel URL after first deployment.

### Step 4: Deploy

1. Click "Deploy"
2. Wait 2-3 minutes
3. Your site is live! 🎉

### Step 5: Configure Custom Domain (Optional)

1. In Vercel project → Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. Update `NEXT_PUBLIC_APP_URL` in environment variables

## 🔧 Deploy to Other Platforms

### Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub
5. Configure:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
6. Add environment variables
7. Deploy

### Railway

1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Add environment variables
5. Deploy

### Self-Hosted (VPS)

```bash
# On your server
git clone https://github.com/yourusername/portfolio.git
cd portfolio
npm install
npm run build

# Create .env.local with your variables

# Start with PM2
npm install -g pm2
pm2 start npm --name "portfolio" -- start
pm2 save
pm2 startup
```

## 🔒 Post-Deployment Security

### Update Supabase Settings

1. Go to Supabase → Authentication → URL Configuration
2. Add your production URL to:
   - **Site URL**: `https://your-domain.com`
   - **Redirect URLs**: `https://your-domain.com/**`

### Enable HTTPS

- Vercel: Automatic ✅
- Netlify: Automatic ✅
- Self-hosted: Use Let's Encrypt

### Security Headers

Vercel automatically adds security headers. For other platforms, add to `next.config.ts`:

```typescript
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};
```

## 📊 Monitoring & Analytics

### Vercel Analytics

1. In Vercel project → Analytics
2. Enable Web Analytics
3. View real-time data

### Google Analytics

1. Create GA4 property
2. Add tracking code to `app/layout.tsx`:

```typescript
import Script from 'next/script';

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX');
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
```

### Error Tracking (Sentry)

```bash
npm install @sentry/nextjs
npx @sentry/wizard -i nextjs
```

## 🔄 Continuous Deployment

### Automatic Deployments

Vercel automatically deploys when you push to GitHub:

```bash
# Make changes
git add .
git commit -m "Update content"
git push

# Vercel automatically deploys
```

### Preview Deployments

- Every pull request gets a preview URL
- Test changes before merging
- Share with team for review

### Rollback

If something breaks:

1. Go to Vercel → Deployments
2. Find last working deployment
3. Click "..." → "Promote to Production"

## 🎯 SEO Optimization

### Update Metadata

Edit `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: 'Your Name - Web Developer',
  description: 'Professional portfolio of Your Name, showcasing web development projects and skills.',
  keywords: ['web developer', 'portfolio', 'your name'],
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Your Name - Web Developer',
    description: 'Professional portfolio',
    url: 'https://your-domain.com',
    siteName: 'Your Name Portfolio',
    images: [
      {
        url: 'https://your-domain.com/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your Name - Web Developer',
    description: 'Professional portfolio',
    images: ['https://your-domain.com/og-image.jpg'],
  },
};
```

### Add Sitemap

Create `app/sitemap.ts`:

```typescript
import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://your-domain.com',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
```

### Add Robots.txt

Create `app/robots.ts`:

```typescript
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/admin/',
    },
    sitemap: 'https://your-domain.com/sitemap.xml',
  };
}
```

## 📈 Performance Optimization

### Image Optimization

Use Next.js Image component:

```typescript
import Image from 'next/image';

<Image
  src={project.image_url}
  alt={project.title}
  width={800}
  height={600}
  loading="lazy"
  quality={85}
/>
```

### Enable Caching

In API routes:

```typescript
export const revalidate = 60; // Cache for 60 seconds
```

### Optimize Fonts

Already optimized with Next.js font loading in `app/layout.tsx`.

## 🐛 Troubleshooting Deployment

### Build Fails

**Check:**
- TypeScript errors: `npx tsc --noEmit`
- Missing dependencies: `npm install`
- Environment variables set correctly

### Site Loads but Broken

**Check:**
- Environment variables in production
- Supabase URL configuration
- API routes working
- Browser console for errors

### Authentication Not Working

**Check:**
- Supabase redirect URLs include production URL
- Environment variables correct
- Cookies enabled in browser

### Images Not Loading

**Check:**
- Image URLs are absolute
- CORS configured correctly
- Images exist and accessible

## 📞 Support

### Vercel Support
- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Community](https://github.com/vercel/next.js/discussions)

### Supabase Support
- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Discord](https://discord.supabase.com)

## ✅ Post-Deployment Checklist

- [ ] Site loads correctly
- [ ] All pages accessible
- [ ] Admin login works
- [ ] CRUD operations work
- [ ] Contact form works
- [ ] Images load
- [ ] Mobile responsive
- [ ] Performance good (Lighthouse)
- [ ] SEO optimized
- [ ] Analytics tracking
- [ ] Error monitoring setup
- [ ] Custom domain configured (if applicable)
- [ ] SSL certificate active
- [ ] Backup strategy in place

## 🎉 You're Live!

Congratulations! Your portfolio is now live on the internet.

**Next Steps:**
1. Share your portfolio URL
2. Add to your resume
3. Share on social media
4. Keep content updated
5. Monitor analytics

---

**Need help? Check other documentation files or reach out to the community!**