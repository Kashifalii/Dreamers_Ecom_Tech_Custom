import Image, { ImageProps } from "next/image";
import { cn } from "@/lib/utils";

interface OptimizedImageProps extends Omit<ImageProps, "placeholder"> {
  containerClassName?: string;
  showPlaceholder?: boolean;
}

export function OptimizedImage({
  containerClassName,
  className,
  showPlaceholder = true,
  ...props
}: OptimizedImageProps) {
  return (
    <div className={cn("relative w-full h-full overflow-hidden", containerClassName)}>
      <Image
        {...props}
        className={cn("w-full h-full object-cover", className)}
        placeholder={showPlaceholder ? "blur" : "empty"}
        loading="lazy"
        quality={75}
      />
    </div>
  );
}
