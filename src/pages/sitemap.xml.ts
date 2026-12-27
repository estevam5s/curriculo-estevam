import type { APIRoute } from 'astro'
import { LEGAL_LINKS } from '../lib/legal.mjs'

export const GET: APIRoute = ({ site }) => new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/', '/legal', ...LEGAL_LINKS.map(([h]) => h)].map((u) => `<url><loc>${new URL(u, site)}</loc></url>`).join('')}</urlset>`, { headers: { 'content-type': 'application/xml' } })
