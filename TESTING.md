# Testing Guide

## 🧪 Testing Your Portfolio

### Manual Testing Checklist

#### Landing Page
- [ ] Hero section loads with animations
- [ ] Fireflies animation is visible
- [ ] About section displays bio and skills
- [ ] Projects section shows all projects
- [ ] Awards section displays awards
- [ ] Contact form accepts input
- [ ] Contact form submits successfully
- [ ] Smooth scrolling between sections works
- [ ] All animations trigger on scroll

#### Responsive Design
- [ ] Mobile view (< 768px) looks good
- [ ] Tablet view (768px - 1024px) looks good
- [ ] Desktop view (> 1024px) looks good
- [ ] Navigation works on mobile
- [ ] Forms are usable on mobile
- [ ] Images scale properly

#### Admin Login
- [ ] Login page loads
- [ ] Can login with correct credentials
- [ ] Error shows with wrong credentials
- [ ] Redirects to dashboard after login
- [ ] "Back to Home" link works

#### Admin Dashboard
- [ ] Dashboard loads after login
- [ ] All tabs are accessible
- [ ] "View Site" button works
- [ ] "Logout" button works

#### Projects Management
- [ ] Can view all projects
- [ ] "Add Project" form appears
- [ ] Can create new project
- [ ] New project appears in list
- [ ] Can edit existing project
- [ ] Changes save correctly
- [ ] Can delete project
- [ ] Confirmation dialog appears
- [ ] Project removed from list

#### Awards Management
- [ ] Can view all awards
- [ ] "Add Award" form appears
- [ ] Can create new award
- [ ] New award appears in list
- [ ] Can edit existing award
- [ ] Changes save correctly
- [ ] Can delete award
- [ ] Award removed from list

#### About Management
- [ ] Current bio displays
- [ ] Current skills display
- [ ] Can edit bio text
- [ ] Can add new skills
- [ ] Can remove skills
- [ ] Changes save correctly
- [ ] Updates appear on landing page

#### Contacts Management
- [ ] Can view all messages
- [ ] Messages show correct info
- [ ] Can delete messages
- [ ] Deleted messages removed

## 🔍 Testing API Routes

### Using Browser Console

```javascript
// Test GET projects
fetch('/api/projects')
  .then(r => r.json())
  .then(console.log);

// Test GET awards
fetch('/api/awards')
  .then(r => r.json())
  .then(console.log);

// Test GET about
fetch('/api/about')
  .then(r => r.json())
  .then(console.log);

// Test POST contact (public)
fetch('/api/contacts', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Test User',
    email: 'test@example.com',
    message: 'Test message'
  })
})
  .then(r => r.json())
  .then(console.log);
```

### Using cURL

```bash
# Test GET projects
curl http://localhost:3000/api/projects

# Test GET awards
curl http://localhost:3000/api/awards

# Test GET about
curl http://localhost:3000/api/about

# Test POST contact
curl -X POST http://localhost:3000/api/contacts \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Hello"}'
```

## 🐛 Common Issues & Solutions

### Issue: Fireflies not showing
**Solution**: Check browser console for errors. Ensure canvas is rendering.

### Issue: Forms not submitting
**Solution**: 
1. Check browser console for errors
2. Verify API routes are working
3. Check Supabase connection

### Issue: Images not loading
**Solution**:
1. Verify image URLs are valid
2. Check CORS settings
3. Use absolute URLs

### Issue: Animations not working
**Solution**:
1. Check Framer Motion is installed
2. Verify component is client component ('use client')
3. Check browser supports animations

### Issue: Authentication not working
**Solution**:
1. Verify Supabase credentials in `.env.local`
2. Check user exists in Supabase Auth
3. Clear browser cookies and try again

## 📊 Performance Testing

### Lighthouse Audit

1. Open Chrome DevTools (F12)
2. Go to "Lighthouse" tab
3. Select:
   - Performance
   - Accessibility
   - Best Practices
   - SEO
4. Click "Generate report"

**Target Scores:**
- Performance: > 90
- Accessibility: > 95
- Best Practices: > 95
- SEO: > 90

### Load Time Testing

```javascript
// Add to browser console
performance.timing.loadEventEnd - performance.timing.navigationStart
```

**Target:** < 3000ms (3 seconds)

## 🔒 Security Testing

### Authentication
- [ ] Cannot access `/admin/dashboard` without login
- [ ] Cannot access admin API routes without auth
- [ ] Logout clears session
- [ ] Session persists on page refresh

### API Security
- [ ] Public routes work without auth
- [ ] Protected routes require auth
- [ ] Invalid requests return proper errors
- [ ] SQL injection attempts are blocked

### Environment Variables
- [ ] `.env.local` is in `.gitignore`
- [ ] No secrets in client-side code
- [ ] API keys not exposed in browser

## 📱 Cross-Browser Testing

Test on:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Mobile Chrome (Android)

## 🎨 Visual Testing

### Color Contrast
Use [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)

**Requirements:**
- Normal text: 4.5:1 minimum
- Large text: 3:1 minimum

### Responsive Breakpoints

Test at these widths:
- 320px (Mobile S)
- 375px (Mobile M)
- 425px (Mobile L)
- 768px (Tablet)
- 1024px (Laptop)
- 1440px (Desktop)

## 🚀 Pre-Deployment Checklist

- [ ] All tests pass
- [ ] No console errors
- [ ] All images load
- [ ] All links work
- [ ] Forms submit correctly
- [ ] Authentication works
- [ ] Mobile responsive
- [ ] Performance is good
- [ ] Accessibility is good
- [ ] SEO is optimized
- [ ] Environment variables set
- [ ] `.env.local` not committed
- [ ] Build succeeds (`npm run build`)

## 📝 Test Data

### Sample Project
```json
{
  "title": "Test Project",
  "description": "This is a test project for testing purposes.",
  "image_url": "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop",
  "link": "https://example.com"
}
```

### Sample Award
```json
{
  "title": "Test Award",
  "year": 2024,
  "description": "This is a test award for testing purposes."
}
```

### Sample Contact
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "message": "This is a test message for testing purposes."
}
```

### Sample About
```json
{
  "bio_text": "This is a test bio for testing purposes.",
  "skills": ["JavaScript", "TypeScript", "React", "Next.js"]
}
```

## 🔄 Automated Testing (Future)

For production apps, consider adding:

```bash
# Install testing libraries
npm install -D @testing-library/react @testing-library/jest-dom jest

# Run tests
npm test
```

Example test:
```typescript
import { render, screen } from '@testing-library/react';
import { Hero } from '@/components/landing/hero';

test('renders hero section', () => {
  render(<Hero />);
  expect(screen.getByText(/Welcome to My Portfolio/i)).toBeInTheDocument();
});
```

## 📈 Monitoring

After deployment, monitor:
- Page load times
- Error rates
- User interactions
- Form submissions
- API response times

Use tools like:
- Vercel Analytics
- Google Analytics
- Sentry (error tracking)

---

**Happy Testing! 🧪**