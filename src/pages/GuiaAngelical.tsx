import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/seo/SEO";
import OptimizedImage from "@/components/ui/OptimizedImage";
import angelicFeather from "@/assets/angelic-feather.jpg";
import { guides } from "@/data/guides";

export default function GuiaAngelical() {
  return (
    <Layout>
      <SEO
        title="Guía Angelical · Mensajes de Luz"
        description="Mensajes canalizados de los arcángeles, guías prácticas de meditación y conexión espiritual. Recibe luz para tu camino."
        keywords="guía angelical, mensajes arcángeles, meditación espiritual, llama violeta, ángel guardián"
        url="/guia-angelical"
      />
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[350px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src={angelicFeather}
            alt="Guía Angelical"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/30 to-purple-dark/50" />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl text-primary-foreground"
          >
            Mensajes de Luz
          </motion.h1>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {guides.map((guide, index) => (
              <motion.article
                key={guide.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card rounded-2xl overflow-hidden shadow-soft card-hover group"
              >
                <div className="overflow-hidden">
                  <OptimizedImage
                    src={guide.image}
                    alt={guide.title}
                    aspectRatio="aspect-[3/2]"
                    className="transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <span className="text-sm text-accent">{guide.date}</span>
                  <h3 className="font-serif text-xl text-foreground mt-2">
                    {guide.title}
                  </h3>
                  <p className="text-muted-foreground mt-3 line-clamp-2">
                    {guide.excerpt}
                  </p>
                  <Link
                    to={`/guia-angelical/${guide.slug}`}
                    className="inline-flex items-center gap-2 text-primary font-medium mt-4 hover:gap-3 transition-all duration-300"
                  >
                    Leer más
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 flex justify-center">
            <a
              href="https://onesomosuno.com/guia-angelical/"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:shadow-primary/30 hover:gap-3"
            >
              Ver todas
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
