import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag, Sparkles } from "lucide-react";
import { useCart, SHIPPING_COST, SHIPPING_THRESHOLD } from "@/hooks/useCart";

const WHATSAPP_NUMBER = "5215633306997";

export default function CartSidebar() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    subtotal,
    totalItems,
  } = useCart();

  const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  const formatPrice = (amount: number) =>
    `$${amount.toLocaleString("es-MX", { minimumFractionDigits: 0 })}`;

  const handleWhatsAppOrder = () => {
    const productsList = items
      .map(item => {
        const sizeText = item.sizeLabel ? ` (${item.sizeLabel})` : '';
        return `• ${item.name}${sizeText} x${item.quantity} - ${item.price}`;
      })
      .join('\n');
    
    const shippingText = shipping === 0 ? 'Gratis' : formatPrice(shipping);
    
    const message = `Hola, me gustaría hacer el siguiente pedido:

🛒 MI PEDIDO:
${productsList}

💰 Subtotal: ${formatPrice(subtotal)}
📦 Envío: ${shippingText}
💎 Total: ${formatPrice(total)}

¡Gracias!`;

    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
    
    // On mobile, window.open can be blocked or lose the query string.
    // Using location.href ensures WhatsApp opens with the full message.
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = url;
    } else {
      window.open(url, '_blank');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[60] bg-foreground/30 backdrop-blur-sm"
          />

          {/* Sidebar */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 z-[70] w-full max-w-md 
                       bg-card shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-border">
              <div className="flex items-center gap-3">
                <ShoppingBag size={22} className="text-primary" />
                <h2 className="font-serif text-xl">Tu Pedido</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  {totalItems}
                </span>
              </div>
              <button
                onClick={closeCart}
                className="p-2 hover:bg-secondary rounded-full transition-colors"
                aria-label="Cerrar pedido"
              >
                <X size={22} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
                    <ShoppingBag size={32} className="text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground text-lg">
                    Tu pedido está vacío
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Explora nuestra tienda y encuentra piezas únicas
                  </p>
                </div>
              ) : (
                items.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex gap-4 p-3 rounded-2xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
                  >
                    {/* Image */}
                    <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-foreground truncate pr-2">
                        {item.name}
                      </h3>
                      {item.sizeLabel && (
                        <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-medium 
                                        bg-secondary text-secondary-foreground rounded-full">
                          Talla: {item.sizeLabel}
                        </span>
                      )}
                      <p className="text-primary font-medium mt-0.5">
                        {item.price}
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 rounded-lg bg-card hover:bg-primary hover:text-primary-foreground 
                                     transition-colors border border-border"
                          aria-label="Reducir cantidad"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1.5 rounded-lg bg-card hover:bg-primary hover:text-primary-foreground 
                                     transition-colors border border-border"
                          aria-label="Aumentar cantidad"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 h-fit text-muted-foreground hover:text-destructive 
                                 hover:bg-destructive/10 rounded-lg transition-colors"
                      aria-label="Eliminar producto"
                    >
                      <Trash2 size={18} />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer - Totals & CTAs */}
            {items.length > 0 && (
              <div className="border-t border-border p-5 space-y-4 bg-card">
                {/* Subtotal */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Envío</span>
                    <span className={shipping === 0 ? "text-green-600 font-medium" : "font-medium"}>
                      {shipping === 0 ? "Gratis" : formatPrice(shipping)}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Sparkles size={12} className="text-primary" />
                      Envío gratis en compras mayores a {formatPrice(SHIPPING_THRESHOLD)}
                    </p>
                  )}
                </div>

                {/* Total */}
                <div className="flex justify-between items-center pt-3 border-t border-border">
                  <span className="text-lg font-medium">Total</span>
                  <span className="text-2xl font-serif text-primary">
                    {formatPrice(total)}
                  </span>
                </div>

                {/* CTAs */}
                <div className="space-y-2.5">
                  <button
                    onClick={handleWhatsAppOrder}
                    className="w-full py-3.5 rounded-xl 
                               bg-[#25D366] text-white
                               font-medium text-base tracking-wide
                               shadow-lg shadow-[#25D366]/25 hover:shadow-xl hover:shadow-[#25D366]/30
                               hover:-translate-y-0.5 active:scale-[0.98]
                               transition-all duration-300
                               flex items-center justify-center gap-2.5"
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Hacer Pedido en WhatsApp
                  </button>
                  <button
                    onClick={closeCart}
                    className="w-full py-3 rounded-xl bg-secondary text-secondary-foreground 
                               font-medium text-sm
                               hover:bg-secondary/80 active:scale-[0.98]
                               transition-all duration-200"
                  >
                    Seguir Explorando
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
