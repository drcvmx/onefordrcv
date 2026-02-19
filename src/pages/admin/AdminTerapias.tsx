import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Pencil, Trash2, X, Save } from "lucide-react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { publicStorageUrl } from "@/lib/publicStorageUrl";
import { toast } from "@/hooks/use-toast";

/* ── types ── */
/* removed Testimonial type — no longer used */

interface TherapyRow {
  id: string;
  name: string;
  description: string;
  full_description: string;
  duration: string;
  modality: string;
  image: string | null;
  price: string;
  package_info: string | null;
  note: string | null;
  
  sort_order: number;
  published: boolean;
}

const emptyTherapy: Omit<TherapyRow, "id"> = {
  name: "",
  description: "",
  full_description: "",
  duration: "60 min",
  modality: "Presencial",
  image: "",
  price: "",
  package_info: "",
  note: "",
  sort_order: 0,
  published: true,
};

/* ── helpers ── */
function resolveImg(path: string | null | undefined) {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  if (path.startsWith("imagen/")) return publicStorageUrl("imagen", path.replace("imagen/", ""));
  return publicStorageUrl("imagen", path);
}

/* ── component ── */
export default function AdminTerapias() {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<Partial<TherapyRow> | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);


  /* ── queries ── */
  const { data: therapies = [] } = useQuery({
    queryKey: ["admin-therapies"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("therapies")
        .select("*")
        .order("sort_order");
      if (error) throw error;
      return (data ?? []) as unknown as TherapyRow[];
    },
  });

  /* ── save ── */
  const save = useMutation({
    mutationFn: async (t: Partial<TherapyRow>) => {
      const payload = {
        name: t.name!,
        description: t.description || "",
        full_description: t.full_description || "",
        duration: t.duration || "60 min",
        modality: t.modality || "Presencial",
        image: t.image || null,
        price: t.price || "",
        package_info: t.package_info || null,
        note: t.note || null,
        
        sort_order: t.sort_order ?? 0,
        published: t.published ?? true,
      };
      if (t.id) {
        const { error } = await supabase.from("therapies").update(payload).eq("id", t.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("therapies").insert(payload);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-therapies"] });
      setEditing(null);
      toast({ title: "✅ Terapia guardada correctamente" });
    },
    onError: (e: Error) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  /* ── delete ── */
  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("therapies").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-therapies"] });
      toast({ title: "✅ Terapia eliminada" });
    },
    onError: (e: Error) => toast({ title: "Error al eliminar", description: e.message, variant: "destructive" }),
  });


  return (
    <div>
      <h1 className="font-serif text-2xl text-foreground mb-6">Terapias</h1>

      <button
        onClick={() => setEditing({ ...emptyTherapy })}
        className="mb-4 flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90"
      >
        <Plus size={16} /> Nueva terapia
      </button>

      {/* ── FORM ── */}
      {editing && (
        <div className="mb-6 bg-card border border-border rounded-2xl p-5 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-medium text-foreground">{editing.id ? "Editar" : "Nueva"} terapia</h3>
            <button onClick={() => setEditing(null)}><X size={18} /></button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Nombre" value={editing.name || ""} onChange={(v) => setEditing({ ...editing, name: v })} className="col-span-2" />
            <div className="col-span-2">
              <label className="text-xs font-medium text-foreground">Descripción corta</label>
              <textarea value={editing.description || ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })} rows={2}
                className="mt-1 w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </div>
            <div className="col-span-2">
              <label className="text-xs font-medium text-foreground">Descripción completa</label>
              <textarea value={editing.full_description || ""} onChange={(e) => setEditing({ ...editing, full_description: e.target.value })} rows={4}
                className="mt-1 w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </div>
            <Field label="Duración" value={editing.duration || ""} onChange={(v) => setEditing({ ...editing, duration: v })} />
            <Field label="Modalidad" value={editing.modality || ""} onChange={(v) => setEditing({ ...editing, modality: v })} />
            <Field label="Precio" value={editing.price || ""} onChange={(v) => setEditing({ ...editing, price: v })} />
            <Field label="Info paquete" value={editing.package_info || ""} onChange={(v) => setEditing({ ...editing, package_info: v })} />
            <Field label="Imagen (ruta bucket)" value={editing.image || ""} onChange={(v) => setEditing({ ...editing, image: v })} placeholder="imagen/terapia-ejemplo.jpg" className="col-span-2" />
            <Field label="Nota" value={editing.note || ""} onChange={(v) => setEditing({ ...editing, note: v })} className="col-span-2" />
            <Field label="Orden" type="number" value={String(editing.sort_order ?? 0)} onChange={(v) => setEditing({ ...editing, sort_order: parseInt(v) || 0 })} />
            <div className="flex items-center gap-2 self-end pb-1">
              <input type="checkbox" checked={editing.published ?? true} onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                className="rounded border-border" id="pub-check" />
              <label htmlFor="pub-check" className="text-sm text-foreground">Publicada</label>
            </div>
          </div>

          {/* image preview */}
          {editing.image && (
            <div className="rounded-xl overflow-hidden bg-muted max-w-xs aspect-video">
              <img src={resolveImg(editing.image)} alt="Preview" className="w-full h-full object-cover" />
            </div>
          )}

          <button onClick={() => save.mutate(editing)} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium">
            <Save size={16} /> Guardar
          </button>
        </div>
      )}

      {/* ── LIST ── */}
      <div className="space-y-2">
        {therapies.map((t) => (
          <div key={t.id} className="flex items-center gap-3 p-3 bg-card border border-border rounded-xl">
            {t.image && <img src={resolveImg(t.image)} alt="" className="w-14 h-10 rounded-lg object-cover" />}
            <div className="flex-1 min-w-0">
              <p className="font-medium text-foreground text-sm truncate">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.price} · {t.duration}</p>
            </div>
            {!t.published && <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground">Borrador</span>}
            <button onClick={() => setEditing(t)} className="p-1.5 hover:bg-secondary rounded-lg"><Pencil size={14} /></button>
            <button onClick={() => setDeleteId(t.id)} className="p-1.5 hover:bg-destructive/10 text-destructive rounded-lg"><Trash2 size={14} /></button>
          </div>
        ))}
        {therapies.length === 0 && <p className="text-sm text-muted-foreground text-center py-8">No hay terapias.</p>}
      </div>

      {/* ── DELETE DIALOG ── */}
      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar terapia?</AlertDialogTitle>
            <AlertDialogDescription>Esta acción no se puede deshacer. La terapia será eliminada permanentemente.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={() => { if (deleteId) { remove.mutate(deleteId); setDeleteId(null); } }} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

/* ── reusable field ── */
function Field({ label, value, onChange, type = "text", className = "", placeholder = "" }: {
  label: string; value: string; onChange: (v: string) => void; type?: string; className?: string; placeholder?: string;
}) {
  return (
    <div className={className}>
      <label className="text-xs font-medium text-foreground">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="mt-1 w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
    </div>
  );
}
