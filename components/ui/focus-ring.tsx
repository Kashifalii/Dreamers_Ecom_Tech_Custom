import { cn } from "@/lib/utils";

interface FocusRingProps {
  children: React.ReactNode;
  className?: string;
}

export function FocusRing({ children, className }: FocusRingProps) {
  return (
    <div
      className={cn(
        "outline-none focus-visible:outline-2 outline-offset-2 outline-primary",
        className
      )}
      tabIndex={0}
    >
      {children}
    </div>
  );
}
