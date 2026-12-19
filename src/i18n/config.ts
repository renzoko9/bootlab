/**
 * Idiomas del sitio. Español es el predeterminado y vive en la raíz; inglés vive bajo /en.
 * La misma lista está en astro.config.mjs (i18n.locales): mantener ambas iguales.
 */
export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'es';

/** Datos de cada idioma para el selector y las metaetiquetas. */
export const localeMeta: Record<Locale, { label: string; short: string; ogLocale: string }> = {
	es: { label: 'Español', short: 'ES', ogLocale: 'es_PE' },
	en: { label: 'English', short: 'EN', ogLocale: 'en_US' },
};

export const isLocale = (value: unknown): value is Locale => locales.includes(value as Locale);
