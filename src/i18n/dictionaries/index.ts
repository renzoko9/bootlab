import type { Locale } from '../config';
import { en } from './en';
import { es } from './es';
import type { Dictionary } from './types';

const dictionaries: Record<Locale, Dictionary> = { es, en };

/** Todos los textos de un idioma. */
export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];

export type { Dictionary };
