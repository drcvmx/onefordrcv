import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Pencil, Trash2, X, Save } from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { resolveImageUrl } from "@/lib/resolveImageUrl";
import { toast } from "@/hooks/use-toast";

type Retreat = {
  id: string;
  title: string;
  slug: string;
  subtitle: string | null;
  description: string | null;
  images: string[];
  bullets: string[];
  icon_name: string | null;
  sort_order: number;
};

const emptyRetreat: Omit<Retreat, "id"> = {
  title: "",
  slug: "",
  subtitle: "",
  description: "",
  images: [],
  bullets: [],
  icon_name: "compass",
  sort_order: 0,
};

const ICONS = ["compass", "leaf", "pyramid", "sun", "waves"];

export default function AdminRetiros() {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<Partial<Retreat> | null>(null);
  const [newImage, setNewImage] = useState("");
  const [newBullet, setNewBullet] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { data: retreats = [] } = useQuery({
    queryKey: ["admin-retreats"],
    queryFn: async () => {
      const { data, error } = await supabase.from("retreats").select("*").order("sort_order");
      if (error) throw error;
      return data as Retreat[];
    },
  });

  const save = useMutation({
    mutationFn: async (r: Partial<Retreat>) => {
      const payload = {
        title: r.title!,
        slug: r.slug!,
        subtitle: r.subtitle || null,
        description: r.description || null,
        images: r.images || [],
        bullets: r.bullets || [],
        icon_name: r.icon_name || "compass",
        sort_order: r.sort_order ?? 0,
      };
      if (r.id) {
        const { error } = await supabase.from("retreats").update(payload).eq("id", r.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("retreats").insert(payload);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-retreats"] });
      setEditing(null);
      toast({ title: "✅ Retiro guardado correctamente" });
    },
    onError: (e: Error) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("retreats").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-retreats"] });
      toast({ title: "✅ Retiro eliminado correctamente" });
    },
    onError: (e: Error) => toast({ title: "Error al eliminar", description: e.message, variant: "destructive" }),
  });

  const addImage = () => {
    if (!newImage.trim() || !editing) return;
    setEditing({ ...editing, images: [...(editing.images || []), newImage.trim()] });
    setNewImage("");
  };

  const removeImage = (idx: number) => {
    if (!editing) return;
    setEditing({ ...editing, images: (editing.images || []).filter((_, i) => i !== idx) });
  };

  const addBullet = () => {
    if (!newBullet.trim() || !editing) return;
    setEditing({ ...editing, bullets: [...(editing.bullets || []), newBullet.trim()] });
    setNewBullet("");
  };

  const removeBullet = (idx: number) => {
    if (!editing) return;
    setEditing({ ...editing, bullets: (editing.bullets || []).filter((_, i) => i !== idx) });
  };

  return (
    <div>
      <h1 className="font-serif text-2xl text-foreground mb-6">Retiros</h1>

      <button onClick={() => setEditing({ ...emptyRetreat })} className="mb-4 flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90">
        <Plus size={16} /> Nuevo retiro
      </button>

      {editing && (
        <div className="mb-6 bg-card border border-border rounded-2xl p-5 space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="font-medium text-foreground">{editing.id ? "Editar" : "Nuevo"} retiro</h3>
            <button onClick={() => setEditing(null)}><X size={18} /></button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <InputField label="Título" value={editing.title || ""} onChange={(v) => setEditing({ ...editing, title: v, slug: editing.id ? editing.slug : v.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") })} />
            <InputField label="Slug" value={editing.slug || ""} onChange={(v) => setEditing({ ...editing, slug: v })} />
            <InputField label="Subtítulo" value={editing.subtitle || ""} onChange={(v) => setEditing({ ...editing, subtitle: v })} className="col-span-2" />
            <div className="col-span-2">
              <label className="text-xs font-medium text-foreground">Descripción</label>
              <textarea value={editing.description || ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })} rows={3} className="mt-1 w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground text-sm resize-none" />
            </div>
            <div>
              <label className="text-xs font-medium text-foreground">Ícono</label>
              <select value={editing.icon_name || "compass"} onChange={(e) => setEditing({ ...editing, icon_name: e.target.value })} className="mt-1 w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground text-sm">
                {ICONS.map((i) => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
            <InputField label="Orden" type="number" value={String(editing.sort_order ?? 0)} onChange={(v) => setEditing({ ...editing, sort_order: parseInt(v) || 0 })} />
          </div>

          {/* Images */}
          <div>
            <label className="text-xs font-medium text-foreground">Imágenes (URLs)</label>
            <div className="flex gap-2 mt-1">
              <input value={newImage} onChange={(e) => setNewImage(e.target.value)} placeholder="URL de imagen" className="flex-1 px-3 py-2 rounded-xl border border-border bg-background text-foreground text-sm" />
              <button onClick={addImage} className="px-3 py-2 rounded-xl bg-secondary text-secondary-foreground text-sm">Agregar</button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {(editing.images || []).map((img, i) => (
                <div key={i} className="relative group">
                  <img src={resolveImageUrl(img)} alt="" className="w-16 h-16 rounded-lg object-cover" />
                  <button onClick={() => removeImage(i)} className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100">×</button>
                </div>
              ))}
            </div>
          </div>

          {/* Bullets */}
          <div>
            <label className="text-xs font-medium text-foreground">Beneficios</label>
            <div className="flex gap-2 mt-1">
              <input value={newBullet} onChange={(e) => setNewBullet(e.target.value)} placeholder="Nuevo beneficio" className="flex-1 px-3 py-2 rounded-xl border border-border bg-background text-foreground text-sm" />
              <button onClick={addBullet} className="px-3 py-2 rounded-xl bg-secondary text-secondary-foreground text-sm">Agregar</button>
            </div>
            <ul className="mt-2 space-y-1">
              {(editing.bullets || []).map((b, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                  <span className="flex-1">{b}</span>
                  <button onClick={() => removeBullet(i)} className="text-destructive text-xs">×</button>
                </li>
              ))}
            </ul>
          </div>

          <button onClick={() => save.mutate(editing)} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium">
            <Save size={16} /> Guardar
          </button>
        </div>
      )}

      <div className="space-y-2">
        {retreats.map((r) => (
          <div key={r.id} className="flex items-center gap-3 p-3 bg-card border border-border rounded-xl">
            {r.images?.[0] && <img src={resolveImageUrl(r.images[0])} alt="" className="w-10 h-10 rounded-lg object-cover" />}
            <div className="flex-1 min-w-0">
              <p className="font-medium text-foreground text-sm truncate">{r.title}</p>
              <p className="text-xs text-muted-foreground">{r.images?.length || 0} imágenes · {r.bullets?.length || 0} beneficios</p>
            </div>
            <button onClick={() => setEditing(r)} className="p-1.5 hover:bg-secondary rounded-lg"><Pencil size={14} /></button>
            <button onClick={() => setDeleteId(r.id)} className="p-1.5 hover:bg-destructive/10 text-destructive rounded-lg"><Trash2 size={14} /></button>
          </div>
        ))}
        {retreats.length === 0 && <p className="text-sm text-muted-foreground text-center py-8">No hay retiros.</p>}
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar retiro?</AlertDialogTitle>
            <AlertDialogDescription>Esta acción no se puede deshacer. El retiro será eliminado permanentemente.</AlertDialogDescription>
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
