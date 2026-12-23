<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { content } from '#lib/data/content.js';
	import { currentLocale } from '#lib/locale.js';
	import Nav from '#lib/components/Nav.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import About from '#lib/components/About.svelte';
	import Experience from '#lib/components/Experience.svelte';
	import Skills from '#lib/components/Skills.svelte';
	import Education from '#lib/components/Education.svelte';
	import Contact from '#lib/components/Contact.svelte';
	import Footer from '#lib/components/Footer.svelte';

	const locale = $derived(currentLocale());
	const t = $derived(content[locale]);
</script>

<a
	href="#about"
	class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
>
	{m.skip_to_content({}, { locale })}
</a>

<Nav {locale} />

<main>
	<Hero {t} {locale} />
	<About {t} {locale} />
	<Experience {t} {locale} />
	<Skills {t} {locale} />
	<Education {t} {locale} />
	<Contact {t} {locale} />
</main>

<Footer {locale} />
