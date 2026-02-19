import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Pencil, Trash2, X, Save, FolderOpen, Gem, Ruler } from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { resolveImageUrl } from "@/lib/resolveImageUrl";
import { toast } from "@/hooks/use-toast";

type Category = {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  badge: string | null;
  sort_order: number;
};

type Product = {
  id: string;
  category_id: string | null;
  name: string;
  slug: string;
  price: string;
  image: string | null;
  badge: string | null;
  description: string | null;
  active: boolean;
  sort_order: number;
};

type StoneVariantRow = {
  id: string;
  product_id: string;
  stone_id: string;
  name: string;
  image: string;
  sort_order: number;
};

type SizeOptionRow = {
  id: string;
  product_id: string;
  size: string;
  label: string;
  price: number;
  sort_order: number;
};

const emptyProduct: Omit<Product, "id"> = {
  category_id: null,
  name: "",
  slug: "",
  price: "",
  image: "",
  badge: "",
  description: "",
  active: true,
  sort_order: 0,
};

const emptyCategory: Omit<Category, "id"> = {
  name: "",
  slug: "",
  image: "",
  badge: "",
  sort_order: 0,
};

export default function AdminProductos() {
  const qc = useQueryClient();
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [editingCategory, setEditingCategory] = useState<Partial<Category> | null>(null);
  const [activeTab, setActiveTab] = useState<"products" | "categories" | "variants">("products");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [deleteCategoryId, setDeleteCategoryId] = useState<string | null>(null);
  const [deleteProductId, setDeleteProductId] = useState<string | null>(null);
  // Variant editing state
  const [variantProductId, setVariantProductId] = useState<string | null>(null);
  const [editingStone, setEditingStone] = useState<Partial<StoneVariantRow> | null>(null);
  const [editingSize, setEditingSize] = useState<Partial<SizeOptionRow> | null>(null);
  const [deleteStoneId, setDeleteStoneId] = useState<string | null>(null);
  const [deleteSizeId, setDeleteSizeId] = useState<string | null>(null);

  const { data: categories = [] } = useQuery({
    queryKey: ["admin-categories"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("product_categories")
        .select("*")
        .order("sort_order");
      if (error) throw error;
      return data as Category[];
    },
  });

  const { data: products = [] } = useQuery({
    queryKey: ["admin-products"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("sort_order");
      if (error) throw error;
      return data as Product[];
    },
  });

  // Stone variants for selected product
  const { data: stoneVariants = [] } = useQuery({
    queryKey: ["admin-stone-variants", variantProductId],
    queryFn: async () => {
      if (!variantProductId) return [];
      const { data, error } = await supabase
        .from("product_stone_variants")
        .select("*")
        .eq("product_id", variantProductId)
        .order("sort_order");
      if (error) throw error;
      return data as StoneVariantRow[];
    },
    enabled: !!variantProductId,
  });

  // Size options for selected product
  const { data: sizeOptions = [] } = useQuery({
    queryKey: ["admin-size-options", variantProductId],
    queryFn: async () => {
      if (!variantProductId) return [];
      const { data, error } = await supabase
        .from("product_size_options")
        .select("*")
        .eq("product_id", variantProductId)
        .order("sort_order");
      if (error) throw error;
      return data as SizeOptionRow[];
    },
    enabled: !!variantProductId,
  });

  // Count variants per product for the list
  const { data: variantCounts = {} } = useQuery({
    queryKey: ["admin-variant-counts"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("product_stone_variants")
        .select("product_id");
      if (error) throw error;
      const counts: Record<string, number> = {};
      for (const row of data) {
        counts[row.product_id] = (counts[row.product_id] || 0) + 1;
      }
      return counts;
    },
  });

  const saveProduct = useMutation({
    mutationFn: async (p: Partial<Product>) => {
      const payload = {
        name: p.name!,
        slug: p.slug!,
        price: p.price!,
        image: p.image || null,
        badge: p.badge || null,
        description: p.description || null,
        category_id: p.category_id || null,
        active: p.active ?? true,
        sort_order: p.sort_order ?? 0,
      };
      if (p.id) {
        const { error } = await supabase.from("products").update(payload).eq("id", p.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("products").insert(payload);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-products"] });
      setEditingProduct(null);
      toast({ title: "✅ Producto guardado correctamente" });
    },
    onError: (e: Error) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const deleteProduct = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("products").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-products"] });
      toast({ title: "✅ Producto eliminado correctamente" });
    },
    onError: (e: Error) => toast({ title: "Error al eliminar", description: e.message, variant: "destructive" }),
  });

  const saveCategory = useMutation({
    mutationFn: async (c: Partial<Category>) => {
      const payload = {
        name: c.name!,
        slug: c.slug!,
        image: c.image || null,
        badge: c.badge || null,
        sort_order: c.sort_order ?? 0,
      };
      if (c.id) {
        const { error } = await supabase.from("product_categories").update(payload).eq("id", c.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("product_categories").insert(payload);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-categories"] });
      setEditingCategory(null);
      toast({ title: "✅ Categoría guardada correctamente" });
    },
    onError: (e: Error) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const deleteCategory = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("product_categories").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-categories"] });
      toast({ title: "✅ Categoría eliminada correctamente" });
    },
    onError: (e: Error) => toast({ title: "Error al eliminar", description: e.message, variant: "destructive" }),
  });

  // Stone variant mutations
  const saveStone = useMutation({
    mutationFn: async (s: Partial<StoneVariantRow>) => {
      const payload = {
        product_id: s.product_id!,
        stone_id: s.stone_id!,
        name: s.name!,
        image: s.image!,
        sort_order: s.sort_order ?? 0,
      };
      if (s.id) {
        const { error } = await supabase.from("product_stone_variants").update(payload).eq("id", s.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("product_stone_variants").insert(payload);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-stone-variants", variantProductId] });
      qc.invalidateQueries({ queryKey: ["admin-variant-counts"] });
      setEditingStone(null);
      toast({ title: "✅ Variante de piedra guardada" });
    },
    onError: (e: Error) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const deleteStone = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("product_stone_variants").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-stone-variants", variantProductId] });
      qc.invalidateQueries({ queryKey: ["admin-variant-counts"] });
      toast({ title: "✅ Variante eliminada" });
    },
    onError: (e: Error) => toast({ title: "Error al eliminar", description: e.message, variant: "destructive" }),
  });

  // Size option mutations
  const saveSize = useMutation({
    mutationFn: async (s: Partial<SizeOptionRow>) => {
      const payload = {
        product_id: s.product_id!,
        size: s.size!,
        label: s.label!,
        price: s.price!,
        sort_order: s.sort_order ?? 0,
      };
      if (s.id) {
        const { error } = await supabase.from("product_size_options").update(payload).eq("id", s.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("product_size_options").insert(payload);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-size-options", variantProductId] });
      setEditingSize(null);
      toast({ title: "✅ Opción de talla guardada" });
    },
    onError: (e: Error) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const deleteSize = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("product_size_options").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-size-options", variantProductId] });
      toast({ title: "✅ Talla eliminada" });
    },
    onError: (e: Error) => toast({ title: "Error al eliminar", description: e.message, variant: "destructive" }),
  });

  const filteredProducts = filterCategory === "all"
    ? products
    : products.filter((p) => p.category_id === filterCategory);

  const variantProduct = products.find((p) => p.id === variantProductId);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-2xl text-foreground">Productos</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("products")}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${activeTab === "products" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}
          >
            Productos
          </button>
          <button
            onClick={() => setActiveTab("variants")}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${activeTab === "variants" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}
          >
            Variantes
          </button>
          <button
            onClick={() => setActiveTab("categories")}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${activeTab === "categories" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}
          >
            Categorías
          </button>
        </div>
      </div>

      {/* ====== CATEGORIES TAB ====== */}
      {activeTab === "categories" && (
        <div>
          <button
            onClick={() => setEditingCategory({ ...emptyCategory })}
            className="mb-4 flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90"
          >
            <Plus size={16} /> Nueva categoría
          </button>

          {editingCategory && (
            <div className="mb-6 bg-card border border-border rounded-2xl p-5 space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="font-medium text-foreground">{editingCategory.id ? "Editar" : "Nueva"} categoría</h3>
                <button onClick={() => setEditingCategory(null)}><X size={18} /></button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <InputField label="Nombre" value={editingCategory.name || ""} onChange={(v) => setEditingCategory({ ...editingCategory, name: v, slug: v.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") })} />
                <InputField label="Slug" value={editingCategory.slug || ""} onChange={(v) => setEditingCategory({ ...editingCategory, slug: v })} />
                <InputField label="Imagen (URL)" value={editingCategory.image || ""} onChange={(v) => setEditingCategory({ ...editingCategory, image: v })} />
                <InputField label="Badge" value={editingCategory.badge || ""} onChange={(v) => setEditingCategory({ ...editingCategory, badge: v })} />
                <InputField label="Orden" type="number" value={String(editingCategory.sort_order ?? 0)} onChange={(v) => setEditingCategory({ ...editingCategory, sort_order: parseInt(v) || 0 })} />
              </div>
              <button
                onClick={() => saveCategory.mutate(editingCategory)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium"
              >
                <Save size={16} /> Guardar
              </button>
            </div>
          )}

          <div className="space-y-2">
            {categories.map((c) => (
              <div key={c.id} className="flex items-center gap-3 p-3 bg-card border border-border rounded-xl">
                {c.image && <img src={resolveImageUrl(c.image)} alt="" className="w-10 h-10 rounded-lg object-cover" />}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground text-sm truncate">{c.name}</p>
                  <p className="text-xs text-muted-foreground">{c.slug}</p>
                </div>
                {c.badge && <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">{c.badge}</span>}
                <button onClick={() => setEditingCategory(c)} className="p-1.5 hover:bg-secondary rounded-lg"><Pencil size={14} /></button>
                <button onClick={() => setDeleteCategoryId(c.id)} className="p-1.5 hover:bg-destructive/10 text-destructive rounded-lg"><Trash2 size={14} /></button>
              </div>
            ))}
            {categories.length === 0 && <p className="text-sm text-muted-foreground text-center py-8">No hay categorías. Crea la primera.</p>}
          </div>
        </div>
      )}

      {/* ====== PRODUCTS TAB ====== */}
      {activeTab === "products" && (
        <div>
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => setEditingProduct({ ...emptyProduct })}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90"
            >
              <Plus size={16} /> Nuevo producto
            </button>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3 py-2 rounded-xl border border-border bg-background text-foreground text-sm"
            >
              <option value="all">Todas las categorías</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          {editingProduct && (
            <div className="mb-6 bg-card border border-border rounded-2xl p-5 space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="font-medium text-foreground">{editingProduct.id ? "Editar" : "Nuevo"} producto</h3>
                <button onClick={() => setEditingProduct(null)}><X size={18} /></button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <InputField label="Nombre" value={editingProduct.name || ""} onChange={(v) => setEditingProduct({ ...editingProduct, name: v, slug: editingProduct.id ? editingProduct.slug : v.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") })} />
                <InputField label="Slug" value={editingProduct.slug || ""} onChange={(v) => setEditingProduct({ ...editingProduct, slug: v })} />
                <InputField label="Precio" value={editingProduct.price || ""} onChange={(v) => setEditingProduct({ ...editingProduct, price: v })} />
                <InputField label="Badge" value={editingProduct.badge || ""} onChange={(v) => setEditingProduct({ ...editingProduct, badge: v })} />
                <InputField label="Imagen (URL)" value={editingProduct.image || ""} onChange={(v) => setEditingProduct({ ...editingProduct, image: v })} className="col-span-2" />
                <div className="col-span-2">
                  <label className="text-xs font-medium text-foreground">Categoría</label>
                  <select
                    value={editingProduct.category_id || ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, category_id: e.target.value || null })}
                    className="mt-1 w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground text-sm"
                  >
                    <option value="">Sin categoría</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="text-xs font-medium text-foreground">Descripción</label>
                  <textarea
                    value={editingProduct.description || ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                    rows={3}
                    className="mt-1 w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground text-sm resize-none"
                  />
                </div>
                <InputField label="Orden" type="number" value={String(editingProduct.sort_order ?? 0)} onChange={(v) => setEditingProduct({ ...editingProduct, sort_order: parseInt(v) || 0 })} />
                <div className="flex items-center gap-2 mt-5">
                  <input
                    type="checkbox"
                    checked={editingProduct.active ?? true}
                    onChange={(e) => setEditingProduct({ ...editingProduct, active: e.target.checked })}
                    className="rounded"
                  />
                  <label className="text-sm text-foreground">Activo</label>
                </div>
              </div>
              <button
                onClick={() => saveProduct.mutate(editingProduct)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium"
              >
                <Save size={16} /> Guardar
              </button>
            </div>
          )}

          <div className="space-y-2">
            {filteredProducts.map((p) => (
              <div key={p.id} className="flex items-center gap-3 p-3 bg-card border border-border rounded-xl">
                {p.image && <img src={resolveImageUrl(p.image)} alt="" className="w-10 h-10 rounded-lg object-cover" />}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground text-sm truncate">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.price}</p>
                </div>
                {!p.active && <span className="text-xs bg-secondary text-muted-foreground px-2 py-0.5 rounded-full">Inactivo</span>}
                {p.badge && <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">{p.badge}</span>}
                {(variantCounts[p.id] || 0) > 0 && (
                  <span className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Gem size={10} /> {variantCounts[p.id]}
                  </span>
                )}
                <button onClick={() => setEditingProduct(p)} className="p-1.5 hover:bg-secondary rounded-lg"><Pencil size={14} /></button>
                <button
                  onClick={() => { setVariantProductId(p.id); setActiveTab("variants"); }}
                  className="p-1.5 hover:bg-secondary rounded-lg"
                  title="Gestionar variantes"
                >
                  <Gem size={14} />
                </button>
                <button onClick={() => setDeleteProductId(p.id)} className="p-1.5 hover:bg-destructive/10 text-destructive rounded-lg"><Trash2 size={14} /></button>
              </div>
            ))}
            {filteredProducts.length === 0 && <p className="text-sm text-muted-foreground text-center py-8">No hay productos.</p>}
          </div>
        </div>
      )}

      {/* ====== VARIANTS TAB ====== */}
      {activeTab === "variants" && (
        <div>
          {/* Product selector */}
          <div className="mb-4">
            <label className="text-xs font-medium text-foreground">Producto</label>
            <select
              value={variantProductId || ""}
              onChange={(e) => { setVariantProductId(e.target.value || null); setEditingStone(null); setEditingSize(null); }}
              className="mt-1 w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground text-sm"
            >
              <option value="">Selecciona un producto...</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} {(variantCounts[p.id] || 0) > 0 ? `(${variantCounts[p.id]} variantes)` : ""}
                </option>
              ))}
            </select>
          </div>

          {variantProduct && (
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-2xl p-4">
                <div className="flex items-center gap-3 mb-1">
                  {variantProduct.image && <img src={resolveImageUrl(variantProduct.image)} alt="" className="w-8 h-8 rounded-lg object-cover" />}
                  <h3 className="font-medium text-foreground">{variantProduct.name}</h3>
                </div>
                <p className="text-xs text-muted-foreground">{variantProduct.slug} · {variantProduct.price}</p>
              </div>

              {/* STONE VARIANTS */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <Gem size={14} /> Variantes de piedra / galería ({stoneVariants.length})
                  </h3>
                  <button
                    onClick={() => setEditingStone({ product_id: variantProductId!, stone_id: "", name: "", image: "", sort_order: stoneVariants.length })}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90"
                  >
                    <Plus size={12} /> Agregar
                  </button>
                </div>

                {editingStone && (
                  <div className="mb-4 bg-card border border-border rounded-xl p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="text-sm font-medium text-foreground">{editingStone.id ? "Editar" : "Nueva"} variante</h4>
                      <button onClick={() => setEditingStone(null)}><X size={16} /></button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <InputField label="ID (slug)" value={editingStone.stone_id || ""} onChange={(v) => setEditingStone({ ...editingStone, stone_id: v })} />
                      <InputField label="Nombre" value={editingStone.name || ""} onChange={(v) => setEditingStone({ ...editingStone, name: v, stone_id: editingStone.id ? editingStone.stone_id : v.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") })} />
                      <InputField label="Imagen (URL)" value={editingStone.image || ""} onChange={(v) => setEditingStone({ ...editingStone, image: v })} className="col-span-2" />
                      <InputField label="Orden" type="number" value={String(editingStone.sort_order ?? 0)} onChange={(v) => setEditingStone({ ...editingStone, sort_order: parseInt(v) || 0 })} />
                    </div>
                    {editingStone.image && (
                      <div className="flex items-center gap-2">
                        <img src={editingStone.image} alt="Preview" className="w-16 h-16 rounded-lg object-cover border border-border" />
                        <span className="text-xs text-muted-foreground">Vista previa</span>
                      </div>
                    )}
                    <button
                      onClick={() => saveStone.mutate(editingStone)}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-medium"
                    >
                      <Save size={12} /> Guardar
                    </button>
                  </div>
                )}

                <div className="space-y-2">
                  {stoneVariants.map((sv) => (
                    <div key={sv.id} className="flex items-center gap-3 p-2.5 bg-card border border-border rounded-xl">
                      <img src={sv.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground text-sm">{sv.name}</p>
                        <p className="text-xs text-muted-foreground">{sv.stone_id} · orden: {sv.sort_order}</p>
                      </div>
                      <button onClick={() => setEditingStone(sv)} className="p-1.5 hover:bg-secondary rounded-lg"><Pencil size={12} /></button>
                      <button onClick={() => setDeleteStoneId(sv.id)} className="p-1.5 hover:bg-destructive/10 text-destructive rounded-lg"><Trash2 size={12} /></button>
                    </div>
                  ))}
                  {stoneVariants.length === 0 && <p className="text-xs text-muted-foreground text-center py-4">Sin variantes de piedra. Agrega la primera.</p>}
                </div>
              </div>

              {/* SIZE OPTIONS */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <Ruler size={14} /> Opciones de talla / precio ({sizeOptions.length})
                  </h3>
                  <button
                    onClick={() => setEditingSize({ product_id: variantProductId!, size: "", label: "", price: 0, sort_order: sizeOptions.length })}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90"
                  >
                    <Plus size={12} /> Agregar
                  </button>
                </div>

                {editingSize && (
                  <div className="mb-4 bg-card border border-border rounded-xl p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="text-sm font-medium text-foreground">{editingSize.id ? "Editar" : "Nueva"} talla</h4>
                      <button onClick={() => setEditingSize(null)}><X size={16} /></button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <InputField label="Código (ej: Ch, M, G)" value={editingSize.size || ""} onChange={(v) => setEditingSize({ ...editingSize, size: v })} />
                      <InputField label="Etiqueta (ej: Chico)" value={editingSize.label || ""} onChange={(v) => setEditingSize({ ...editingSize, label: v })} />
                      <InputField label="Precio ($)" type="number" value={String(editingSize.price ?? 0)} onChange={(v) => setEditingSize({ ...editingSize, price: parseInt(v) || 0 })} />
                      <InputField label="Orden" type="number" value={String(editingSize.sort_order ?? 0)} onChange={(v) => setEditingSize({ ...editingSize, sort_order: parseInt(v) || 0 })} />
                    </div>
                    <button
                      onClick={() => saveSize.mutate(editingSize)}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-medium"
                    >
                      <Save size={12} /> Guardar
                    </button>
                  </div>
                )}

                <div className="space-y-2">
                  {sizeOptions.map((so) => (
                    <div key={so.id} className="flex items-center gap-3 p-2.5 bg-card border border-border rounded-xl">
                      <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                        <span className="text-xs font-bold text-secondary-foreground">{so.size}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground text-sm">{so.label}</p>
                        <p className="text-xs text-muted-foreground">${so.price.toLocaleString()} · orden: {so.sort_order}</p>
                      </div>
                      <button onClick={() => setEditingSize(so)} className="p-1.5 hover:bg-secondary rounded-lg"><Pencil size={12} /></button>
                      <button onClick={() => setDeleteSizeId(so.id)} className="p-1.5 hover:bg-destructive/10 text-destructive rounded-lg"><Trash2 size={12} /></button>
                    </div>
                  ))}
                  {sizeOptions.length === 0 && <p className="text-xs text-muted-foreground text-center py-4">Sin opciones de talla. Agrega la primera.</p>}
                </div>
              </div>
            </div>
          )}

          {!variantProductId && (
            <p className="text-sm text-muted-foreground text-center py-8">Selecciona un producto para gestionar sus variantes de piedra y tallas.</p>
          )}
        </div>
      )}

      {/* Delete Category Dialog */}
      <AlertDialog open={!!deleteCategoryId} onOpenChange={(open) => !open && setDeleteCategoryId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar categoría?</AlertDialogTitle>
            <AlertDialogDescription>Esta acción no se puede deshacer. La categoría será eliminada permanentemente.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={() => { if (deleteCategoryId) { deleteCategory.mutate(deleteCategoryId); setDeleteCategoryId(null); } }} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Eliminar</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Product Dialog */}
      <AlertDialog open={!!deleteProductId} onOpenChange={(open) => !open && setDeleteProductId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar producto?</AlertDialogTitle>
            <AlertDialogDescription>Esta acción no se puede deshacer. El producto será eliminado permanentemente.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={() => { if (deleteProductId) { deleteProduct.mutate(deleteProductId); setDeleteProductId(null); } }} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Eliminar</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Stone Variant Dialog */}
      <AlertDialog open={!!deleteStoneId} onOpenChange={(open) => !open && setDeleteStoneId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar variante?</AlertDialogTitle>
            <AlertDialogDescription>Esta variante de piedra será eliminada permanentemente.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={() => { if (deleteStoneId) { deleteStone.mutate(deleteStoneId); setDeleteStoneId(null); } }} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Eliminar</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Size Option Dialog */}
      <AlertDialog open={!!deleteSizeId} onOpenChange={(open) => !open && setDeleteSizeId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar talla?</AlertDialogTitle>
            <AlertDialogDescription>Esta opción de talla será eliminada permanentemente.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={() => { if (deleteSizeId) { deleteSize.mutate(deleteSizeId); setDeleteSizeId(null); } }} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Eliminar</AlertDialogAction>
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
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
      />
    </div>
  );
}