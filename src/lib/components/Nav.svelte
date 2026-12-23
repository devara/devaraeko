<script lang="ts">
	import { asset } from '$app/paths';
	import { onMount } from 'svelte';
	import { fly } from 'svelte/transition';
	import { page } from '$app/state';
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { profile, type Locale } from '#lib/data/content.js';
	import { otherLocale } from '#lib/locale.js';
	import Icon from './Icon.svelte';

	let { locale }: { locale: Locale } = $props();

	const labels = $derived.by(() => {
		const opts = { locale };
		return {
			links: [
				{ id: 'about', label: m.nav_about({}, opts) },
				{ id: 'experience', label: m.nav_experience({}, opts) },
				{ id: 'skills', label: m.nav_skills({}, opts) },
				{ id: 'contact', label: m.nav_contact({}, opts) }
			],
			cv: m.download_cv({}, opts),
			menuOpen: m.menu_open({}, opts),
			menuClose: m.menu_close({}, opts),
			switchLocale: m.switch_locale({}, opts)
		};
	});

	const targetLocale = $derived(otherLocale(locale));
	const switchHref = $derived(
		`${localizeHref('/', { locale: targetLocale }).replace(/\/$/, '') || '/'}${page.url.hash}`
	);

	let scrolled = $state(false);
	let progress = $state(0);
	let active = $state('');
	let open = $state(false);

	onMount(() => {
		const onScroll = () => {
			const y = window.scrollY;
			const max = document.documentElement.scrollHeight - window.innerHeight;
			scrolled = y > 16;
			progress = max > 0 ? Math.min(1, y / max) : 0;
			if (y < 120) active = '';
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll);

		const ids = ['about', 'experience', 'skills', 'contact'];
		const sections = ids
			.map((id) => document.getElementById(id))
			.filter((el): el is HTMLElement => el !== null);

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) active = entry.target.id;
				}
			},
			{ rootMargin: '-45% 0px -50% 0px' }
		);
		sections.forEach((section) => observer.observe(section));

		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
			observer.disconnect();
		};
	});
</script>

<div class="fixed inset-x-0 top-0 z-50 h-0.5" aria-hidden="true">
	<div
		class="h-full origin-left bg-gradient-to-r from-accent via-accent-2 to-accent-3 transition-transform duration-150 ease-out"
		style="transform: scaleX({progress})"
	></div>
</div>

<header class="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
	<nav
		class="mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-2xl border px-3 py-2.5 transition-all duration-300 sm:px-4 {scrolled
			? 'border-white/10 bg-ink/75 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl'
			: 'border-transparent bg-transparent'}"
		aria-label="Main"
	>
		<a href="#top" class="group flex items-center gap-2.5" onclick={() => (open = false)}>
			<span
				class="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-2 font-mono text-xs font-bold text-white shadow-lg shadow-accent/40 transition-transform duration-300 group-hover:rotate-6"
			>
				DE
			</span>
			<span class="font-mono text-sm font-medium tracking-tight text-white">
				devaraeko<span class="text-accent-2">.com</span>
			</span>
		</a>

		<ul class="hidden items-center gap-1 md:flex">
			{#each labels.links as link (link.id)}
				<li>
					<a
						href="#{link.id}"
						class="relative rounded-full px-3.5 py-1.5 text-sm transition-colors {active === link.id
							? 'text-white'
							: 'text-muted hover:text-white'}"
						onclick={() => (open = false)}
					>
						{link.label}
						{#if active === link.id}
							<span
								class="absolute inset-x-3.5 -bottom-0.5 h-px bg-gradient-to-r from-accent to-accent-2"
							></span>
						{/if}
					</a>
				</li>
			{/each}
		</ul>

		<div class="flex items-center gap-2">
			<!-- eslint-disable svelte/no-navigation-without-resolve -- Paraglide's localizeHref handles the locale prefix -->
			<a
				href={switchHref}
				aria-label={labels.switchLocale}
				title={labels.switchLocale}
				class="group inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-xs text-muted transition hover:border-accent/50 hover:text-white"
			>
				<Icon
					name="globe"
					class="size-3.5 transition-transform duration-500 group-hover:rotate-180"
				/>
				<span class="uppercase">{targetLocale}</span>
			</a>
			<!-- eslint-enable svelte/no-navigation-without-resolve -->

			<a
				href={asset(profile.links.cv)}
				download
				aria-label={labels.cv}
				class="hidden items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-2 sm:inline-flex"
			>
				<Icon name="download" class="size-4" />
				<span class="hidden lg:inline">{labels.cv}</span>
			</a>

			<button
				type="button"
				class="inline-flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white md:hidden"
				aria-label={open ? labels.menuClose : labels.menuOpen}
				aria-expanded={open}
				onclick={() => (open = !open)}
			>
				<Icon name={open ? 'close' : 'menu'} class="size-4" />
			</button>
		</div>
	</nav>

	{#if open}
		<div
			class="mx-auto mt-2 max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-ink/90 p-2 backdrop-blur-xl md:hidden"
			transition:fly={{ y: -8, duration: 200 }}
		>
			<ul class="flex flex-col">
				{#each labels.links as link (link.id)}
					<li>
						<a
							href="#{link.id}"
							class="block rounded-xl px-4 py-2.5 text-sm text-muted transition-colors hover:bg-white/5 hover:text-white"
							onclick={() => (open = false)}
						>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
		</div>
	{/if}
</header>
