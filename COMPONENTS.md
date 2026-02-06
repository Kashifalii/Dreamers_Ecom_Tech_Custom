# Component Library Reference

## UI Components

### Button
```tsx
import { Button } from "@/components/ui/button";

<Button variant="default" size="lg">Click me</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
```

### Card Components
```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>Content here</CardContent>
  <CardFooter>Footer</CardFooter>
</Card>
```

### Input & Form
```tsx
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

<div>
  <Label htmlFor="email" required>Email</Label>
  <Input id="email" type="email" placeholder="Enter email" />
</div>
```

### Badge
```tsx
import { Badge } from "@/components/ui/badge";

<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="accent">Accent</Badge>
```

### Container
```tsx
import { Container } from "@/components/ui/container";

<Container>
  Content with max-width and padding
</Container>
```

### Logo
```tsx
import { Logo } from "@/components/ui/logo";

<Logo size="md" />
<Logo size="sm" />
```

### Theme Toggle
```tsx
import { ThemeToggle } from "@/components/ui/theme-toggle";

<ThemeToggle />
```

### Breadcrumb
```tsx
import { Breadcrumb } from "@/components/ui/breadcrumb";

<Breadcrumb items={[
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Current Page" }
]} />
```

### Tooltip
```tsx
import { Tooltip } from "@/components/ui/tooltip";

<Tooltip content="Help text" side="top">
  <button>Hover me</button>
</Tooltip>
```

### Spinner
```tsx
import { Spinner } from "@/components/ui/spinner";

<Spinner size="md" />
```

### Heading
```tsx
import { Heading } from "@/components/ui/heading";

<Heading level={1}>Title</Heading>
<Heading level={2}>Subtitle</Heading>
```

### Focus Ring
```tsx
import { FocusRing } from "@/components/ui/focus-ring";

<FocusRing>
  Content with focus indicator
</FocusRing>
```

### Live Region
```tsx
import { LiveRegion } from "@/components/ui/live-region";

<LiveRegion>
  Status message for screen readers
</LiveRegion>
```

### Separator
```tsx
import { Separator } from "@/components/ui/separator";

<Separator />
<Separator orientation="vertical" />
```

### Grid
```tsx
import { Grid } from "@/components/ui/grid";

<Grid cols={3} gap="md">
  {items.map(item => <div key={item}>{item}</div>)}
</Grid>
```

## Layout Components

### Header
```tsx
import { Header } from "@/components/layout/header";

<Header /> // Sticky header with navigation
```

### Footer
```tsx
import { Footer } from "@/components/layout/footer";

<Footer /> // Complete footer with links and info
```

## Section Components

### Hero Section
```tsx
import { HeroSection } from "@/components/sections/hero";

<HeroSection />
```

### Features Section
```tsx
import { FeaturesSection } from "@/components/sections/features";

<FeaturesSection />
```

### Testimonials Section
```tsx
import { TestimonialsSection } from "@/components/sections/testimonials";

<TestimonialsSection />
```

### CTA Section
```tsx
import { CTASection } from "@/components/sections/cta";

<CTASection />
```

## Card Components

### Service Card
```tsx
import { ServiceCard } from "@/components/cards/service-card";
import { Code } from "lucide-react";

<ServiceCard
  icon={Code}
  title="Web Development"
  description="Custom web solutions"
  features={["React", "Next.js"]}
/>
```

### Portfolio Card
```tsx
import { PortfolioCard } from "@/components/cards/portfolio-card";

<PortfolioCard
  title="Project Name"
  description="Project description"
  image="/image.jpg"
  tags={["React", "TypeScript"]}
/>
```

### Team Member Card
```tsx
import { TeamMemberCard } from "@/components/cards/team-member-card";

<TeamMemberCard
  name="John Doe"
  role="Developer"
  image="/photo.jpg"
  socials={{
    linkedin: "url",
    twitter: "url",
    github: "url"
  }}
/>
```

### Stats Card
```tsx
import { StatsCard } from "@/components/cards/stats-card";
import { Zap } from "lucide-react";

<StatsCard
  icon={Zap}
  value={500}
  label="Projects"
  suffix="+"
/>
```

## Advanced Components

### Animated Counter
```tsx
import { AnimatedCounter } from "@/components/ui/animated-counter";

<AnimatedCounter to={100} duration={2} suffix="%" />
```

### Page Transition
```tsx
import { PageTransition } from "@/components/ui/page-transition";

<PageTransition delay={0.1}>
  Page content
</PageTransition>
```

### Navigation Menu
```tsx
import { NavMenu } from "@/components/ui/nav-menu";

<NavMenu
  label="Services"
  items={[
    { label: "Web Dev", href: "/services#web" },
    { label: "Mobile", href: "/services#mobile" }
  ]}
/>
```

### Scroll to Top
```tsx
import { ScrollToTop } from "@/components/ui/scroll-to-top";

<ScrollToTop /> // Shows when scrolled down
```

## Hooks

### useScrollReveal
```tsx
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function MyComponent() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });
  
  return (
    <div ref={ref} className={isVisible ? "visible" : "hidden"}>
      Content revealed on scroll
    </div>
  );
}
```

## Utilities

### cn (classname merger)
```tsx
import { cn } from "@/lib/utils";

const className = cn("p-4", condition && "bg-primary");
```

### formatDate
```tsx
import { formatDate } from "@/lib/utils";

formatDate(new Date()) // "February 6, 2026"
```

### truncate
```tsx
import { truncate } from "@/lib/utils";

truncate("Long text", 10) // "Long te..."
```

## Usage Examples

### Complete Page
```tsx
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";

export default function Page() {
  return (
    <main>
      <Header />
      <section className="section-padding">
        <Container>
          <Heading level={1}>Page Title</Heading>
          <p className="text-base-regular">Content</p>
          <Button>Action</Button>
        </Container>
      </section>
      <Footer />
    </main>
  );
}
```

### Card Grid
```tsx
import { Grid } from "@/components/ui/grid";
import { ServiceCard } from "@/components/cards/service-card";

export function Services() {
  return (
    <Grid cols={3}>
      {services.map(service => (
        <ServiceCard
          key={service.id}
          {...service}
        />
      ))}
    </Grid>
  );
}
```

## Customization

All components support the `className` prop for custom styling:

```tsx
<Button className="custom-class">Text</Button>
<Card className="bg-custom">Content</Card>
```

## Accessibility

- All interactive components support keyboard navigation
- Focus indicators visible for keyboard users
- ARIA labels included where appropriate
- Semantic HTML used throughout
- Color contrast WCAG AA compliant
- Reduced motion preferences respected

## Theme Support

Components automatically support light and dark themes. Use the `ThemeToggle` component to allow users to switch themes.

All CSS variables are defined in `app/globals.css` and can be customized for different themes.
