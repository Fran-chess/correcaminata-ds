// Configuración compartida del sitio. Única fuente de verdad para los datos del evento,
// los links y los contadores: las páginas y los componentes importan de acá.

/**
 * Datos del evento. Fecha (7-feb-2027) y beneficiario (Hospice Mar del Plata) confirmados por la clienta
 * el 30-nov-2026. En banner, circuito y remeras la fecha está corregida sobre la pieza original
 * (ver imagenes-archivo/README.md) hasta que llegue la versión oficial de diseño.
 * Si algo cambia se actualiza acá y se propaga a títulos, textos, alternativos y metadatos.
 */
export const evento = {
	nombre: "Correcaminata Solidaria Dar Salud",
	edicion: 2027,
	distancia: "4K",
	/** Fecha ISO, para metadatos y datos estructurados. */
	fecha: "2027-02-07",
	fechaTexto: "Domingo 7 de febrero de 2027",
	fechaCorta: "7 FEB 2027",
	/**
	 * Hora de largada en formato "HH:MM" (hora de Argentina). Pendiente de confirmación: mientras sea null,
	 * la cuenta regresiva apunta al comienzo del día y el evento se agenda como de día completo.
	 */
	horaLargada: null as string | null,
	lugar: "Plaza España",
	direccion: "Av. Libertad y la Costa",
	retome: "Av. Constitución",
	ciudad: "Mar del Plata",
	beneficiario: "Hospice Mar del Plata",
	/** Sitio del beneficiario: a dónde lleva su logo en la tarjeta "Propósito benéfico". */
	beneficiarioSitio: "https://hospicemardelplata.org.ar/",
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

/**
 * Medición de visitas. Cada servicio se activa al pegar su identificador y solo corre en el sitio
 * publicado (no en `pnpm dev`). Con ambos en null no se carga ningún script de terceros.
 *  - cloudflareToken: Cloudflare Web Analytics (visitas, páginas y origen; sin cookies).
 *    Panel de Cloudflare > Analytics & Logs > Web Analytics > Add a site > copiar el "token".
 *  - ga4Id: Google Analytics 4 ("G-XXXXXXXXXX"). Además de visitas registra los clics en
 *    "Inscribirme" (evento `clic_inscribirme`, con la sección de origen) y en invitar/agendar.
 */
export const analitica = {
	cloudflareToken: null as string | null,
	ga4Id: null as string | null,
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
