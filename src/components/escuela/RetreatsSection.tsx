import { motion } from "framer-motion";
import { Compass, Leaf, Pyramid, Sun, Waves, CheckCircle2 } from "lucide-react";

import SectionTitle from "@/components/ui/SectionTitle";
import RetreatGallery from "./RetreatGallery";
import { useRetreats } from "@/hooks/useRetreats";

const ICON_MAP: Record<string, React.ReactNode> = {
  pyramid: <Pyramid className="h-5 w-5 text-primary" />,
  leaf: <Leaf className="h-5 w-5 text-primary" />,
  sun: <Sun className="h-5 w-5 text-primary" />,
  compass: <Compass className="h-5 w-5 text-primary" />,
  waves: <Waves className="h-5 w-5 text-primary" />,
};

export default function RetreatsSection() {
  const { data: retreats = [] } = useRetreats();

  return (
    <section className="section-padding">
      <div className="container mx-auto">
        <SectionTitle
          title="Retiros"
          subtitle="Viajes iniciáticos para recordar quién eres"
        />

        <div className="max-w-3xl mx-auto text-center mt-6">
          <p className="text-muted-foreground leading-relaxed">
            Estos no son viajes turísticos. Son experiencias de transformación espiritual en lugares sagrados del planeta.
            En ONE Somos UNO creamos retiros conscientes en territorios de alta frecuencia energética para acompañarte en
            procesos reales de despertar, sanación, integración y expansión de conciencia.
          </p>
          <p className="text-muted-foreground leading-relaxed mt-3">
            Cada retiro es guiado con presencia, intención y cuidado. El viaje externo es solo el reflejo de un profundo
            viaje interior.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-12">
          {retreats.map((retreat, index) => (
            <motion.article
              key={retreat.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                  <RetreatGallery
                    images={retreat.images}
                    alt={`Retiro ${retreat.title}`}
                  />
                </div>
                
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-background/70 backdrop-blur-sm px-3 py-1 text-sm text-foreground border border-border/50">
                  {ICON_MAP[retreat.iconName] || ICON_MAP.compass}
                  <span className="font-medium">Retiro</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-serif text-2xl text-foreground">{retreat.title}</h3>
                <p className="text-primary font-medium mt-1">{retreat.subtitle}</p>

                <p className="text-muted-foreground mt-4 text-sm leading-relaxed">
                  {retreat.description}
                </p>

                <div className="mt-5">
                  <p className="text-sm font-medium text-foreground">Este retiro es para ti si sientes el llamado a:</p>
                  <ul className="mt-3 space-y-2">
                    {retreat.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-primary mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
