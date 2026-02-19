import { motion } from "framer-motion";
import SectionTitle from "../ui/SectionTitle";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import testimonialMaria from "@/assets/testimonial-maria.jpg";
import testimonialCarlos from "@/assets/testimonial-carlos.jpg";
import testimonialAna from "@/assets/testimonial-ana.jpg";

const testimonials = [
  {
    id: 1,
    quote:
      "Las terapias con cristales transformaron mi perspectiva de vida. La energía que sentí fue increíble y los cambios han sido profundos.",
    name: "María González",
    result: "Sanación emocional profunda",
    image: testimonialMaria,
  },
  {
    id: 2,
    quote:
      "La Escuela ONE me dio herramientas que uso todos los días. Claudia y Jorge son guías excepcionales con un don especial.",
    name: "Carlos Mendoza",
    result: "Certificación en Cristaloterapia",
    image: testimonialCarlos,
  },
  {
    id: 3,
    quote:
      "Los cristales de ONE son auténticos y de una calidad superior. Cada pieza tiene una energía única que puedes sentir al instante.",
    name: "Ana Ramírez",
    result: "Terapeuta en Cristaloterapia",
    image: testimonialAna,
  },
];

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="testimonial-card h-full"
    >
      <div className="flex items-center gap-4 mb-6">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="w-16 h-16 rounded-full object-cover"
          loading="lazy"
        />
        <div>
          <p className="font-medium text-primary-foreground">
            {testimonial.name}
          </p>
          <p className="text-sm text-gold-light">{testimonial.result}</p>
        </div>
      </div>
      <blockquote className="text-primary-foreground/90 italic leading-relaxed">
        "{testimonial.quote}"
      </blockquote>
    </motion.div>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="section-padding section-purple-dark">
      <div className="container mx-auto">
        <SectionTitle
          title="Historias de Transformación"
          light
        />

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <Carousel className="w-full" opts={{ loop: true }}>
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={testimonial.id}>
                  <TestimonialCard testimonial={testimonial} index={0} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-4 mt-6">
              <CarouselPrevious className="relative left-0 translate-y-0 bg-white/10 border-white/20 text-white hover:bg-white/20" />
              <CarouselNext className="relative right-0 translate-y-0 bg-white/10 border-white/20 text-white hover:bg-white/20" />
            </div>
          </Carousel>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}