import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useCart, SHIPPING_COST, SHIPPING_THRESHOLD } from "@/hooks/useCart";

const WHATSAPP_NUMBER = "5215633306997";
const DEFAULT_MESSAGE = "Hola, me gustaría obtener más información sobre sus productos y servicios.";

const formatPrice = (amount: number) =>
  `$${amount.toLocaleString("es-MX", { minimumFractionDigits: 0 })}`;

export default function WhatsAppButton() {
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const { items, subtotal } = useCart();

  const handleClick = () => {
    let message = DEFAULT_MESSAGE;

    if (items.length > 0) {
      const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
      const total = subtotal + shipping;
      const shippingText = shipping === 0 ? "Gratis" : formatPrice(shipping);

      const productsList = items
        .map((item) => {
          const sizeText = item.sizeLabel ? ` (${item.sizeLabel})` : "";
          return `• ${item.name}${sizeText} x${item.quantity} - ${item.price}`;
        })
        .join("\n");

      message = `Hola, me gustaría hacer el siguiente pedido:\n\n🛒 MI PEDIDO:\n${productsList}\n\n💰 Subtotal: ${formatPrice(subtotal)}\n📦 Envío: ${shippingText}\n💎 Total: ${formatPrice(total)}\n\n¡Gracias!`;
    }

    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;

    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = url;
    } else {
      window.open(url, "_blank");
    }
  };

  // Show tooltip after 3 seconds, hide after 8 seconds
  useState(() => {
    const showTimer = setTimeout(() => setIsTooltipVisible(true), 3000);
    const hideTimer = setTimeout(() => setIsTooltipVisible(false), 11000);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  });

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-end gap-3">
      {/* Tooltip */}
      <AnimatePresence>
        {isTooltipVisible && showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="relative bg-card rounded-2xl shadow-elegant p-4 max-w-[220px]"
          >
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute -top-2 -right-2 w-6 h-6 bg-muted rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              aria-label="Cerrar"
            >
              <X size={14} />
            </button>
            <p className="text-sm text-foreground">
              ¿Tienes dudas? <span className="font-medium text-primary">Escríbenos por WhatsApp</span> y te ayudamos.
            </p>
            {/* Arrow */}
            <div className="absolute top-1/2 -right-2 -translate-y-1/2 w-0 h-0 border-t-8 border-b-8 border-l-8 border-transparent border-l-card" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp Button */}
      <motion.button
        onClick={handleClick}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ 
          type: "spring", 
          stiffness: 260, 
          damping: 20,
          delay: 1 
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-14 h-14 sm:w-16 sm:h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow group"
        aria-label="Contactar por WhatsApp"
      >
        {/* Pulse animation */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
        
        {/* WhatsApp Icon */}
        <svg
          viewBox="0 0 24 24"
          className="w-7 h-7 sm:w-8 sm:h-8 text-white fill-current relative z-10"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </motion.button>
    </div>
  );
}
