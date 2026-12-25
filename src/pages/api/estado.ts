import type { APIRoute } from 'astro'
import { estado } from '../../lib/painel.mjs'

const contar = (c: { experiencias: unknown[]; formacao: unknown[] } | null) => (c ? c.experiencias.length + c.formacao.length : 0)
export const GET: APIRoute = async () => new Response(JSON.stringify(await estado('curriculo', {}, contar as never)), {
  headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
})
