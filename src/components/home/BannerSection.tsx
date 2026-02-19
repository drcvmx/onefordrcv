import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface BannerSectionProps {
  image: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  alignment?: "left" | "right" | "center";
  ctaVariant?: "primary" | "outline";
}

export default function BannerSection({
  image,
  eyebrow,
  title,
  description,
  ctaText,
  ctaLink,
  alignment = "left",
  ctaVariant = "primary",
}: BannerSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Parallax at 0.5x speed
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  const overlayClass =
    alignment === "left"
      ? "banner-overlay-left"
      : alignment === "right"
      ? "banner-overlay-right"
      : "banner-overlay-center";

  const contentAlignment =
    alignment === "left"
      ? "items-start text-left justify-start"
      : alignment === "right"
      ? "items-end text-right justify-end"
      : "items-center text-center justify-center";

  return (
    <section ref={ref} className="banner-section overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div className="absolute inset-0 h-[130%]" style={{ y }}>
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </motion.div>

      {/* Overlay */}
      <div className={overlayClass} />

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: alignment === "left" ? -50 : alignment === "right" ? 50 : 0, y: alignment === "center" ? 30 : 0 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className={`flex flex-col ${contentAlignment} max-w-xl ${
            alignment === "center" ? "mx-auto" : ""
          }`}
        >
          <span className="eyebrow text-gold-light mb-4">{eyebrow}</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary-foreground leading-tight">
            {title}
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/90">{description}</p>
          <Link
            to={ctaLink}
            className={`mt-8 ${
              ctaVariant === "primary"
                ? "bg-card text-primary px-8 py-4 rounded-full font-medium transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
                : "btn-hero-outline"
            }`}
          >
            {ctaText}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
