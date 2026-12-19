/**
 * Catalogo de servicios y precios. Es la unica fuente de los precios de la web:
 * ajustarlos aqui actualiza el menu, las paginas de servicio, la pagina de precios y el inicio.
 * Precios en soles. Lo que aun esta por confirmar NO se publica (ver CLAUDE.md).
 */

export type IconName = 'web' | 'system' | 'app' | 'spark' | 'brand' | 'growth' | 'why' | 'steps';

export interface Plan {
	name: string;
	/** Precio principal tal como se muestra: "S/ 790", "desde S/ 6,000", "S/ 12,000 a 20,000". */
	price: string;
	/** Cuota que se suma al precio, p. ej. "+ S/ 99 al mes". */
	recurring?: string;
	desc: string;
	/** Se marca como "Más elegida". */
	featured?: boolean;
}

export interface Service {
	slug: string;
	title: string;
	/** Frase corta para el menu y las tarjetas. */
	short: string;
	icon: IconName;
	group: 'construir' | 'crecer';
	/** Precio de entrada para tarjetas y menu. */
	from: string;
	/** Titular de la pagina del servicio. */
	headline: string;
	lead: string;
	/** Como se cobra esta categoria. */
	billing: string;
	plans: Plan[];
}

export const groups = {
	construir: 'Construir',
	crecer: 'Automatizar y crecer',
} as const;

export const services: Service[] = [
	{
		slug: 'webs-y-tiendas',
		title: 'Webs y tiendas online',
		short: 'Landing pages, webs corporativas y tiendas',
		icon: 'web',
		group: 'construir',
		from: 'desde S/ 790',
		headline: 'Tu web lista para vender, con precio cerrado',
		lead: 'Landing pages, webs corporativas y tiendas online con alcance y precio definidos desde el inicio. Si quieres, conectamos tu formulario para que ninguna consulta se pierda.',
		billing: 'Precio por proyecto, pago único.',
		plans: [
			{ name: 'Landing Básica', price: 'S/ 790', desc: '1 página, formulario y botón de WhatsApp. Entrega en 7 días.' },
			{ name: 'Landing Pro', price: 'S/ 1,290', desc: 'Textos de venta, píxel de anuncios, analítica y 2 rondas de cambios.' },
			{ name: 'Web corporativa Esencial', price: 'S/ 2,500', desc: 'Hasta 5 páginas, blog básico y SEO inicial.', featured: true },
			{ name: 'Web corporativa Pro', price: 'S/ 3,900', desc: 'Hasta 10 páginas, panel para editar textos e integración con tu CRM.' },
			{ name: 'Tienda online Inicio', price: 'S/ 3,500', desc: 'Hasta 50 productos, pagos con tarjeta y Yape.' },
			{ name: 'Tienda online Pro', price: 'S/ 6,500', desc: 'Productos ilimitados, inventario, cupones y reportes.' },
		],
	},
	{
		slug: 'sistemas-a-medida',
		title: 'Sistemas a medida',
		short: 'Gestión, ERP, CRM, intranets e integraciones',
		icon: 'system',
		group: 'construir',
		from: 'desde S/ 1,500',
		headline: 'Un sistema hecho a la forma de tu negocio',
		lead: 'Si ya tienes un sistema, lo mejoramos sobre su base o lo conectamos con lo que falta. Si no, partimos de lo que ya funcionó en otros negocios y lo adaptamos a tu operación.',
		billing: 'Rango según módulos y usuarios.',
		plans: [
			{ name: 'Sistema de un módulo', price: 'desde S/ 6,000', desc: 'Inventario, ventas o citas. Usuarios ilimitados y reportes básicos.' },
			{ name: 'Sistema de gestión pyme', price: 'S/ 12,000 a 20,000', desc: 'Ventas, inventario, compras y caja en un solo sistema.', featured: true },
			{ name: 'ERP o CRM a medida', price: 'desde S/ 25,000', desc: 'Procesos propios, roles, flujos de aprobación e integraciones.' },
			{ name: 'Intranet', price: 'S/ 9,000 a 15,000', desc: 'Documentos, comunicados, solicitudes internas y accesos por área.' },
			{ name: 'Tablero de indicadores', price: 'S/ 2,500', desc: 'Tablero en Power BI o web. Cada tablero extra, S/ 1,200.' },
			{ name: 'Integración por API', price: 'S/ 1,500 a 4,000', desc: 'Conecta SUNAT, pasarelas de pago, WhatsApp u otros sistemas.' },
		],
	},
	{
		slug: 'apps-moviles',
		title: 'Apps móviles',
		short: 'Apps para iPhone y Android',
		icon: 'app',
		group: 'construir',
		from: 'desde S/ 15,000',
		headline: 'Tu app en iPhone y Android',
		lead: 'Empezamos por una primera versión con lo esencial para salir rápido y la hacemos crecer con lo que tus usuarios necesitan.',
		billing: 'Precio por proyecto.',
		plans: [
			{ name: 'App MVP', price: 'S/ 15,000 a 25,000', desc: 'Primera versión con las funciones clave, en iOS y Android.', featured: true },
			{ name: 'App completa', price: 'desde S/ 35,000', desc: 'Pagos, notificaciones, panel de administración y analítica.' },
			{ name: 'Publicación en tiendas', price: 'S/ 600', desc: 'Más las cuentas de desarrollador: Apple US$ 99 al año y Google US$ 25 una vez.' },
		],
	},
	{
		slug: 'diseno-y-marca',
		title: 'Diseño y marca',
		short: 'Logo, identidad e interfaces',
		icon: 'brand',
		group: 'construir',
		from: 'desde S/ 450',
		headline: 'Una marca y unas pantallas a la altura de tu negocio',
		lead: 'Logo, identidad visual y diseño de pantallas listas para programar, hechos por el mismo equipo que luego las construye.',
		billing: 'Precio por proyecto, pago único.',
		plans: [
			{ name: 'Logo', price: 'S/ 600', desc: '3 propuestas, 2 rondas de cambios y archivos finales.' },
			{ name: 'Identidad de marca', price: 'S/ 1,800', desc: 'Logo, colores, tipografías y manual de marca básico.' },
			{ name: 'Diseño UX/UI', price: 'S/ 2,500 a 5,000', desc: 'Pantallas de app o web listas para programar.' },
			{ name: 'Kit para redes', price: 'S/ 450', desc: 'Piezas para tus redes sociales con tu identidad.' },
		],
	},
	{
		slug: 'automatizacion-ia',
		title: 'Automatización e IA',
		short: 'Chatbots, agentes y flujos automáticos',
		icon: 'spark',
		group: 'crecer',
		from: 'desde S/ 800',
		headline: 'Que las tareas repetitivas se hagan solas',
		lead: 'Asistentes de IA y flujos automáticos sobre las herramientas que ya usas o sobre las que construimos, con resultados que se pueden medir: horas ahorradas y tiempo de respuesta.',
		billing: 'Pago de instalación más una cuota mensual que cubre servidores, IA y soporte.',
		plans: [
			{ name: 'Automatización simple', price: 'S/ 800', recurring: '+ S/ 99 al mes', desc: 'Un flujo: formularios a Excel, recordatorios o alertas.', featured: true },
			{ name: 'Paquete de automatización', price: 'S/ 3,000', recurring: '+ S/ 249 al mes', desc: 'Hasta 5 flujos conectados entre las herramientas que ya usas.' },
			{ name: 'Chatbot de WhatsApp con IA', price: 'S/ 990', recurring: '+ S/ 199 al mes', desc: 'Responde preguntas frecuentes y toma pedidos las 24 horas.' },
			{ name: 'Agente de ventas con IA', price: 'S/ 3,500', recurring: '+ S/ 449 al mes', desc: 'Califica clientes, consulta stock y cierra ventas por WhatsApp.' },
			{ name: 'Asistente IA interno', price: 'S/ 2,500', recurring: '+ S/ 149 al mes', desc: 'Responde con los documentos y procesos de tu empresa.' },
		],
	},
	{
		slug: 'soporte-y-crecimiento',
		title: 'Soporte y crecimiento',
		short: 'Mantenimiento, marketing, SEO y consultoría',
		icon: 'growth',
		group: 'crecer',
		from: 'desde S/ 120 al mes',
		headline: 'Nos quedamos después de entregar',
		lead: 'Planes mensuales para mantener, mejorar y hacer crecer lo construido, y consultoría cuando necesitas una mirada experta.',
		billing: 'Planes mensuales; la consultoría se cobra por hora.',
		plans: [
			{ name: 'Mantenimiento web', price: 'S/ 120 a 250 al mes', desc: 'Básico S/ 120 o Pro S/ 250: copias de seguridad, seguridad y cambios menores.' },
			{ name: 'Mantenimiento de tienda', price: 'S/ 390 al mes', desc: 'Actualizaciones, pasarela de pago y carga de productos.' },
			{ name: 'Soporte de sistemas', price: 'S/ 600 a 1,500 al mes', desc: 'Soporte, mejoras pequeñas y servidores. Hora extra S/ 70, o S/ 90 en IA.' },
			{ name: 'Marketing con IA', price: 'S/ 690 a 1,490 al mes', desc: 'Contenido S/ 690, o Crecimiento S/ 1,490 con anuncios y reportes.' },
			{ name: 'SEO', price: 'S/ 890 al mes', desc: 'Posicionamiento en Google y en las respuestas de asistentes de IA.' },
			{ name: 'Consultoría', price: 'S/ 120 por hora', desc: 'Diagnóstico digital S/ 1,500. Taller de IA para equipos S/ 1,200.' },
		],
	},
];

export interface Package {
	name: string;
	price: string;
	desc: string;
	/** Precio sumando las partes por separado; solo se muestra si es mayor que el del paquete. */
	separate?: string;
	featured?: boolean;
}

export const packages: Package[] = [
	{
		name: 'Paquete Emprende',
		price: 'S/ 2,390',
		desc: 'Landing Básica, logo, chatbot de WhatsApp y 3 meses de mantenimiento.',
		separate: 'S/ 2,740',
		featured: true,
	},
	{
		name: 'Paquete Pyme Digital',
		price: 'S/ 6,900',
		desc: 'Web corporativa Pro, marketing con IA por 3 meses y mantenimiento.',
	},
	{
		name: 'Paquete Tienda Lista',
		price: 'S/ 5,490',
		desc: 'Tienda online Inicio, logo y 3 meses de mantenimiento.',
	},
];

export const conditions = [
	{ title: 'Forma de pago', body: '50% al iniciar y 50% al entregar. En proyectos desde S/ 10,000: 40/30/30.' },
	{ title: 'Garantía', body: '30 días de garantía sobre lo entregado.' },
	{ title: 'Vigencia', body: 'Cada cotización es válida por 15 días.' },
] as const;

export const pricing = {
	title: 'Precios',
	lead: 'Precios de referencia en soles. Cada proyecto se confirma con una cotización después del diagnóstico.',
	packagesTitle: 'Paquetes',
	packagesLead: 'Servicios que suelen ir juntos, con descuento.',
	conditionsTitle: 'Condiciones',
} as const;

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
