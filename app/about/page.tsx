import type { Metadata } from "next";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us - Dreamers",
  description: "Learn about Dreamers, our mission, values, and the team behind innovative technology solutions.",
};

const values = [
  {
    title: "Innovation",
    description: "Constantly pushing boundaries to deliver cutting-edge solutions",
  },
  {
    title: "Excellence",
    description: "Committed to the highest standards in everything we do",
  },
  {
    title: "Partnership",
    description: "Building lasting relationships with our clients and team",
  },
  {
    title: "Integrity",
    description: "Operating with transparency and ethical principles",
  },
];

const milestones = [
  { year: "2015", title: "Founded", description: "Started with a vision to transform businesses through technology" },
  { year: "2018", title: "100 Projects", description: "Reached a milestone of delivering 100+ successful projects" },
  { year: "2021", title: "Global Expansion", description: "Expanded operations to serve clients worldwide" },
  { year: "2024", title: "Industry Leader", description: "Recognized as a leader in enterprise technology solutions" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="section-padding pt-20">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4">Our Story</Badge>
            <h1 className="heading-lg mb-6">
              Transforming Visions into Reality
            </h1>
            <p className="text-base-regular text-foreground/70">
              For nearly a decade, Dreamers has been at the forefront of digital transformation, helping businesses harness the power of technology to achieve their goals and exceed their expectations.
            </p>
          </div>
        </Container>
      </section>

      <Separator />

      {/* Mission & Vision */}
      <section className="section-padding bg-muted/30">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="heading-md mb-4">Our Mission</h2>
              <p className="text-base-regular text-foreground/70 mb-6">
                To empower businesses through innovative technology solutions that drive growth, efficiency, and sustainable success in the digital age.
              </p>
              <div className="space-y-3">
                {["Strategic Vision", "Technical Excellence", "Client Success"].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground/80">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="heading-md mb-4">Our Vision</h2>
              <p className="text-base-regular text-foreground/70 mb-6">
                To be the most trusted partner for enterprises seeking digital transformation, recognized for our commitment to innovation, quality, and delivering measurable business impact.
              </p>
              <div className="space-y-3">
                {["Global Impact", "Continuous Innovation", "Sustainable Growth"].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-foreground/80">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="section-padding">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="heading-md mb-4">Our Core Values</h2>
            <p className="text-base-regular text-foreground/70">
              These values guide everything we do and define our approach to business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={value.title} className="p-6 rounded-xl border border-border bg-muted/50 hover:border-primary/50 transition-smooth">
                <h3 className="heading-sm mb-2">{value.title}</h3>
                <p className="text-small text-foreground/60">{value.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-muted/30">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="heading-md mb-4">Our Journey</h2>
            <p className="text-base-regular text-foreground/70">
              Key milestones that shaped Dreamers into what we are today
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((milestone, index) => (
              <div key={milestone.year} className="relative p-6 rounded-xl border border-border bg-background">
                {index < milestones.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-[2px] bg-primary/30" />
                )}
                <p className="text-sm font-semibold text-primary mb-2">{milestone.year}</p>
                <h3 className="heading-sm mb-2">{milestone.title}</h3>
                <p className="text-small text-foreground/60">{milestone.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <Container>
          <div className="text-center">
            <h2 className="heading-md mb-6">Ready to Partner With Us?</h2>
            <p className="text-base-regular text-foreground/70 max-w-2xl mx-auto mb-8">
              Let's explore how Dreamers can help transform your business and achieve your goals.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" className="group">
                Get Started
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="ghost">
                Schedule a Call
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </main>
  );
}
