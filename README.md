# FashionMarket · Astro 5 Hybrid

Arquitectura base para tienda de moda masculina premium. Stack: Astro 5 (output: hybrid), Tailwind CSS, Supabase (DB, Auth, Storage) y Nano Stores para estado del carrito.

## Estructura de carpetas

- public/fonts: fuentes de marca
- src/components/ui: componentes UI genéricos (Button, CartSlideOver)
- src/components/product: componentes de producto (Card, Gallery)
- src/components/islands: componentes interactivos React (AddToCartButton, CartIcon)
- src/layouts: BaseLayout, PublicLayout, AdminLayout
- src/lib: supabase client y utilidades
- src/pages: SSG (catálogo, ficha, categoría) y SSR (carrito, admin)
- src/stores: Nano Store `cart.ts`
- src/middleware.ts: protección básica de `/admin`
- src/styles/tailwind.css: estilos Tailwind

## Tailwind de marca
Paleta en `tailwind.config.mjs`:
- brand.navy #0B1F3A
- brand.carbon #2B2D31
- brand.offwhite #F7F7F5
- brand.leather #8B5E3C
- brand.gold #C2A671

Fuentes: serif `Playfair Display`, sans `Inter`. Añadir archivos en `public/fonts` y definir `@font-face` si se usan self-hosted.

## Supabase

### Variables entorno
Configura `.env`:
- SUPABASE_URL
- SUPABASE_ANON_KEY
- SITE_URL

### Esquema y RLS
Ejecuta `supabase.sql` en el SQL Editor de Supabase para crear `categories`, `products`, `admins` y políticas RLS:
- Lectura pública en catálogo
- Escritura solo admins: añade IDs de usuarios a `admins`

### Storage
Crea bucket `products-images` en Supabase Storage. Las políticas en `supabase.sql` permiten:
- Select público
- Insert/Update/Delete solo admins autenticados

## Desarrollo
```bash
npm run dev
```

## Notas
- Para SSR con sesiones robustas en `/admin`, se recomienda `@supabase/ssr` con cookies. Este scaffold usa el client público para lecturas y protege `/admin` con cookie `sb-access-token`.
