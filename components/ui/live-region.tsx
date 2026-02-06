interface LiveRegionProps {
  children: React.ReactNode;
  polite?: boolean;
  atomic?: boolean;
}

export function LiveRegion({
  children,
  polite = true,
  atomic = true,
}: LiveRegionProps) {
  return (
    <div
      role="status"
      aria-live={polite ? "polite" : "assertive"}
      aria-atomic={atomic}
      className="sr-only"
    >
      {children}
    </div>
  );
}
