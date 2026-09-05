# Pendientes para conversar con Antonella (clienta)

Landing Correcaminata Solidaria Dar Salud, edición 2027.
Actualizado: 5 de septiembre de 2026.

---

## 1. Retiro de kit (prioridad)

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

1. **Fecha y distancia oficial.** Las piezas de diseño no coinciden: banner, circuito y remeras
   dicen domingo 31/01/27 y 4K; otra versión de remeras con mapa (imagen7) dice 08/02/27 (tres
   veces), mezcla "4K | 10K" en la largada con "Retome 5K", trae otra lista de sponsors (OSDE,
   Avalian, imos, La Segunda, Pieriën, Aguas de Mar del Plata, EMDER MGP, Bonano, Havanna,
   Grupo MDP) y marca de MGP Turismo y Cultura / "Corre Cuida Integra", con acentos naranjas que
   el resto de las piezas no tiene. ¿Cuál es la versión vigente? Hasta confirmar, imagen7 no se
   publica y no se cambiaron fechas en los textos.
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
6. **Beneficiario.** ¿Lo recaudado va de nuevo a la Cooperadora de los Hospitales Materno
   Infantil e Interzonal?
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
