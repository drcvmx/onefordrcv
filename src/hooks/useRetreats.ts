import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { resolveImageUrl } from "@/lib/resolveImageUrl";

export interface Retreat {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  images: string[];
  bullets: string[];
  iconName: string;
}

async function fetchRetreats(): Promise<Retreat[]> {
  const { data, error } = await supabase
    .from("retreats")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) throw error;

  return (data || []).map((r) => ({
    id: r.slug,
    slug: r.slug,
    title: r.title,
    subtitle: r.subtitle || "",
    description: r.description || "",
    images: (r.images || []).map(resolveImageUrl),
    bullets: r.bullets || [],
    iconName: r.icon_name || "compass",
  }));
}

export function useRetreats() {
  return useQuery({
    queryKey: ["retreats"],
    queryFn: fetchRetreats,
    staleTime: 5 * 60 * 1000,
  });
}
