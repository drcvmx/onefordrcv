import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const {
    toast
  } = useToast();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "¡Gracias por suscribirte!",
        description: "Pronto recibirás tu primera guía angelical."
      });
      setEmail("");
    }
  };
  return <section className="section-padding section-beige">
      <div className="container mx-auto">
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true,
        margin: "-100px"
      }} transition={{
        duration: 0.8
      }} className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-4">
            Recibe tu Guía Espiritual Semanal
          </h2>
          <p className="text-muted-foreground mb-8">
            Mensajes de luz, meditaciones y enseñanzas para tu camino espiritual
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 justify-center">
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Tu correo electrónico" className="flex-1 max-w-md px-6 py-4 rounded-full border border-border bg-card
                       text-foreground placeholder:text-muted-foreground
                       focus:outline-none focus:ring-2 focus:ring-primary/50
                       transition-all duration-300" required />
            <button type="submit" className="btn-hero-primary inline-flex items-center justify-center gap-2">
              <Send size={18} />
              Suscribirme
            </button>
          </form>
        </motion.div>
      </div>
    </section>;
}