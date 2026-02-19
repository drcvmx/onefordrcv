import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Pencil, Trash2, X, Save, ChevronDown, ChevronUp } from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { resolveImageUrl } from "@/lib/resolveImageUrl";
import { toast } from "@/hooks/use-toast";

type IncludeItem = { icon: string; title: string; description: string };
type MembershipItem = {
  name: string;
  price: string;
  period: string;
  highlight?: boolean;
  badge?: string;
  details?: string[];
  checkoutUrl?: string;
};

type Course = {
  id: string;
  title: string;
  slug: string;
  subtitle: string | null;
  image: string | null;
  author: string | null;
  price: string | null;
  tag: string | null;
  published: boolean;
  sort_order: number;
  description: string | null;
  tag_color: string | null;
  cta_text: string | null;
  cta_color: string | null;
  note: string | null;
  default_checkout_url: string | null;
  includes: IncludeItem[];
  memberships: MembershipItem[];
};

const ICON_OPTIONS = [
  "sparkles", "heart", "users", "music", "gem", "sun", "calendar",
  "map-pin", "gift", "percent", "moon", "book-open", "check-circle",
  "clock", "star", "zap", "package",
];

const emptyCourse: Omit<Course, "id"> = {
  title: "",
  slug: "",
  subtitle: "",
  image: "",
  author: "Claudia Lechuga",
  price: "",
  tag: "",
  published: false,
  sort_order: 0,
  description: "",
  tag_color: "bg-primary/10 text-primary",
  cta_text: "Inscribirme ahora",
  cta_color: "bg-primary hover:bg-primary/90",
  note: "",
  default_checkout_url: "https://onesomosuno.teachable.com/",
  includes: [],
  memberships: [],
};

export default function AdminEscuela() {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<Partial<Course> | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { data: courses = [] } = useQuery({
    queryKey: ["admin-courses"],
    queryFn: async () => {
      const { data, error } = await supabase.from("courses").select("*").order("sort_order");
      if (error) throw error;
      return (data || []).map((c: any) => ({
        ...c,
        includes: (c.includes as IncludeItem[]) || [],
        memberships: (c.memberships as MembershipItem[]) || [],
      })) as Course[];
    },
  });

  const save = useMutation({
    mutationFn: async (c: Partial<Course>) => {
      const payload = {
        title: c.title!,
        slug: c.slug!,
        subtitle: c.subtitle || null,
        image: c.image || null,
        author: c.author || null,
        price: c.price || null,
        tag: c.tag || null,
        published: c.published ?? false,
        sort_order: c.sort_order ?? 0,
        description: c.description || null,
        tag_color: c.tag_color || "bg-primary/10 text-primary",
        cta_text: c.cta_text || "Inscribirme ahora",
        cta_color: c.cta_color || "bg-primary hover:bg-primary/90",
        note: c.note || null,
        default_checkout_url: c.default_checkout_url || "https://onesomosuno.teachable.com/",
        use_whatsapp: (c as any).use_whatsapp ?? false,
        includes: c.includes || [],
        memberships: c.memberships || [],
      };
      if (c.id) {
        const { error } = await supabase.from("courses").update(payload).eq("id", c.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("courses").insert(payload);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-courses"] });
      qc.invalidateQueries({ queryKey: ["courses"] });
      setEditing(null);
      toast({ title: "✅ Curso guardado correctamente" });
    },
    onError: (e: Error) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("courses").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-courses"] });
      qc.invalidateQueries({ queryKey: ["courses"] });
      toast({ title: "✅ Curso eliminado correctamente" });
    },
    onError: (e: Error) => toast({ title: "Error al eliminar", description: e.message, variant: "destructive" }),
  });

  const toggleSection = (s: string) => setExpandedSection(expandedSection === s ? null : s);

  // Include helpers
  const addInclude = () => {
    if (!editing) return;
    setEditing({
      ...editing,
      includes: [...(editing.includes || []), { icon: "sparkles", title: "", description: "" }],
    });
  };
  const updateInclude = (idx: number, field: keyof IncludeItem, value: string) => {
    if (!editing) return;
    const items = [...(editing.includes || [])];
    items[idx] = { ...items[idx], [field]: value };
    setEditing({ ...editing, includes: items });
  };
  const removeInclude = (idx: number) => {
    if (!editing) return;
    setEditing({ ...editing, includes: (editing.includes || []).filter((_, i) => i !== idx) });
  };

  // Membership helpers
  const addMembership = () => {
    if (!editing) return;
    setEditing({
      ...editing,
      memberships: [
        ...(editing.memberships || []),
        { name: "", price: "", period: "", checkoutUrl: "" },
      ],
    });
  };
  const updateMembership = (idx: number, field: string, value: any) => {
    if (!editing) return;
    const items = [...(editing.memberships || [])];
    items[idx] = { ...items[idx], [field]: value };
    setEditing({ ...editing, memberships: items });
  };
  const removeMembership = (idx: number) => {
    if (!editing) return;
    setEditing({ ...editing, memberships: (editing.memberships || []).filter((_, i) => i !== idx) });
  };
  const addMembershipDetail = (mIdx: number) => {
    if (!editing) return;
    const items = [...(editing.memberships || [])];
    items[mIdx] = { ...items[mIdx], details: [...(items[mIdx].details || []), ""] };
    setEditing({ ...editing, memberships: items });
  };
  const updateMembershipDetail = (mIdx: number, dIdx: number, value: string) => {
    if (!editing) return;
    const items = [...(editing.memberships || [])];
    const details = [...(items[mIdx].details || [])];
    details[dIdx] = value;
    items[mIdx] = { ...items[mIdx], details };
    setEditing({ ...editing, memberships: items });
  };
  const removeMembershipDetail = (mIdx: number, dIdx: number) => {
    if (!editing) return;
    const items = [...(editing.memberships || [])];
    items[mIdx] = { ...items[mIdx], details: (items[mIdx].details || []).filter((_, i) => i !== dIdx) };
    setEditing({ ...editing, memberships: items });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-2xl text-foreground">Escuela</h1>
      </div>

      <button
        onClick={() => setEditing({ ...emptyCourse })}
        className="mb-4 flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90"
      >
        <Plus size={16} /> Nuevo curso
      </button>

      {editing && (
        <div className="mb-6 bg-card border border-border rounded-2xl p-5 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-medium text-foreground">{editing.id ? "Editar" : "Nuevo"} curso</h3>
            <button onClick={() => setEditing(null)}><X size={18} /></button>
          </div>

          {/* Basic fields */}
          <div className="grid grid-cols-2 gap-3">
            <InputField label="Título" value={editing.title || ""} onChange={(v) => setEditing({ ...editing, title: v, slug: editing.id ? editing.slug : v.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") })} />
            <InputField label="Slug" value={editing.slug || ""} onChange={(v) => setEditing({ ...editing, slug: v })} />
            <InputField label="Subtítulo" value={editing.subtitle || ""} onChange={(v) => setEditing({ ...editing, subtitle: v })} className="col-span-2" />
            <InputField label="Imagen (URL)" value={editing.image || ""} onChange={(v) => setEditing({ ...editing, image: v })} className="col-span-2" />
            <InputField label="Autor" value={editing.author || ""} onChange={(v) => setEditing({ ...editing, author: v })} />
            <InputField label="Precio (tarjeta)" value={editing.price || ""} onChange={(v) => setEditing({ ...editing, price: v })} />
            <InputField label="Tag" value={editing.tag || ""} onChange={(v) => setEditing({ ...editing, tag: v })} />
            <InputField label="Tag Color (CSS)" value={editing.tag_color || ""} onChange={(v) => setEditing({ ...editing, tag_color: v })} />
            <InputField label="Orden" type="number" value={String(editing.sort_order ?? 0)} onChange={(v) => setEditing({ ...editing, sort_order: parseInt(v) || 0 })} />
            <div className="flex items-center gap-2 mt-5">
              <input type="checkbox" checked={editing.published ?? false} onChange={(e) => setEditing({ ...editing, published: e.target.checked })} className="rounded" />
              <label className="text-sm text-foreground">Publicado</label>
            </div>
            <div className="flex items-center gap-2 mt-5">
              <input type="checkbox" checked={(editing as any).use_whatsapp ?? false} onChange={(e) => setEditing({ ...editing, use_whatsapp: e.target.checked } as any)} className="rounded" />
              <label className="text-sm text-foreground">CTA por WhatsApp</label>
            </div>
          </div>

          {/* Description */}
          <CollapsibleSection title="Descripción" expanded={expandedSection === "desc"} toggle={() => toggleSection("desc")}>
            <textarea
              value={editing.description || ""}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              rows={8}
              placeholder="Usa **negrita**, _cursiva_, ~~tachado~~. Separa párrafos con línea en blanco."
              className="w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground text-sm resize-y font-mono"
            />
            <p className="text-xs text-muted-foreground mt-1">Formato: **negrita**, _cursiva_, ~~tachado~~. Doble salto = nuevo párrafo.</p>
          </CollapsibleSection>

          {/* CTA & Notes */}
          <CollapsibleSection title="CTA y Notas" expanded={expandedSection === "cta"} toggle={() => toggleSection("cta")}>
            <div className="grid grid-cols-2 gap-3">
              <InputField label="Texto CTA" value={editing.cta_text || ""} onChange={(v) => setEditing({ ...editing, cta_text: v })} />
              <InputField label="Color CTA (CSS)" value={editing.cta_color || ""} onChange={(v) => setEditing({ ...editing, cta_color: v })} />
              <InputField label="URL Checkout por defecto" value={editing.default_checkout_url || ""} onChange={(v) => setEditing({ ...editing, default_checkout_url: v })} className="col-span-2" />
              <div className="col-span-2">
                <label className="text-xs font-medium text-foreground">Nota al pie</label>
                <textarea
                  value={editing.note || ""}
                  onChange={(e) => setEditing({ ...editing, note: e.target.value })}
                  rows={2}
                  className="mt-1 w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground text-sm resize-none"
                />
              </div>
            </div>
          </CollapsibleSection>

          {/* Includes */}
          <CollapsibleSection
            title={`Lo que incluye (${(editing.includes || []).length})`}
            expanded={expandedSection === "includes"}
            toggle={() => toggleSection("includes")}
          >
            <div className="space-y-3">
              {(editing.includes || []).map((inc, idx) => (
                <div key={idx} className="grid grid-cols-[auto_1fr_1fr_auto] gap-2 items-start bg-muted/30 p-3 rounded-xl">
                  <select
                    value={inc.icon}
                    onChange={(e) => updateInclude(idx, "icon", e.target.value)}
                    className="px-2 py-2 rounded-lg border border-border bg-background text-foreground text-xs"
                  >
                    {ICON_OPTIONS.map((i) => (
                      <option key={i} value={i}>{i}</option>
                    ))}
                  </select>
                  <input
                    value={inc.title}
                    onChange={(e) => updateInclude(idx, "title", e.target.value)}
                    placeholder="Título"
                    className="px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm"
                  />
                  <input
                    value={inc.description}
                    onChange={(e) => updateInclude(idx, "description", e.target.value)}
                    placeholder="Descripción"
                    className="px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm"
                  />
                  <button onClick={() => removeInclude(idx)} className="p-2 text-destructive hover:bg-destructive/10 rounded-lg">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              <button onClick={addInclude} className="text-sm text-primary hover:underline">
                + Agregar elemento
              </button>
            </div>
          </CollapsibleSection>

          {/* Memberships */}
          <CollapsibleSection
            title={`Opciones de inscripción (${(editing.memberships || []).length})`}
            expanded={expandedSection === "memberships"}
            toggle={() => toggleSection("memberships")}
          >
            <div className="space-y-4">
              {(editing.memberships || []).map((mem, idx) => (
                <div key={idx} className="bg-muted/30 p-4 rounded-xl space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-medium text-foreground">Opción {idx + 1}</span>
                    <button onClick={() => removeMembership(idx)} className="p-1 text-destructive hover:bg-destructive/10 rounded-lg">
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input value={mem.name} onChange={(e) => updateMembership(idx, "name", e.target.value)} placeholder="Nombre" className="px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm" />
                    <input value={mem.price} onChange={(e) => updateMembership(idx, "price", e.target.value)} placeholder="Precio" className="px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm" />
                    <input value={mem.period} onChange={(e) => updateMembership(idx, "period", e.target.value)} placeholder="Periodo" className="px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm" />
                    <input value={mem.badge || ""} onChange={(e) => updateMembership(idx, "badge", e.target.value)} placeholder="Badge (opcional)" className="px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm" />
                    <input value={mem.checkoutUrl || ""} onChange={(e) => updateMembership(idx, "checkoutUrl", e.target.value)} placeholder="URL de checkout" className="col-span-2 px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm" />
                    <div className="flex items-center gap-2">
                      <input type="checkbox" checked={mem.highlight ?? false} onChange={(e) => updateMembership(idx, "highlight", e.target.checked)} className="rounded" />
                      <label className="text-xs text-foreground">Destacado</label>
                    </div>
                  </div>
                  {/* Details */}
                  <div className="mt-2">
                    <label className="text-xs text-muted-foreground">Detalles (bullet points)</label>
                    <div className="space-y-1 mt-1">
                      {(mem.details || []).map((d, dIdx) => (
                        <div key={dIdx} className="flex gap-2">
                          <input value={d} onChange={(e) => updateMembershipDetail(idx, dIdx, e.target.value)} className="flex-1 px-2 py-1 rounded-lg border border-border bg-background text-foreground text-xs" />
                          <button onClick={() => removeMembershipDetail(idx, dIdx)} className="text-destructive text-xs">×</button>
                        </div>
                      ))}
                      <button onClick={() => addMembershipDetail(idx)} className="text-xs text-primary hover:underline">+ Agregar detalle</button>
                    </div>
                  </div>
                </div>
              ))}
              <button onClick={addMembership} className="text-sm text-primary hover:underline">
                + Agregar opción de inscripción
              </button>
            </div>
          </CollapsibleSection>

          <button onClick={() => save.mutate(editing)} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium">
            <Save size={16} /> Guardar
          </button>
        </div>
      )}

      {/* Course list */}
      <div className="space-y-2">
        {courses.map((c) => (
          <div key={c.id} className="flex items-center gap-3 p-3 bg-card border border-border rounded-xl">
            {c.image && <img src={resolveImageUrl(c.image)} alt="" className="w-10 h-10 rounded-lg object-cover" />}
            <div className="flex-1 min-w-0">
              <p className="font-medium text-foreground text-sm truncate">{c.title}</p>
              <p className="text-xs text-muted-foreground">
                {c.price} · {(c.includes || []).length} includes · {(c.memberships || []).length} precios
              </p>
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full ${c.published ? "bg-green-100 text-green-700" : "bg-secondary text-muted-foreground"}`}>
              {c.published ? "Publicado" : "Próximamente"}
            </span>
            {c.tag && <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">{c.tag}</span>}
            <button onClick={() => setEditing(c)} className="p-1.5 hover:bg-secondary rounded-lg"><Pencil size={14} /></button>
            <button onClick={() => setDeleteId(c.id)} className="p-1.5 hover:bg-destructive/10 text-destructive rounded-lg"><Trash2 size={14} /></button>
          </div>
        ))}
        {courses.length === 0 && <p className="text-sm text-muted-foreground text-center py-8">No hay cursos.</p>}
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar curso?</AlertDialogTitle>
            <AlertDialogDescription>Esta acción no se puede deshacer. El curso será eliminado permanentemente.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={() => { if (deleteId) { remove.mutate(deleteId); setDeleteId(null); } }} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Eliminar</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function InputField({ label, value, onChange, type = "text", className = "" }: {
  label: string; value: string; onChange: (v: string) => void; type?: string; className?: string;
}) {
  return (
    <div className={className}>
      <label className="text-xs font-medium text-foreground">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
    </div>
  );
}

function CollapsibleSection({ title, expanded, toggle, children }: {
  title: string; expanded: boolean; toggle: () => void; children: React.ReactNode;
}) {
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={toggle}
        className="w-full flex items-center justify-between px-4 py-3 bg-muted/30 hover:bg-muted/50 transition-colors"
      >
        <span className="text-sm font-medium text-foreground">{title}</span>
        {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {expanded && <div className="p-4">{children}</div>}
    </div>
  );
}
