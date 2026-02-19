import { AnimatedStats } from "@/components/ui/AnimatedCounter";
import SectionTitle from "@/components/ui/SectionTitle";

const stats = [
  { value: 500, suffix: "+", label: "Clientes Felices" },
  { value: 1200, suffix: "+", label: "Cristales Vendidos" },
  { value: 50, suffix: "+", label: "Terapias al Mes" },
  { value: 15, prefix: "", suffix: "", label: "Años de Experiencia" },
];

export default function StatsSection() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-secondary to-background">
      <div className="container mx-auto px-4">
        <SectionTitle
          eyebrow="Nuestra Comunidad"
          title="Transformando Vidas con Luz"
          centered
        />
        <AnimatedStats stats={stats} className="mt-12" />
      </div>
    </section>
  );
}
