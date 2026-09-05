# Landing Correcaminata Solidaria Dar Salud

Sitio de una página para la correcaminata solidaria de Dar Salud en Mar del Plata.
Astro 5, sin frameworks de UI: HTML, CSS con variables y algo de JavaScript por componente.

Producción: [correcaminata-darsalud.com.ar](https://correcaminata-darsalud.com.ar), en Cloudflare Pages.

## Comandos

Se ejecutan desde una terminal de Windows en esta carpeta (Node 22 y pnpm instalados ahí).

```sh
pnpm install    # dependencias
pnpm dev        # servidor local en http://localhost:4321
pnpm build      # genera el sitio en ./dist/ (optimiza las imágenes de src/assets)
pnpm preview    # sirve ./dist/ para revisarlo antes de publicar
```

Publicar: `pnpm build` y después `npx wrangler pages deploy dist`.

## Dónde se edita cada cosa

| Qué | Dónde |
|---|---|
| Fecha, lugar, distancia, beneficiario | `src/config.ts` (`evento`) |
| Link de inscripción | `src/config.ts` (`inscripcionUrl`) |
| Contador de recaudación e inscriptos (la sección aparece con valores > 0) | `src/config.ts` (`recaudacion`) |
| Carpeta de fotos (activa la sección "Busca tus fotos") | `src/config.ts` (`fotosUrl`) |
| Pausa o activación de "Retiro de kit" | `src/config.ts` (`retiroKitProximamente`) |
| Puntos de retiro de kit | `src/pages/retiro-kit.astro` (`puntosDeRetiro`) |
| Teléfono, sitio y redes de Dar Salud | `src/config.ts` (`darSalud`) |
| Sponsors (nombres y logos) | `src/components/Sponsors.astro` y `src/assets/sponsors/` |
| Piezas gráficas (banner, circuito, remera, Zona Pet, fotos) | `src/assets/piezas/` |
| Orden de las secciones | `src/pages/index.astro` |
| Colores, tipografía, espaciado, botones | `src/layouts/Layout.astro` |
| Íconos | `src/components/Icon.astro` |

## Estructura

```text
src/
├── config.ts             Datos del evento, links, contadores y flags
├── assets/
│   ├── piezas/           Piezas de la campaña (Astro genera WebP y srcset en el build)
│   └── sponsors/         Logos de sponsors
├── layouts/Layout.astro  Documento HTML, metadatos, Open Graph y estilos globales
├── pages/                index.astro (home) y retiro-kit.astro
└── components/           Una sección por archivo, más MediaFrame (imágenes), Icon (SVG) y SectionTitle
public/                   Solo logo y favicon (todo se publica tal cual)
imagenes-archivo/         Piezas reemplazadas o descartadas (no se publica, ver su README)
pendientes-antonella.md   Temas a confirmar con la clienta
```
