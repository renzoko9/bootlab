/**
 * Datos del sitio que no cambian con el idioma: contacto, redes y los productos (URL, logo, captura).
 * Todo el texto visible vive en los diccionarios de src/i18n/dictionaries (español e inglés);
 * los componentes lo leen con `useI18n(Astro.currentLocale)`.
 */
import type { Locale } from '../i18n/config';
import { getDictionary } from '../i18n/dictionaries/index';
import type { IconName } from './catalog';

export const site = {
	name: 'BootLab',
	email: 'bootlab.pe@gmail.com',
	url: 'https://bootlab.net',
	/** Número provisional indicado por el usuario. Cambiarlo aquí lo cambia en todo el sitio. */
	whatsapp: { label: 'WhatsApp', phone: '+51 917 673 328', href: 'https://wa.me/51917673328' },
	socials: [
		{ label: 'LinkedIn', handle: 'BootLab', href: 'https://www.linkedin.com/company/bootlab-pe/' },
		{ label: 'TikTok', handle: '@bootlab.pe', href: 'https://www.tiktok.com/@bootlab.pe' },
	],
} as const;

/** Enlace de WhatsApp con un mensaje ya escrito. */
export const whatsappLink = (message: string) => `${site.whatsapp.href}?text=${encodeURIComponent(message)}`;

/** Enlaces del desplegable "Nosotros"; títulos y descripciones en el diccionario (aboutLinks). */
const aboutLinkSpecs = [
	{ key: 'why', href: '/nosotros#porque', icon: 'why' },
	{ key: 'method', href: '/nosotros#metodo', icon: 'steps' },
] as const satisfies readonly { key: string; href: string; icon: IconName }[];

export const getAboutLinks = (locale: Locale) =>
	aboutLinkSpecs.map((link) => ({ ...link, ...getDictionary(locale).aboutLinks[link.key] }));

export interface Product {
	name: string;
	/** Rubro en pocas palabras, para la página de productos. */
	category: string;
	/** Captura de su web en public/screens/. */
	screen: string;
	/** Una línea, para la tarjeta de contacto. */
	short: string;
	description: string;
	domain: string;
	url: string;
	logo: { src: string; alt: string; width: number; height: number };
	/** Navora muestra su wordmark en texto; Banned Snacks es solo imagen. */
	wordmark?: 'navora' | 'image';
}

/** Datos fijos de cada producto; sus textos están en el diccionario (products). */
const productSpecs = [
	{
		key: 'navora',
		name: 'Navora',
		screen: '/screens/navora.webp',
		domain: 'navorape.com',
		url: 'https://navorape.com/',
		logo: { src: '/logos/navora.svg', width: 52, height: 52 },
		wordmark: 'navora',
	},
	{
		key: 'cuentape',
		name: 'CuentaPe',
		screen: '/screens/cuentape.webp',
		domain: 'cuentape.site',
		url: 'https://cuentape.site/',
		logo: { src: '/logos/cuentape.svg', width: 52, height: 52 },
	},
	{
		key: 'lageria',
		name: 'Lageria',
		screen: '/screens/lageria.webp',
		domain: 'lageria.app',
		url: 'https://lageria.app/',
		logo: { src: '/logos/lageria.svg', width: 52, height: 52 },
	},
	{
		key: 'bannedsnacks',
		name: 'Banned Snacks',
		screen: '/screens/bannednuts.webp',
		domain: 'bannednuts.com',
		url: 'https://bannednuts.com/',
		logo: { src: '/logos/bannedsnacks.webp', width: 269, height: 200 },
		wordmark: 'image',
	},
] as const;

export const getProducts = (locale: Locale): Product[] =>
	productSpecs.map(({ key, logo, ...spec }) => {
		const text = getDictionary(locale).products[key];
		return {
			...spec,
			category: text.category,
			short: text.short,
			description: text.description,
			logo: { ...logo, alt: text.logoAlt },
		};
	});
