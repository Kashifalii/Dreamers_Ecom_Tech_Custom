"use client";

import type { Metadata } from "next";
import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const contactMethods = [
  {
    icon: Mail,
    title: "Email",
    value: "hello@dreamers.tech",
    description: "Send us an email and we'll respond within 24 hours",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+1 (234) 567-890",
    description: "Call us during business hours for immediate support",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Dubai, UAE",
    description: "Visit our office or schedule a video call",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", company: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="section-padding pt-20">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4">Get In Touch</Badge>
            <h1 className="heading-lg mb-6">
              We'd Love to Hear From You
            </h1>
            <p className="text-base-regular text-foreground/70">
              Have a question or ready to get started? Reach out to us and let's discuss how we can help your business thrive.
            </p>
          </div>
        </Container>
      </section>

      <Separator />

      {/* Contact Methods */}
      <section className="section-padding bg-muted/30">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {contactMethods.map((method) => {
              const Icon = method.icon;
              return (
                <div key={method.title} className="p-6 rounded-xl border border-border bg-background text-center hover:border-primary/50 transition-smooth">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 mx-auto">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="heading-sm mb-2">{method.title}</h3>
                  <p className="font-medium text-foreground mb-2">{method.value}</p>
                  <p className="text-small text-foreground/60">{method.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Contact Form */}
      <section className="section-padding">
        <Container>
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="heading-md mb-2">Send us a Message</h2>
              <p className="text-base-regular text-foreground/70">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 p-8 rounded-xl border border-border bg-muted/50">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Full Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="company" className="text-sm font-medium">
                  Company
                </label>
                <Input
                  id="company"
                  name="company"
                  placeholder="Your company name"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about your project or inquiry..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <Button type="submit" size="lg" className="w-full group" disabled={submitted}>
                {submitted ? "Message Sent!" : "Send Message"}
                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>
          </div>
        </Container>
      </section>

      <Footer />
    </main>
  );
}
