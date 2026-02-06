import Link from "next/link";
import { Mail, MapPin, Phone, Linkedin, Twitter, Github } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Container } from "@/components/ui/container";

const footerLinks = {
  Company: [
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Blog", href: "/blog" },
  ],
  Resources: [
    { label: "Documentation", href: "#" },
    { label: "Guides", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Support", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "Contact", href: "/contact" },
  ],
};

const socialLinks = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Github, href: "#", label: "GitHub" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground border-t border-border">
      <Container className="section-padding">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-4 text-sm text-secondary-foreground/70 leading-relaxed">
              Transforming businesses through innovative technology solutions
              and strategic partnerships.
            </p>
            <div className="flex gap-3 mt-6">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="p-2 hover:bg-primary/10 rounded-lg transition-smooth"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold mb-4">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-t border-secondary-foreground/10">
          <div className="flex gap-3 items-start">
            <Phone className="w-5 h-5 mt-1 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium">Phone</p>
              <a
                href="tel:+1234567890"
                className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors text-sm"
              >
                +1 (234) 567-890
              </a>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <Mail className="w-5 h-5 mt-1 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium">Email</p>
              <a
                href="mailto:hello@dreamers.tech"
                className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors text-sm"
              >
                hello@dreamers.tech
              </a>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium">Location</p>
              <p className="text-secondary-foreground/70 text-sm">
                Dubai, UAE
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-secondary-foreground/10 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-secondary-foreground/60">
          <p>
            &copy; {currentYear} Dreamers. All rights reserved.
          </p>
          <p>
            Crafted with precision for enterprise excellence
          </p>
        </div>
      </Container>
    </footer>
  );
}
