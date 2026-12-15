# SEO y GEO · kalmaa.io

Agente SEO/GEO semanal con el motor compartido [`CtoConnectattoo/seo-geo-kit`](https://github.com/CtoConnectattoo/seo-geo-kit). Aquí solo vive la configuración del proyecto; el colector, la auditoría y el playbook están en el kit.

| Archivo | Qué es |
|---|---|
| `config.json` | Dominio, propiedad de Search Console, mercados, umbrales, tope de Apify (6 $/mes), promesas prohibidas, páginas protegidas y receta de página |
| `keywords.json` | Keywords con volumen y su URL (`primary`, `secondary`, `backlog`, `watch`, `discard`) |
| `geo-queries.json` | Preguntas que se hacen cada semana a Google (AI Overview y AI Mode), ChatGPT y Perplexity |
| `history/AAAA-MM-DD/` | Datos de cada semana (Search Console, SERP, GEO, volúmenes) |
| `reports/AAAA-MM-DD.md` | Informe semanal |

## Reglas que mandan
`CLAUDE.md` del repo y la skill `kalmaa-branding`. Kalmaa es «el ManyChat en español» para cualquier negocio; lo de tatuaje es de Inkup (inkup.io) y no se ataca desde aquí. No se reutilizan textos, keywords ni código de Inkup.

## En local
Con el kit clonado al lado (`../seo-geo-kit`):

```bash
node ../seo-geo-kit/bin/validate.mjs --project .
node ../seo-geo-kit/bin/collect.mjs  --project . --dry-run   # plan y coste, sin llamadas
npm run build && node ../seo-geo-kit/bin/audit.mjs --project . --source build
node ../seo-geo-kit/bin/audit.mjs --project . --source live
```

Credenciales (solo en el entorno de la rutina o en tu shell, nunca en el repo): `GSC_SERVICE_ACCOUNT` (JSON de la cuenta de servicio con acceso a `sc-domain:kalmaa.io`) y `APIFY_TOKEN`.
