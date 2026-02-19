

# Plan: Retiros como Página Independiente con Acceso en Header

## Resumen Ejecutivo
Extraer la sección de Retiros de la página de Escuela para convertirla en una página independiente `/retiros`, añadiendo acceso directo desde el menú principal del Header y el Footer.

---

## Cambios a Realizar

### 1. Crear Nueva Página de Retiros
**Archivo nuevo: `src/pages/Retiros.tsx`**

Página independiente que:
- Reutiliza el componente existente `RetreatsSection` como contenido principal
- Añade un Hero propio con imagen cinematográfica y título
- Incluye SEO específico para retiros (title, description, keywords, schema)
- Mantiene el look premium consistente con el resto del sitio

La estructura será:
```text
+---------------------------+
|      Hero con imagen      |
|   "Retiros Espirituales"  |
+---------------------------+
|                           |
|   RetreatsSection         |
|   (componente existente)  |
|                           |
+---------------------------+
|        Footer             |
+---------------------------+
```

---

### 2. Añadir Ruta en App.tsx
**Archivo: `src/App.tsx`**

- Importar la nueva página `Retiros`
- Añadir ruta `/retiros` antes de la ruta catch-all

---

### 3. Añadir "RETIROS" al Header Principal
**Archivo: `src/components/layout/Header.tsx`**

Modificar el array `rightNavLinks` para incluir RETIROS:

```text
Antes:
GUÍA ESPIRITUAL | ESCUELA | COMUNIDAD

Después:
GUÍA ESPIRITUAL | ESCUELA | RETIROS | COMUNIDAD
```

El menú móvil también se actualizará automáticamente (usa `allNavLinks`).

---

### 4. Añadir "Retiros" al Footer
**Archivo: `src/components/layout/Footer.tsx`**

Añadir al array `navLinks`:
```text
Antes:
Inicio, Tienda, Terapias, Guía Angelical, Escuela, Comunidad

Después:
Inicio, Tienda, Terapias, Guía Angelical, Escuela, Retiros, Comunidad
```

---

### 5. Mantener Referencia en Página de Escuela
**Archivo: `src/pages/Escuela.tsx`**

Reemplazar la llamada a `<RetreatsSection />` por un bloque de redirección visual:

```text
+----------------------------------------+
|  🏔️ Retiros Espirituales               |
|  Viajes iniciáticos a lugares sagrados |
|                                        |
|  [Conocer nuestros retiros →]          |
+----------------------------------------+
```

Esto mantiene coherencia y guía a usuarios que lleguen directamente a Escuela.

---

### 6. Actualizar Índice de Búsqueda Global
**Archivo: `src/data/searchIndex.ts`**

Añadir los 5 retiros al índice de búsqueda para que aparezcan en resultados de Cmd+K:
- Egipto Místico
- Glastonbury
- Chichén Itzá
- México Mágico
- Sedona

Cada uno enlazará a `/retiros#[retreat-id]` o simplemente a `/retiros`.

---

## Archivos a Modificar/Crear

| Archivo | Acción |
|---------|--------|
| `src/pages/Retiros.tsx` | Crear |
| `src/App.tsx` | Editar (añadir ruta) |
| `src/components/layout/Header.tsx` | Editar (añadir link) |
| `src/components/layout/Footer.tsx` | Editar (añadir link) |
| `src/pages/Escuela.tsx` | Editar (reemplazar sección por CTA) |
| `src/data/searchIndex.ts` | Editar (añadir retiros) |

---

## Detalles Tecnicos

### Nueva Página Retiros.tsx
```tsx
// Estructura simplificada
import Layout from "@/components/layout/Layout";
import SEO from "@/components/seo/SEO";
import RetreatsSection from "@/components/escuela/RetreatsSection";
import meditationSpace from "@/assets/meditation-space.jpg";

export default function Retiros() {
  return (
    <Layout>
      <SEO 
        title="Retiros Espirituales | ONE Somos Uno"
        description="Viajes iniciáticos a lugares sagrados..."
        keywords="retiro espiritual, egipto, glastonbury, sedona..."
        url="/retiros"
      />
      
      {/* Hero */}
      <section className="relative h-[60vh] ...">
        <img src={meditationSpace} ... />
        <h1>Retiros Espirituales</h1>
        <p>Viajes iniciáticos para recordar quién eres</p>
      </section>
      
      {/* Contenido principal */}
      <RetreatsSection />
    </Layout>
  );
}
```

### Actualización Header.tsx
```tsx
const rightNavLinks = [
  { name: "GUÍA ESPIRITUAL", path: "/guia-angelical" },
  { name: "ESCUELA", path: "/escuela" },
  { name: "RETIROS", path: "/retiros" },  // Nuevo
  { name: "COMUNIDAD", path: "/comunidad" },
];
```

### CTA en Escuela.tsx (reemplazo de RetreatsSection)
```tsx
<section className="section-padding">
  <div className="container mx-auto">
    <div className="bg-card rounded-2xl border p-8 text-center">
      <Compass className="h-12 w-12 text-primary mx-auto mb-4" />
      <h2 className="font-serif text-3xl">Retiros Espirituales</h2>
      <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
        Viajes iniciáticos a lugares sagrados del planeta...
      </p>
      <Link 
        to="/retiros"
        className="inline-flex items-center gap-2 mt-6 px-8 py-3 
                   bg-primary text-primary-foreground rounded-full"
      >
        Conocer nuestros retiros
        <ArrowRight size={18} />
      </Link>
    </div>
  </div>
</section>
```

---

## Resultado Final

- Nueva URL: `/retiros` con página completa y SEO
- Header: 7 items (INICIO | TIENDA | TERAPIAS | GUÍA ESPIRITUAL | ESCUELA | RETIROS | COMUNIDAD)
- Footer: Link a Retiros añadido
- Escuela: CTA elegante que redirige a la nueva página
- Búsqueda global: Los 5 retiros aparecerán en resultados

