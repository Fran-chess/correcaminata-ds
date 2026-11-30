# Pendientes para conversar con Antonella (clienta)

Landing Correcaminata Solidaria Dar Salud, edición 2027.
Actualizado: 30 de noviembre de 2026.

---

## 0. Pedido de contenido para que la página conecte (prioridad)

La landing hoy informa, pero casi no cuenta nada: no hay personas reales, no dice a qué hora se
larga ni cuánto sale, y a Hospice solo lo nombra. Con este material se arman las secciones nuevas
(datos del día, preguntas frecuentes, Hospice, edición 2026). Se puede mandar por WhatsApp o mail,
en el formato que le quede cómodo.

1. **Hora de largada** y, si hay, hora de concentración o entrada en calor. Hoy la cuenta regresiva
   del sitio y el evento de calendario apuntan al día, sin hora (`evento.horaLargada` en
   `src/config.ts`).
2. **Inscripción:** hasta qué fecha se puede inscribir y si hay cupo máximo. (El precio no se
   publica en la landing por decisión del 30-nov-2026: se ve en el sitio de inscripción.)
3. **Cronograma del día:** qué pasa y a qué hora (acreditación, entrada en calor, largada,
   sorteos, cierre).
4. **Preguntas que la gente siempre hace.** Como base: ¿qué pasa si llueve?, ¿hay edad mínima?,
   ¿pueden ir menores solos?, ¿se puede ir con cochecito?, ¿hay guardarropa y baños?, ¿dónde se
   estaciona?, ¿hay puestos de hidratación?, ¿se cronometra o es recreativa?, ¿qué necesita el
   perro para participar (correa, vacunas)?
5. **Hospice Mar del Plata:** la tarjeta "Propósito benéfico" ya cuenta qué hace, con un texto
   armado el 30-nov-2026 a partir de notas de prensa local: "una ONG que brinda cuidados paliativos
   gratuitos a personas con enfermedades avanzadas y acompaña a sus familias. Su equipo de
   voluntarios trabaja para que nadie atraviese esa etapa en soledad". Falta: **que ella o alguien
   de Hospice le dé el visto bueno**, y si quieren sumar a qué se destina lo recaudado y el link
   a su sitio o redes.
6. **Edición 2026 en números:** cuántas personas participaron.
7. **Fotos de la edición 2026:** entre 8 y 12, horizontales, en buena calidad, con gente (largada,
   familias, mascotas, llegada). Confirmar que se pueden publicar.
8. **Testimonios:** una o dos frases de participantes del año pasado, con nombre de pila.
9. **Instagram:** ¿quieren que la página muestre las últimas publicaciones de @darsalud.arg?

## 0 bis. Medición de visitas (para definir con Fran)

El sitio quedó preparado para medir, pero no mide nada hasta cargar un identificador en
`src/config.ts` (`analitica`):

- **Cloudflare Web Analytics** (visitas, páginas, de dónde llega la gente; sin cookies). Falta
  crear el sitio en el panel de Cloudflare y pegar el token.
- **Google Analytics 4** (lo anterior más los clics en "Inscribirme", por sección, y en invitar y
  agendar). Solo si Dar Salud ya usa GA o quiere ver esos números: necesitamos su ID `G-…`.
- Las inscripciones que llegan desde la landing ya se pueden ver del lado de masentrada: el link
  lleva el código `referred_by`.

## 1. Retiro de kit

**Estado en la landing:** pausado, no borrado. El header, el footer y la página `/retiro-kit`
muestran "Retiro de kit (Próximamente)". Las tarjetas con fechas y lugares de 2026 quedaron
ocultas en el código. Cuando llegue la info se reactiva desde `src/config.ts` y se cargan los
datos en `src/pages/retiro-kit.astro`.

**Qué pedirle a Antonella** (para cada punto de retiro; en 2026 fueron dos: Paseo Aldrey y
Dar Salud Casa Central):

1. **Lugar:** nombre del lugar y dirección completa (calle, número, localidad).
2. **Fechas:** día o días de retiro, con día de la semana. Si son varios días seguidos, confirmar
   si el horario es el mismo todos los días.
3. **Horario:** desde y hasta qué hora. En 2026 un punto tenía un único horario (18:00) y el otro
   una franja (10:00 a 16:00).
4. **Último día y opción el día del evento:** ¿hay retiro en Plaza España la mañana de la
   correcaminata? ¿Hasta cuándo se puede retirar?
5. **Requisitos para retirar:** ¿sigue siendo el QR de inscripción que llega por mail? ¿Piden DNI?
   ¿Puede retirar otra persona por mí (retiro por terceros) y con qué?
6. **Qué incluye el kit:** en 2026 decía remera oficial y dorsal. ¿Se agrega algo (bolsa, agua,
   pañuelo para mascotas de Zona Pet)?
7. **Talles:** ¿se elige talle al inscribirse? ¿Se puede cambiar el talle al retirar?
8. **Gente de afuera de Mar del Plata:** ¿hay envíos o retiro alternativo?
9. **Contacto para dudas del retiro:** teléfono o WhatsApp que se pueda publicar.
10. **Cuándo publicarlo:** fecha a partir de la cual quiere que la página deje de decir
    "Próximamente".

**Plantilla para que ella la complete** (una por punto de retiro):

```
Punto de retiro: ______________________________
Dirección:       ______________________________
Fechas:          ______________________________
Horario:         ______________________________
Requisitos:      ______________________________
Contacto:        ______________________________
```

---

## 2. Otros temas que también dependen de ella

Agregados a esta nota porque surgieron al actualizar la landing. Se pueden tratar en la misma
charla o sacar de acá si preferís llevarlos por separado.

1. **Fecha y distancia oficial.** RESUELTO (30-nov-2026): la fecha es el domingo 7 de febrero
   de 2027 y ya está en los textos del sitio. Banner, circuito y remeras traían dibujado
   31/01/27: en el sitio ya dicen 07·02·27, corregido sobre la pieza original con sus propios
   dígitos. Falta: **pedir a la diseñadora las tres piezas oficiales con la fecha nueva** (las van a
   necesitar también para redes) y reemplazar las corregidas. Confirmar que sigue siendo 4K
   (imagen7 mezclaba 4K, 5K y 10K y traía otra lista de sponsors).
2. **Zona Pet.** En la landing quedó la versión con foto (imagen3), cuya remera dice 4K. La
   versión ilustrada (imagen6) se descartó porque su remera dice "5K | 10K". Si quieren usar la
   ilustrada, pedir a la diseñadora una versión con la remera en 4K.
   Además, la pieza trae dibujado un botón con la URL "correcaminata-darsalud.com.ar". En el
   sitio ese botón no lleva a ningún lado y la gente va a querer tocarlo. Pedir a la diseñadora
   una **versión web de la misma gráfica sin el botón de la URL**. Mientras llega, la landing lo
   tapa con un botón real de inscripción.
3. **Link de inscripción 2027.** El botón "Inscribirme" todavía apunta al evento 2026 de
   masentrada. Necesitamos la URL del evento nuevo.
4. **Sponsors 2027.** Lista final y logos (preferentemente PNG con fondo transparente o SVG,
   de tamaño razonable). Según la remera 2027: Sancor Seguros, Prevención Salud, Atilra,
   DarSalud, SanCor Salud, Iprofes, Grupo Sancor Seguros, Provincia, NuproAgro, Farmalink,
   Plenitud, Agupertino, Paseo Aldrey, Automotores del Sur. ¿Sigue Clínica Colón? ¿Dibu 23 Agua?
5. **Animalia.** El texto de Zona Pet dice "Junto a Animalia". ¿Sigue siendo parte en 2027?
6. **Beneficiario.** RESUELTO (30-nov-2026): Hospice Mar del Plata. Su logo (PDF con paleta,
   versión horizontal y vertical) se separó en `imagenes-archivo/2027-originales/hospice/`; la
   horizontal se muestra en la tarjeta "Propósito benéfico" y la Cooperadora salió de la grilla de
   sponsors. Falta: un texto corto que cuente qué hace Hospice (hoy la tarjeta solo lo nombra) y,
   si tienen, el link a su sitio o redes.
7. **Recaudación.** Hoy la sección muestra un mensaje en lugar del contador. ¿Cuándo empieza a
   informar montos e inscriptos, y quién los pasa? Se cargan a mano.
8. **Versiones para celular.** Desde el 5-sep-2026 el hero muestra fecha, lugar y distancia en
   texto, así que ya no es urgente. Si el diseñador entrega una versión vertical del banner con
   texto más grande, se puede sumar como imagen alternativa para celular.
9. **Logos de sponsors.** Los actuales (2026) vienen con fondo gris y pesan 4-5 MB cada uno; el sitio
   los reduce en el build y disimula el fondo, pero para 2027 conviene pedirlos con fondo transparente
   (PNG o SVG).
10. **Fotos del evento.** Después de la correcaminata, el link a la carpeta de fotos para
   activar "Busca tus fotos" (`fotosUrl` en `src/config.ts`; la sección no se muestra hasta entonces).
