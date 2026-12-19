/**
 * Punto de entrada del i18n para componentes y páginas:
 *   const { t, path, catalog } = useI18n(Astro.currentLocale);
 * `t` son los textos del idioma, `path()` lleva un enlace interno al idioma actual
 * y el resto son los datos del sitio ya traducidos.
 */
import { getCatalog } from '../data/catalog';
import { getAboutLinks, getProducts, whatsappLink } from '../data/content';
import { getDictionary } from './dictionaries/index';
import { localizePath, toLocale } from './routing';

export function useI18n(currentLocale: string | undefined) {
	const locale = toLocale(currentLocale);
	const t = getDictionary(locale);
	return {
		locale,
		t,
		path: (href: string) => localizePath(href, locale),
		catalog: getCatalog(locale),
		products: getProducts(locale),
		aboutLinks: getAboutLinks(locale),
		/** WhatsApp con el mensaje de la asesoría gratis ya escrito, en el idioma actual. */
		consultationHref: whatsappLink(t.whatsapp.message),
	};
}

export { locales, localeMeta, defaultLocale, type Locale } from './config';
export { alternatePaths, localizePath, switchLocalePath } from './routing';
