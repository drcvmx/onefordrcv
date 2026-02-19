import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail } from "lucide-react";
import logoOne from "@/assets/logo-one.png";

const navLinks = [
  { name: "Inicio", path: "/" },
  { name: "Tienda", path: "/tienda" },
  { name: "Terapias", path: "/terapias" },
  { name: "Guía Angelical", path: "/guia-angelical" },
  { name: "Escuela", path: "/escuela" },
  { name: "Retiros", path: "/retiros" },
  { name: "Comunidad", path: "/comunidad" },
];

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/onesomosunomx/", label: "Facebook" },
  { icon: Instagram, href: "https://www.instagram.com/onesomosunomx/", label: "Instagram" },
  { icon: Youtube, href: "https://www.youtube.com/channel/UCKVeAzZchfLfREyiOncSqwQ", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-purple-dark text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand Column */}
          <div className="text-center md:text-left">
            <Link to="/" className="inline-block mb-6">
              <img 
                src={logoOne} 
                alt="ONE Somos Uno" 
                className="h-14 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-primary-foreground/80 leading-relaxed max-w-xs mx-auto md:mx-0">
              Herramientas sagradas para tu despertar espiritual. Conectando
              corazones a través de la energía cristalina.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="text-center md:text-left">
            <h3 className="font-serif text-xl mb-6">Navegación</h3>
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-primary-foreground/80 hover:text-accent transition-colors duration-300"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Column */}
          <div className="text-center md:text-left">
            <h3 className="font-serif text-xl mb-6">Contacto</h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3 justify-center md:justify-start">
                <MapPin size={20} className="text-primary-foreground flex-shrink-0 mt-1" />
                <span className="text-primary-foreground/80">
                  Tienda Holística:
                  <br />
                  Plaza Lilas Bosques
                  <br />
                  Paseo de las Lilas 92
                  <br />
                  Col. Bosques de las Lomas
                  <br />
                  2o piso frente a City Market
                </span>
              </div>
              <a 
                href="tel:+525633306997" 
                className="flex items-center gap-3 justify-center md:justify-start hover:text-accent transition-colors"
              >
                <Phone size={20} className="text-primary-foreground flex-shrink-0" />
                <span className="text-primary-foreground/80 hover:text-accent">
                  +52 56 3330 6997
                </span>
              </a>
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <Mail size={20} className="text-primary-foreground flex-shrink-0" />
                <span className="text-primary-foreground/80">
                  info@onesomosuno.com
                </span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-8 justify-center md:justify-start">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center
                           text-primary-foreground hover:bg-primary-foreground hover:text-primary
                           transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-16 pt-8 border-t border-primary-foreground/10 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} ONE Somos Uno. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
