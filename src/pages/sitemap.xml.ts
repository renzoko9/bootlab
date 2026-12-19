/**
 * Mapa del sitio para buscadores: solo las páginas publicadas, en los dos idiomas y con sus alternativas hreflang.
 * Al mostrar un servicio oculto o la página de precios (data/catalog.ts) entra aquí solo.
 */
import type { APIRoute } from 'astro';
import { publishPricingPage, publishedSlugs } from '../data/catalog';
import { alternatePaths } from '../i18n/routing';

const SITE = 'https://bootlab.net';

const paths = [
	'/',
	...publishedSlugs.map((slug) => `/servicios/${slug}`),
	'/nosotros',
	'/productos',
	...(publishPricingPage ? ['/precios'] : []),
	'/contacto',
	'/terminos',
	'/privacidad',
];

export const GET: APIRoute = () => {
	const urls = paths.flatMap((path) => {
		const versions = alternatePaths(path);
		const links = versions.map((v) => `    <xhtml:link rel="alternate" hreflang="${v.locale}" href="${SITE}${v.path}" />`).join('\n');
		return versions.map((v) => `  <url>\n    <loc>${SITE}${v.path}</loc>\n${links}\n  </url>`);
	});
	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
	return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
