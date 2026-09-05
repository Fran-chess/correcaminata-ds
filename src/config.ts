// Configuración compartida entre páginas y componentes.
// (El link de inscripción y los contadores de recaudación siguen en src/pages/index.astro.)

/**
 * Pausa de "Retiro de kit".
 * Mientras no haya fechas confirmadas para la edición nueva, el header, el footer y la
 * página /retiro-kit muestran "(Próximamente)" y se ocultan las tarjetas con fechas y
 * lugares (quedan en el código, no se borran).
 * Para reactivar: poner en false y actualizar fechas y horarios en src/pages/retiro-kit.astro.
 */
export const retiroKitProximamente = true;
