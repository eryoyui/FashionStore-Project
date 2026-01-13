import { defineMiddleware } from 'astro/middleware';

export const onRequest = defineMiddleware(async (context, next) => {
  // Protección básica de /admin: requiere cookie de sesión (placeholder)
  if (context.url.pathname.startsWith('/admin')) {
    const cookie = context.cookies.get('sb-access-token');
    if (!cookie) {
      return new Response(null, {
        status: 302,
        headers: { Location: '/admin/login' }
      });
    }
  }

  const res = await next();
  // Seguridad
  res.headers.set('X-Frame-Options', 'DENY');
  res.headers.set('X-Content-Type-Options', 'nosniff');
  res.headers.set('Referrer-Policy', 'no-referrer');
  return res;
});
