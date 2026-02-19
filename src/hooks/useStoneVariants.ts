import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface StoneVariant {
  id: string;
  name: string;
  image: string;
}

export interface SizeOption {
  size: string;
  label: string;
  price: number;
  priceFormatted: string;
}

export interface ProductStoneVariants {
  hasStoneVariants: boolean;
  stones: StoneVariant[];
  sizes: SizeOption[];
}

function formatPrice(price: number): string {
  return price >= 1000 ? `$${price.toLocaleString("en-US")}` : `$${price}`;
}

async function fetchAllVariants(): Promise<Record<string, ProductStoneVariants>> {
  // Fetch product slugs, stone variants, and size options in parallel
  const [productsRes, stonesRes, sizesRes] = await Promise.all([
    supabase.from("products").select("id, slug"),
    supabase
      .from("product_stone_variants")
      .select("*")
      .order("sort_order", { ascending: true }),
    supabase
      .from("product_size_options")
      .select("*")
      .order("sort_order", { ascending: true }),
  ]);

  if (productsRes.error) throw productsRes.error;
  if (stonesRes.error) throw stonesRes.error;
  if (sizesRes.error) throw sizesRes.error;

  // Build id→slug map
  const slugMap = new Map<string, string>();
  for (const p of productsRes.data) {
    slugMap.set(p.id, p.slug);
  }

  // Group stones by product_id
  const stonesByProduct = new Map<string, StoneVariant[]>();
  for (const s of stonesRes.data) {
    const list = stonesByProduct.get(s.product_id) || [];
    list.push({ id: s.stone_id, name: s.name, image: s.image });
    stonesByProduct.set(s.product_id, list);
  }

  // Group sizes by product_id
  const sizesByProduct = new Map<string, SizeOption[]>();
  for (const s of sizesRes.data) {
    const list = sizesByProduct.get(s.product_id) || [];
    list.push({
      size: s.size,
      label: s.label,
      price: s.price,
      priceFormatted: formatPrice(s.price),
    });
    sizesByProduct.set(s.product_id, list);
  }

  // Build the map keyed by slug
  const result: Record<string, ProductStoneVariants> = {};
  for (const [productId, stones] of stonesByProduct.entries()) {
    const slug = slugMap.get(productId);
    if (!slug) continue;
    result[slug] = {
      hasStoneVariants: true,
      stones,
      sizes: sizesByProduct.get(productId) || [],
    };
  }

  return result;
}

export function useStoneVariants() {
  return useQuery({
    queryKey: ["stone-variants"],
    queryFn: fetchAllVariants,
    staleTime: 5 * 60 * 1000,
  });
}
