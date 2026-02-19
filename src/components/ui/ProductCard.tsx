import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import OptimizedImage from "@/components/ui/OptimizedImage";

interface ProductCardProps {
  name: string;
  price?: string;
  image: string;
  badge?: string;
  subtitle?: string;
  ctaText?: string;
  onClick?: () => void;
  index?: number;
  variant?: "product" | "collection";
}

export default function ProductCard({
  name,
  price,
  image,
  badge,
  subtitle,
  ctaText = "Explorar",
  onClick,
  index = 0,
  variant = "product",
}: ProductCardProps) {
  const badgeColors: Record<string, string> = {
    Bestseller: "bg-primary/10 text-primary border-primary/20",
    Nuevo: "bg-accent/10 text-accent border-accent/30",
    Favorito: "bg-purple-light/20 text-purple-dark border-purple-light/30",
    default: "bg-muted text-muted-foreground border-border",
  };

  const getBadgeStyle = (badgeText: string) => {
    return badgeColors[badgeText] || badgeColors.default;
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.7, 
        delay: index * 0.08,
        ease: [0.25, 0.1, 0.25, 1]
      }}
      onClick={onClick}
      className="group relative cursor-pointer"
    >
      {/* Card Container - Floating Effect */}
      <div className="relative bg-card rounded-3xl overflow-hidden
                      shadow-[0_4px_20px_-4px_rgba(0,0,0,0.08)]
                      hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)]
                      transition-all duration-700 ease-out
                      hover:-translate-y-3">
        
        {/* Image Container */}
        <div className={`relative overflow-hidden ${
          variant === "collection" ? "aspect-[3/4]" : "aspect-[4/5]"
        }`}>
          {/* Main Image with Zoom Effect */}
          <div className="w-full h-full transition-transform duration-800 ease-out group-hover:scale-108">
            <OptimizedImage
              src={image}
              alt={name}
              aspectRatio={variant === "collection" ? "aspect-[3/4]" : "aspect-[4/5]"}
              className="group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          
          {/* Gradient Overlay on Hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/10 to-transparent
                          opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Badge - Minimalist Pill */}
          {badge && (
            <div className={`absolute top-4 left-4 px-3 py-1.5 rounded-full text-[11px] font-medium
                            tracking-wide uppercase border backdrop-blur-sm
                            ${getBadgeStyle(badge)}`}>
              {badge}
            </div>
          )}
          
          {/* CTA - Desktop: Appears on Hover */}
          <div className="absolute inset-x-0 bottom-0 p-5
                          translate-y-full group-hover:translate-y-0
                          transition-transform duration-500 ease-out
                          hidden sm:block">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3.5 px-6 rounded-2xl
                        bg-card/95 backdrop-blur-md text-foreground
                        font-medium text-sm tracking-wide
                        flex items-center justify-center gap-2
                        shadow-lg border border-border/50
                        hover:bg-primary hover:text-primary-foreground
                        transition-colors duration-300"
            >
              <span>{ctaText}</span>
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </motion.button>
          </div>
        </div>
        
        {/* Content Area */}
        <div className="p-5 sm:p-6 space-y-2">
          {/* Product Name */}
          <h3 className="font-serif text-lg sm:text-xl text-foreground leading-snug
                        group-hover:text-primary transition-colors duration-300">
            {name}
          </h3>
          
          {/* Price or Subtitle */}
          {price ? (
            <p className="text-xl font-medium text-primary tracking-tight">
              {price}
            </p>
          ) : subtitle ? (
            <p className="text-sm text-muted-foreground">
              {subtitle}
            </p>
          ) : null}
          
          {/* Mobile CTA - Always Visible */}
          <div className="pt-3 sm:hidden">
            <button className="w-full py-3 rounded-xl
                              bg-secondary text-secondary-foreground
                              font-medium text-sm
                              flex items-center justify-center gap-2
                              active:bg-primary active:text-primary-foreground
                              transition-colors duration-200">
              <span>{ctaText}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
