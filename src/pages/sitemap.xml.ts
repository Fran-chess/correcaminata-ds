// /sitemap.xml: las páginas que deben indexar los buscadores. Al crear una página nueva, sumarla acá.
import type { APIRoute } from 'astro';

const paginas = ['/', '/retiro-kit/'];

export const GET: APIRoute = ({ site }) => {
	const hoy = new Date().toISOString().slice(0, 10);
	const urls = paginas
		.map((ruta) => `\t<url>\n\t\t<loc>${new URL(ruta, site).href}</loc>\n\t\t<lastmod>${hoy}</lastmod>\n\t</url>`)
		.join('\n');

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
		{ headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
	);
};
