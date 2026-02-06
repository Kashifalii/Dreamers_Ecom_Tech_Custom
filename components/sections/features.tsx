"use client";

import { motion } from "framer-motion";
import {
  Zap,
  Shield,
  Smartphone,
  Cpu,
  Users,
  TrendingUp,
} from "lucide-react";
import { Container } from "@/components/ui/container";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized performance that exceeds industry standards",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-grade security protocols and compliance",
  },
  {
    icon: Smartphone,
    title: "Fully Responsive",
    description: "Works seamlessly across all devices and screens",
  },
  {
    icon: Cpu,
    title: "Advanced Tech",
    description: "Built with cutting-edge technology stack",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Facilitate teamwork and communication",
  },
  {
    icon: TrendingUp,
    title: "Scalable Growth",
    description: "Grows with your business needs",
  },
];

export function FeaturesSection() {
  return (
    <section className="section-padding bg-muted/30">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="heading-md mb-4">Why Choose Dreamers?</h2>
          <p className="text-base-regular text-foreground/70">
            We provide comprehensive solutions designed to accelerate your
            digital transformation and maximize business value.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group p-6 rounded-xl border border-border bg-background hover:border-primary/50 hover:shadow-lg transition-smooth"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-smooth">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="heading-sm mb-2">{feature.title}</h3>
                <p className="text-small text-foreground/60">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
