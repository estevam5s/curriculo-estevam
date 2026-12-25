import { defineConfig } from 'astro/config'
import vercel from '@astrojs/vercel'

// A página é montada no servidor, com os dados lidos do painel pelo MCP.
export default defineConfig({ site: 'https://curriculo-estevam.vercel.app', output: 'server', adapter: vercel() })
