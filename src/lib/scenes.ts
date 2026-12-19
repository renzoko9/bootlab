import type { ServiceSlug } from '../data/catalog';

/** Escenas animadas disponibles (ver components/ServiceScene.astro). */
export type SceneArt = 'web' | 'flow' | 'system' | 'app' | 'brand' | 'growth';

/** Escena que representa a cada servicio, en la portada y en su página. */
export const sceneBySlug: Record<ServiceSlug, SceneArt> = {
	'webs-y-tiendas': 'web',
	'sistemas-a-medida': 'system',
	'apps-moviles': 'app',
	'diseno-y-marca': 'brand',
	'automatizacion-ia': 'flow',
	'soporte-y-crecimiento': 'growth',
};
