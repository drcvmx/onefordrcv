# ONE · Soul Essence — Demo

> **Modo Demo** · Versión de presentación sin backend. Todos los datos viven en `localStorage` — no se requiere cuenta, base de datos ni credenciales.

---

## 🌐 Vista General

**ONE Soul Essence** es la plataforma digital de una marca holística mexicana. Incluye tienda de cristales y cuarzos, catálogo de cursos y talleres, directorio de terapias, retiros sagrados y una comunidad en video.

Este repositorio es una **demo estática** lista para correr en local o desplegar en cualquier hosting estático (Vercel, Netlify, GitHub Pages, etc.).

---

## ✨ Secciones del sitio

| Sección | Ruta | Descripción |
|---|---|---|
| **Inicio** | `/` | Hero, colección destacada y accesos rápidos |
| **Tienda** | `/tienda` | 52 productos reales (CUARZO · HOLÍSTICO) con imágenes del CDN |
| **Escuela** | `/escuela` | Cursos, talleres y retiros sagrados |
| **Terapias** | `/terapias` | Catálogo de sesiones de sanación |
| **Retiros** | `/retiros` | Viajes a lugares sagrados (Glastonbury, Egipto, Sedona…) |
| **Comunidad** | `/comunidad` | Videos de meditación y sanación |
| **Guía Angelical** | `/guia-angelical` | Oráculo y lecturas |
| **Admin** | `/admin` | Panel de administración (demo) |

---

## 🚀 Correr en local

```bash
# 1. Clonar el repositorio
git clone https://github.com/<tu-usuario>/one-soul-essence.git
cd one-soul-essence

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev
```

Abre `http://localhost:5173` en tu navegador.

> **No se necesita ninguna variable de entorno.** El cliente de Supabase está reemplazado por un mock que guarda todo en `localStorage`.

---

## 🔑 Acceso al panel Admin (Demo)

Navega a `/admin` e ingresa con:

| Campo | Valor |
|---|---|
| Email | cualquier email |
| Contraseña | `demo123` |

El panel permite gestionar productos, cursos, terapias, retiros y videos de comunidad. Los cambios se guardan en `localStorage` y persisten mientras no se borre el caché del navegador.

---

## 🏗️ Stack Tecnológico

- **React 18** + **TypeScript**
- **Vite** — bundler y dev server
- **Tailwind CSS** + **shadcn/ui** — diseño y componentes
- **Framer Motion** — animaciones y parallax
- **TanStack Query** — fetching y caché de datos
- **Zustand** — estado global (carrito)
- **Mock Supabase Client** — simula la API de Supabase con `localStorage`

---

## 📦 Estructura relevante

```
src/
├── data/
│   └── db_seed.ts          # Datos semilla: productos, cursos, terapias, retiros, videos
├── integrations/supabase/
│   ├── client.ts           # Apunta al mock en demo
│   └── mock-client.ts      # Motor de persistencia en localStorage
├── hooks/
│   ├── useProducts.ts      # Colecciones y productos
│   ├── useCart.ts          # Carrito de compras
│   └── useAuth.tsx         # Autenticación (demo)
└── pages/
    ├── Tienda.tsx           # Tienda principal
    ├── Escuela.tsx          # Cursos y talleres
    ├── Terapias.tsx         # Sesiones de sanación
    └── admin/               # Panel de administración
```

---

## 🛍️ Catálogo de Productos (Demo)

| Colección | Productos |
|---|---|
| ⬡ CUARZO | 45 piezas |
| ◈ HOLÍSTICO | 7 piezas |
| **Total** | **52 productos** |

Todos los productos usan imágenes reales del CDN de Shopify de la marca (verificadas como públicas y accesibles).

---

## 📝 Notas sobre el Demo

- Los datos se inicializan automáticamente al cargar el sitio por primera vez.
- Si quieres **reiniciar los datos** a los valores originales, abre DevTools → Application → Local Storage → borra las entradas `mock_supabase_db` y `mock_supabase_auth`.
- El carrito de compras funciona pero **no procesa pagos**.
- Los formularios de contacto y WhatsApp están deshabilitados en demo.

---

## 🏢 Producción

El sitio de producción usa **Supabase** como backend. Para conectar la base de datos real:

1. Crea un proyecto en [supabase.com](https://supabase.com)
2. Copia las variables de entorno:
   ```env
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
   ```
3. En `src/integrations/supabase/client.ts`, cambia la importación para usar el cliente real en lugar del mock.

---

<p align="center">
  Hecho con 💜 para <strong>ONE · Todos Somos Uno</strong>
</p>
