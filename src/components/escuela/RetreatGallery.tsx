import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface RetreatGalleryProps {
  images: string[];
  alt: string;
}

export default function RetreatGallery({ images, alt }: RetreatGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-rotate images every 3 seconds
  useEffect(() => {
    if (images.length <= 1) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  if (images.length === 0) return null;

  // Single image - no carousel
  if (images.length === 1) {
    return (
      <img
        src={images[0]}
        alt={alt}
        className="h-full w-full object-cover"
        loading="lazy"
      />
    );
  }

  return (
    <div className="relative h-full w-full">
      {/* Images */}
      {images.map((image, index) => (
        <img
          key={index}
          src={image}
          alt={`${alt} - ${index + 1}`}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
            index === currentIndex ? "opacity-100" : "opacity-0"
          )}
          loading={index === 0 ? "eager" : "lazy"}
        />
      ))}

      {/* Dot indicators */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={(e) => {
              e.stopPropagation();
              setCurrentIndex(index);
            }}
            className={cn(
              "w-2 h-2 rounded-full transition-all duration-300",
              index === currentIndex
                ? "bg-primary-foreground w-4"
                : "bg-primary-foreground/50 hover:bg-primary-foreground/70"
            )}
            aria-label={`Ver imagen ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
