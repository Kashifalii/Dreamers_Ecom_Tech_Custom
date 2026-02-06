"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/animated-counter";

interface StatsCardProps {
  icon?: LucideIcon;
  value: number;
  label: string;
  suffix?: string;
  delay?: number;
}

export function StatsCard({
  icon: Icon,
  value,
  label,
  suffix = "",
  delay = 0,
}: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="p-6 rounded-xl border border-border bg-background hover:border-primary/50 transition-smooth text-center"
    >
      {Icon && (
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 mx-auto">
          <Icon className="w-6 h-6 text-primary" />
        </div>
      )}
      <p className="text-3xl font-bold text-primary mb-2">
        <AnimatedCounter to={value} suffix={suffix} delay={delay} />
      </p>
      <p className="text-sm text-foreground/60">{label}</p>
    </motion.div>
  );
}
