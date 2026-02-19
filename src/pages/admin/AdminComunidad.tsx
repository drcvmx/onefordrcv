import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Pencil, Trash2, X, Save } from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { extractYoutubeId } from "@/lib/extractYoutubeId";
import { toast } from "@/hooks/use-toast";

type VideoItem = {
  id: string;
  title: string;
  video_id: string;
  sort_order: number;
};

const emptyVideo: Omit<VideoItem, "id"> = {
  title: "",
  video_id: "",
  sort_order: 0,
};

export default function AdminComunidad() {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<Partial<VideoItem> | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { data: videos = [] } = useQuery({
    queryKey: ["admin-videos"],
    queryFn: async () => {
      const { data, error } = await supabase.from("community_videos").select("*").order("sort_order");
      if (error) throw error;
      return data as VideoItem[];
    },
  });

  const save = useMutation({
    mutationFn: async (v: Partial<VideoItem>) => {
      const payload = {
        title: v.title!,
        video_id: extractYoutubeId(v.video_id!),
        sort_order: v.sort_order ?? 0,
      };
      if (v.id) {
        const { error } = await supabase.from("community_videos").update(payload).eq("id", v.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("community_videos").insert(payload);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-videos"] });
      setEditing(null);
      toast({ title: "✅ Video guardado correctamente" });
    },
    onError: (e: Error) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("community_videos").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-videos"] });
      toast({ title: "✅ Video eliminado correctamente" });
    },
    onError: (e: Error) => toast({ title: "Error al eliminar", description: e.message, variant: "destructive" }),
  });

  return (
    <div>
      <h1 className="font-serif text-2xl text-foreground mb-6">Comunidad · Videos</h1>

      <button onClick={() => setEditing({ ...emptyVideo })} className="mb-4 flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90">
        <Plus size={16} /> Nuevo video
      </button>

      {editing && (
        <div className="mb-6 bg-card border border-border rounded-2xl p-5 space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="font-medium text-foreground">{editing.id ? "Editar" : "Nuevo"} video</h3>
            <button onClick={() => setEditing(null)}><X size={18} /></button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="text-xs font-medium text-foreground">Título</label>
              <input type="text" value={editing.title || ""} onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="mt-1 w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </div>
            <div>
              <label className="text-xs font-medium text-foreground">YouTube (ID o URL)</label>
              <input type="text" value={editing.video_id || ""} onChange={(e) => setEditing({ ...editing, video_id: e.target.value })} placeholder="ej: G55IO9IDhzg o https://youtu.be/G55IO9IDhzg"
                className="mt-1 w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </div>
            <div>
              <label className="text-xs font-medium text-foreground">Orden</label>
              <input type="number" value={String(editing.sort_order ?? 0)} onChange={(e) => setEditing({ ...editing, sort_order: parseInt(e.target.value) || 0 })}
                className="mt-1 w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </div>
          </div>
          {editing.video_id && (
            <div className="aspect-video rounded-xl overflow-hidden bg-muted max-w-xs">
              <img src={`https://img.youtube.com/vi/${extractYoutubeId(editing.video_id)}/hqdefault.jpg`} alt="Preview" className="w-full h-full object-cover" />
            </div>
          )}
          <button onClick={() => save.mutate(editing)} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium">
            <Save size={16} /> Guardar
          </button>
        </div>
      )}

      <div className="space-y-2">
        {videos.map((v) => (
          <div key={v.id} className="flex items-center gap-3 p-3 bg-card border border-border rounded-xl">
            <img src={`https://img.youtube.com/vi/${v.video_id}/hqdefault.jpg`} alt="" className="w-16 h-10 rounded-lg object-cover" />
            <div className="flex-1 min-w-0">
              <p className="font-medium text-foreground text-sm truncate">{v.title}</p>
              <p className="text-xs text-muted-foreground">{v.video_id}</p>
            </div>
            <button onClick={() => setEditing(v)} className="p-1.5 hover:bg-secondary rounded-lg"><Pencil size={14} /></button>
            <button onClick={() => setDeleteId(v.id)} className="p-1.5 hover:bg-destructive/10 text-destructive rounded-lg"><Trash2 size={14} /></button>
          </div>
        ))}
        {videos.length === 0 && <p className="text-sm text-muted-foreground text-center py-8">No hay videos.</p>}
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar video?</AlertDialogTitle>
            <AlertDialogDescription>Esta acción no se puede deshacer. El video será eliminado permanentemente.</AlertDialogDescription>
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
