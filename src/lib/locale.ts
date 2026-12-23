import { page } from '$app/state';
import { baseLocale, extractLocaleFromUrl } from '#lib/paraglide/runtime.js';
import type { Locale } from '#lib/data/content.js';

/** Current locale derived from the reactive route URL, so it updates on client-side navigation. */
export function currentLocale(): Locale {
	return extractLocaleFromUrl(page.url.href) ?? baseLocale;
}

export function otherLocale(locale: Locale): Locale {
	return locale === 'en' ? 'id' : 'en';
}
