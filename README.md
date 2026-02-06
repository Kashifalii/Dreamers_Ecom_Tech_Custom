# Dreamers - Enterprise Technology Solutions

A modern, enterprise-grade website built with Next.js, TypeScript, and Tailwind CSS. Designed with accessibility, performance, and responsive design as core priorities.

## Features

- **Modern Tech Stack**
  - Next.js 16+ with App Router
  - TypeScript for type safety
  - Tailwind CSS for styling
  - Framer Motion for animations
  - Lucide Icons for consistent iconography

- **Enterprise-Grade**
  - Professional design system with light/dark themes
  - Component-based architecture
  - SEO optimized with metadata and sitemap
  - Security headers and best practices
  - Image optimization with Next.js Image

- **Accessibility First**
  - WCAG 2.1 AA compliant
  - Semantic HTML
  - ARIA labels and live regions
  - Keyboard navigation support
  - Screen reader friendly
  - Reduced motion preferences supported
  - High contrast mode support

- **Performance Optimized**
  - Image optimization with WebP/AVIF support
  - Automatic code splitting
  - Font optimization with next/font
  - CSS minification
  - Lazy loading
  - Optimized LCP, FID, CLS metrics

- **Responsive Design**
  - Mobile-first approach
  - Fully responsive across all devices
  - Touch-friendly interactions
  - Adaptive layouts

## Project Structure

```
├── app/
│   ├── (pages)          # Main pages
│   ├── layout.tsx       # Root layout
│   ├── globals.css      # Global styles
│   └── sitemap.ts       # SEO sitemap
├── components/
│   ├── layout/          # Header, Footer
│   ├── sections/        # Page sections (Hero, Features, etc.)
│   ├── cards/           # Card components
│   └── ui/              # Reusable UI components
├── lib/
│   └── utils.ts         # Utility functions
├── hooks/
│   └── use-scroll-reveal.ts  # Custom hooks
├── public/
│   └── robots.txt       # SEO robots
└── tailwind.config.ts   # Tailwind configuration
```

## Getting Started

### Prerequisites
- Node.js 18.17+ (or 20+)
- npm, yarn, pnpm, or bun

### Installation

```bash
# Clone the repository
git clone <repo-url>

# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000 in your browser
```

### Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## Key Pages

- **Home** (`/`) - Landing page with hero, features, testimonials
- **About** (`/about`) - Company story, mission, values, timeline
- **Services** (`/services`) - Service offerings and process
- **Portfolio** (`/portfolio`) - Project showcase and case studies
- **Contact** (`/contact`) - Contact form and information

## Design System

### Colors (Light & Dark Themes)
- **Primary**: Modern blue (#3B82F6)
- **Accent**: Vibrant gold (#FCD34D)
- **Secondary**: Dark slate (#0F172A)
- **Neutral**: White, grays, black

### Typography
- **Headings**: Inter (sans-serif)
- **Body**: Inter (sans-serif)
- **Monospace**: JetBrains Mono

### Components
- Button (variants: default, secondary, ghost, outline, destructive)
- Card (with header, title, description, content, footer)
- Input & Textarea (accessible forms)
- Badge (multiple variants)
- Navigation menu with dropdowns
- Breadcrumbs
- Tooltips with keyboard support
- And more...

## Animations & Interactions

- Smooth page transitions
- Framer Motion animations on scroll
- Animated counters for statistics
- Hover effects on cards
- Mobile-friendly interactions
- Reduced motion support

## Performance Metrics

- **Image Optimization**: WebP/AVIF support, lazy loading, responsive sizes
- **CSS**: Tailwind CSS with production optimization
- **JavaScript**: Code splitting, dynamic imports
- **Fonts**: Self-hosted with `next/font`
- **SEO**: Sitemap, robots.txt, metadata, structured data

## Accessibility Features

- Semantic HTML (`<header>`, `<main>`, `<footer>`, etc.)
- ARIA labels and descriptions
- Focus indicators for keyboard navigation
- Skip to main content link
- Proper heading hierarchy
- Form labels and validation
- Live regions for dynamic content
- Color contrast compliance
- Screen reader testing ready

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Environment Variables

No environment variables required for basic setup. The site works out of the box.

## Customization

### Adding New Pages
1. Create a new directory under `app/`
2. Add a `page.tsx` file
3. Import and use components

### Updating Theme
Edit the CSS variables in `app/globals.css` and Tailwind config in `tailwind.config.ts`

### Adding New Components
1. Create component in `components/ui/` or appropriate subdirectory
2. Export from component file
3. Import in pages/sections

## Best Practices Implemented

- ✅ TypeScript for type safety
- ✅ Component-based architecture
- ✅ Responsive design patterns
- ✅ Accessibility standards
- ✅ Performance optimization
- ✅ SEO best practices
- ✅ Security headers
- ✅ Error handling
- ✅ Clean code structure
- ✅ Proper documentation

## Deployment

### Vercel (Recommended)
```bash
# Push to GitHub and deploy via Vercel dashboard
# Automatic deployments on git push
```

### Other Platforms
The project can be deployed to any platform supporting Next.js:
- Netlify
- AWS Amplify
- Docker
- Self-hosted servers

## Contributing

Contributions are welcome! Please follow the established code structure and ensure:
- TypeScript types are properly defined
- Components are accessible
- Code is documented
- Responsive design is tested

## License

This project is proprietary and owned by Dreamers.

## Support

For issues and questions, please open an issue in the repository or contact support@dreamers.tech
