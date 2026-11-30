# Archivo de imágenes

Imágenes que **no forman parte del sitio publicado** pero se conservan en el repositorio.

Esta carpeta **no se despliega**: el deploy sube solo `dist/`, que Astro genera a partir de
`src/` y `public/`. Las piezas y logos que sí se publican viven en `src/assets/` (Astro las
optimiza en el build) y en `public/` quedan solo el logo y el favicon.

## Estructura

| Carpeta | Contenido |
|---|---|
| `2026/` | Piezas de la edición 2026 (8 de febrero de 2026) que fueron reemplazadas. Recuperadas de git. |
| `2027-originales/` | Las piezas 2027 tal como las entregó la clienta, con su nombre original. Las que se usan están copiadas en `src/assets/piezas/` con nombre propio (ver tabla). |
| `2027-descartadas/` | Piezas 2027 que no se publican por inconsistencias de contenido. |
| `sin-uso/` | Assets que ningún archivo de `src/` referencia. |

## Piezas 2027: de dónde sale cada imagen del sitio

| Original | En el sitio | Sección |
|---|---|---|
| `2027-originales/imagen1.jpeg` | `src/assets/piezas/banner.jpg` | Hero (y la imagen para compartir en redes) |
| `2027-originales/imagen2.jpeg` | `src/assets/piezas/tus-fotos.jpg` | Busca tus fotos (se muestra cuando hay link de fotos) |
| `2027-originales/imagen3.jpeg` | `src/assets/piezas/zona-pet.jpg` | Zona Pet (versión con foto, remera 4K) |
| `2027-originales/imagen4.jpeg` | `src/assets/piezas/remeras.jpg` | Qué incluye tu inscripción |
| `2027-originales/imagen5.jpeg` | `src/assets/piezas/circuito.jpg` | Circuito |

`2027-originales/hospice/` tiene el PDF del logo de Hospice Mar del Plata (beneficiario 2027) y las
tres partes separadas en PNG transparente a 600 dpi: paleta y tipografía, logo horizontal y vertical.
La horizontal está copiada como `src/assets/beneficiario/hospice.png` (tarjeta "Propósito benéfico").

**Fecha corregida (30-nov-2026).** La clienta confirmó el domingo 7 de febrero de 2027, pero banner,
remeras y circuito traen dibujado 31·01·27. Las copias de `src/assets/piezas/` ya no son idénticas
a los originales: dicen 07·02·27, armado con los dígitos de la propia pieza (el 0, el 2 y el 7
existen en "31·01·27") y el fondo reconstruido. Los originales de esta carpeta no se tocaron.
Cuando la diseñadora entregue las piezas oficiales con la fecha nueva, reemplazar las tres.

Los logos de sponsors (edición 2026, pendientes de reemplazo) están en `src/assets/sponsors/`,
uno por archivo con nombre de la empresa.

## Descartadas y por qué

- `2027-descartadas/imagen6.jpeg`: Zona Pet ilustrada. La remera de la corredora dice "5K | 10K"
  y el evento es 4K. Se usó un tiempo; se reemplazó por imagen3.
- `2027-descartadas/imagen7.jpeg`: remera con mapa. Dice 08/02/27 (el resto dice 31/01/27),
  mezcla 4K, 5K y 10K, trae otra lista de sponsors y marca de MGP Turismo / Corre Cuida Integra.
  Pendiente de confirmación con la clienta (ver `pendientes-antonella.md`).

## Sin uso

- `gente_corriendo.jpg`: foto de una largada (remeras rosas, arco "Deportes Mar del Plata"),
  1024px, que no corresponde a la estética de la campaña. Se quitó de la home el 5-sep-2026;
  cuando haya una foto real de la correcaminata, se puede sumar a la sección "Moverse, chequearse,
  respirar".
- `favicon.svg`, `icon-512x512.png`: el sitio usa `icon-192x192.png` como favicon. El de 512
  volvería a `public/` si algún día se agrega un web manifest (PWA).
- `sitio-oficial.svg`: sin referencias en el código.
- `astro.svg`, `background.svg`: restos de la plantilla inicial de Astro (`src/assets/`).

## Para volver a usar algo

Copiarlo a `src/assets/` (imágenes que se importan desde un componente y Astro optimiza) o a
`public/` (archivos que se sirven tal cual) y referenciarlo desde el componente que corresponda.
