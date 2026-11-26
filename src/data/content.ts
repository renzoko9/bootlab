/**
 * Contenido de la landing, separado del marcado para poder editar copy sin tocar componentes.
 * El texto de cara al usuario va en español.
 */

export const site = {
	name: 'BOOTLAB',
	email: 'bootlab.pe@gmail.com',
	url: 'https://bootlab.net',
	whatsapp: { label: 'WhatsApp', hint: 'Escribir un mensaje', href: 'https://wa.me/jose.m.rivera?s=p' },
	socials: [
		{ label: 'LinkedIn', handle: 'BootLab', href: 'https://www.linkedin.com/company/bootlab-pe/' },
		{ label: 'TikTok', handle: '@bootlab.pe', href: 'https://www.tiktok.com/@bootlab.pe' },
	],
} as const;

export const card = {
	title: 'Contacto y redes',
	tagline: 'Laboratorio de software',
	save: 'Guardar contacto',
	share: 'Compartir',
	qrHint: 'Escanea para visitar bootlab.net',
	web: { label: 'Conocer BOOTLAB', hint: 'bootlab.net' },
	mail: { label: 'Escribirnos', hint: 'Gmail, Outlook u otra app' },
	projects: 'Proyectos de BOOTLAB',
	open: 'Abrir',
	shareText: 'BOOTLAB, laboratorio de software.',
	copied: 'Enlace copiado',
} as const;

export const hero = {
	eyebrow: 'Laboratorio de software',
	title: 'Convertimos tu operación en software',
	// Los fragmentos con `strong` se resaltan en el componente.
	intro: [
		{ text: 'BOOTLAB es un laboratorio de software. Creamos ' },
		{ text: 'productos para industrias concretas', strong: true },
		{ text: ' y ' },
		{ text: 'soluciones a medida', strong: true },
		{ text: ', todos ' },
		{ text: 'impulsados con IA', strong: true },
		{ text: '. Traemos lo que ya funciona en otros negocios y lo hacemos a la medida del tuyo.' },
	],
	primary: { label: 'Cuéntanos tu caso', href: '#contacto' },
	secondary: { label: 'Cómo trabajamos', href: '#metodo' },
} as const;

export interface Branch {
	number: string;
	title: string;
	description: string;
	items: string[];
	cta: { label: string; href: string };
}

export const branches: Branch[] = [
	{
		number: '01',
		title: 'Productos propios',
		description: 'Herramientas por suscripción para industrias concretas, cada una con su propia marca.',
		items: ['Listas para usar desde el primer día', 'Mejoras continuas incluidas', 'Conectadas entre sí por la plataforma'],
		cta: { label: 'Conoce los productos', href: '#productos' },
	},
	{
		number: '02',
		title: 'Desarrollo a medida',
		description:
			'Partimos de lo que ya funciona en otros negocios y lo construimos a la medida del tuyo, sobre nuestra plataforma.',
		items: ['Sistemas internos y plataformas', 'Apps web y móviles', 'Landing pages y sitios con precio fijo'],
		cta: { label: 'Cuéntanos tu proyecto', href: '#contacto' },
	},
	{
		number: '03',
		title: 'Automatización e IA',
		description: 'Asistentes y flujos automáticos sobre tus sistemas actuales o sobre los nuestros.',
		items: ['Documentos que se leen y registran solos', 'Atención por WhatsApp con IA', 'Alertas y reportes automáticos'],
		cta: { label: 'Automatiza tu operación', href: '#contacto' },
	},
];

export const sections = {
	branches: {
		number: '01',
		id: 'ramas',
		title: 'Nuestras ramas',
		lead: 'Tres formas de trabajar con BOOTLAB. Puedes empezar por cualquiera y sumar las otras cuando lo necesites.',
	},
	why: {
		number: '02',
		id: 'porque',
		title: 'Por qué BOOTLAB',
		lead: 'Ni software genérico que te obliga a adaptarte, ni un desarrollo que empieza de cero.',
	},
	method: {
		number: '03',
		id: 'metodo',
		title: 'Cómo trabajamos',
		lead: 'El método del laboratorio: entender, construir, operar y, cuando algo funciona en muchos negocios, convertirlo en producto.',
	},
} as const;

export interface WhyCard {
	id: 'proven' | 'platform' | 'connected' | 'ai';
	title: string;
	body: string;
	wide: boolean;
}

export const whyCards: WhyCard[] = [
	{
		id: 'proven',
		title: 'Lo que ya funciona, hecho a tu medida',
		body: 'Traemos soluciones que ya funcionan en otros negocios, así que no apuestas por algo sin probar. Después las ajustamos a tu operación: lo tuyo se construye a medida.',
		wide: true,
	},
	{
		id: 'platform',
		title: 'Nunca partimos de cero',
		body: 'Nuestra plataforma ya resuelve lo que todo sistema necesita. Tu proyecto empieza por lo que lo hace único.',
		wide: false,
	},
	{
		id: 'connected',
		title: 'Todo conectado',
		body: 'Lo que registra un sistema lo usa el siguiente. Nunca vuelves a escribir el mismo dato.',
		wide: false,
	},
	{
		id: 'ai',
		title: 'IA en la que puedes confiar',
		body: 'Lee, clasifica y explica. Las cifras salen siempre del sistema y cada dato muestra su origen.',
		wide: true,
	},
];

export interface Product {
	name: string;
	/** Una linea, para la tarjeta de contacto. */
	short: string;
	description: string;
	domain: string;
	url: string;
	logo: { src: string; alt: string; width: number; height: number };
	/** Navora muestra su wordmark en texto; Banned Nuts es solo imagen. */
	wordmark?: 'navora' | 'image';
}

export const productsIntro = {
	title: 'Nacieron en BOOTLAB',
	lead: 'Son los productos propios del laboratorio. Lo que aprendemos en cada uno vuelve a los proyectos a medida.',
};

export const products: Product[] = [
	{
		name: 'Navora',
		short: 'Calcula costos y trámites para importar o exportar.',
		description: 'Herramienta por suscripción pensada para importadores.',
		domain: 'app.navorape.com',
		url: 'https://app.navorape.com/',
		logo: { src: '/logos/navora.svg', alt: 'Logo de Navora', width: 52, height: 52 },
		wordmark: 'navora',
	},
	{
		name: 'CuentaPe',
		short: 'Anota las ventas por Yape y en efectivo.',
		description:
			'App móvil que registra las ventas por Yape y en efectivo de comerciantes y emprendedores, para saber cuánto ganaron al cerrar el día.',
		domain: 'cuentape-landing.vercel.app',
		url: 'https://cuentape-landing.vercel.app/',
		logo: { src: '/logos/cuentape.svg', alt: 'Logo de CuentaPe', width: 52, height: 52 },
	},
	{
		name: 'Lageria',
		short: 'Controla el inventario desde el celular.',
		description:
			'Control de inventario desde el teléfono o la computadora: registra, etiqueta y cuenta lo que hay en cada ubicación.',
		domain: 'lageria.app',
		url: 'https://lageria.app/',
		logo: { src: '/logos/lageria.svg', alt: 'Logo de Lageria', width: 52, height: 52 },
	},
	{
		name: 'Banned Nuts',
		short: 'Frutos secos tostados con tienda en línea.',
		description: 'Marca de frutos secos tostados con tienda en línea: bolsas, packs de regalo y cajas.',
		domain: 'bannednuts.com',
		url: 'https://bannednuts.com/',
		logo: { src: '/logos/bannednuts.png', alt: 'Banned Nuts', width: 90, height: 56 },
		wordmark: 'image',
	},
];

export interface Step {
	number: string;
	title: string;
	body: string;
	tag: string;
	highlight?: boolean;
}

export const steps: Step[] = [
	{ number: '01', title: 'Diagnóstico', body: 'Mapeamos tu operación y cuantificamos dónde se pierde tiempo y dinero.', tag: 'precio fijo' },
	{ number: '02', title: 'Construcción', body: 'Sistemas, automatizaciones y asistentes sobre nuestra plataforma.', tag: 'por entregable' },
	{ number: '03', title: 'Operación', body: 'Mantenemos, medimos y mejoramos lo construido, mes a mes.', tag: 'mensual' },
	{
		number: '04',
		title: 'Producto',
		body: 'Lo que funciona en varios negocios se vuelve un producto propio y llega a más empresas.',
		tag: 'suscripción',
		highlight: true,
	},
];

export const contact = {
	title: 'Llevemos tu operación al laboratorio',
	lead: 'Cuéntanos qué te quita tiempo. Empezamos con un diagnóstico y te decimos, con cifras, dónde está la oportunidad.',
	messageLabel: '¿Qué operación quieres optimizar, digitalizar o automatizar?',
	messagePlaceholder: 'Ej.: llevamos inventario y facturas en Excel y perdemos horas cada semana.',
	emailLabel: 'Tu correo',
	emailPlaceholder: 'tu@empresa.com',
	submit: 'Hablemos',
	note: 'Respondemos en un plazo de 1 día.',
} as const;
