import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  aspectRatio?: "square" | "video" | "wide" | "portrait" | string;
  sizes?: string;
  priority?: boolean;
  onLoad?: () => void;
}

// Generate srcset for different resolutions
function generateSrcSet(src: string, widths: number[] = [400, 600, 800, 1200, 1600]): string {
  // For Unsplash images, we can use their API parameters
  if (src.includes("unsplash.com")) {
    return widths
      .map((w) => {
        const url = new URL(src);
        url.searchParams.set("w", w.toString());
        url.searchParams.set("q", "80");
        url.searchParams.set("fm", "webp");
        return `${url.toString()} ${w}w`;
      })
      .join(", ");
  }
  
  // For other images, return original
  return "";
}

// Generate low-res placeholder URL
function generatePlaceholder(src: string): string {
  if (src.includes("unsplash.com")) {
    const url = new URL(src);
    url.searchParams.set("w", "20");
    url.searchParams.set("q", "10");
    url.searchParams.set("blur", "10");
    return url.toString();
  }
  return src;
}

// Generate WebP URL
function generateWebPUrl(src: string): string {
  if (src.includes("unsplash.com")) {
    const url = new URL(src);
    url.searchParams.set("fm", "webp");
    return url.toString();
  }
  return src;
}

const aspectRatioClasses: Record<string, string> = {
  square: "aspect-square",
  video: "aspect-video",
  wide: "aspect-[21/9]",
  portrait: "aspect-[3/4]",
};

export default function OptimizedImage({
  src,
  alt,
  className,
  containerClassName,
  aspectRatio = "video",
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  priority = false,
  onLoad,
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(priority);
  const [showPlaceholder, setShowPlaceholder] = useState(true);
  const imgRef = useRef<HTMLDivElement>(null);

  const placeholderSrc = generatePlaceholder(src);
  const webpSrc = generateWebPUrl(src);
  const srcSet = generateSrcSet(src);

  // IntersectionObserver for lazy loading
  useEffect(() => {
    if (priority || isInView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        });
      },
      {
        rootMargin: "200px 0px", // Start loading 200px before entering viewport
        threshold: 0,
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [priority, isInView]);

  const handleLoad = () => {
    setIsLoaded(true);
    // Delay hiding placeholder for smooth transition
    setTimeout(() => setShowPlaceholder(false), 300);
    onLoad?.();
  };

  const aspectClass = aspectRatioClasses[aspectRatio] || aspectRatio;

  return (
    <div
      ref={imgRef}
      className={cn(
        "relative overflow-hidden bg-muted",
        aspectClass,
        containerClassName
      )}
    >
      {/* Skeleton loader */}
      {!isLoaded && (
        <Skeleton className="absolute inset-0 w-full h-full" />
      )}

      {/* Blur-up placeholder */}
      {showPlaceholder && isInView && (
        <img
          src={placeholderSrc}
          alt=""
          aria-hidden="true"
          className={cn(
            "absolute inset-0 w-full h-full object-cover scale-110 blur-lg",
            "transition-opacity duration-500",
            isLoaded ? "opacity-0" : "opacity-100"
          )}
        />
      )}

      {/* Main image with picture element for format fallback */}
      {isInView && (
        <picture>
          {/* WebP source */}
          {srcSet && (
            <source
              type="image/webp"
              srcSet={srcSet}
              sizes={sizes}
            />
          )}
          
          {/* Fallback to original format */}
          <img
            src={webpSrc}
            srcSet={srcSet || undefined}
            sizes={srcSet ? sizes : undefined}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            onLoad={handleLoad}
            className={cn(
              "absolute inset-0 w-full h-full object-cover",
              "transition-opacity duration-500",
              isLoaded ? "opacity-100" : "opacity-0",
              className
            )}
          />
        </picture>
      )}
    </div>
  );
}
