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

## Agente semanal (reglas que antes iban en el prompt de la rutina)

- Lee también la skill `kalmaa-branding` si está disponible.
- Kalmaa es «el ManyChat en español» para cualquier negocio: no ataques búsquedas de tatuaje (son de Inkup) ni reutilices textos o código de Inkup. Las promesas prohibidas están en `config.forbiddenClaims` y no se tocan `config.protectedPaths`.
- Stack: Astro 7. Compila con `npm ci && npm run build` (Astro pide Node >= 22.23; si la versión instalada es menor, instala una compatible antes) y audita también en vivo con `--source live`.
- Google Drive, solo lectura: el documento «00 MAPA DE PROYECTOS» y la carpeta «Kalmaa · ManyChat en español».

## Puerta (fusión automática)

`.github/workflows/seo-gate.yml` ejecuta la puerta del kit (`bin/gate.mjs`) en cada PR de una rama `seo/`: compila la base y el PR, audita los dos y deja un comentario fijo con lo que haría y el estado `seo-gate`. Está en **modo activo** desde el 15 dic 2026 (`SEO_GATE_MODE: activo`; para volver a sombra, cambia esa línea): fusiona `seo:datos` al pasar, `seo:tecnico` con Vercel en verde y `seo:contenido` 48 h después si nadie pone la etiqueta `seo:veto`; `seo:decision` nunca. Reglas completas en el README del kit.

## En local
Con el kit clonado al lado (`../seo-geo-kit`):

```bash
node ../seo-geo-kit/bin/validate.mjs --project .
node ../seo-geo-kit/bin/collect.mjs  --project . --dry-run   # plan y coste, sin llamadas
npm run build && node ../seo-geo-kit/bin/audit.mjs --project . --source build
node ../seo-geo-kit/bin/audit.mjs --project . --source live
```

Credenciales (solo en el entorno de la rutina o en tu shell, nunca en el repo): `GSC_SERVICE_ACCOUNT` (JSON de la cuenta de servicio con acceso a `sc-domain:kalmaa.io`) y `APIFY_TOKEN`.
