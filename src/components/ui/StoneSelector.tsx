import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { StoneVariant, SizeOption } from "@/lib/stoneVariants";

interface StoneSelectorProps {
  stones: StoneVariant[];
  sizes: SizeOption[];
  selectedStone: string | null;
  selectedSize: string | null;
  onSelectStone: (stone: StoneVariant) => void;
  onSelectSize: (size: SizeOption) => void;
}

export default function StoneSelector({
  stones,
  sizes,
  selectedStone,
  selectedSize,
  onSelectStone,
  onSelectSize,
}: StoneSelectorProps) {
  return (
    <div className="space-y-5">
      {/* Stone Selection */}
      <div className="space-y-3">
        <p className="text-sm font-medium text-foreground">Selecciona tu piedra:</p>
        <div className="flex flex-wrap gap-3">
          {stones.map((stone) => {
            const isSelected = selectedStone === stone.id;
            return (
              <motion.button
                key={stone.id}
                onClick={() => onSelectStone(stone)}
                whileTap={{ scale: 0.95 }}
                className={`relative rounded-xl border-2 transition-all duration-300 overflow-hidden
                           ${isSelected 
                             ? 'border-primary shadow-lg shadow-primary/20 ring-2 ring-primary/30' 
                             : 'border-border hover:border-primary/50'
                           }`}
              >
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-1 right-1 z-10 w-5 h-5 rounded-full bg-primary 
                             flex items-center justify-center shadow-sm"
                  >
                    <Check size={12} className="text-primary-foreground" />
                  </motion.div>
                )}
                <div className="w-20 h-20 sm:w-24 sm:h-24">
                  <img
                    src={stone.image}
                    alt={stone.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className={`px-2 py-1.5 text-center bg-secondary/50 border-t border-border
                               ${isSelected ? 'bg-primary/10' : ''}`}>
                  <span className={`text-xs font-medium line-clamp-1
                                  ${isSelected ? 'text-primary' : 'text-foreground'}`}>
                    {stone.name}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Size Selection */}
      <div className="space-y-3">
        <p className="text-sm font-medium text-foreground">Selecciona tu talla:</p>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => {
            const isSelected = selectedSize === size.size;
            return (
              <motion.button
                key={size.size}
                onClick={() => onSelectSize(size)}
                whileTap={{ scale: 0.95 }}
                className={`relative px-5 py-3 rounded-xl border-2 transition-all duration-300
                           flex flex-col items-center min-w-[90px]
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
                  {size.label}
                </span>
                <span className={`text-xs mt-0.5 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`}>
                  {size.priceFormatted}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
