// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Español en la raíz (idioma por defecto, URLs sin prefijo) e inglés bajo /en.
	// Los idiomas y sus etiquetas viven en src/i18n/config.ts: mantener ambas listas iguales.
	i18n: {
		defaultLocale: 'es',
		locales: ['es', 'en'],
		routing: { prefixDefaultLocale: false },
	},
});
