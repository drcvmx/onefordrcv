import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import SectionTitle from "../ui/SectionTitle";
import { useCollections, badgeStyles, type Collection } from "@/hooks/useProducts";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

// Collection Card Component
function CollectionCard({ 
  collection, 
  index,
  onClick 
}: { 
  collection: Collection; 
  index: number;
  onClick: () => void;
}) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });
  
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const cardScale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.95, 1, 1, 0.98]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.6, 1, 1, 0.8]);

  return (
    <motion.article
      ref={cardRef}
      style={{ scale: cardScale, opacity: cardOpacity }}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.12,
        ease: [0.25, 0.1, 0.25, 1]
      }}
      className="group relative cursor-pointer"
      onClick={onClick}
    >
      {/* Floating Card */}
      <div className="relative bg-card rounded-[2rem] overflow-hidden
                      shadow-[0_4px_24px_-6px_rgba(0,0,0,0.06)]
                      hover:shadow-[0_28px_60px_-15px_rgba(0,0,0,0.18)]
                      transition-all duration-700 ease-out
                      hover:-translate-y-5">
        
        {/* Image with Parallax */}
        <div className="relative aspect-[3/4] overflow-hidden">
          <motion.img
            src={collection.image}
            alt={collection.name}
            style={{ y: imageY }}
            className="w-full h-[115%] object-cover transition-transform duration-[1000ms] ease-out
                       group-hover:scale-110"
            loading="lazy"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t 
                          from-foreground/60 via-foreground/5 to-transparent
                          opacity-0 group-hover:opacity-100 
                          transition-opacity duration-600" />
          
          {/* Badge */}
          {collection.badge && (
            <span className={`absolute top-5 left-5 px-3.5 py-1.5 rounded-full 
                             text-[10px] sm:text-[11px] font-semibold tracking-widest uppercase 
                             border backdrop-blur-sm
                             ${badgeStyles[collection.badge] || badgeStyles.Nuevo}`}>
              {collection.badge}
            </span>
          )}
          
          {/* CTA - Desktop */}
          <div className="absolute inset-x-5 bottom-5
                          translate-y-[130%] group-hover:translate-y-0
                          transition-transform duration-500 ease-out
                          hidden md:block">
            <button className="w-full py-4 rounded-2xl
                              bg-card/90 backdrop-blur-lg text-foreground
                              font-medium text-sm tracking-wide
                              flex items-center justify-center gap-2.5
                              shadow-xl border border-white/20
                              hover:bg-primary hover:text-primary-foreground
                              transition-colors duration-300">
              <span>Explorar Colección</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-5 sm:p-6">
          <h3 className="font-serif text-lg sm:text-xl text-foreground leading-tight
                        group-hover:text-primary transition-colors duration-400">
            {collection.name}
          </h3>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {collection.count} piezas únicas
          </p>
          
          {/* Mobile CTA */}
          <button className="mt-4 w-full py-3 rounded-xl
                            bg-secondary text-secondary-foreground
                            font-medium text-sm
                            flex items-center justify-center gap-2
                            active:scale-[0.98] active:bg-primary active:text-primary-foreground
                            transition-all duration-200
                            md:hidden">
            <span>Explorar</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

// Mobile Carousel Card (simplified for carousel)
function MobileCollectionCard({ 
  collection,
  onClick 
}: { 
  collection: Collection;
  onClick: () => void;
}) {
  return (
    <article
      className="group relative cursor-pointer"
      onClick={onClick}
    >
      <div className="relative bg-card rounded-2xl overflow-hidden
                      shadow-[0_4px_24px_-6px_rgba(0,0,0,0.08)]
                      transition-all duration-500">
        
        <div className="relative aspect-[3/4] overflow-hidden">
          <img
            src={collection.image}
            alt={collection.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          
          {collection.badge && (
            <span className={`absolute top-4 left-4 px-3 py-1.5 rounded-full 
                             text-[10px] font-semibold tracking-widest uppercase 
                             border backdrop-blur-sm
                             ${badgeStyles[collection.badge] || badgeStyles.Nuevo}`}>
              {collection.badge}
            </span>
          )}
        </div>
        
        <div className="p-5">
          <h3 className="font-serif text-lg text-foreground leading-tight">
            {collection.name}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {collection.count} piezas únicas
          </p>
          
          <button className="mt-4 w-full py-3 rounded-xl
                            bg-primary text-primary-foreground
                            font-medium text-sm
                            flex items-center justify-center gap-2
                            active:scale-[0.98]
                            transition-all duration-200">
            <span>Explorar Colección</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function CollectionsShowcase() {
  const navigate = useNavigate();
  const { data: collections = [] } = useCollections();

  const handleCollectionClick = () => {
    navigate("/tienda");
  };

  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto">
        <SectionTitle title="Más Queridos por Nuestra Comunidad" />

        {/* Mobile Carousel */}
        <div className="block md:hidden">
          <Carousel
            opts={{
              align: "center",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {collections.map((collection) => (
                <CarouselItem key={collection.id} className="pl-4 basis-[85%]">
                  <MobileCollectionCard 
                    collection={collection} 
                    onClick={handleCollectionClick}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2 bg-card/90 backdrop-blur-sm border-border/50 shadow-lg" />
            <CarouselNext className="right-2 bg-card/90 backdrop-blur-sm border-border/50 shadow-lg" />
          </Carousel>
        </div>

        {/* Tablet/Desktop Grid - 4 columns */}
        <div className="hidden md:grid md:grid-cols-4 gap-5 lg:gap-7">
          {collections.map((collection, index) => (
            <CollectionCard
              key={collection.id}
              collection={collection}
              index={index}
              onClick={handleCollectionClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
