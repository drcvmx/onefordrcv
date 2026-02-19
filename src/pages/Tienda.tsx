import { useState, useRef, useMemo } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { X, ShoppingBag, ChevronLeft, ArrowRight, Sparkles, Check } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/seo/SEO";
import { useCart } from "@/hooks/useCart";
import { toast } from "@/hooks/use-toast";
import { useCollections, filterCategories as categories, badgeStyles, type Collection, type Product } from "@/hooks/useProducts";
import { parseProductVariants, getCleanProductName, type SizeVariant } from "@/lib/sizeVariants";
import { useStoneVariants, type StoneVariant, type SizeOption } from "@/hooks/useStoneVariants";
import SizeSelector from "@/components/ui/SizeSelector";
import StoneSelector from "@/components/ui/StoneSelector";
import { publicStorageUrl } from "@/lib/publicStorageUrl";

// Parallax Card Component
function ParallaxCard({ 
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
  
  // Subtle parallax on the image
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
        <div
          className={`relative aspect-[3/4] overflow-hidden ${
            collection.category === "joyeria" ? "bg-muted" : ""
          }`}
        >
          {collection.category === "joyeria" ? (
            <div className="absolute inset-0 p-6">
              <motion.img
                src={collection.image}
                alt={collection.name}
                className="w-full h-full object-contain transition-transform duration-[900ms] ease-out group-hover:scale-[1.02]"
                loading="lazy"
              />
            </div>
          ) : (
            <motion.img
              src={collection.image}
              alt={collection.name}
              style={{ y: imageY }}
              className="w-full h-[115%] object-cover transition-transform duration-[1000ms] ease-out
                       group-hover:scale-110"
              loading="lazy"
            />
          )}
          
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
                          hidden sm:block">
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
        <div className="p-6 sm:p-7">
          <h3 className="font-serif text-xl sm:text-2xl text-foreground leading-tight
                        group-hover:text-primary transition-colors duration-400">
            {collection.name}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {collection.count} piezas únicas
          </p>
          
          {/* Mobile CTA */}
          <button className="mt-5 w-full py-3.5 rounded-xl
                            bg-secondary text-secondary-foreground
                            font-medium text-sm
                            flex items-center justify-center gap-2
                            active:scale-[0.98] active:bg-primary active:text-primary-foreground
                            transition-all duration-200
                            sm:hidden">
            <span>Explorar</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function Tienda() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedCollection, setSelectedCollection] = useState<Collection | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<SizeVariant | null>(null);
  // Stone variants state
  const [selectedStone, setSelectedStone] = useState<StoneVariant | null>(null);
  const [selectedStoneSize, setSelectedStoneSize] = useState<SizeOption | null>(null);
  const { addItem } = useCart();
  const { data: collections = [] } = useCollections();
  const { data: allStoneVariants = {} } = useStoneVariants();

  const getStoneVariants = (productId: string) => allStoneVariants[productId] || null;
  
  // Parse variants for selected product
  const productVariants = useMemo(() => {
    if (!selectedProduct) return null;
    return parseProductVariants(selectedProduct.name, selectedProduct.price);
  }, [selectedProduct]);

  // Get stone variants for selected product
  const stoneVariantData = useMemo(() => {
    if (!selectedProduct) return null;
    return getStoneVariants(selectedProduct.id);
  }, [selectedProduct]);

  // Reset selected size when product changes
  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setSelectedSize(null);
    
    // Auto-select stone and size for gallery-only products (single size, view-only stones)
    const stoneData = getStoneVariants(product.id);
    if (stoneData?.hasStoneVariants && stoneData.sizes.length === 1) {
      setSelectedStone(stoneData.stones[0]);
      setSelectedStoneSize(stoneData.sizes[0]);
    } else {
      setSelectedStone(null);
      setSelectedStoneSize(null);
    }
  };
  
  const handleAddToCart = (product: Product, sizeVariant?: SizeVariant | null) => {
    const variants = parseProductVariants(product.name, product.price);
    const stoneData = getStoneVariants(product.id);
    const cleanName = getCleanProductName(product.name);
    
    // If product has stone variants, handle separately
    if (stoneData?.hasStoneVariants) {
      if (!selectedStone || !selectedStoneSize) {
        toast({
          title: "Selecciona piedra y talla",
          description: "Por favor elige la piedra y el tamaño antes de añadir al pedido",
          variant: "destructive",
        });
        return;
      }
      
      addItem({
        id: product.id.split('').reduce((a, b) => a + b.charCodeAt(0), 0) + selectedStone.id.charCodeAt(0),
        name: `${cleanName} - ${selectedStone.name}`,
        price: selectedStoneSize.priceFormatted,
        image: selectedStone.image,
        size: selectedStoneSize.size,
        sizeLabel: selectedStoneSize.label,
      });
      
      toast({
        title: "¡Añadido al pedido!",
        description: `${cleanName} - ${selectedStone.name} (${selectedStoneSize.label})`,
      });
      setSelectedProduct(null);
      setSelectedStone(null);
      setSelectedStoneSize(null);
      return;
    }
    
    // If product has size variants but no size selected, don't add
    if (variants.hasVariants && !sizeVariant) {
      toast({
        title: "Selecciona una talla",
        description: "Por favor elige el tamaño antes de añadir al pedido",
        variant: "destructive",
      });
      return;
    }
    
    addItem({
      id: product.id.split('').reduce((a, b) => a + b.charCodeAt(0), 0),
      name: cleanName,
      price: sizeVariant ? sizeVariant.priceFormatted : product.price,
      image: product.image,
      size: sizeVariant?.size,
      sizeLabel: sizeVariant?.label,
    });
    
    toast({
      title: "¡Añadido al pedido!",
      description: sizeVariant 
        ? `${cleanName} - Talla ${sizeVariant.label}` 
        : cleanName,
    });
    setSelectedProduct(null);
    setSelectedSize(null);
  };
  
  // Parallax refs
  const heroRef = useRef(null);
  const collectionsRef = useRef(null);
  
  // Hero parallax
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroImageY = useTransform(heroScrollProgress, [0, 1], ["0%", "30%"]);
  const heroTextY = useTransform(heroScrollProgress, [0, 1], ["0%", "50%"]);
  const heroOpacity = useTransform(heroScrollProgress, [0, 0.8], [1, 0]);
  
  // Collections section parallax
  const { scrollYProgress: collectionsScrollProgress } = useScroll({
    target: collectionsRef,
    offset: ["start end", "end start"]
  });
  const collectionsY = useTransform(collectionsScrollProgress, [0, 1], ["5%", "-5%"]);

  const filteredCollections =
    activeCategory === "all"
      ? collections
      : collections.filter((c) => c.category === activeCategory);

  return (
    <Layout>
      <SEO
        title="Tienda Holística"
        description="Cuarzos de Grado A, cristales sanadores, joyería sagrada y herramientas holísticas. Envíos a todo México. Certificados de autenticidad."
        keywords="comprar cuarzos, cristales México, joyería espiritual, amatista, cuarzo rosa, herramientas holísticas"
        url="/tienda"
      />
      {/* Hero with Parallax */}
      <section ref={heroRef} className="relative h-[45vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <motion.div 
          className="absolute inset-0"
          style={{ y: heroImageY }}
        >
          <img
            src={publicStorageUrl("imagen", "amatista.png")}
            alt="Tienda Holística ONE"
            className="w-full h-[130%] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-purple-dark/70 via-purple-dark/50 to-background" />
        </motion.div>
        <motion.div 
          className="relative z-10 text-center px-4"
          style={{ y: heroTextY, opacity: heroOpacity }}
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 text-white/80 text-sm tracking-widest uppercase mb-4"
          >
            <Sparkles size={14} />
            Boutique Holística
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white"
          >
            Tienda ONE
          </motion.h1>
        </motion.div>
      </section>

      {/* Category Filters */}
      <section className="py-6 border-b border-border/50 sticky top-[72px] bg-background/95 backdrop-blur-xl z-30">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 sm:px-7 py-2.5 rounded-full text-sm font-medium tracking-wide
                           transition-all duration-400 ${
                  activeCategory === cat.id
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "bg-secondary/60 text-secondary-foreground hover:bg-secondary"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Collections Grid - Editorial Layout with Parallax */}
      <section ref={collectionsRef} className="section-padding overflow-hidden">
        <div className="container mx-auto">
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
            style={{ y: collectionsY }}
          >
            {filteredCollections.map((collection, index) => (
              <ParallaxCard
                key={collection.id}
                collection={collection}
                index={index}
                onClick={() => setSelectedCollection(collection)}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Collection Modal */}
      <AnimatePresence>
        {selectedCollection && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background overflow-y-auto"
          >
            <div className="min-h-screen">
              {/* Header */}
              <div className="sticky top-0 bg-background/95 backdrop-blur-xl border-b border-border/50 z-10">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedCollection(null)}
                    className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                  >
                    <ChevronLeft size={20} />
                    <span className="font-medium">Volver</span>
                  </button>
                  <h2 className="font-serif text-xl">{selectedCollection.name}</h2>
                  <button
                    onClick={() => setSelectedCollection(null)}
                    className="p-2 hover:bg-secondary rounded-full transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>
              </div>

              {/* Products Grid - Editorial */}
              <div className="container mx-auto px-4 py-10 sm:py-14">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-6">
                  {selectedCollection.products.map((product, index) => (
                    <motion.article
                      key={product.id}
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ 
                        delay: index * 0.05,
                        duration: 0.6,
                        ease: [0.25, 0.1, 0.25, 1]
                      }}
                      className="group cursor-pointer"
                      onClick={() => handleSelectProduct(product)}
                    >
                      {/* Floating Product Card */}
                      <div className="relative bg-card rounded-2xl overflow-hidden
                                      shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)]
                                      hover:shadow-[0_24px_50px_-12px_rgba(0,0,0,0.14)]
                                      transition-all duration-700 ease-out
                                      hover:-translate-y-3">
                        
                        <div className="relative aspect-square overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-[900ms] ease-out
                                       group-hover:scale-108"
                            loading="lazy"
                          />
                          
                          <div className="absolute inset-0 bg-gradient-to-t 
                                          from-foreground/50 via-transparent to-transparent
                                          opacity-0 group-hover:opacity-100 
                                          transition-opacity duration-500" />
                          
                          {product.badge && (
                            <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full 
                                             text-[9px] font-semibold tracking-widest uppercase 
                                             border backdrop-blur-sm
                                             ${badgeStyles[product.badge] || badgeStyles.Nuevo}`}>
                              {product.badge}
                            </span>
                          )}
                          {/* Add to Cart Button on Hover - Desktop (only for products without variants) */}
                          {(() => {
                            const pv = parseProductVariants(product.name, product.price);
                            if (!pv.hasVariants) {
                              return (
                                <div className="absolute inset-x-3 bottom-3
                                                translate-y-[120%] group-hover:translate-y-0
                                                transition-transform duration-500 ease-out
                                                hidden sm:block">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleAddToCart(product);
                                    }}
                                    className="w-full py-3 rounded-xl
                                              bg-primary text-primary-foreground
                                              font-medium text-xs tracking-wide
                                              flex items-center justify-center gap-2
                                              shadow-xl
                                              hover:bg-primary/90
                                              transition-colors duration-300">
                                    <ShoppingBag size={14} />
                                    <span>Añadir a Pedido</span>
                                  </button>
                                </div>
                              );
                            }
                            return (
                              <div className="absolute inset-x-3 bottom-3
                                              translate-y-[120%] group-hover:translate-y-0
                                              transition-transform duration-500 ease-out
                                              hidden sm:block">
                                <div className="w-full py-3 rounded-xl
                                              bg-card/90 backdrop-blur-lg text-foreground
                                              font-medium text-xs tracking-wide
                                              flex items-center justify-center gap-2
                                              shadow-xl border border-border">
                                  <span>Ver Tallas</span>
                                  <ArrowRight size={14} />
                                </div>
                              </div>
                            );
                          })()}
                        </div>
                        
                        <div className="p-4">
                          <h4 className="font-medium text-sm text-foreground leading-tight line-clamp-2
                                        group-hover:text-primary transition-colors duration-300">
                            {product.name}
                          </h4>
                          {product.description && (
                            <p className="mt-1 text-[11px] text-muted-foreground line-clamp-2">
                              {product.description}
                            </p>
                          )}
                          <p className="mt-1.5 text-sm font-semibold text-primary">
                            {product.price} MXN
                          </p>
                          
                          {/* Mobile Add to Order - Show for products without variants */}
                          {(() => {
                            const pv = parseProductVariants(product.name, product.price);
                            if (!pv.hasVariants) {
                              return (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleAddToCart(product);
                                  }}
                                  className="mt-3 w-full py-2.5 rounded-lg
                                            bg-primary text-primary-foreground
                                            font-medium text-xs
                                            flex items-center justify-center gap-1.5
                                            active:scale-[0.98]
                                            transition-all duration-200
                                            sm:hidden">
                                  <ShoppingBag size={12} />
                                  <span>Añadir a Pedido</span>
                                </button>
                              );
                            }
                            return (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSelectProduct(product);
                                }}
                                className="mt-3 w-full py-2.5 rounded-lg
                                          bg-secondary text-secondary-foreground
                                          font-medium text-xs
                                          flex items-center justify-center gap-1.5
                                          active:scale-[0.98]
                                          transition-all duration-200
                                          sm:hidden">
                                <span>Seleccionar Talla</span>
                                <ArrowRight size={12} />
                              </button>
                            );
                          })()}
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
                  src={stoneVariantData?.hasStoneVariants && selectedStone 
                    ? selectedStone.image 
                    : selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover transition-all duration-300"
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
                                   ${badgeStyles[selectedProduct.badge] || badgeStyles.Nuevo}`}>
                    {selectedProduct.badge}
                  </span>
                )}
              </div>
              
              <div className="p-6 sm:p-8 max-h-[50vh] overflow-y-auto">
                <h3 className="font-serif text-2xl text-foreground">
                  {getCleanProductName(selectedProduct.name)}
                </h3>
                
                {/* Price - shows selected variant price or range */}
                <p className="mt-2 text-2xl font-semibold text-primary">
                  {stoneVariantData?.hasStoneVariants && selectedStoneSize
                    ? `${selectedStoneSize.priceFormatted} MXN`
                    : stoneVariantData?.hasStoneVariants
                      ? `Desde $${Math.min(...stoneVariantData.sizes.map(s => s.price))} MXN`
                      : productVariants?.hasVariants && selectedSize 
                        ? `${selectedSize.priceFormatted} MXN`
                        : productVariants?.hasVariants
                          ? `Desde ${productVariants.basePriceFormatted} MXN`
                          : `${selectedProduct.price} MXN`
                  }
                </p>
                
                {selectedProduct.description && (
                  <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                    {selectedProduct.description}
                  </p>
                )}
                
                {/* Stone Selector for products with stone variants */}
                {stoneVariantData?.hasStoneVariants && (
                  <div className="mt-5">
                    <StoneSelector
                      stones={stoneVariantData.stones}
                      sizes={stoneVariantData.sizes}
                      selectedStone={selectedStone?.id || null}
                      selectedSize={selectedStoneSize?.size || null}
                      onSelectStone={setSelectedStone}
                      onSelectSize={setSelectedStoneSize}
                    />
                  </div>
                )}
                
                {/* Size Selector for products with size-only variants */}
                {!stoneVariantData?.hasStoneVariants && productVariants?.hasVariants && (
                  <div className="mt-5">
                    <SizeSelector
                      variants={productVariants.variants}
                      selectedSize={selectedSize?.size || null}
                      onSelectSize={setSelectedSize}
                    />
                  </div>
                )}
                
                <div className="mt-6 space-y-3">
                  <button
                    onClick={() => handleAddToCart(selectedProduct, selectedSize)}
                    disabled={
                      (stoneVariantData?.hasStoneVariants && (!selectedStone || !selectedStoneSize)) ||
                      (!stoneVariantData?.hasStoneVariants && productVariants?.hasVariants && !selectedSize)
                    }
                    className={`w-full py-4 rounded-2xl font-medium flex items-center justify-center gap-2
                              transition-all duration-300
                              ${(stoneVariantData?.hasStoneVariants && (!selectedStone || !selectedStoneSize)) ||
                                (!stoneVariantData?.hasStoneVariants && productVariants?.hasVariants && !selectedSize)
                                ? 'bg-secondary text-muted-foreground cursor-not-allowed'
                                : 'bg-primary text-primary-foreground hover:bg-primary/90'
                              }`}
                  >
                    <ShoppingBag size={18} />
                    {stoneVariantData?.hasStoneVariants && (!selectedStone || !selectedStoneSize)
                      ? 'Selecciona piedra y talla'
                      : productVariants?.hasVariants && !selectedSize 
                        ? 'Selecciona una talla'
                        : 'Añadir a Pedido'
                    }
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
    </Layout>
  );
}
