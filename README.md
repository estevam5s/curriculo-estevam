# Currículo de Estevam Souza

https://curriculo-estevam.vercel.app

Astro. Perfil, carreira, competências e projetos do painel (/admin/career, /admin/about, /admin/work).

## De onde vem o conteúdo

O site lê o MCP público `https://www.estevamsouza.com.br/api/mcp/publico` (só leitura, só o que está publicado), pelas ferramentas: perfil, curriculo, projetos.
O que muda no painel aparece aqui em até um minuto. Se o painel sair do ar, o site usa a última cópia que leu ou `src/lib/reserva.json`.
`/api/estado` diz de onde veio a última leitura (`mcp`, `copia` ou `reserva`) e alimenta a tela Sites ligados do painel.

O conteúdo que ficava nos arquivos está guardado em `conteudo-antigo/`. Ele não entra no site.

## Comandos

```bash
npm install
npm run dev
npm run reserva   # atualiza a cópia de reserva antes de publicar
../publicar-vercel.sh curriculo
```

`PAINEL_MCP` troca o endereço do painel, para testar localmente.
