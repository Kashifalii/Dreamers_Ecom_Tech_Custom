# Quick Start Guide - Dreamers Website

## 1. Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

## 2. File Structure Overview

```
project/
├── app/                    # Pages and app configuration
│   ├── page.tsx           # Home page
│   ├── about/page.tsx     # About page
│   ├── services/page.tsx  # Services page
│   ├── portfolio/page.tsx # Portfolio page
│   ├── contact/page.tsx   # Contact page
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   └── sitemap.ts         # SEO sitemap
├── components/            # Reusable components
│   ├── layout/            # Header & Footer
│   ├── sections/          # Page sections
│   ├── cards/             # Card components
│   └── ui/                # Base UI components
├── lib/                   # Utilities
│   └── utils.ts          # Helper functions
├── hooks/                 # Custom React hooks
├── public/                # Static assets
└── tailwind.config.ts     # Tailwind configuration
```

## 3. Creating a New Page

```tsx
// app/new-page/page.tsx
import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";

export const metadata: Metadata = {
  title: "Page Title - Dreamers",
  description: "Page description for SEO",
};

export default function NewPage() {
  return (
    <main>
      <Header />
      <section className="section-padding">
        <Container>
          <Heading level={1}>Welcome</Heading>
          <p className="text-base-regular">Page content</p>
        </Container>
      </section>
      <Footer />
    </main>
  );
}
```

## 4. Using Components

### Simple Button
```tsx
import { Button } from "@/components/ui/button";

<Button onClick={() => console.log('clicked')}>
  Click Me
</Button>
```

### Card with Content
```tsx
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle>My Card</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card content goes here</p>
  </CardContent>
</Card>
```

### Form Input
```tsx
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

<div className="space-y-2">
  <Label htmlFor="email">Email Address</Label>
  <Input id="email" type="email" placeholder="your@email.com" />
</div>
```

## 5. Styling

### Using Tailwind Classes
```tsx
<div className="flex items-center justify-between p-4 rounded-lg border border-border bg-muted">
  <h3 className="heading-sm">Title</h3>
  <span className="text-small text-foreground/60">Subtitle</span>
</div>
```

### Using Design Tokens
All colors are CSS variables in `app/globals.css`:
- `bg-background` / `text-foreground`
- `bg-primary` / `text-primary-foreground`
- `bg-secondary` / `text-secondary-foreground`
- `bg-accent` / `text-accent-foreground`
- `bg-muted` / `text-muted-foreground`

### CSS Classes
- `.section-padding` - Standard padding for sections
- `.heading-lg`, `.heading-md`, `.heading-sm` - Typography
- `.text-base-regular`, `.text-small` - Body text
- `.transition-smooth` - Smooth transitions
- `.glass-effect` - Glass morphism effect
- `.container-custom` - Container with max-width

## 6. Adding Animations

```tsx
"use client";

import { motion } from "framer-motion";

export function AnimatedCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.5 }}
    >
      Animated content
    </motion.div>
  );
}
```

## 7. Theme Management

The site supports light/dark themes automatically. Add theme toggle:

```tsx
import { ThemeToggle } from "@/components/ui/theme-toggle";

<ThemeToggle />
```

## 8. Adding Images

```tsx
import Image from "next/image";

<Image
  src="/path/to/image.jpg"
  alt="Description for accessibility"
  width={800}
  height={600}
  priority={true} // For above-fold images
/>
```

Or use the optimized component:

```tsx
import { OptimizedImage } from "@/components/ui/optimized-image";

<OptimizedImage
  src="/image.jpg"
  alt="Description"
  width={800}
  height={600}
  containerClassName="w-full h-96"
/>
```

## 9. Build for Production

```bash
# Build the application
npm run build

# Test production build locally
npm run start

# Or deploy to Vercel
vercel deploy
```

## 10. Environment & Deployment

### Local Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm run start
```

### Deployment Options

**Vercel (Recommended)**
- Connect GitHub repository
- Automatic deployments on push

**Docker**
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 11. Common Tasks

### Update Contact Information
Edit `components/layout/footer.tsx` - update phone, email, and address

### Change Color Scheme
1. Edit CSS variables in `app/globals.css`
2. Update Tailwind config in `tailwind.config.ts`
3. Test in light and dark themes

### Add New Navigation Link
1. Update `navLinks` in `components/layout/header.tsx`
2. Create new page under `app/`
3. Add metadata and content

### Add Team Members
Edit `components/sections/testimonials.tsx` to add testimonials or create new team page

## 12. Performance Tips

- Use `next/image` for all images
- Enable `priority` for hero images
- Use `loading="lazy"` for below-fold images
- Optimize large images before upload
- Use WebP/AVIF formats when possible

## 13. Accessibility Checklist

- ✅ All interactive elements keyboard accessible
- ✅ Color contrast meets WCAG AA
- ✅ Semantic HTML used
- ✅ ARIA labels where needed
- ✅ Form labels properly associated
- ✅ Focus indicators visible
- ✅ Responsive on all devices

## 14. Testing

### Accessibility Testing
- Use browser accessibility inspector
- Test with keyboard navigation (Tab, Enter)
- Test with screen readers

### Responsive Testing
- Test on mobile (320px), tablet (768px), desktop (1920px)
- Use Chrome DevTools responsive mode
- Test on real devices

### Performance Testing
- Use Lighthouse in Chrome DevTools
- Check Core Web Vitals
- Monitor build size

## 15. Getting Help

- **Documentation**: See `README.md` and `COMPONENTS.md`
- **Components**: Reference `COMPONENTS.md` for all available components
- **Issues**: Check existing issues or create new one
- **Support**: Contact support@dreamers.tech

## 16. Key Dependencies

- `next`: React framework
- `react` & `react-dom`: UI library
- `framer-motion`: Animations
- `tailwindcss`: Styling
- `typescript`: Type safety
- `lucide-react`: Icons
- `next-themes`: Theme management

## Next Steps

1. Customize company information
2. Update logo and branding
3. Add your portfolio projects
4. Connect contact form to email service
5. Deploy to production
6. Set up analytics
7. Monitor performance

Good luck building with Dreamers!
