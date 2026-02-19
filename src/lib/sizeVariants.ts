// Utility to parse size variants from product name and price

export interface SizeVariant {
  label: string;
  size: string;
  price: number;
  priceFormatted: string;
}

export interface ProductWithVariants {
  hasVariants: boolean;
  variants: SizeVariant[];
  basePrice: number;
  basePriceFormatted: string;
}

const SIZE_LABELS: Record<string, string> = {
  'Ch': 'Chico',
  'M': 'Mediano',
  'G': 'Grande',
  'Pulida': 'Pulida',
  'Bruto': 'En Bruto',
};

/**
 * Parses a product's name and price to extract size variants
 * Examples:
 * - "Jaspe Leopardo (Ch/M)" with price "$35 / $65" -> 2 variants
 * - "Turmalina Negra (Ch/M/G)" with price "$45 / $65 / $85" -> 3 variants
 * - "Amatista (Pulida/Bruto - Ch/M/G)" with price "$35 / $65 / $85" -> special case
 */
export function parseProductVariants(name: string, price: string): ProductWithVariants {
  // Check if price contains multiple values (indicator of variants)
  const priceMatch = price.match(/\$(\d+)\s*\/\s*\$(\d+)(?:\s*\/\s*\$(\d+))?/);
  
  if (!priceMatch) {
    // No variants, single price
    const singlePrice = parseFloat(price.replace(/[^0-9.]/g, '')) || 0;
    return {
      hasVariants: false,
      variants: [],
      basePrice: singlePrice,
      basePriceFormatted: price,
    };
  }

  // Extract prices
  const prices = [
    parseInt(priceMatch[1]),
    parseInt(priceMatch[2]),
    priceMatch[3] ? parseInt(priceMatch[3]) : null,
  ].filter((p): p is number => p !== null);

  // Extract size codes from name - look for pattern like (Ch/M) or (Ch/M/G)
  const sizeMatch = name.match(/\(([^)]+)\)/);
  
  if (!sizeMatch) {
    // Has price variants but no size codes in name
    return {
      hasVariants: false,
      variants: [],
      basePrice: prices[0],
      basePriceFormatted: `$${prices[0]}`,
    };
  }

  const sizeString = sizeMatch[1];
  
  // Handle special case: "Pulida/Bruto - Ch/M/G"
  if (sizeString.includes(' - ')) {
    // For now, treat as size variants only (Ch/M/G)
    const [, sizePart] = sizeString.split(' - ');
    const sizeCodes = sizePart.split('/').map(s => s.trim());
    
    const variants: SizeVariant[] = sizeCodes.map((code, index) => ({
      label: SIZE_LABELS[code] || code,
      size: code,
      price: prices[index] ?? prices[prices.length - 1],
      priceFormatted: `$${prices[index] ?? prices[prices.length - 1]}`,
    }));

    return {
      hasVariants: true,
      variants,
      basePrice: prices[0],
      basePriceFormatted: `$${prices[0]}`,
    };
  }

  // Standard case: Ch/M or Ch/M/G
  const sizeCodes = sizeString.split('/').map(s => s.trim());
  
  const variants: SizeVariant[] = sizeCodes.map((code, index) => ({
    label: SIZE_LABELS[code] || code,
    size: code,
    price: prices[index] ?? prices[prices.length - 1],
    priceFormatted: `$${prices[index] ?? prices[prices.length - 1]}`,
  }));

  return {
    hasVariants: true,
    variants,
    basePrice: prices[0],
    basePriceFormatted: `$${prices[0]}`,
  };
}

/**
 * Gets the clean product name without size codes
 */
export function getCleanProductName(name: string): string {
  return name.replace(/\s*\([^)]*\)\s*$/, '').trim();
}
