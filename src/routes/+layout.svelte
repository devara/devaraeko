<script lang="ts">
	import { page } from '$app/state';
	import { content, profile } from '#lib/data/content.js';
	import { currentLocale } from '#lib/locale.js';
	import favicon from '#lib/assets/favicon.svg';
	import './layout.css';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const SITE = 'https://devaraeko.com';

	const locale = $derived(currentLocale());
	const t = $derived(content[locale]);

	$effect(() => {
		document.documentElement.lang = locale;
	});

	const siteUrl = $derived(`${SITE}${page.url.pathname}`);
	const enUrl = `${SITE}/`;
	const idUrl = `${SITE}/id`;

	const jsonLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'Person',
			name: 'Devara Eko Katon Mahardika',
			jobTitle: 'Software Engineer',
			url: SITE,
			email: `mailto:${profile.links.email}`,
			description: t.meta.description,
			sameAs: [profile.links.linkedin],
			address: { '@type': 'PostalAddress', addressCountry: 'ID' },
			alumniOf: {
				'@type': 'CollegeOrUniversity',
				name: 'UIN Sunan Kalijaga Yogyakarta'
			},
			knowsAbout: [
				'Software Architecture',
				'Design Systems',
				'TypeScript',
				'Vue.js',
				'Nuxt.js',
				'Node.js',
				'Laravel',
				'PostgreSQL'
			]
		}).replace(/</g, '\\u003c')
	);
</script>

<svelte:head>
	<title>{t.meta.title}</title>
	<meta name="description" content={t.meta.description} />
	<meta name="author" content="Devara Eko Katon Mahardika" />
	<meta name="theme-color" content="#07070d" />
	<link rel="icon" href={favicon} />
	<link rel="canonical" href={siteUrl} />
	<link rel="alternate" hreflang="en" href={enUrl} />
	<link rel="alternate" hreflang="id" href={idUrl} />
	<link rel="alternate" hreflang="x-default" href={enUrl} />

	<meta property="og:type" content="website" />
	<meta property="og:title" content={t.meta.title} />
	<meta property="og:description" content={t.meta.description} />
	<meta property="og:url" content={siteUrl} />
	<meta property="og:site_name" content="devaraeko.com" />
	<meta property="og:locale" content={locale === 'id' ? 'id_ID' : 'en_US'} />
	<meta property="og:locale:alternate" content={locale === 'id' ? 'en_US' : 'id_ID'} />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={t.meta.title} />
	<meta name="twitter:description" content={t.meta.description} />

	<!-- eslint-disable-next-line svelte/no-at-html-tags -- static, JSON.stringify-escaped Person schema -->
	{@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>

<div class="bg-stage" aria-hidden="true">
	<div class="bg-grid"></div>
	<div class="blob blob-1"></div>
	<div class="blob blob-2"></div>
	<div class="blob blob-3"></div>
</div>

{@render children()}
