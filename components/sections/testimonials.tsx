"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star } from "lucide-react";
import { Container } from "@/components/ui/container";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechVentures",
    image: "/api/placeholder/60/60",
    content:
      "Working with Dreamers transformed our business. Their innovative approach and technical expertise helped us achieve our digital transformation goals.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "CTO, InnovateCorp",
    image: "/api/placeholder/60/60",
    content:
      "The team at Dreamers is exceptional. They understood our requirements perfectly and delivered a solution that exceeded our expectations.",
    rating: 5,
  },
  {
    name: "Emma Davis",
    role: "Founder, DigitalFirst",
    image: "/api/placeholder/60/60",
    content:
      "Outstanding service and support. Dreamers has been an invaluable partner in our growth journey. Highly recommended!",
    rating: 5,
  },
];

export function TestimonialsSection() {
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
          <h2 className="heading-md mb-4">What Our Clients Say</h2>
          <p className="text-base-regular text-foreground/70">
            Join hundreds of satisfied clients who have partnered with Dreamers
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-6 rounded-xl border border-border bg-background hover:border-primary/50 transition-smooth"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-accent text-accent"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-small text-foreground/70 mb-6 line-clamp-4">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-border">
                <div className="relative w-10 h-10 rounded-full overflow-hidden bg-muted">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-foreground/60">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
