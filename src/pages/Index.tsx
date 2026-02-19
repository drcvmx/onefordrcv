import Layout from "@/components/layout/Layout";
import SEO from "@/components/seo/SEO";
import { OrganizationSchema, WebsiteSchema } from "@/components/seo/SchemaOrg";
import HeroSection from "@/components/home/HeroSection";
import PillarsSection from "@/components/home/PillarsSection";
import StatsSection from "@/components/home/StatsSection";
import BannerSection from "@/components/home/BannerSection";
import CollectionsShowcase from "@/components/home/CollectionsShowcase";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import NewsletterSection from "@/components/home/NewsletterSection";
import crystalCollection from "@/assets/crystal-collection.jpg";
import meditationSpace from "@/assets/meditation-space.jpg";
import groupMeditation from "@/assets/group-meditation.jpg";

export default function Index() {
  return (
    <Layout>
      <SEO
        title="Cristaloterapia, Joyería Sagrada y Formación Espiritual"
        description="Herramientas sagradas para tu despertar espiritual. Cuarzos de Grado A, terapias certificadas y formación con guía angelical. Tienda holística mexicana premium."
        keywords="cristaloterapia, cuarzos, cristales, sanación energética, terapias holísticas, joyería sagrada, meditación, espiritualidad, México"
        url="/"
      />
      <OrganizationSchema />
      <WebsiteSchema />
      <HeroSection />
      <PillarsSection />
      <StatsSection />
      
      <BannerSection
        image={crystalCollection}
        eyebrow="Nueva Colección"
        title="Cuarzos & Cristales Grado A & Más"
        description="Seleccionados por su energía y autenticidad"
        ctaText="Ver Colecciones"
        ctaLink="/tienda"
        alignment="left"
      />
      
      <BannerSection
        image={meditationSpace}
        eyebrow="Formación Certificada"
        title="Academia Cristalina"
        description="Clases, retiros y mentoría espiritual"
        ctaText="Conoce la Escuela"
        ctaLink="/escuela"
        alignment="right"
        ctaVariant="primary"
      />
      
      <BannerSection
        image={groupMeditation}
        eyebrow="Únete a la Comunidad"
        title="Contenido Exclusivo en YouTube"
        description="Mensajes angelicales, meditaciones y enseñanzas"
        ctaText="Ir al Canal"
        ctaLink="/comunidad"
        alignment="center"
        ctaVariant="outline"
      />
      
      <CollectionsShowcase />
      <TestimonialsSection />
      <NewsletterSection />
    </Layout>
  );
}
