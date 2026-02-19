import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ShoppingBag, X, Check } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import { useFeaturedProducts, badgeStyles, type Product } from "@/hooks/useProducts";
import { useCart } from "@/hooks/useCart";
import { toast } from "@/hooks/use-toast";

export default function ProductsCarousel() {
  const { addItem } = useCart();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { data: products } = useFeaturedProducts(4);

  const handleAddToCart = (product: Product, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    addItem({
      id: product.id.split('').reduce((a, b) => a + b.charCodeAt(0), 0),
      name: product.name,
      price: product.price,
      image: product.image,
    });
    toast({
      title: "¡Añadido al carrito!",
      description: product.name,
    });
    if (selectedProduct) {
      setSelectedProduct(null);
    }
  };

  return (
    <>
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionTitle title="Más Queridos por Nuestra Comunidad" />

          {/* Editorial Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-7">
            {products.map((product, index) => (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.1,
                  ease: [0.25, 0.1, 0.25, 1]
                }}
                className="group relative cursor-pointer"
                onClick={() => setSelectedProduct(product)}
              >
                {/* Floating Card */}
                <div className="relative bg-card rounded-3xl overflow-hidden
                                shadow-[0_4px_24px_-6px_rgba(0,0,0,0.08)]
                                hover:shadow-[0_24px_56px_-12px_rgba(0,0,0,0.15)]
                                transition-all duration-700 ease-out
                                hover:-translate-y-4">
                  
                  {/* Image Container - Editorial Aspect Ratio */}
                  <div className="relative aspect-[4/5] overflow-hidden">
                    {/* Image with Smooth Zoom */}
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-[900ms] ease-out
                                 group-hover:scale-110"
                      loading="lazy"
                    />
                    
                    {/* Elegant Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t 
                                    from-foreground/50 via-foreground/5 to-transparent
                                    opacity-0 group-hover:opacity-100 
                                    transition-opacity duration-600" />
                    
                    {/* Minimalist Badge */}
                    {product.badge && (
                      <span className={`absolute top-4 left-4 px-3 py-1.5 rounded-full 
                                       text-[10px] sm:text-[11px] font-semibold tracking-widest uppercase 
                                       border backdrop-blur-sm
                                       ${badgeStyles[product.badge]}`}>
                        {product.badge}
                      </span>
                    )}
                    
                    {/* CTA - Desktop Hover */}
                    <div className="absolute inset-x-4 bottom-4
                                    translate-y-[120%] group-hover:translate-y-0
                                    transition-transform duration-500 ease-out
                                    hidden sm:flex gap-2">
                      <button
                        onClick={(e) => handleAddToCart(product, e)}
                        className="flex-1 py-3.5 rounded-2xl
                                  bg-primary text-primary-foreground
                                  font-medium text-sm tracking-wide
                                  flex items-center justify-center gap-2
                                  shadow-xl
                                  hover:bg-primary/90
                                  transition-colors duration-300">
                        <ShoppingBag size={15} />
                        <span>Añadir</span>
                      </button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProduct(product);
                        }}
                        className="px-4 py-3.5 rounded-2xl
                                  bg-card/90 backdrop-blur-lg text-foreground
                                  font-medium text-sm
                                  flex items-center justify-center
                                  shadow-xl border border-white/20
                                  hover:bg-secondary
                                  transition-colors duration-300">
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                  
                  {/* Content - Clean & Breathable */}
                  <div className="p-5 sm:p-6">
                    <h3 className="font-serif text-lg sm:text-xl text-foreground leading-tight
                                  group-hover:text-primary transition-colors duration-400">
                      {product.name}
                    </h3>
                    {product.description && (
                      <p className="mt-2 text-xs sm:text-sm text-muted-foreground line-clamp-2">
                        {product.description}
                      </p>
                    )}
                    <p className="mt-2 text-xl sm:text-2xl font-medium text-primary tracking-tight">
                      {product.price}
                    </p>
                    
                    {/* Mobile CTA - Always Visible */}
                    <div className="mt-4 flex gap-2 sm:hidden">
                      <button
                        onClick={(e) => handleAddToCart(product, e)}
                        className="flex-1 py-3 rounded-xl
                                  bg-primary text-primary-foreground
                                  font-medium text-sm
                                  flex items-center justify-center gap-2
                                  active:scale-[0.98]
                                  transition-all duration-200">
                        <ShoppingBag size={14} />
                        <span>Añadir</span>
                      </button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProduct(product);
                        }}
                        className="px-4 py-3 rounded-xl
                                  bg-secondary text-secondary-foreground
                                  font-medium text-sm
                                  flex items-center justify-center
                                  active:scale-[0.98]
                                  transition-all duration-200">
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-card rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-square">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 p-2 bg-black/30 backdrop-blur-sm rounded-full
                            text-white hover:bg-black/50 transition-colors"
                >
                  <X size={20} />
                </button>
                {selectedProduct.badge && (
                  <span className={`absolute top-4 left-4 px-3 py-1.5 rounded-full 
                                   text-[10px] font-semibold tracking-widest uppercase 
                                   border backdrop-blur-sm
                                   ${badgeStyles[selectedProduct.badge]}`}>
                    {selectedProduct.badge}
                  </span>
                )}
              </div>
              
              <div className="p-6 sm:p-8 max-h-[50vh] overflow-y-auto">
                <h3 className="font-serif text-2xl text-foreground">
                  {selectedProduct.name}
                </h3>
                <p className="mt-2 text-2xl font-semibold text-primary">
                  {selectedProduct.price} MXN
                </p>
                
                {selectedProduct.description && (
                  <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                    {selectedProduct.description}
                  </p>
                )}
                
                <div className="mt-6 space-y-3">
                  <button
                    onClick={() => handleAddToCart(selectedProduct)}
                    className="w-full py-4 rounded-2xl bg-primary text-primary-foreground
                              font-medium flex items-center justify-center gap-2
                              hover:bg-primary/90 transition-colors"
                  >
                    <ShoppingBag size={18} />
                    Añadir al Carrito
                  </button>
                  
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <Check size={14} className="text-green-500" />
                    Envío a todo México
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
