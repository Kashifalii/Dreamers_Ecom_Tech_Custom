import type { Metadata } from "next";
import {
  Code,
  Cloud,
  Smartphone,
  BarChart3,
  Lock,
  Users,
} from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ServiceCard } from "@/components/cards/service-card";
import { Separator } from "@/components/ui/separator";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Services - Dreamers",
  description: "Explore our comprehensive range of technology and enterprise solutions designed for modern businesses.",
};

const services = [
  {
    icon: Code,
    title: "Web Development",
    description: "Custom web applications and platforms built with modern technologies",
    features: [
      "Next.js & React applications",
      "Full-stack development",
      "Progressive Web Apps",
      "API development",
    ],
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Native and cross-platform mobile solutions for iOS and Android",
    features: [
      "React Native apps",
      "Native development",
      "UI/UX design",
      "App optimization",
    ],
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and migration services",
    features: [
      "AWS & Azure setup",
      "Cloud migration",
      "Serverless architecture",
      "Infrastructure management",
    ],
  },
  {
    icon: BarChart3,
    title: "Data & Analytics",
    description: "Transform raw data into actionable business intelligence",
    features: [
      "Business intelligence",
      "Data visualization",
      "Analytics implementation",
      "Reporting systems",
    ],
  },
  {
    icon: Lock,
    title: "Security & Compliance",
    description: "Enterprise-grade security solutions and compliance management",
    features: [
      "Security audits",
      "Compliance frameworks",
      "Penetration testing",
      "Risk assessment",
    ],
  },
  {
    icon: Users,
    title: "Consulting & Strategy",
    description: "Strategic guidance for digital transformation initiatives",
    features: [
      "Technology strategy",
      "Digital transformation",
      "Process optimization",
      "Change management",
    ],
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="section-padding pt-20">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4">Our Services</Badge>
            <h1 className="heading-lg mb-6">
              Comprehensive Technology Solutions
            </h1>
            <p className="text-base-regular text-foreground/70">
              From strategy to execution, we provide end-to-end technology services designed to accelerate your business growth and digital transformation.
            </p>
          </div>
        </Container>
      </section>

      <Separator />

      {/* Services Grid */}
      <section className="section-padding">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
                features={service.features}
                delay={index * 0.1}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-muted/30">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="heading-md mb-4">Our Process</h2>
            <p className="text-base-regular text-foreground/70">
              We follow a structured approach to ensure project success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "Understand your business goals and challenges",
              },
              {
                step: "02",
                title: "Planning",
                description: "Create a comprehensive strategy and roadmap",
              },
              {
                step: "03",
                title: "Execution",
                description: "Build and deploy with agile methodology",
              },
              {
                step: "04",
                title: "Support",
                description: "Provide ongoing maintenance and optimization",
              },
            ].map((item, index) => (
              <div key={item.step} className="relative">
                {index < 3 && (
                  <div className="hidden md:block absolute top-12 -right-3 w-6 h-[2px] bg-primary/30" />
                )}
                <div className="p-6 rounded-xl border border-border bg-background">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <span className="font-bold text-primary">{item.step}</span>
                  </div>
                  <h3 className="heading-sm mb-2">{item.title}</h3>
                  <p className="text-small text-foreground/60">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <Container>
          <div className="text-center">
            <h2 className="heading-md mb-6">Ready to Transform Your Business?</h2>
            <p className="text-base-regular text-foreground/70 max-w-2xl mx-auto mb-8">
              Let's discuss which services are right for your organization and create a customized solution plan.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" className="group">
                Schedule Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="ghost">
                View Case Studies
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </main>
  );
}
