// Configuración compartida del sitio. Única fuente de verdad para los datos del evento,
// los links y los contadores: las páginas y los componentes importan de acá.

/**
 * Datos del evento, tal como figuran en las piezas gráficas 2027 publicadas (banner, circuito, remeras).
 * Fecha y distancia están pendientes de confirmación con la clienta (ver pendientes-antonella.md):
 * si cambian, se actualizan acá y se propagan a títulos, textos, alternativos y metadatos.
 */
export const evento = {
	nombre: "Correcaminata Solidaria Dar Salud",
	edicion: 2027,
	distancia: "4K",
	/** Fecha ISO, para metadatos y datos estructurados. */
	fecha: "2027-01-31",
	fechaTexto: "Domingo 31 de enero de 2027",
	fechaCorta: "31 ENE 2027",
	lugar: "Plaza España",
	direccion: "Av. Libertad y la Costa",
	retome: "Av. Constitución",
	ciudad: "Mar del Plata",
	beneficiario: "Cooperadora de los Hospitales Materno Infantil e Interzonal",
} as const;

/** Link de inscripción. Todavía apunta al evento 2026 de masentrada: reemplazar cuando exista el 2027. */
export const inscripcionUrl =
	"https://www.masentrada.app/events/correcaminata-solidaria-dar-salud?referred_by=da427937-1d66-4a1b-a522-2efa9c4513b1";

/** Carpeta con las fotos del evento. Mientras sea null, la sección "Busca tus fotos" no se muestra. */
export const fotosUrl: string | null = null;

/**
 * Recaudación. Se actualiza a mano (no hay API).
 * Con ambos valores en 0 la sección de contadores no se muestra.
 */
export const recaudacion = {
	monto: 0,
	inscriptos: 0,
};

/** Contacto y redes de Dar Salud. */
export const darSalud = {
	sitio: "https://darsalud.com.ar/",
	telefono: "0810 333 3277",
	telefonoHref: "tel:08103333277",
	instagramUsuario: "darsalud.arg",
	instagram: "https://www.instagram.com/darsalud.arg/",
	facebook: "https://facebook.com/darsaludmdp",
	linkedin: "https://linkedin.com/company/dar-salud-mar-del-plata",
} as const;

/**
 * Pausa de "Retiro de kit".
 * Mientras no haya fechas confirmadas para la edición nueva: el header no lo muestra en desktop; el menú,
 * el footer y la página /retiro-kit dicen "(Próximamente)" y no se listan puntos de retiro.
 * Para reactivar: poner en false y cargar los puntos de retiro en src/pages/retiro-kit.astro.
 */
export const retiroKitProximamente = true;
