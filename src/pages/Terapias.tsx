import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { X, Clock, MapPin } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/seo/SEO";
import { ServiceSchema } from "@/components/seo/SchemaOrg";
import BookingModal from "@/components/BookingModal";
import { supabase } from "@/integrations/supabase/client";
import { publicStorageUrl } from "@/lib/publicStorageUrl";

interface Therapy {
  id: string;
  name: string;
  description: string;
  full_description: string;
  duration: string;
  modality: string;
  image: string | null;
  price: string;
  package_info?: string | null;
  note?: string | null;
}

function resolveImg(path: string | null | undefined) {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  if (path.startsWith("imagen/")) return publicStorageUrl("imagen", path.replace("imagen/", ""));
  return publicStorageUrl("imagen", path);
}

const HERO_IMAGE = "terapias/terapia-chakras-hero.jpg";

export default function Terapias() {
  const [infoTherapy, setInfoTherapy] = useState<Therapy | null>(null);
  const [bookingTherapy, setBookingTherapy] = useState<Therapy | null>(null);

  const { data: therapies = [] } = useQuery({
    queryKey: ["therapies-public"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("therapies")
        .select("*")
        .eq("published", true)
        .order("sort_order");
      if (error) throw error;
      return (data ?? []) as unknown as Therapy[];
    },
  });

  return (
    <Layout>
      <SEO 
        title="Terapias Cristalinas" 
        description="Sesiones de sanación con cristales, balance de chakras, cama de cristales, sanación angelical y canalización. Terapias presenciales y virtuales." 
        keywords="terapia cristales, sanación energética, balance chakras, cama de cristales, sanación angelical, canalización" 
        url="/terapias" 
      />
      <ServiceSchema 
        name="Terapias Cristalinas ONE" 
        description="Sesiones de sanación con cristales y guía angelical para equilibrar tu energía y despertar espiritual." 
      />
      
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <motion.img 
            src={resolveImg(HERO_IMAGE)}
            alt="Terapias Cristalinas"
            className="w-full h-full object-cover"
            // @ts-ignore – fetchPriority is valid HTML but not yet in React types
            fetchPriority="high"
            decoding="async"
            initial={{ opacity: 0, scale: 1.1 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 1 }} 
          />
          <div className="absolute inset-0 bg-purple-dark/60" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8 }} 
            className="font-serif text-4xl sm:text-5xl lg:text-6xl text-primary-foreground"
          >
            ​Terapias 
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.2 }} 
            className="mt-4 text-lg text-primary-foreground/90"
          >
            Sanación energética personalizada
          </motion.p>
        </div>
      </section>

      {/* Therapies Grid */}
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {therapies.map((therapy, index) => (
              <motion.div 
                key={therapy.id} 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true, margin: "-100px" }} 
                transition={{ duration: 0.6, delay: index * 0.1 }} 
                className="bg-card rounded-2xl overflow-hidden shadow-soft card-hover"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img 
                    src={resolveImg(therapy.image)} 
                    alt={therapy.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="p-6 lg:p-8">
                  <h3 className="font-serif text-2xl text-foreground">
                    {therapy.name}
                  </h3>
                  <p className="text-muted-foreground mt-3 line-clamp-2">
                    {therapy.description}
                  </p>
                  <div className="flex flex-wrap gap-4 mt-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-primary" />
                      {therapy.duration}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-primary" />
                      {therapy.modality}
                    </div>
                  </div>
                  
                  {/* Pricing Section */}
                  <div className="mt-4 pt-4 border-t border-border/50">
                    <p className="text-foreground font-semibold">
                      {therapy.price}
                    </p>
                    {therapy.package_info && (
                      <p className="text-muted-foreground text-sm mt-1">
                        {therapy.package_info}
                      </p>
                    )}
                    {therapy.note && (
                      <p className="text-muted-foreground/80 text-xs mt-2 italic">
                        {therapy.note}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 mt-6">
                    <button 
                      onClick={() => setInfoTherapy(therapy)} 
                      className="flex-1 px-6 py-3 border-2 border-primary text-primary rounded-full font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      Más Información
                    </button>
                    <button 
                      onClick={() => setBookingTherapy(therapy)} 
                      className="flex-1 btn-hero-primary flex items-center justify-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11zM9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm-8 4H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2z"/>
                      </svg>
                      Agendar Cita
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Modal */}
      <AnimatePresence>
        {infoTherapy && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 z-50 flex items-center justify-center p-4" 
            onClick={() => setInfoTherapy(null)}
          >
            <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.95, opacity: 0 }} 
              onClick={(e) => e.stopPropagation()} 
              className="relative bg-card rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <button 
                onClick={() => setInfoTherapy(null)} 
                className="absolute top-4 right-4 p-2 hover:bg-secondary rounded-full transition-colors z-10"
              >
                <X size={24} />
              </button>
              <img 
                src={resolveImg(infoTherapy.image)} 
                alt={infoTherapy.name} 
                className="w-full aspect-video object-cover" 
              />
              <div className="p-8">
                <h2 className="font-serif text-3xl text-foreground">
                  {infoTherapy.name}
                </h2>
                <div className="flex flex-wrap gap-4 mt-4 text-sm">
                  <span className="flex items-center gap-2 bg-secondary px-3 py-1 rounded-full">
                    <Clock size={14} className="text-primary" />
                    {infoTherapy.duration}
                  </span>
                  <span className="flex items-center gap-2 bg-secondary px-3 py-1 rounded-full">
                    <MapPin size={14} className="text-primary" />
                    {infoTherapy.modality}
                  </span>
                </div>
                
                {/* Price in Modal */}
                <div className="mt-6 p-4 bg-secondary/50 rounded-xl">
                  <p className="text-foreground font-semibold text-lg">
                    {infoTherapy.price}
                  </p>
                  {infoTherapy.package_info && (
                    <p className="text-muted-foreground text-sm mt-1">
                      {infoTherapy.package_info}
                    </p>
                  )}
                  {infoTherapy.note && (
                    <p className="text-muted-foreground/80 text-xs mt-2 italic">
                      {infoTherapy.note}
                    </p>
                  )}
                </div>
                
                <p className="text-muted-foreground mt-6 leading-relaxed">
                  {infoTherapy.full_description}
                </p>


                {/* CTA to book */}
                <button 
                  onClick={() => {
                    setInfoTherapy(null);
                    setBookingTherapy(infoTherapy);
                  }} 
                  className="mt-8 btn-hero-primary w-full flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11zM9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm-8 4H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2z"/>
                  </svg>
                  Agendar Cita
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Booking Modal */}
      <BookingModal
        isOpen={!!bookingTherapy}
        onClose={() => setBookingTherapy(null)}
        therapyName={bookingTherapy?.name || ""}
        therapyPrice={bookingTherapy?.price || ""}
      />
    </Layout>
  );
}
