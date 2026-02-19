import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, Heart, BookOpen, ArrowRight } from "lucide-react";
import { StaggerGrid, staggerItemVariants } from "@/components/ui/ParallaxEffects";

const pillars = [
  {
    icon: Sparkles,
    title: "Tienda Holística",
    description:
      "Cuarzos, cristales y herramientas sagradas seleccionadas por su energía y autenticidad.",
    link: "/tienda",
  },
  {
    icon: Heart,
    title: "Terapias Energéticas",
    description:
      "Sesiones personalizadas de sanación energética con cristales y guía angelical.",
    link: "/terapias",
  },
  {
    icon: BookOpen,
    title: "Escuela ONE",
    description:
      "Formación certificada en cristaloterapia, meditación y desarrollo espiritual.",
    link: "/escuela",
  },
];

export default function PillarsSection() {
  return (
    <section className="section-padding section-beige">
      <div className="container mx-auto">
        <StaggerGrid 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
          staggerDelay={0.1}
        >
          {pillars.map((pillar, index) => (
            <motion.div
              key={index}
              variants={staggerItemVariants}
              className="text-center group"
            >
              <div className="mb-6 inline-flex items-center justify-center w-20 h-20 rounded-full bg-card shadow-soft group-hover:shadow-elegant transition-shadow duration-500">
                <pillar.icon className="w-10 h-10 text-primary" />
              </div>
              <h3 className="font-serif text-2xl lg:text-3xl text-foreground mb-4">
                {pillar.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {pillar.description}
              </p>
              <Link
                to={pillar.link}
                className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all duration-300"
              >
                Descubre más
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
