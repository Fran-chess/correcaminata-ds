# Archivo de imágenes

Imágenes que **no forman parte del sitio publicado** pero se conservan en el repositorio.

Esta carpeta **no se despliega**: el deploy sube solo `dist/`, que Astro genera a partir de
`public/` y `src/`. Todo lo que está en `public/` sí se publica; por eso lo que no se usa vive acá.

## Estructura

| Carpeta | Contenido |
|---|---|
| `2026/` | Piezas de la edición 2026 (8 de febrero de 2026) que fueron reemplazadas. Recuperadas de git. |
| `2027-originales/` | Las piezas 2027 tal como las entregó la clienta, con su nombre original. Las que se usan están copiadas en `public/` con nombre propio (ver tabla). |
| `2027-descartadas/` | Piezas 2027 que no se publican por inconsistencias de contenido. |
| `sin-uso/` | Assets que ningún archivo de `src/` referencia. |

## Piezas 2027: de dónde sale cada imagen de `public/`

| Original | En el sitio | Sección |
|---|---|---|
| `2027-originales/imagen1.jpeg` | `public/banner.jpg` | Banner principal |
| `2027-originales/imagen2.jpeg` | `public/tusFotosAca.jpg` | Próximamente tus fotos acá |
| `2027-originales/imagen3.jpeg` | `public/zonaPet.jpg` | Zona Pet (versión con foto, remera 4K) |
| `2027-originales/imagen4.jpeg` | `public/remeras.jpg` | Remeras oficiales |
| `2027-originales/imagen5.jpeg` | `public/circuito.jpg` | Circuito |

## Descartadas y por qué

- `2027-descartadas/imagen6.jpeg`: Zona Pet ilustrada. La remera de la corredora dice "5K | 10K"
  y el evento es 4K. Se usó un tiempo; se reemplazó por imagen3.
- `2027-descartadas/imagen7.jpeg`: remera con mapa. Dice 08/02/27 (el resto dice 31/01/27),
  mezcla 4K, 5K y 10K, trae otra lista de sponsors y marca de MGP Turismo / Corre Cuida Integra.
  Pendiente de confirmación con la clienta (ver `pendientes-antonella.md`).

## Sin uso

- `favicon.svg`, `icon-512x512.png`: el sitio usa `icon-192x192.png` como favicon. El de 512
  volvería a `public/` si algún día se agrega un web manifest (PWA).
- `sitio-oficial.svg`: sin referencias en el código.
- `astro.svg`, `background.svg`: restos de la plantilla inicial de Astro (`src/assets/`).

## Para volver a usar algo

Copiarlo a `public/` (o a `src/assets/` si se importa desde código) y referenciarlo desde el
componente que corresponda. No hace falta nada más.
