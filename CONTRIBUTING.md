# Contributing Guide

## 🎨 Customizing Your Portfolio

### Changing Colors

The portfolio uses a sky-blue gradient theme. To customize colors:

1. **Primary Colors** - Edit these Tailwind classes throughout components:
   - `sky-400`, `sky-500`, `sky-600` - Primary blue shades
   - `blue-600` - Darker blue for gradients
   - `sky-100` - Light backgrounds

2. **Gradient Backgrounds** - Found in:
   - `app/layout.tsx` - Main background gradient
   - Component headers - `bg-gradient-to-r from-sky-400 to-blue-600`

### Modifying Animations

#### Framer Motion Settings

Each component has customizable animations:

```typescript
// Example from hero.tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}      // Starting state
  animate={{ opacity: 1, y: 0 }}       // End state
  transition={{ duration: 0.8 }}       // Animation speed
>
```

**Common properties:**
- `duration` - Animation length (seconds)
- `delay` - Wait before starting (seconds)
- `type: "spring"` - Bouncy animation
- `stiffness` - Spring tension (higher = faster)

#### Fireflies Effect

Customize in `components/ui/fireflies.tsx`:

```typescript
const fireflyCount = 50;              // Number of particles
firefly.size = Math.random() * 2 + 1; // Particle size
firefly.vx = (Math.random() - 0.5) * 0.5; // Speed
```

### Adding New Sections

1. **Create Component**
   ```bash
   # Create new section component
   touch components/landing/new-section.tsx
   ```

2. **Add to Landing Page**
   ```typescript
   // app/page.tsx
   import { NewSection } from '@/components/landing/new-section';
   
   export default function Home() {
     return (
       <main>
         {/* ... existing sections ... */}
         <NewSection />
       </main>
     );
   }
   ```

3. **Create API Route (if needed)**
   ```bash
   mkdir app/api/new-section
   touch app/api/new-section/route.ts
   ```

### Styling Guidelines

#### Responsive Design
```typescript
// Mobile-first approach
<div className="
  text-sm          // Mobile
  md:text-base     // Tablet
  lg:text-lg       // Desktop
">
```

#### Card Styling
```typescript
<Card className="
  hover:shadow-xl           // Hover effect
  transition-shadow         // Smooth transition
  duration-300             // Animation speed
  bg-white/80              // Semi-transparent
  backdrop-blur-sm         // Blur effect
">
```

## 🗄️ Database Customization

### Adding New Fields

1. **Update Supabase Table**
   ```sql
   ALTER TABLE projects ADD COLUMN tags TEXT[];
   ```

2. **Update TypeScript Type**
   ```typescript
   // types/index.ts
   export interface Project {
     // ... existing fields
     tags?: string[];
   }
   ```

3. **Update API Route**
   ```typescript
   // app/api/projects/route.ts
   const { title, description, tags } = body;
   ```

4. **Update Component**
   ```typescript
   // Display new field in component
   {project.tags?.map(tag => <span>{tag}</span>)}
   ```

### Creating New Tables

1. **Add SQL Schema**
   ```sql
   CREATE TABLE testimonials (
     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
     name TEXT NOT NULL,
     message TEXT NOT NULL,
     rating INTEGER,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );
   ```

2. **Enable RLS**
   ```sql
   ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
   CREATE POLICY "Public can read testimonials" 
   ON testimonials FOR SELECT USING (true);
   ```

3. **Create Type**
   ```typescript
   export interface Testimonial {
     id: string;
     name: string;
     message: string;
     rating: number;
     created_at: string;
   }
   ```

4. **Create API Route**
   ```typescript
   // app/api/testimonials/route.ts
   // Follow pattern from existing routes
   ```

## 🎭 Component Patterns

### Creating Reusable Components

```typescript
// components/ui/badge.tsx
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span className={cn(
      'px-3 py-1 rounded-full text-sm',
      {
        'bg-sky-100 text-sky-700': variant === 'default',
        'bg-green-100 text-green-700': variant === 'success',
        'bg-yellow-100 text-yellow-700': variant === 'warning',
      },
      className
    )}>
      {children}
    </span>
  );
}
```

### Admin Manager Pattern

All admin managers follow this structure:

1. **State Management**
   ```typescript
   const [items, setItems] = useState([]);
   const [loading, setLoading] = useState(true);
   const [editing, setEditing] = useState(null);
   ```

2. **CRUD Operations**
   ```typescript
   const fetchItems = async () => { /* ... */ };
   const handleSubmit = async () => { /* ... */ };
   const handleDelete = async () => { /* ... */ };
   ```

3. **UI Structure**
   - Header with title and action button
   - Form (shown/hidden)
   - List of items with edit/delete buttons

## 🔧 Development Tips

### Hot Reload Issues

If changes don't appear:
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

### TypeScript Errors

```bash
# Check for type errors
npx tsc --noEmit
```

### Debugging API Routes

Add logging:
```typescript
export async function POST(request: NextRequest) {
  const body = await request.json();
  console.log('Received:', body); // Debug log
  // ... rest of code
}
```

### Testing Authentication

```typescript
// Check if user is authenticated
const { data: { user } } = await supabase.auth.getUser();
console.log('Current user:', user);
```

## 📦 Adding Dependencies

```bash
# Install new package
npm install package-name

# Install dev dependency
npm install -D package-name

# Update all packages
npm update
```

## 🚀 Performance Optimization

### Image Optimization

```typescript
import Image from 'next/image';

<Image
  src={project.image_url}
  alt={project.title}
  width={800}
  height={600}
  loading="lazy"           // Lazy load
  placeholder="blur"       // Blur placeholder
/>
```

### Code Splitting

```typescript
// Dynamic imports for heavy components
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(
  () => import('@/components/heavy-component'),
  { loading: () => <p>Loading...</p> }
);
```

### Caching API Responses

```typescript
// app/api/projects/route.ts
export const revalidate = 60; // Cache for 60 seconds
```

## 🐛 Common Issues

### "Hydration Error"
- Ensure server and client render the same content
- Check for browser-only APIs in server components

### "Module not found"
- Check import paths use `@/` alias
- Verify file exists and is exported correctly

### "Authentication required"
- Ensure user is logged in
- Check RLS policies in Supabase

### "CORS Error"
- Verify Supabase URL is correct
- Check API route is properly configured

## 📝 Code Style

### Naming Conventions
- Components: `PascalCase` (e.g., `ProjectsManager`)
- Files: `kebab-case` (e.g., `projects-manager.tsx`)
- Functions: `camelCase` (e.g., `fetchProjects`)
- Constants: `UPPER_SNAKE_CASE` (e.g., `API_URL`)

### File Organization
```
component-name/
├── index.tsx           # Main component
├── types.ts           # Component-specific types
├── utils.ts           # Helper functions
└── styles.module.css  # Component styles (if needed)
```

## 🤝 Getting Help

- Check [SETUP.md](./SETUP.md) for setup issues
- Review [README.md](./README.md) for general info
- Check Next.js docs: https://nextjs.org/docs
- Check Supabase docs: https://supabase.com/docs

---

Happy coding! 🎉