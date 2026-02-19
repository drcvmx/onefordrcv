import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SizeVariant } from "@/lib/sizeVariants";

interface SizeSelectorProps {
  variants: SizeVariant[];
  selectedSize: string | null;
  onSelectSize: (variant: SizeVariant) => void;
}

export default function SizeSelector({ variants, selectedSize, onSelectSize }: SizeSelectorProps) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-medium text-foreground">Selecciona tu talla:</p>
      <div className="flex flex-wrap gap-2">
        {variants.map((variant) => {
          const isSelected = selectedSize === variant.size;
          return (
            <motion.button
              key={variant.size}
              onClick={() => onSelectSize(variant)}
              whileTap={{ scale: 0.95 }}
              className={`relative px-4 py-3 rounded-xl border-2 transition-all duration-300
                         flex flex-col items-center min-w-[80px]
                         ${isSelected 
                           ? 'border-primary bg-primary/10 shadow-md shadow-primary/20' 
                           : 'border-border bg-secondary/30 hover:border-primary/50 hover:bg-secondary/50'
                         }`}
            >
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-primary 
                           flex items-center justify-center"
                >
                  <Check size={12} className="text-primary-foreground" />
                </motion.div>
              )}
              <span className={`text-sm font-semibold ${isSelected ? 'text-primary' : 'text-foreground'}`}>
                {variant.label}
              </span>
              <span className={`text-xs mt-0.5 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`}>
                {variant.priceFormatted}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
