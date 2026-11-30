// Fechas del evento, links de calendario y mensaje para compartir. Todo sale de src/config.ts.
import { evento } from '../config';

// Argentina no tiene horario de verano: siempre UTC-3.
const HUSO = '-03:00';
/** Duración que se agenda cuando hay hora de largada confirmada. */
const DURACION_HORAS = 3;

const DIA_MS = 24 * 60 * 60 * 1000;

/** Momento de la largada. Sin hora confirmada, las 00:00 del día del evento. */
export const inicioEvento = () => new Date(`${evento.fecha}T${evento.horaLargada ?? '00:00'}:00${HUSO}`);

/** Fin del día del evento (00:00 del día siguiente, hora de Argentina). */
export const finDiaEvento = () => new Date(new Date(`${evento.fecha}T00:00:00${HUSO}`).getTime() + DIA_MS);

const titulo = `${evento.nombre} ${evento.distancia}`;
const ubicacion = `${evento.lugar}, ${evento.direccion}, ${evento.ciudad}`;
const descripcion = (url: string) =>
	`Corré o caminá ${evento.distancia} frente al mar, en familia y con tu mascota, a beneficio de ${evento.beneficiario}. Info e inscripción: ${url}`;

/** Mensaje que se envía al invitar por WhatsApp o con el menú de compartir del teléfono. */
export const mensajeInvitacion = () =>
	`¡Sumate a la ${titulo}! ${evento.fechaTexto} en ${evento.lugar}, ${evento.ciudad}. Se corre o se camina, en familia y con mascotas, a beneficio de ${evento.beneficiario}.`;

export const whatsappUrl = (url: string) => `https://wa.me/?text=${encodeURIComponent(`${mensajeInvitacion()} ${url}`)}`;

const pad = (n: number) => String(n).padStart(2, '0');
/** 20270207 */
const fechaCompacta = (d: Date) => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}`;
/** 20270207T120000Z */
const instanteUtc = (d: Date) => `${fechaCompacta(d)}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;

/**
 * Inicio y fin en el formato de Google Calendar.
 * Sin hora confirmada se agenda como evento de día completo (fin exclusivo: el día siguiente).
 */
const rango = () => {
	if (!evento.horaLargada) {
		const dia = new Date(`${evento.fecha}T00:00:00Z`);
		return { diaCompleto: true, desde: fechaCompacta(dia), hasta: fechaCompacta(new Date(dia.getTime() + DIA_MS)) };
	}
	const inicio = inicioEvento();
	const fin = new Date(inicio.getTime() + DURACION_HORAS * 60 * 60 * 1000);
	return { diaCompleto: false, desde: instanteUtc(inicio), hasta: instanteUtc(fin) };
};

export const googleCalendarUrl = (url: string) => {
	const { desde, hasta } = rango();
	const params = new URLSearchParams({
		action: 'TEMPLATE',
		text: titulo,
		dates: `${desde}/${hasta}`,
		details: descripcion(url),
		location: ubicacion,
	});
	return `https://calendar.google.com/calendar/render?${params}`;
};
