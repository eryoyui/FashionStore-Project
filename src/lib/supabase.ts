import { createClient } from '@supabase/supabase-js';

// Singleton browser client (public anon key)
let browserClient: ReturnType<typeof createClient> | null = null;
export function supabaseBrowser() {
  if (!browserClient) {
    const url = import.meta.env.SUPABASE_URL as string;
    const key = import.meta.env.SUPABASE_ANON_KEY as string;
    browserClient = createClient(url, key, {
      auth: {
        persistSession: true,
        autoRefreshToken: true
      }
    });
  }
  return browserClient!;
}

// Server-side client (SSR): for protected routes/admin.
// Recommendation: use @supabase/ssr's createServerClient with cookies.
// Default: uses public anon key (read-only). For writes, use supabaseService() con clave de servicio solo en servidor.
export function supabaseServer() {
  const url = import.meta.env.SUPABASE_URL as string;
  const key = import.meta.env.SUPABASE_ANON_KEY as string;
  return createClient(url, key);
}

// Server-side service client (NO enviar al navegador)
// Usa la clave de servicio para operaciones privilegiadas (p.ej. tareas administrativas en SSR).
// Asegúrate de usarlo únicamente en rutas/próxys SSR y nunca en código que se ejecute en cliente.
export function supabaseService() {
  const url = import.meta.env.SUPABASE_URL as string;
  const serviceKey = import.meta.env.SUPABASE_SERVICE_ROLE as string | undefined;
  if (!serviceKey) {
    throw new Error('SUPABASE_SERVICE_ROLE no está configurado en el entorno del servidor.');
  }
  return createClient(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  });
}
