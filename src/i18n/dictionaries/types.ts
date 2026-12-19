import type { es } from './es';

/**
 * Convierte los textos literales del diccionario español en `string`, conservando la forma
 * (mismas claves, mismo largo de listas). Así el diccionario en inglés debe tener todo lo que tiene el español.
 */
type Widen<T> = T extends string
	? string
	: T extends readonly unknown[]
		? { readonly [K in keyof T]: Widen<T[K]> }
		: T extends object
			? { readonly [K in keyof T]: Widen<T[K]> }
			: T;

export type Dictionary = Widen<typeof es>;
