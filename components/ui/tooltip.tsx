"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface TooltipProps {
  children: React.ReactNode;
  content: string;
  side?: "top" | "right" | "bottom" | "left";
  delayMs?: number;
}

export function Tooltip({
  children,
  content,
  side = "top",
  delayMs = 200,
}: TooltipProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isFocused, setIsFocused] = React.useState(false);
  const timeoutRef = React.useRef<NodeJS.Timeout>();

  const handleMouseEnter = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(true);
    }, delayMs);
  };

  const handleMouseLeave = () => {
    clearTimeout(timeoutRef.current);
    setIsOpen(false);
  };

  const handleFocus = () => {
    setIsFocused(true);
    setIsOpen(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
    setIsOpen(false);
  };

  const sideClasses = {
    top: "-top-12 left-1/2 -translate-x-1/2",
    bottom: "top-12 left-1/2 -translate-x-1/2",
    left: "top-1/2 -left-12 -translate-y-1/2",
    right: "top-1/2 left-12 -translate-y-1/2",
  };

  return (
    <div
      className="relative inline-block"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      {children}

      <AnimatePresence>
        {(isOpen || isFocused) && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={cn(
              "absolute z-50 px-3 py-2 bg-foreground text-background text-xs rounded-md whitespace-nowrap pointer-events-none",
              sideClasses[side]
            )}
            role="tooltip"
          >
            {content}
            <div
              className={cn(
                "absolute w-2 h-2 bg-foreground rotate-45",
                side === "top" && "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2",
                side === "bottom" && "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2",
                side === "left" && "right-0 top-1/2 -translate-y-1/2 translate-x-1/2",
                side === "right" && "left-0 top-1/2 -translate-y-1/2 -translate-x-1/2"
              )}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
