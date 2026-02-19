import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/seo/SEO";
import RetreatsSection from "@/components/escuela/RetreatsSection";
const heroImage = "https://lh3.googleusercontent.com/d/17qIMrkXEkWKueBjgGQchUSD_yR0JSdd4";

export default function Retiros() {
  return (
    <Layout>
      <SEO
        title="Retiros Espirituales | ONE Somos Uno"
        description="Viajes iniciáticos a lugares sagrados: Egipto, Glastonbury, Chichén Itzá, Sedona. Experiencias de transformación espiritual para recordar quién eres."
        keywords="retiro espiritual, viaje sagrado, egipto místico, glastonbury, chichen itza, sedona, transformación espiritual, sanación energética"
        url="/retiros"
      />

      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Retiros Espirituales ONE Somos Uno"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-purple-dark/60" />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl text-primary-foreground"
          >
            Retiros Espirituales
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-4 text-lg sm:text-xl text-primary-foreground/90 max-w-2xl mx-auto"
          >
            Viajes iniciáticos para recordar quién eres
          </motion.p>
        </div>
      </section>

      {/* Contenido principal */}
      <RetreatsSection />

      {/* Para quién */}
      <section className="section-padding bg-muted/40">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl text-foreground"
          >
            ✨ ¿Para quién son los Retiros ONE?
          </motion.h2>

          <ul className="mt-10 space-y-5 text-left inline-block">
            {[
              "Para quienes sienten un llamado espiritual auténtico",
              "Para quienes buscan experiencias profundas, no turismo espiritual",
              "Para quienes desean transformación real y sostenida",
              "Para quienes están listos para comprometerse con su camino interior",
            ].map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-3 text-lg text-muted-foreground"
              >
                <CheckCircle2 className="h-5 w-5 text-primary mt-1 shrink-0" />
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    </Layout>
  );
}
