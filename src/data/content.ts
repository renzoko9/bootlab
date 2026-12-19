/**
 * Contenido de la landing, separado del marcado para poder editar copy sin tocar componentes.
 * El texto de cara al usuario va en español.
 */

export const site = {
	name: 'BootLab',
	email: 'bootlab.pe@gmail.com',
	url: 'https://bootlab.net',
	whatsapp: { label: 'WhatsApp', hint: 'Escribir un mensaje', href: 'https://wa.me/jose.m.rivera?s=p' },
	/** Mensaje con el que se abre WhatsApp desde los botones de diagnóstico. */
	diagnosis: 'Hola, quisiera agendar un diagnóstico gratis para mi negocio.',
	socials: [
		{ label: 'LinkedIn', handle: 'BootLab', href: 'https://www.linkedin.com/company/bootlab-pe/' },
		{ label: 'TikTok', handle: '@bootlab.pe', href: 'https://www.tiktok.com/@bootlab.pe' },
	],
} as const;

export const card = {
	title: 'Contacto y redes',
	tagline: 'Consultora de software e IA',
	save: 'Guardar contacto',
	share: 'Compartir',
	qrHint: 'Escanea para visitar bootlab.net',
	mail: { label: 'Escribirnos', hint: 'Gmail, Outlook u otra app' },
	projects: 'Proyectos de BootLab',
	open: 'Abrir',
	shareText: 'BootLab, consultora de software e IA para tu negocio.',
	copied: 'Enlace copiado',
} as const;

export const meta = {
	title: 'Agencia de Software e IA | BootLab',
	description:
		'Consultora de software e inteligencia artificial: desarrollo a medida, automatización e IA sobre lo que tu negocio ya usa.',
} as const;

export const about = {
	links: [
		{ href: '/nosotros#porque', title: 'Por qué BootLab', short: 'Lo que nos diferencia', icon: 'why' },
		{ href: '/nosotros#metodo', title: 'Cómo trabajamos', short: 'Del diagnóstico a la operación', icon: 'steps' },
	],
	title: 'Un laboratorio que construye, opera y se queda.',
	lead: 'Somos una consultora de software e IA para tu negocio. Mejoramos lo que ya usas o construimos lo que falta, y lo operamos contigo.',
	whyTitle: 'Por qué BootLab',
	reasons: [
		{
			title: 'Producto propio',
			body: 'También creamos y operamos nuestros propios productos en producción. Sabemos mantener software vivo, no solo entregarlo.',
		},
		{
			title: 'Reutilizamos lo probado',
			body: 'Traemos soluciones que ya funcionan en otros negocios y las adaptamos: más rápido y con menos riesgo que empezar de cero.',
		},
		{
			title: 'IA aplicada y medible',
			body: 'IA conectada a los datos reales de tu negocio, con resultados concretos: horas ahorradas y tiempo de respuesta.',
		},
		{
			title: 'Acompañamiento continuo',
			body: 'Diagnóstico gratis, construcción por entregables y operación mensual. Nos quedamos después de entregar.',
		},
	],
} as const;

export const hero = {
	title: ['Software e IA', 'para tu negocio'],
	lead: 'Consultora de software e inteligencia artificial. Mejoramos lo que ya usas o construimos lo que falta, y nos quedamos a operarlo contigo.',
	primary: { label: 'Cuéntanos tu caso', href: '#contacto' },
	secondary: { label: 'Cómo trabajamos', href: '#metodo' },
} as const;

/** Rieles de la escena 3D del inicio: lo que entra a tu operación y lo que sale ordenado. */
export const rails = [
	{ title: 'WhatsApp con IA', body: 'Responde y registra cada consulta que entra por WhatsApp.' },
	{ title: 'Documentos', body: 'Facturas y comprobantes que se leen y registran solos.' },
	{ title: 'Tu sistema actual', body: 'Lo mejoramos sobre su base, sin empezar de cero.' },
	{ title: 'Sistemas a medida', body: 'Plataformas internas hechas para tu forma de trabajar.' },
	{ title: 'Reportes y alertas', body: 'Avisos automáticos con las cifras de tu propio sistema.' },
	{ title: 'Apps web y móviles', body: 'Para tu equipo y tus clientes, conectadas a tu operación.' },
] as const;

export const proof = {
	title: 'Productos que construimos y operamos',
} as const;

export const problem = {
	title: 'Tu operación no debería adaptarse al software.',
	lead: 'Ni software genérico que te obliga a cambiar tu forma de trabajar, ni un desarrollo que empieza de cero.',
	before: {
		title: 'Lo de siempre',
		items: [
			'Excel y WhatsApp sueltos, sin conexión entre sí',
			'Software rígido que no se adapta a tu proceso',
			'Licencias que crecen con cada usuario',
			'Desarrollos que empiezan desde una hoja en blanco',
			'El mismo dato escrito dos y tres veces',
		],
	},
	after: {
		title: 'Con BootLab',
		items: [
			'Partimos de lo que ya usas y lo mejoramos',
			'Traemos soluciones que ya funcionan en otros negocios',
			'IA conectada a tus datos: cada cifra muestra de dónde sale',
			'Todo conectado: el dato se escribe una sola vez',
			'Nos quedamos a operar, medir y mejorar',
		],
	},
} as const;

export const servicesIntro = {
	title: 'Todo lo que tu negocio necesita, en un solo equipo',
	lead: 'Construimos tu web, tu sistema o tu app, automatizamos lo repetitivo y nos quedamos a operarlo contigo.',
} as const;

export interface Product {
	name: string;
	/** Rubro en pocas palabras, para la pagina de productos. */
	category: string;
	/** Captura de su web en public/screens/. */
	screen: string;
	/** Una linea, para la tarjeta de contacto. */
	short: string;
	description: string;
	domain: string;
	url: string;
	logo: { src: string; alt: string; width: number; height: number };
	/** Navora muestra su wordmark en texto; Banned Snacks es solo imagen. */
	wordmark?: 'navora' | 'image';
}

export const productsIntro = {
	title: 'Nacieron en BootLab',
	lead: 'Productos propios que diseñamos, construimos y mantenemos en producción. Lo que aprendemos en ellos llega a cada proyecto a medida.',
};

export const products: Product[] = [
	{
		name: 'Navora',
		category: 'Importaciones',
		screen: '/screens/navora.webp',
		short: 'Calcula costos y trámites para importar o exportar.',
		description: 'Herramienta por suscripción pensada para importadores.',
		domain: 'navorape.com',
		url: 'https://navorape.com/',
		logo: { src: '/logos/navora.svg', alt: 'Logo de Navora', width: 52, height: 52 },
		wordmark: 'navora',
	},
	{
		name: 'CuentaPe',
		category: 'Ventas diarias',
		screen: '/screens/cuentape.webp',
		short: 'Anota las ventas por Yape y en efectivo.',
		description:
			'App móvil que registra las ventas por Yape y en efectivo de comerciantes y emprendedores, para saber cuánto ganaron al cerrar el día.',
		domain: 'cuentape.site',
		url: 'https://cuentape.site/',
		logo: { src: '/logos/cuentape.svg', alt: 'Logo de CuentaPe', width: 52, height: 52 },
	},
	{
		name: 'Lageria',
		category: 'Inventario',
		screen: '/screens/lageria.webp',
		short: 'Controla el inventario desde el celular.',
		description:
			'Control de inventario desde el teléfono o la computadora: registra, etiqueta y cuenta lo que hay en cada ubicación.',
		domain: 'lageria.app',
		url: 'https://lageria.app/',
		logo: { src: '/logos/lageria.svg', alt: 'Logo de Lageria', width: 52, height: 52 },
	},
	{
		name: 'Banned Snacks',
		category: 'Tienda en línea',
		screen: '/screens/bannednuts.webp',
		short: 'Frutos secos tostados con tienda en línea.',
		description: 'Marca de frutos secos tostados en Perú, con tienda en línea: bolsas, packs de regalo y cajas.',
		domain: 'bannednuts.com',
		url: 'https://bannednuts.com/',
		logo: { src: '/logos/bannedsnacks.webp', alt: 'Banned Snacks', width: 269, height: 200 },
		wordmark: 'image',
	},
];

export interface Step {
	number: string;
	title: string;
	body: string;
	tag: string;
}

export const method = {
	id: 'metodo',
	title: 'Cómo trabajamos',
	lead: 'Entender, construir, operar y, cuando algo funciona en muchos negocios, convertirlo en producto.',
} as const;

export const steps: Step[] = [
	{ number: '01', title: 'Diagnóstico', body: 'Mapeamos tu operación y cuantificamos dónde se pierde tiempo y dinero.', tag: 'Gratis' },
	{ number: '02', title: 'Construcción', body: 'Sistemas, automatizaciones y asistentes, entregados por partes.', tag: 'Por entregable' },
	{ number: '03', title: 'Operación', body: 'Mantenemos, medimos y mejoramos lo construido, mes a mes.', tag: 'Mensual' },
	{ number: '04', title: 'Producto', body: 'Lo que funciona en varios negocios se vuelve un producto propio.', tag: 'Suscripción' },
];

export const contact = {
	id: 'contacto',
	title: 'Cuéntanos qué te quita tiempo.',
	lead: 'Empezamos con un diagnóstico y te decimos, con cifras, dónde está la oportunidad.',
	messageLabel: '¿Qué operación quieres optimizar, digitalizar o automatizar?',
	messagePlaceholder: 'Ej.: llevamos inventario y facturas en Excel y perdemos horas cada semana.',
	emailLabel: 'Tu correo',
	emailPlaceholder: 'tu@empresa.com',
	submit: 'Enviar consulta',
	whatsapp: 'Escríbenos por WhatsApp',
	note: 'Te respondemos en menos de 15 minutos.',
} as const;

/**
 * Enlace de WhatsApp con el mensaje del diagnóstico ya escrito.
 * Pendiente: el número en formato internacional (51...). El enlace actual es un alias de wa.me
 * y es posible que no respete el texto precargado hasta cambiarlo por wa.me/<número>.
 */
export const diagnosisHref = `${site.whatsapp.href.split('?')[0]}?text=${encodeURIComponent(site.diagnosis)}`;

export interface TeamMember {
	name: string;
	role: string;
	bio?: string;
	/** Retrato vertical 3:4 en /public, p. ej. '/equipo/nombre.webp'. */
	photo?: string;
	linkedin?: string;
}

/** Página de inicio: manto de partículas, productos, servicios, quiénes somos y contacto por WhatsApp. */
export const home = {
	hero: {
		badgeNote: 'Te respondemos en menos de 15 minutos',
		title: ['Software e IA que', 'trabajan por tu negocio'],
		lead: 'Construimos webs, sistemas y apps a la medida, automatizamos lo repetitivo con inteligencia artificial y nos quedamos a operarlo contigo.',
		primary: 'Agenda tu diagnóstico gratis',
		secondary: { label: 'Ver servicios', href: '#servicios' },
	},
	services: {
		title: 'Lo que hacemos para tu negocio',
		lead: 'Si ya usas un sistema, lo mejoramos. Si no, lo construimos y nos quedamos a operarlo contigo.',
	},
	team: {
		title: 'Quiénes somos',
		lead: 'Somos BootLab, un laboratorio de software e inteligencia artificial en Perú. Además de trabajar para otros negocios, creamos y operamos nuestros propios productos: sabemos lo que cuesta mantener software vivo, y nos quedamos después de entregar.',
		/**
		 * Pendiente: fotos, nombres, cargos, una línea y LinkedIn reales de las 5 personas.
		 * `photo` es la ruta en /public (retrato vertical 3:4); sin foto se muestra una silueta de puntos.
		 * `linkedin` vacío oculta el enlace.
		 */
		members: [
			{ name: '[Nombre Apellido]', role: '[Cargo]', bio: '[Una línea sobre su experiencia]' },
			{ name: '[Nombre Apellido]', role: '[Cargo]', bio: '[Una línea sobre su experiencia]' },
			{ name: '[Nombre Apellido]', role: '[Cargo]', bio: '[Una línea sobre su experiencia]' },
			{ name: '[Nombre Apellido]', role: '[Cargo]', bio: '[Una línea sobre su experiencia]' },
			{ name: '[Nombre Apellido]', role: '[Cargo]', bio: '[Una línea sobre su experiencia]' },
		] as TeamMember[],
	},
	why: {
		title: 'Por qué BootLab',
		lead: 'Construimos con la experiencia de operar nuestros propios productos todos los días.',
	},
	contact: {
		title: 'Tu diagnóstico es gratis.',
		lead: 'Cuéntanos qué te quita tiempo y te decimos dónde está la oportunidad. Te respondemos en menos de 15 minutos.',
		button: 'Enviar por WhatsApp',
		note: 'Te sugerimos este mensaje para empezar.',
	},
} as const;
