import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { resolveImageUrl } from "@/lib/resolveImageUrl";

export interface CourseInclude {
  icon: string;
  title: string;
  description: string;
}

export interface CourseMembership {
  name: string;
  price: string;
  period: string;
  highlight?: boolean;
  badge?: string;
  details?: string[];
  checkoutUrl?: string;
}

export interface Course {
  id: string;          // slug
  title: string;
  subtitle: string;
  image: string;
  author: string;
  price: string;
  tag: string;
  published: boolean;
  description: string;
  tagColor: string;
  ctaText: string;
  ctaColor: string;
  note: string;
  defaultCheckoutUrl: string;
  useWhatsapp: boolean;
  includes: CourseInclude[];
  memberships: CourseMembership[];
}

async function fetchCourses(): Promise<Course[]> {
  const { data, error } = await supabase
    .from("courses")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) throw error;

  return (data || []).map((c: any) => ({
    id: c.slug,
    title: c.title,
    subtitle: c.subtitle || "",
    image: resolveImageUrl(c.image),
    author: c.author || "Claudia Lechuga",
    price: c.price || "",
    tag: c.tag || "",
    published: c.published,
    description: c.description || "",
    tagColor: c.tag_color || "bg-primary/10 text-primary",
    ctaText: c.cta_text || "Inscribirme ahora",
    ctaColor: c.cta_color || "bg-primary hover:bg-primary/90",
    note: c.note || "",
    defaultCheckoutUrl: c.default_checkout_url || "https://onesomosuno.teachable.com/",
    useWhatsapp: c.use_whatsapp ?? false,
    includes: (c.includes as CourseInclude[]) || [],
    memberships: (c.memberships as CourseMembership[]) || [],
  }));
}

export function useCourses() {
  return useQuery({
    queryKey: ["courses"],
    queryFn: fetchCourses,
    staleTime: 5 * 60 * 1000,
  });
}
