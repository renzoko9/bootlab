/**
 * Textos en español (idioma por defecto). Es la referencia: el diccionario en inglés debe tener
 * exactamente la misma forma (TypeScript lo exige al compilar con `astro check`).
 * El nombre se escribe siempre "BootLab".
 */
export const es = {
	meta: {
		title: 'Agencia de Software e IA | BootLab',
		description:
			'Consultora de software e inteligencia artificial: desarrollo a medida, automatización e IA sobre lo que tu negocio ya usa.',
		ogImageAlt: 'BootLab: consultora de software e IA para tu negocio',
	},
	whatsapp: {
		/** Mensaje con el que se abre WhatsApp desde los botones de asesoría. */
		message: 'Hola, quisiera agendar una asesoría gratis para mi negocio.',
		hint: 'Escribir un mensaje',
		fab: 'Escríbenos por WhatsApp',
	},
	ui: {
		mainNav: 'Principal',
		homeLink: 'BootLab, ir al inicio',
		services: 'Servicios',
		about: 'Nosotros',
		products: 'Productos',
		pricing: 'Precios',
		talk: 'Hablemos',
		viaWhatsapp: 'por WhatsApp',
		opensWhatsapp: '(abre WhatsApp)',
		openMenu: 'Abrir menú',
		language: 'Idioma',
		breadcrumb: 'Ruta',
		home: 'Inicio',
		viewService: 'Ver servicio',
		mostChosenPlan: 'Más elegida',
		mostChosenPackage: 'Más elegido',
		quote: 'Cotizar',
		wantIt: 'Lo quiero',
		visit: 'Visitar',
	},
	footer: {
		tagline: 'Consultora de software e IA para tu negocio. Mejoramos lo que ya usas o construimos lo que falta, y lo operamos contigo.',
		services: 'Servicios',
		contact: 'Contacto',
		digitalCard: 'Tarjeta digital',
		terms: 'Términos',
		privacy: 'Privacidad',
		rights: '© 2026 BootLab · Perú',
	},
	aboutLinks: {
		why: { title: 'Por qué BootLab', short: 'Lo que nos diferencia' },
		method: { title: 'Cómo trabajamos', short: 'De la asesoría a la operación' },
	},
	about: {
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
				body: 'Asesoría gratis, construcción por entregables y operación mensual. Nos quedamos después de entregar.',
			},
		],
	},
	proof: {
		title: 'Productos que construimos y operamos',
	},
	problem: {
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
	},
	/** Textos de cada producto; los datos fijos (URL, logo, captura) están en src/data/content.ts. */
	products: {
		navora: {
			category: 'Importaciones',
			short: 'Calcula costos y trámites para importar o exportar.',
			description: 'Herramienta por suscripción pensada para importadores.',
			logoAlt: 'Logo de Navora',
		},
		cuentape: {
			category: 'Ventas diarias',
			short: 'Anota las ventas por Yape y en efectivo.',
			description:
				'App móvil que registra las ventas por Yape y en efectivo de comerciantes y emprendedores, para saber cuánto ganaron al cerrar el día.',
			logoAlt: 'Logo de CuentaPe',
		},
		lageria: {
			category: 'Inventario',
			short: 'Controla el inventario desde el celular.',
			description:
				'Control de inventario desde el teléfono o la computadora: registra, etiqueta y cuenta lo que hay en cada ubicación.',
			logoAlt: 'Logo de Lageria',
		},
		bannedsnacks: {
			category: 'Tienda en línea',
			short: 'Frutos secos tostados con tienda en línea.',
			description: 'Marca de frutos secos tostados en Perú, con tienda en línea: bolsas, packs de regalo y cajas.',
			logoAlt: 'Banned Snacks',
		},
	},
	method: {
		title: 'Cómo trabajamos',
		lead: 'Entender, construir, operar y, cuando algo funciona en muchos negocios, convertirlo en producto.',
	},
	steps: [
		{ title: 'Asesoría', body: 'Mapeamos tu operación y cuantificamos dónde se pierde tiempo y dinero.', tag: 'Gratis' },
		{ title: 'Construcción', body: 'Sistemas, automatizaciones y asistentes, entregados por partes.', tag: 'Por entregable' },
		{ title: 'Operación', body: 'Mantenemos, medimos y mejoramos lo construido, mes a mes.', tag: 'Mensual' },
		{ title: 'Producto', body: 'Lo que funciona en varios negocios se vuelve un producto propio.', tag: 'Suscripción' },
	],
	contact: {
		title: 'Cuéntanos qué te quita tiempo.',
		lead: 'Empezamos con una asesoría gratis y te decimos dónde está la oportunidad.',
		messageLabel: '¿Qué operación quieres optimizar, digitalizar o automatizar?',
		messagePlaceholder: 'Ej.: llevamos inventario y facturas en Excel y perdemos horas cada semana.',
		emailLabel: 'Tu correo',
		emailPlaceholder: 'tu@empresa.com',
		submit: 'Enviar consulta',
		whatsapp: 'Escríbenos por WhatsApp',
		note: 'Te respondemos en menos de 15 minutos.',
		mailSubject: 'Contacto desde la web de BootLab',
		mailEmailLine: 'Correo de contacto:',
	},
	home: {
		hero: {
			badgeNote: 'Te respondemos en menos de 15 minutos',
			title: ['Software e IA que', 'trabajan para tu negocio'],
			lead: 'Construimos webs, sistemas y apps a la medida, automatizamos lo repetitivo con inteligencia artificial y nos quedamos a operarlo contigo.',
			primary: 'Agenda tu asesoría gratis',
			secondary: 'Ver servicios',
		},
		services: {
			title: 'Lo que hacemos para tu negocio',
			lead: 'Si ya usas un sistema, lo mejoramos. Si no, lo construimos y nos quedamos a operarlo contigo.',
		},
		team: {
			title: 'Quiénes somos',
			lead: 'Somos BootLab, un laboratorio de software e inteligencia artificial en Perú. Además de trabajar para otros negocios, creamos y operamos nuestros propios productos: sabemos lo que cuesta mantener software vivo, y nos quedamos después de entregar.',
			/** El equipo se muestra como collage, sin nombres ni cargos (pedido del usuario). */
			caption: 'El equipo de BootLab',
			personAlt: 'Integrante del equipo de BootLab',
			pairAlt: 'Dos integrantes del equipo de BootLab',
		},
		why: {
			title: 'Por qué BootLab',
			lead: 'Construimos con la experiencia de operar nuestros propios productos todos los días.',
		},
		contact: {
			title: 'Tu asesoría es gratis.',
			lead: 'Cuéntanos qué te quita tiempo y te decimos dónde está la oportunidad. Te respondemos en menos de 15 minutos.',
			button: 'Enviar por WhatsApp',
			note: 'Te sugerimos este mensaje para empezar.',
		},
		/** Rótulos de las escenas animadas de las secciones de la portada. */
		scenes: {
			newOrder: 'Nuevo pedido',
			whatsappMessage: 'Mensaje de WhatsApp',
			order: 'Pedido',
			stock: 'Stock',
			invoice: 'Factura',
			flowCaption: 'Registrado, actualizado y enviado solo',
			sales: 'Ventas',
			inventory: 'Inventario',
			cash: 'Caja',
			orderOnTheWay: 'Pedido en camino',
			operating: 'Operando',
			stable: 'Estable',
			measurable: 'Medible',
			measurableNote: 'horas y tiempos de respuesta',
			loop: ['Asesoría', 'Operación', 'Construcción'],
		},
	},
	pages: {
		about: {
			metaTitle: 'Nosotros | BootLab',
			crumb: 'Nosotros',
			primary: 'Hablemos',
			secondary: 'Ver servicios',
		},
		products: {
			metaTitle: 'Productos | BootLab',
			title: 'Software que creamos, operamos y mejoramos cada día',
			lead: 'Productos propios que diseñamos, construimos y mantenemos en producción. Lo que aprendemos en ellos llega a cada proyecto a medida.',
			crumb: 'Productos',
			primary: 'Quiero algo así para mi negocio',
		},
		pricing: {
			metaTitle: 'Precios | BootLab',
			title: 'Precios claros para cada etapa de tu negocio',
			primary: 'Pedir asesoría',
			tabsLabel: 'Categorías de precios',
		},
		service: {
			crumb: 'Servicios',
			primary: 'Pedir cotización',
			secondary: 'Ver todos los precios',
			plansTitle: 'Planes y precios',
			plansNote: 'Cada proyecto se confirma con una cotización después de la asesoría.',
			others: 'Otros servicios',
		},
		card: {
			metaTitle: 'Tarjeta de contacto | BootLab',
			metaDescription: 'Contacto y redes de BootLab, laboratorio de software: web, LinkedIn, TikTok, correo y nuestros proyectos.',
			title: 'Contacto y redes',
			tagline: 'Consultora de software e IA',
			save: 'Guardar contacto',
			share: 'Compartir',
			qrRegion: 'Código QR',
			qrAlt: 'Código QR que lleva a',
			qrHint: 'Escanea para visitar bootlab.net',
			mail: { label: 'Escribirnos', hint: 'Gmail, Outlook u otra app' },
			projects: 'Proyectos de BootLab',
			open: 'Abrir',
			shareText: 'BootLab, consultora de software e IA para tu negocio.',
			copied: 'Enlace copiado',
		},
	},
	/** Textos del catálogo; los montos y la estructura están en src/data/catalog.ts. */
	catalog: {
		price: { from: 'desde', to: 'a', month: 'al mes', hour: 'por hora' },
		groups: { construir: 'Construir', crecer: 'Automatizar y crecer' },
		pricing: {
			title: 'Precios',
			lead: 'Precios de referencia en soles. Cada proyecto se confirma con una cotización después de la asesoría.',
			packagesTitle: 'Paquetes',
			packagesLead: 'Servicios que suelen ir juntos, con descuento.',
			conditionsTitle: 'Condiciones',
		},
		conditions: [
			{ title: 'Forma de pago', body: '50% al iniciar y 50% al entregar. En proyectos desde S/ 10,000: 40/30/30.' },
			{ title: 'Garantía', body: '30 días de garantía sobre lo entregado.' },
			{ title: 'Vigencia', body: 'Cada cotización es válida por 15 días.' },
		],
		services: {
			'webs-y-tiendas': {
				title: 'Webs y tiendas online',
				short: 'Landing pages, webs corporativas y tiendas',
				headline: 'Tu web lista para vender, con precio cerrado',
				lead: 'Landing pages, webs corporativas y tiendas online con alcance y precio definidos desde el inicio. Si quieres, conectamos tu formulario para que ninguna consulta se pierda.',
				billing: 'Precio por proyecto, pago único.',
				plans: {
					'landing-basica': { name: 'Landing Básica', desc: '1 página, formulario y botón de WhatsApp. Entrega en 7 días.' },
					'landing-pro': { name: 'Landing Pro', desc: 'Textos de venta, píxel de anuncios, analítica y 2 rondas de cambios.' },
					'web-esencial': { name: 'Web corporativa Esencial', desc: 'Hasta 5 páginas, blog básico y SEO inicial.' },
					'web-pro': { name: 'Web corporativa Pro', desc: 'Hasta 10 páginas, panel para editar textos e integración con tu CRM.' },
					'tienda-inicio': { name: 'Tienda online Inicio', desc: 'Hasta 50 productos, pagos con tarjeta y Yape.' },
					'tienda-pro': { name: 'Tienda online Pro', desc: 'Productos ilimitados, inventario, cupones y reportes.' },
				},
			},
			'sistemas-a-medida': {
				title: 'Sistemas a medida',
				short: 'Gestión, ERP, CRM, intranets e integraciones',
				headline: 'Un sistema hecho a la forma de tu negocio',
				lead: 'Si ya tienes un sistema, lo mejoramos sobre su base o lo conectamos con lo que falta. Si no, partimos de lo que ya funcionó en otros negocios y lo adaptamos a tu operación.',
				billing: 'Rango según módulos y usuarios.',
				plans: {
					'un-modulo': { name: 'Sistema de un módulo', desc: 'Inventario, ventas o citas. Usuarios ilimitados y reportes básicos.' },
					'gestion-pyme': { name: 'Sistema de gestión pyme', desc: 'Ventas, inventario, compras y caja en un solo sistema.' },
					'erp-crm': { name: 'ERP o CRM a medida', desc: 'Procesos propios, roles, flujos de aprobación e integraciones.' },
					intranet: { name: 'Intranet', desc: 'Documentos, comunicados, solicitudes internas y accesos por área.' },
					tablero: { name: 'Tablero de indicadores', desc: 'Tablero en Power BI o web. Cada tablero extra, S/ 1,200.' },
					'integracion-api': { name: 'Integración por API', desc: 'Conecta SUNAT, pasarelas de pago, WhatsApp u otros sistemas.' },
				},
			},
			'apps-moviles': {
				title: 'Apps móviles',
				short: 'Apps para iPhone y Android',
				headline: 'Tu app en iPhone y Android',
				lead: 'Empezamos por una primera versión con lo esencial para salir rápido y la hacemos crecer con lo que tus usuarios necesitan.',
				billing: 'Precio por proyecto.',
				plans: {
					'app-mvp': { name: 'App MVP', desc: 'Primera versión con las funciones clave, en iOS y Android.' },
					'app-completa': { name: 'App completa', desc: 'Pagos, notificaciones, panel de administración y analítica.' },
					publicacion: {
						name: 'Publicación en tiendas',
						desc: 'Más las cuentas de desarrollador: Apple US$ 99 al año y Google US$ 25 una vez.',
					},
				},
			},
			'diseno-y-marca': {
				title: 'Diseño y marca',
				short: 'Logo, identidad e interfaces',
				headline: 'Una marca y unas pantallas a la altura de tu negocio',
				lead: 'Logo, identidad visual y diseño de pantallas listas para programar, hechos por el mismo equipo que luego las construye.',
				billing: 'Precio por proyecto, pago único.',
				plans: {
					logo: { name: 'Logo', desc: '3 propuestas, 2 rondas de cambios y archivos finales.' },
					identidad: { name: 'Identidad de marca', desc: 'Logo, colores, tipografías y manual de marca básico.' },
					'ux-ui': { name: 'Diseño UX/UI', desc: 'Pantallas de app o web listas para programar.' },
					'kit-redes': { name: 'Kit para redes', desc: 'Piezas para tus redes sociales con tu identidad.' },
				},
			},
			'automatizacion-ia': {
				title: 'Automatización e IA',
				short: 'Chatbots, agentes y flujos automáticos',
				headline: 'Que las tareas repetitivas se hagan solas',
				lead: 'Asistentes de IA y flujos automáticos sobre las herramientas que ya usas o sobre las que construimos, con resultados que se pueden medir: horas ahorradas y tiempo de respuesta.',
				billing: 'Pago de instalación más una cuota mensual que cubre servidores, IA y soporte.',
				plans: {
					'automatizacion-simple': { name: 'Automatización simple', desc: 'Un flujo: formularios a Excel, recordatorios o alertas.' },
					'paquete-automatizacion': { name: 'Paquete de automatización', desc: 'Hasta 5 flujos conectados entre las herramientas que ya usas.' },
					'chatbot-whatsapp': { name: 'Chatbot de WhatsApp con IA', desc: 'Responde preguntas frecuentes y toma pedidos las 24 horas.' },
					'agente-ventas': { name: 'Agente de ventas con IA', desc: 'Califica clientes, consulta stock y cierra ventas por WhatsApp.' },
					'asistente-interno': { name: 'Asistente IA interno', desc: 'Responde con los documentos y procesos de tu empresa.' },
				},
			},
			'soporte-y-crecimiento': {
				title: 'Soporte y crecimiento',
				short: 'Mantenimiento, marketing, SEO y consultoría',
				headline: 'Nos quedamos después de entregar',
				lead: 'Planes mensuales para mantener, mejorar y hacer crecer lo construido, y consultoría cuando necesitas una mirada experta.',
				billing: 'Planes mensuales; la consultoría se cobra por hora.',
				plans: {
					'mantenimiento-web': {
						name: 'Mantenimiento web',
						desc: 'Básico S/ 120 o Pro S/ 250: copias de seguridad, seguridad y cambios menores.',
					},
					'mantenimiento-tienda': { name: 'Mantenimiento de tienda', desc: 'Actualizaciones, pasarela de pago y carga de productos.' },
					'soporte-sistemas': {
						name: 'Soporte de sistemas',
						desc: 'Soporte, mejoras pequeñas y servidores. Hora extra S/ 70, o S/ 90 en IA.',
					},
					'marketing-ia': { name: 'Marketing con IA', desc: 'Contenido S/ 690, o Crecimiento S/ 1,490 con anuncios y reportes.' },
					seo: { name: 'SEO', desc: 'Posicionamiento en Google y en las respuestas de asistentes de IA.' },
					consultoria: { name: 'Consultoría', desc: 'Diagnóstico digital S/ 1,500. Taller de IA para equipos S/ 1,200.' },
				},
			},
		},
		packages: {
			emprende: { name: 'Paquete Emprende', desc: 'Landing Básica, logo, chatbot de WhatsApp y 3 meses de mantenimiento.' },
			'pyme-digital': { name: 'Paquete Pyme Digital', desc: 'Web corporativa Pro, marketing con IA por 3 meses y mantenimiento.' },
			'tienda-lista': { name: 'Paquete Tienda Lista', desc: 'Tienda online Inicio, logo y 3 meses de mantenimiento.' },
		},
	},
} as const;
