/**
 * Rutas por idioma. Las páginas en inglés repiten la estructura de las españolas con el prefijo /en:
 * /precios ↔ /en/precios, /servicios/webs-y-tiendas ↔ /en/servicios/webs-y-tiendas.
 */
import { defaultLocale, isLocale, locales, type Locale } from './config';

/** Idioma de la página actual a partir de Astro.currentLocale (cae al predeterminado). */
export const toLocale = (value: string | undefined): Locale => (isLocale(value) ? value : defaultLocale);

/** Quita el prefijo de idioma: '/en/precios' → '/precios', '/en' → '/'. */
export function stripLocale(pathname: string): string {
	const [, first, ...rest] = pathname.split('/');
	if (isLocale(first) && first !== defaultLocale) return `/${rest.join('/')}`;
	return pathname || '/';
}

/**
 * Lleva una ruta interna al idioma indicado: '/precios' → '/en/precios', '/#servicios' → '/en/#servicios'.
 * Los enlaces externos, de correo o solo de ancla ('#contacto') no se tocan.
 */
export function localizePath(href: string, locale: Locale): string {
	if (!href.startsWith('/') || href.startsWith('//')) return href;
	const clean = stripLocale(href);
	if (locale === defaultLocale) return clean;
	return clean === '/' ? `/${locale}/` : `/${locale}${clean}`;
}

/** La misma página en otro idioma, para el selector y las etiquetas hreflang. */
export const switchLocalePath = (pathname: string, target: Locale): string => localizePath(stripLocale(pathname), target);

/** Todas las versiones de la página actual: [{ locale, path }]. */
export const alternatePaths = (pathname: string) => locales.map((locale) => ({ locale, path: switchLocalePath(pathname, locale) }));
