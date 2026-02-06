"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Linkedin, Twitter, Github } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

interface TeamMemberCardProps {
  name: string;
  role: string;
  image: string;
  socials?: {
    linkedin?: string;
    twitter?: string;
    github?: string;
  };
  delay?: number;
}

export function TeamMemberCard({
  name,
  role,
  image,
  socials,
  delay = 0,
}: TeamMemberCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
    >
      <Card className="text-center overflow-hidden group">
        <div className="relative w-full h-48 overflow-hidden bg-muted">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover object-center group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        <CardHeader>
          <CardTitle>{name}</CardTitle>
          <CardDescription>{role}</CardDescription>
        </CardHeader>

        {socials && (
          <div className="flex justify-center gap-3 pb-4">
            {socials.linkedin && (
              <a
                href={socials.linkedin}
                className="p-2 hover:bg-primary/10 rounded-lg transition-smooth"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-foreground/60 hover:text-primary" />
              </a>
            )}
            {socials.twitter && (
              <a
                href={socials.twitter}
                className="p-2 hover:bg-primary/10 rounded-lg transition-smooth"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-foreground/60 hover:text-primary" />
              </a>
            )}
            {socials.github && (
              <a
                href={socials.github}
                className="p-2 hover:bg-primary/10 rounded-lg transition-smooth"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5 text-foreground/60 hover:text-primary" />
              </a>
            )}
          </div>
        )}
      </Card>
    </motion.div>
  );
}
