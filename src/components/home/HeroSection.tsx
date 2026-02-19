import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";

// Desktop carousel images (high quality)
import heroCarousel1 from "@/assets/hero-carousel-1.jpg";
import heroCarousel4 from "@/assets/hero-carousel-4.jpg";
import heroCarousel10 from "@/assets/hero-carousel-10.jpg";
import heroCarousel9 from "@/assets/hero-carousel-9.jpg";
import heroCarousel11 from "@/assets/hero-carousel-11.jpg";

// Mobile carousel images
import heroMobile1 from "@/assets/hero-mobile-1.jpg";
import heroMobile2 from "@/assets/hero-mobile-2.jpg";
import heroMobile3 from "@/assets/hero-mobile-3.jpg";

const heroImagesDesktop = [
  heroCarousel1,
  heroCarousel4,
  heroCarousel10,
  heroCarousel9,
  heroCarousel11,
];

const heroImagesMobile = [
  heroMobile1,
  heroMobile2,
  heroMobile3,
];

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [currentIndexDesktop, setCurrentIndexDesktop] = useState(0);
  const [currentIndexMobile, setCurrentIndexMobile] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Auto-rotate carousels every 4 seconds
  useEffect(() => {
    const intervalDesktop = setInterval(() => {
      setCurrentIndexDesktop((prev) => (prev + 1) % heroImagesDesktop.length);
    }, 4000);
    
    const intervalMobile = setInterval(() => {
      setCurrentIndexMobile((prev) => (prev + 1) % heroImagesMobile.length);
    }, 4000);
    
    return () => {
      clearInterval(intervalDesktop);
      clearInterval(intervalMobile);
    };
  }, []);

  return (
    <section 
      ref={ref} 
      className="relative flex items-end justify-center overflow-hidden min-h-screen pb-24 md:pb-32"
    >
      {/* Background carousel with parallax */}
      <motion.div 
        style={{ y }} 
        className="absolute inset-0 z-0"
      >
        {/* Mobile carousel */}
        <div className="md:hidden absolute inset-0">
          {heroImagesMobile.map((src, index) => (
            <motion.img
              key={`mobile-${index}`}
              src={src}
              alt={`ONE Somos Uno - Imagen móvil ${index + 1}`}
              className="absolute inset-0 w-full h-full object-cover"
              initial={false}
              animate={{ 
                opacity: index === currentIndexMobile ? 1 : 0,
              }}
              transition={{ 
                duration: 1.2, 
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
        
        {/* Desktop carousel */}
        <div className="hidden md:block absolute inset-0">
          {heroImagesDesktop.map((src, index) => (
            <motion.img
              key={`desktop-${index}`}
              src={src}
              alt={`ONE Somos Uno - Imagen ${index + 1}`}
              className="absolute inset-0 w-full h-full object-cover object-top"
              initial={false}
              animate={{ 
                opacity: index === currentIndexDesktop ? 1 : 0,
              }}
              transition={{ 
                duration: 1.2, 
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Mobile carousel indicators */}
      <div className="md:hidden flex absolute bottom-8 left-1/2 -translate-x-1/2 z-30 gap-2">
        {heroImagesMobile.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndexMobile(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndexMobile 
                ? 'bg-white w-8' 
                : 'bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Ir a imagen ${index + 1}`}
          />
        ))}
      </div>

      {/* Desktop carousel indicators */}
      <div className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-30 gap-2">
        {heroImagesDesktop.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndexDesktop(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndexDesktop 
                ? 'bg-white w-8' 
                : 'bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Ir a imagen ${index + 1}`}
          />
        ))}
      </div>

      {/* Subtle overlay for text readability */}
      <div className="absolute inset-0 z-10 bg-black/25" />

      {/* Main Content - Minimalist */}
      <motion.div
        style={{ opacity }}
        className="relative z-20 text-center px-6 max-w-4xl mx-auto"
      >
        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[1.15] tracking-tight font-light"
        >
          Reconecta con tu{" "}
          <span className="italic text-white/90">Esencia Divina</span>
        </motion.h1>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 md:mt-16 flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link 
            to="/tienda" 
            className="w-full sm:w-auto px-10 py-4 rounded-full font-medium text-base
              bg-primary text-primary-foreground
              transition-all duration-300 hover:bg-primary/90 hover:scale-105"
          >
            Explora la Tienda
          </Link>
          
          <Link 
            to="/escuela" 
            className="w-full sm:w-auto px-10 py-4 rounded-full font-medium text-base
              text-white bg-white/10 backdrop-blur-sm border border-white/30
              transition-all duration-300 hover:bg-white/20 hover:scale-105"
          >
            Conoce nuestros cursos
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
