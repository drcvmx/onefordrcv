import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { resolveImageUrl } from "@/lib/resolveImageUrl";

// Re-export interfaces identical to the old static ones
export interface Product {
  id: string;       // slug — used by stoneVariants, sizeVariants & cart
  name: string;
  price: string;
  image: string;
  badge?: string;
  description?: string;
}

export interface Collection {
  id: string;       // category slug
  name: string;
  category: string; // category slug
  count: number;
  image: string;
  badge?: string;
  products: Product[];
}

// Badge styles — static, identical to old products.ts
export const badgeStyles: Record<string, string> = {
  Bestseller: "bg-primary/10 text-primary border-primary/20",
  Nuevo: "bg-accent/10 text-accent border-accent/30",
  Favorito: "bg-purple-light/20 text-purple-dark border-purple-light/30",
  Exclusivo: "bg-gold/15 text-gold border-gold/30",
  "Edición Limitada": "bg-gold/15 text-gold border-gold/30",
};

// Static filter categories (includes "all")
export const filterCategories = [
  { id: "all", name: "Todas" },
  { id: "cuarzo", name: "Cuarzo" },
  { id: "hol-stico", name: "Holístico" },
];

// Map DB category slug → filter category id used in UI
const CATEGORY_SLUG_MAP: Record<string, string> = {
  cuarzo: "cuarzo",
  "hol-stico": "hol-stico",
  holisticos: "hol-stico",
  "productos-holisticos": "hol-stico",
};

interface DbCategory {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  badge: string | null;
  sort_order: number;
}

interface DbProduct {
  id: string;
  name: string;
  slug: string;
  price: string;
  image: string | null;
  badge: string | null;
  description: string | null;
  category_id: string | null;
  active: boolean;
  sort_order: number;
}

async function fetchCollections(): Promise<Collection[]> {
  // Fetch categories and products in parallel
  const [catRes, prodRes] = await Promise.all([
    supabase
      .from("product_categories")
      .select("*")
      .order("sort_order", { ascending: true }),
    supabase
      .from("products")
      .select("*")
      .eq("active", true)
      .order("sort_order", { ascending: true }),
  ]);

  if (catRes.error) throw catRes.error;
  if (prodRes.error) throw prodRes.error;

  const categories = catRes.data as DbCategory[];
  const products = prodRes.data as DbProduct[];

  // Group products by category_id
  const productsByCategory = new Map<string, Product[]>();
  for (const p of products) {
    if (!p.category_id) continue;
    const mapped: Product = {
      id: p.slug,             // slug is the key for variants & cart
      name: p.name,
      price: p.price,
      image: resolveImageUrl(p.image),
      badge: p.badge || undefined,
      description: p.description || undefined,
    };
    const list = productsByCategory.get(p.category_id) || [];
    list.push(mapped);
    productsByCategory.set(p.category_id, list);
  }

  // Build collections from categories
  return categories.map((cat) => {
    const prods = productsByCategory.get(cat.id) || [];
    const uiCategory = CATEGORY_SLUG_MAP[cat.slug] || cat.slug;
    return {
      id: cat.slug,
      name: cat.name,
      category: uiCategory,
      count: prods.length,
      image: resolveImageUrl(cat.image),
      badge: cat.badge || undefined,
      products: prods,
    };
  });
}

export function useCollections() {
  return useQuery({
    queryKey: ["store-collections"],
    queryFn: fetchCollections,
    staleTime: 5 * 60 * 1000, // 5 min cache
  });
}

/**
 * Returns featured products (those with badges) for the home carousel.
 * Picks up to `limit` products across all collections.
 */
export function useFeaturedProducts(limit = 4) {
  const { data: collections, ...rest } = useCollections();

  const featured: Product[] = [];
  if (collections) {
    // First pass: products with badges
    for (const col of collections) {
      for (const p of col.products) {
        if (p.badge && featured.length < limit) {
          featured.push(p);
        }
      }
    }
    // Fill up if needed
    if (featured.length < limit) {
      for (const col of collections) {
        for (const p of col.products.slice(0, 2)) {
          if (!featured.find((f) => f.id === p.id) && featured.length < limit) {
            featured.push(p);
          }
        }
      }
    }
  }

  return { data: featured.slice(0, limit), collections, ...rest };
}
