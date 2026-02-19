import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, ShoppingBag, User, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/hooks/useCart";
import logoOne from "@/assets/logo-one.png";
import SearchModal from "@/components/search/SearchModal";

const leftNavLinks = [
  { name: "TIENDA", path: "/tienda" },
  { name: "TERAPIAS", path: "/terapias" },
  { name: "GUÍA ESPIRITUAL", path: "/guia-angelical" },
];

const rightNavLinks = [
  { name: "ESCUELA", path: "/escuela" },
  { name: "RETIROS", path: "/retiros" },
  { name: "COMUNIDAD", path: "/comunidad" },
];

const allNavLinks = [...leftNavLinks, ...rightNavLinks];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();
  const { totalItems, openCart, justAdded } = useCart();

  // Global keyboard shortcut for search (Cmd/Ctrl + K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-card/98 backdrop-blur-lg shadow-soft py-2"
          : "bg-gradient-to-b from-black/20 to-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between relative">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 transition-colors z-10 ${
              isScrolled ? "text-foreground hover:text-primary" : "text-primary-foreground hover:text-accent"
            }`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop Left Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-10 flex-1">
            {leftNavLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[13px] tracking-[0.12em] font-medium transition-all duration-300 link-underline ${
                  isScrolled
                    ? location.pathname === link.path
                      ? "text-primary"
                      : "text-foreground/80 hover:text-primary"
                    : location.pathname === link.path
                    ? "text-primary-foreground"
                    : "text-primary-foreground/90 hover:text-primary-foreground"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Logo - Centered */}
          <Link
            to="/"
            className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center z-20"
          >
            <motion.img
              src={logoOne}
              alt="ONE Somos Uno"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`h-12 sm:h-14 lg:h-16 w-auto transition-all duration-500 ${
                isScrolled ? "" : "brightness-0 invert drop-shadow-lg"
              }`}
            />
          </Link>

          {/* Desktop Right Navigation */}
          <nav className="hidden lg:flex items-center justify-end gap-6 xl:gap-10 flex-1">
            {rightNavLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[13px] tracking-[0.12em] font-medium transition-all duration-300 link-underline ${
                  isScrolled
                    ? location.pathname === link.path
                      ? "text-primary"
                      : "text-foreground/80 hover:text-primary"
                    : location.pathname === link.path
                    ? "text-primary-foreground"
                    : "text-primary-foreground/90 hover:text-primary-foreground"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Icons */}
          <div className={`flex items-center gap-2 sm:gap-3 z-10 ${
            isScrolled ? "text-foreground" : "text-primary-foreground"
          }`}>
            <button
              onClick={() => setIsSearchOpen(true)}
              className="hidden sm:block p-2 hover:text-primary transition-colors"
              aria-label="Search (Cmd+K)"
              title="Buscar (Cmd+K)"
            >
              <Search size={20} />
            </button>
            <button
              onClick={openCart}
              className="p-2 hover:text-primary transition-colors relative"
              aria-label="Cart"
            >
              <ShoppingBag size={20} />
              <AnimatePresence mode="wait">
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ 
                    scale: justAdded ? [1, 1.3, 1] : 1, 
                    opacity: 1 
                  }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ 
                    duration: justAdded ? 0.4 : 0.2,
                    ease: "easeOut"
                  }}
                  className={`absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 
                             text-[10px] rounded-full flex items-center justify-center font-bold
                             ${totalItems > 0 
                               ? "bg-accent text-accent-foreground" 
                               : "bg-muted text-muted-foreground"
                             }`}
                >
                  {totalItems}
                </motion.span>
              </AnimatePresence>
            </button>
            <a
              href="https://mailchi.mp/c5b163e8b8f0/inscripcion"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:text-primary transition-colors"
              aria-label="Account"
            >
              <User size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-card/98 backdrop-blur-lg border-t border-border"
          >
            <nav className="container mx-auto px-4 py-8 flex flex-col gap-2">
              {allNavLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <Link
                    to={link.path}
                    className={`block py-3 text-xl font-serif transition-colors border-b border-border/50 ${
                      location.pathname === link.path
                        ? "text-primary"
                        : "text-foreground hover:text-primary"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>

      {/* Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
