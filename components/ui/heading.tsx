import { cn } from "@/lib/utils";

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  children: React.ReactNode;
}

export function Heading({
  level = 1,
  className,
  children,
  ...props
}: HeadingProps) {
  const Component = (`h${level}` as const) as any;

  const styles = {
    1: "heading-lg",
    2: "heading-md",
    3: "heading-sm",
    4: "text-lg font-semibold",
    5: "text-base font-semibold",
    6: "text-sm font-semibold",
  };

  return (
    <Component className={cn(styles[level], className)} {...props}>
      {children}
    </Component>
  );
}
