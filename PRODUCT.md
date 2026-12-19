# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Mercado: Perú (Yape, WhatsApp, dominios `.pe`). La landing sirve por igual a una mezcla de perfiles; ninguno es el principal:

- **Dueños y gerentes de pymes** que llevan la operación en Excel, WhatsApp o sistemas sueltos y quieren ordenarla, digitalizarla o automatizarla.
- **Empresas medianas** con área de operaciones o TI, procesos propios e integraciones, que evalúan a un proveedor técnico serio.
- **Emprendedores y startups** que necesitan construir su propio producto, app o plataforma.

El trabajo del visitante: entender rápido qué hace BOOTLAB, convencerse de que puede resolver su caso concreto y dejar su consulta (formulario por correo o WhatsApp).

## Product Purpose

BootLab es un **laboratorio de software e IA para tu negocio**: soluciones tecnológicas a medida.

**Forma pública confirmada:** "Laboratorio de software e IA para tu negocio" (en inglés, "Software and AI lab"). En diciembre de 2026 el usuario reemplazó "agencia" y "consultora" por "laboratorio": no volver a usarlas para presentar a BootLab. "Tu negocio" abarca a todos los perfiles de Users (pymes, empresas medianas, emprendedores y startups): el copy no segmenta por tamaño ni nombra a un solo tipo de cliente. Resuelve la operación de cada cliente con desarrollo a medida, automatización e inteligencia artificial.

Trabaja de dos maneras según lo que el cliente ya tenga:
- **Si ya tiene sistemas**, los mejora sobre esa base, de forma personalizada, o crea herramientas puntuales de apoyo alrededor de ellos, también a medida.
- **Si no tiene**, construye desde lo que ya funcionó en otros negocios y lo adapta.

Los productos propios del laboratorio son **prueba de capacidad**, no la oferta principal.

Éxito de la landing: que el visitante correcto deje una consulta concreta sobre su operación.

## Positioning

Lo que otra empresa del rubro no puede afirmar con la misma verdad. Todos los puntos son confirmados y se presentan juntos:

1. **Producto propio.** Es un laboratorio que también crea y opera sus propios productos en producción (Navora, CuentaPe, Lageria, Banned Snacks): sabe mantener software vivo, no solo entregarlo.
2. **Reutilizar lo probado.** Trae soluciones que ya funcionan en otros negocios y las adapta: más rápido y con menos riesgo que empezar de cero.
3. **IA aplicada y medible.** IA conectada a los datos reales del negocio y con resultados concretos (horas ahorradas, tiempo de respuesta), no promesas genéricas.
4. **Acompañamiento continuo.** Asesoría gratis, construcción por entregables y operación mensual: se queda después de entregar.

## Operating Context

- El visitante llega desde redes (LinkedIn, TikTok), WhatsApp, la tarjeta digital `/contacto` (QR) o un enlace directo; buena parte lo verá en el celular.
- El contacto no tiene backend: el formulario abre el cliente de correo (`mailto:`) y existe un enlace directo a WhatsApp.
- Método de trabajo publicado: Asesoría (gratis) → Construcción (por entregable) → Operación (mensual) → Producto (lo que funciona en varios negocios se vuelve producto propio, por suscripción).
- **Contacto confirmado (dic. 2026):** la asesoría es completamente gratis (el término "diagnóstico" se reemplazó por "asesoría" a pedido del usuario; solo el servicio pagado "Diagnóstico digital" conserva ese nombre); "te respondemos en menos de 15 minutos". El botón principal abre WhatsApp con el texto predeterminado "Hola, quisiera agendar una asesoría gratis para mi negocio." (falta el número de WhatsApp en formato internacional: el enlace actual `wa.me/jose.m.rivera` no admite texto predeterminado).
- **Página de inicio (estructura pedida, como cofoundy.dev):** qué hacemos en general → productos hechos (solo logos, franja corta) → quiénes somos (muy importante) → contacto con asesoría gratis por WhatsApp.

## Capabilities and Constraints

- **Servicios:** desarrollo a medida (sistemas internos, plataformas, apps web y móviles, landing pages y sitios con precio fijo), mejora de sistemas existentes y herramientas de apoyo a medida, automatización e IA (lectura y registro de documentos, atención por WhatsApp con IA, alertas y reportes automáticos).
- **"Plataforma propia":** no es una plataforma única ya construida. La frase actual "Nuestra plataforma ya resuelve lo que todo sistema necesita" **no es exacta** y debe reescribirse según lo confirmado en Product Purpose (mejorar sobre la base del cliente o crear herramientas puntuales a medida; reutilizar lo probado).
- **ERP/CRM:** el documento de negocio (`docs/documento_conceptual_bootlab.md`) describe un núcleo ERP/CRM propio; **no forma parte del posicionamiento público vigente**. No se nombra en la landing salvo que el usuario lo decida.
- **Técnico:** sitio estático en Astro; todo el copy vive en `src/data/content.ts`. El contenido debe verse sin JavaScript y con `prefers-reduced-motion`.
- **Sin definir (no inventar):** precios y rangos, tamaño exacto de cliente objetivo por sector, propiedad intelectual del código, competencia de referencia.

## Brand Commitments

- **Logotipo elegido (dic. 2026):** el trébol + "bootlab" en minúsculas, Bricolage Grotesque 800, tracking -0.05em.
- **Nombre:** BOOTLAB (*Boot* = arrancar un sistema y *bootstrapping*; *Lab* = experimentación y creación de producto). Se presenta como "laboratorio de software".
- **Logo:** trébol de cuatro hojas, tres sólidas y la cuarta descompuesta en píxeles; el tallo es una pista de circuito que termina en un punto de conexión. Lo orgánico (el negocio del cliente) que se transforma y conecta a través del software. Fuentes: `docs/logo-dark.svg`, `docs/logo-light.svg`.
- **Colores de marca:** lima `#C8FF2F` sobre negro `#0A0A0A` (oscuro); negro sobre blanco cálido `#F3F4EE` (claro).
- **Voz:** español, tuteo, lenguaje llano y concreto, sin jerga técnica innecesaria.
- **Dirección visual confirmada:** profesional y tecnológica, nunca infantil ni de juguete. Referencia de oficio elegida por el usuario: depot.dev en su versión oscura. El trébol en 3D girando es la pieza central del inicio. Evitar neón cyberpunk y degradados morado-azul.

## Evidence on Hand

- **Productos propios (únicas pruebas publicables):** Navora (costos y trámites de importación, `navorape.com`), CuentaPe (ventas por Yape y efectivo, `cuentape.site`), Lageria (inventario desde el celular, `lageria.app`), Banned Snacks (frutos secos con tienda virtual, `bannednuts.com`). Logos en `public/logos/`.
- **No existen** casos de clientes, testimonios ni cifras de resultados publicables. No inventar ninguno; si se necesita prueba social, usar los productos.
- Compromiso publicado: "Te respondemos en menos de 15 minutos" (WhatsApp).

## Product Principles

1. **Partir de lo que el cliente ya tiene.** Mejorar o complementar antes que reemplazar; cuando no hay base, partir de lo que ya funcionó.
2. **Prometer solo lo medible.** La IA se describe por lo que hace con datos reales y por resultados concretos, nunca con promesas genéricas.
3. **Mostrar, no afirmar.** Los productos propios en producción son la prueba de capacidad; no se sustituyen por claims sin respaldo.
4. **Quedarse después de entregar.** El valor incluye operar, medir y mejorar mes a mes.
5. **Hablar como la gente del negocio.** Copy claro para un dueño de pyme sin perder la seriedad que espera una empresa mediana.

## Accessibility & Inclusion

- Contenido visible y usable sin JavaScript y con `prefers-reduced-motion` (compromiso vigente del sitio).
- Gran parte del tráfico es móvil: el contacto y la lectura deben funcionar bien en pantallas pequeñas.
