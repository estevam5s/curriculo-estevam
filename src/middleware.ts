import { defineMiddleware } from 'astro:middleware'

// A Vercel guarda a página por 30 segundos: o que muda no painel aparece em menos de um minuto.
export const onRequest = defineMiddleware(async ({ url }, next) => {
  const r = await next()
  if (r.status === 200 && url.pathname !== '/api/estado') r.headers.set('cache-control', 'public, max-age=0, s-maxage=30, stale-while-revalidate=30')
  return r
})
