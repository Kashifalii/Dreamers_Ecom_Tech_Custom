import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PortfolioCard } from "@/components/cards/portfolio-card";
import { Separator } from "@/components/ui/separator";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Portfolio - Dreamers",
  description: "Explore our portfolio of successful projects and case studies showcasing our expertise.",
};

const portfolioItems = [
  {
    title: "E-Commerce Platform Redesign",
    description: "Complete redesign and rebuild of a major e-commerce platform",
    image: "/api/placeholder/400/300",
    tags: ["React", "Node.js", "MongoDB", "AWS"],
  },
  {
    title: "Financial Dashboard",
    description: "Real-time analytics dashboard for financial institutions",
    image: "/api/placeholder/400/300",
    tags: ["Next.js", "TypeScript", "D3.js", "PostgreSQL"],
  },
  {
    title: "Mobile Health App",
    description: "Cross-platform health tracking and wellness application",
    image: "/api/placeholder/400/300",
    tags: ["React Native", "Firebase", "Redux"],
  },
  {
    title: "Enterprise CRM System",
    description: "Custom CRM solution for enterprise operations",
    image: "/api/placeholder/400/300",
    tags: ["Next.js", "Prisma", "PostgreSQL", "AWS"],
  },
  {
    title: "Real Estate Platform",
    description: "Full-featured real estate marketplace and management system",
    image: "/api/placeholder/400/300",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
  },
  {
    title: "AI-Powered Analytics",
    description: "Machine learning powered business intelligence platform",
    image: "/api/placeholder/400/300",
    tags: ["Python", "React", "TensorFlow", "PostgreSQL"],
  },
];

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="section-padding pt-20">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4">Our Work</Badge>
            <h1 className="heading-lg mb-6">
              Showcase of Successful Projects
            </h1>
            <p className="text-base-regular text-foreground/70">
              Explore a selection of our most impactful projects that demonstrate our expertise and commitment to excellence.
            </p>
          </div>
        </Container>
      </section>

      <Separator />

      {/* Portfolio Grid */}
      <section className="section-padding">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioItems.map((item, index) => (
              <PortfolioCard
                key={item.title}
                title={item.title}
                description={item.description}
                image={item.image}
                tags={item.tags}
                delay={index * 0.05}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-muted/30">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            {[
              { number: "500+", label: "Projects Completed" },
              { number: "100+", label: "Happy Clients" },
              { number: "50+", label: "Team Members" },
              { number: "10+", label: "Years Experience" },
            ].map((stat) => (
              <div key={stat.label} className="p-6">
                <p className="text-3xl font-bold text-primary mb-2">
                  {stat.number}
                </p>
                <p className="text-foreground/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <Container>
          <div className="text-center">
            <h2 className="heading-md mb-6">Interested in Working With Us?</h2>
            <p className="text-base-regular text-foreground/70 max-w-2xl mx-auto mb-8">
              Let's discuss your project and see how we can help bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" className="group">
                Start Your Project
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="ghost">
                View More Projects
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </main>
  );
}
