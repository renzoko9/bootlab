/**
 * Catalogo de servicios y precios. Es la unica fuente de los precios de la web:
 * ajustar un monto aqui lo actualiza en el menu, las paginas de servicio, /precios y el inicio, en ambos idiomas.
 * Los textos (nombres, descripciones) estan en los diccionarios de src/i18n/dictionaries, bajo `catalog`.
 * Precios en soles. Lo que aun esta por confirmar NO se publica (ver CLAUDE.md).
 */
import type { Locale } from '../i18n/config';
import { getDictionary } from '../i18n/dictionaries/index';

export type IconName = 'web' | 'system' | 'app' | 'spark' | 'brand' | 'growth' | 'why' | 'steps';

/** Un precio en soles: monto fijo, rango (max), "desde" (from) y, si aplica, periodo. */
export interface Price {
	amount: number;
	max?: number;
	from?: boolean;
	period?: 'month' | 'hour';
}

interface PlanSpec {
	/** Clave del plan en el diccionario (catalog.services[slug].plans[id]). */
	id: string;
	price: Price;
	/** Cuota que se suma al precio, p. ej. 99 al mes. */
	recurring?: Price;
	/** Precio anterior, que se muestra tachado junto al actual. */
	was?: Price;
	/** Se marca como "Recomendada". */
	featured?: boolean;
}

/** Dibujo de un grupo de planes: una pagina, varias paginas o una tienda. */
export type FamilyArt = 'page' | 'pages' | 'store';

interface FamilySpec {
	/** Clave del grupo en el diccionario (catalog.services[slug].families[id]). */
	id: string;
	art: FamilyArt;
	/** Ids de los planes del grupo, en orden. */
	plans: string[];
}

interface ServiceSpec {
	slug: ServiceSlug;
	icon: IconName;
	group: Group;
	/** Precio de entrada para tarjetas y menu. */
	from: Price;
	plans: PlanSpec[];
	/** Opcional: reparte los planes en subgrupos (p. ej. landing, web corporativa, tienda) en la pagina del servicio. */
	families?: FamilySpec[];
}

export const serviceSlugs = [
	'webs-y-tiendas',
	'sistemas-a-medida',
	'apps-moviles',
	'diseno-y-marca',
	'automatizacion-ia',
	'soporte-y-crecimiento',
] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

/**
 * Servicios que se publican en la web. Los demás siguen definidos aquí y en los diccionarios, pero no salen
 * en el menú, la portada, /precios, el pie ni generan su página, hasta que el usuario los dé por listos.
 * Para mostrar uno, agrégalo a esta lista.
 */
export const publishedSlugs: readonly ServiceSlug[] = ['webs-y-tiendas'];
/** Los paquetes combinan servicios aún ocultos (logo, chatbot, marketing), así que tampoco se publican. */
const publishPackages = false;
/**
 * La página /precios queda oculta: sin enlaces en el menú ni en el pie, y su URL lleva a los planes de
 * Webs y tiendas. Para volver a mostrarla, ponlo en true.
 */
export const publishPricingPage = false;

export const groupKeys = ['construir', 'crecer'] as const;
export type Group = (typeof groupKeys)[number];

const serviceSpecs: ServiceSpec[] = [
	{
		slug: 'webs-y-tiendas',
		icon: 'web',
		group: 'construir',
		from: { amount: 900, from: true },
		plans: [
			{ id: 'landing-basica', price: { amount: 900 }, was: { amount: 1500 } },
			{ id: 'landing-pro', price: { amount: 1600 }, was: { amount: 2200 }, featured: true },
			{ id: 'web-esencial', price: { amount: 2500 }, was: { amount: 3800 } },
			{ id: 'web-pro', price: { amount: 3400 }, was: { amount: 5200 } },
			{ id: 'tienda-inicio', price: { amount: 3500 }, was: { amount: 5500 } },
			{ id: 'tienda-pro', price: { amount: 6500 }, was: { amount: 9900 } },
		],
		families: [
			{ id: 'landing', art: 'page', plans: ['landing-basica', 'landing-pro'] },
			{ id: 'corporativa', art: 'pages', plans: ['web-esencial', 'web-pro'] },
			{ id: 'tienda', art: 'store', plans: ['tienda-inicio', 'tienda-pro'] },
		],
	},
	{
		slug: 'sistemas-a-medida',
		icon: 'system',
		group: 'construir',
		from: { amount: 1500, from: true },
		plans: [
			{ id: 'un-modulo', price: { amount: 6000, from: true } },
			{ id: 'gestion-pyme', price: { amount: 12000, max: 20000 }, featured: true },
			{ id: 'erp-crm', price: { amount: 25000, from: true } },
			{ id: 'intranet', price: { amount: 9000, max: 15000 } },
			{ id: 'tablero', price: { amount: 2500 } },
			{ id: 'integracion-api', price: { amount: 1500, max: 4000 } },
		],
	},
	{
		slug: 'apps-moviles',
		icon: 'app',
		group: 'construir',
		from: { amount: 15000, from: true },
		plans: [
			{ id: 'app-mvp', price: { amount: 15000, max: 25000 }, featured: true },
			{ id: 'app-completa', price: { amount: 35000, from: true } },
			{ id: 'publicacion', price: { amount: 600 } },
		],
	},
	{
		slug: 'diseno-y-marca',
		icon: 'brand',
		group: 'construir',
		from: { amount: 450, from: true },
		plans: [
			{ id: 'logo', price: { amount: 600 } },
			{ id: 'identidad', price: { amount: 1800 } },
			{ id: 'ux-ui', price: { amount: 2500, max: 5000 } },
			{ id: 'kit-redes', price: { amount: 450 } },
		],
	},
	{
		slug: 'automatizacion-ia',
		icon: 'spark',
		group: 'crecer',
		from: { amount: 800, from: true },
		plans: [
			{ id: 'automatizacion-simple', price: { amount: 800 }, recurring: { amount: 99, period: 'month' }, featured: true },
			{ id: 'paquete-automatizacion', price: { amount: 3000 }, recurring: { amount: 249, period: 'month' } },
			{ id: 'chatbot-whatsapp', price: { amount: 990 }, recurring: { amount: 199, period: 'month' } },
			{ id: 'agente-ventas', price: { amount: 3500 }, recurring: { amount: 449, period: 'month' } },
			{ id: 'asistente-interno', price: { amount: 2500 }, recurring: { amount: 149, period: 'month' } },
		],
	},
	{
		slug: 'soporte-y-crecimiento',
		icon: 'growth',
		group: 'crecer',
		from: { amount: 120, from: true, period: 'month' },
		plans: [
			{ id: 'mantenimiento-web', price: { amount: 120, max: 250, period: 'month' } },
			{ id: 'mantenimiento-tienda', price: { amount: 390, period: 'month' } },
			{ id: 'soporte-sistemas', price: { amount: 600, max: 1500, period: 'month' } },
			{ id: 'marketing-ia', price: { amount: 690, max: 1490, period: 'month' } },
			{ id: 'seo', price: { amount: 890, period: 'month' } },
			{ id: 'consultoria', price: { amount: 120, period: 'hour' } },
		],
	},
];

interface PackageSpec {
	id: string;
	price: Price;
	/** Precio sumando las partes por separado; solo se muestra si es mayor que el del paquete. */
	separate?: Price;
	featured?: boolean;
}

const packageSpecs: PackageSpec[] = [
	{ id: 'emprende', price: { amount: 2390 }, separate: { amount: 2850 }, featured: true },
	{ id: 'pyme-digital', price: { amount: 6900 } },
	{ id: 'tienda-lista', price: { amount: 5490 } },
];

/* ---------- Lo que consumen los componentes: ya traducido y con los precios formateados ---------- */

export interface Plan {
	name: string;
	/** Precio principal tal como se muestra: "S/ 900", "desde S/ 6,000", "S/ 12,000 a 20,000". */
	price: string;
	/** Cuota que se suma al precio, p. ej. "+ S/ 99 al mes". */
	recurring?: string;
	/** Precio anterior, tachado. */
	was?: string;
	desc: string;
	/** Lo que incluye el plan, punto por punto (opcional). */
	features?: string[];
	/** Línea antes de la lista cuando el plan suma a otro: "Todo lo de Landing Básica, más:". */
	base?: string;
	/** Aclaración al pie de la lista, p. ej. lo que el plan no incluye. */
	note?: string;
	/** Plazo de entrega, fuera de la lista de lo que incluye. */
	delivery?: string;
	featured?: boolean;
	/** Monto base en soles, para comparar planes (medidor de inversión). */
	amount: number;
}

/** Un subgrupo de planes de un servicio, con su titulo, su texto y su precio de entrada. */
export interface PlanFamily {
	id: string;
	art: FamilyArt;
	title: string;
	lead: string;
	from: string;
	plans: Plan[];
}

export interface Service {
	slug: ServiceSlug;
	title: string;
	/** Frase corta para el menu y las tarjetas. */
	short: string;
	icon: IconName;
	group: Group;
	from: string;
	/** Titular de la pagina del servicio. */
	headline: string;
	lead: string;
	/** Como se cobra esta categoria. */
	billing: string;
	plans: Plan[];
	families?: PlanFamily[];
}

export interface Package {
	name: string;
	price: string;
	desc: string;
	separate?: string;
	featured?: boolean;
}

const amount = new Intl.NumberFormat('en-US');

/** "S/ 900", "desde S/ 6,000", "S/ 12,000 a 20,000", "S/ 120 al mes"… en el idioma pedido. */
export function formatPrice(price: Price, locale: Locale): string {
	const words = getDictionary(locale).catalog.price;
	let text = `S/ ${amount.format(price.amount)}`;
	if (price.max !== undefined) text += ` ${words.to} ${amount.format(price.max)}`;
	if (price.period) text += ` ${words[price.period]}`;
	return price.from ? `${words.from} ${text}` : text;
}

/** El catalogo completo en un idioma. Falla en el build si falta algun texto en el diccionario. */
export function getCatalog(locale: Locale) {
	const t = getDictionary(locale).catalog;
	const services: Service[] = serviceSpecs
		.filter((spec) => publishedSlugs.includes(spec.slug))
		.map((spec) => {
		const text = t.services[spec.slug];
		const plans: Plan[] = spec.plans.map((plan) => {
			const planText = (
				text.plans as Record<string, { name: string; desc: string; base?: string; note?: string; delivery?: string; features?: readonly string[] }>
			)[plan.id];
			if (!planText) throw new Error(`Falta el texto del plan "${plan.id}" (${spec.slug}) en el idioma "${locale}".`);
			return {
				name: planText.name,
				desc: planText.desc,
				features: planText.features && [...planText.features],
				base: planText.base,
				note: planText.note,
				delivery: planText.delivery,
				price: formatPrice(plan.price, locale),
				recurring: plan.recurring && `+ ${formatPrice(plan.recurring, locale)}`,
				was: plan.was && formatPrice(plan.was, locale),
				featured: plan.featured,
				amount: plan.price.amount,
			};
		});
		const familyTexts = (text as { families?: Record<string, { title: string; lead: string }> }).families ?? {};
		const families = spec.families?.map((family) => {
			const familyText = familyTexts[family.id];
			if (!familyText) throw new Error(`Falta el texto del grupo "${family.id}" (${spec.slug}) en el idioma "${locale}".`);
			const members = family.plans.map((id) => plans[spec.plans.findIndex((p) => p.id === id)]);
			if (members.some((m) => !m)) throw new Error(`El grupo "${family.id}" (${spec.slug}) nombra un plan que no existe.`);
			return {
				id: family.id,
				art: family.art,
				title: familyText.title,
				lead: familyText.lead,
				from: formatPrice({ amount: Math.min(...members.map((m) => m.amount)), from: true }, locale),
				plans: members,
			};
		});
		return {
			slug: spec.slug,
			icon: spec.icon,
			group: spec.group,
			from: formatPrice(spec.from, locale),
			title: text.title,
			short: text.short,
			headline: text.headline,
			lead: text.lead,
			billing: text.billing,
			plans,
			families,
		};
	});
	const packages: Package[] = (publishPackages ? packageSpecs : []).map((spec) => {
		const text = (t.packages as Record<string, { name: string; desc: string }>)[spec.id];
		if (!text) throw new Error(`Falta el texto del paquete "${spec.id}" en el idioma "${locale}".`);
		return {
			name: text.name,
			desc: text.desc,
			price: formatPrice(spec.price, locale),
			separate: spec.separate && formatPrice(spec.separate, locale),
			featured: spec.featured,
		};
	});
	return {
		groups: t.groups,
		services,
		packages,
		conditions: t.conditions,
		pricing: t.pricing,
		serviceBySlug: (slug: string) => services.find((s) => s.slug === slug),
	};
}
