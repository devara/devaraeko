<script lang="ts">
	import { asset } from '$app/paths';
	import { spotlight } from '#lib/attachments.js';
	import { cubicOut } from 'svelte/easing';
	import { fade, fly } from 'svelte/transition';
	import { m } from '#lib/paraglide/messages.js';
	import { profile, type Locale, type ProfileContent } from '#lib/data/content.js';
	import Icon from './Icon.svelte';

	let { t, locale }: { t: ProfileContent; locale: Locale } = $props();

	const reducedMotion =
		typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const motion = reducedMotion ? 0 : 1;

	const firstWords = ['Devara', 'Eko'];
	const lastWords = ['Katon', 'Mahardika'];

	const chips = [
		{ label: 'Vue.js', dot: '#42b883', style: 'top: 4%; left: 4%; animation-delay: -0.5s' },
		{ label: 'React', dot: '#61DBFB', style: 'top: 13%; right: -2%; animation-delay: -2s' },
		{ label: 'TypeScript', dot: '#f0db4f', style: 'top: 46%; right: -9%; animation-delay: -3.4s' },
		{ label: 'Node.js', dot: '#68a063', style: 'bottom: 10%; left: 4%; animation-delay: -4.2s' },
		{ label: 'Laravel', dot: '#f05340', style: 'bottom: 0%; right: 12%; animation-delay: -1.2s' },
		{
			label: 'Design Systems',
			dot: '#f47717',
			style: 'top: 42%; left: -12%; animation-delay: -5s'
		}
	];

	const currentJob = $derived(t.experience.items.find((job) => job.current));
	const marqueeItems = $derived([
		...t.hero.focus,
		...t.skills.groups[0].items,
		'Vue.js',
		'React',
		'Design Systems',
		'Vitest',
		'Node.js',
		'Laravel',
		'Fabric.js',
		'Firebase'
	]);
	const presentLabel = $derived(
		currentJob ? m.present_on({ company: currentJob.company }, { locale }) : ''
	);
</script>

<section id="top" class="relative overflow-hidden" {@attach spotlight}>
	<div class="hero-spotlight" aria-hidden="true"></div>

	<div class="relative mx-auto max-w-6xl px-5 pt-32 pb-14 sm:px-8 sm:pt-40 sm:pb-20">
		<div class="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
			<div>
				{#if currentJob}
					<span
						class="glass inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-white/85"
						in:fly={{ y: 12 * motion, duration: 500 * motion, easing: cubicOut }}
					>
						<span class="relative flex size-2" aria-hidden="true">
							<span
								class="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75"
							></span>
							<span class="relative inline-flex size-2 rounded-full bg-emerald-400"></span>
						</span>
						{presentLabel}
					</span>
				{/if}

				<p
					class="mt-7 flex items-center gap-2 font-mono text-xs font-medium tracking-[0.25em] text-muted uppercase"
					in:fly={{ y: 16 * motion, duration: 550 * motion, delay: 60 * motion, easing: cubicOut }}
				>
					<Icon name="spark" class="size-3.5 text-accent-2" />
					{t.hero.greeting}
				</p>

				<h1
					class="mt-3 text-[clamp(2.75rem,7vw,5.25rem)] leading-[1.02] font-semibold tracking-tight text-balance text-white"
				>
					<span class="block">
						{#each firstWords as word, i (word)}
							<span
								class="inline-block will-change-transform"
								in:fly={{
									y: 30 * motion,
									duration: 650 * motion,
									delay: 120 + i * 70,
									easing: cubicOut
								}}
							>
								{word}&nbsp;
							</span>
						{/each}
					</span>
					<span class="block">
						{#each lastWords as word, i (word)}
							<span
								class="text-gradient inline-block will-change-transform"
								in:fly={{
									y: 30 * motion,
									duration: 650 * motion,
									delay: 260 + i * 70,
									easing: cubicOut
								}}
							>
								{word}&nbsp;
							</span>
						{/each}
					</span>
				</h1>

				<p
					class="mt-5 font-mono text-sm tracking-wide text-accent-2 sm:text-base"
					in:fly={{ y: 18 * motion, duration: 600 * motion, delay: 420 * motion, easing: cubicOut }}
				>
					{t.hero.role}
				</p>

				<p
					class="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
					in:fly={{ y: 18 * motion, duration: 600 * motion, delay: 480 * motion, easing: cubicOut }}
				>
					{t.hero.tagline}
				</p>

				<ul
					class="mt-6 flex flex-wrap gap-2"
					in:fly={{ y: 18 * motion, duration: 600 * motion, delay: 540 * motion, easing: cubicOut }}
				>
					{#each t.hero.focus as focus (focus)}
						<li
							class="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-white/75"
						>
							{focus}
						</li>
					{/each}
				</ul>

				<div
					class="mt-9 flex flex-wrap items-center gap-3"
					in:fly={{ y: 18 * motion, duration: 600 * motion, delay: 600 * motion, easing: cubicOut }}
				>
					<a
						href="#contact"
						class="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-accent via-accent to-accent-2 px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_44px_-14px_rgba(59,130,246,0.9)] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0"
					>
						<span
							class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
							aria-hidden="true"
						></span>
						<span class="relative">{m.get_in_touch({}, { locale })}</span>
						<Icon
							name="arrow-right"
							class="relative size-4 transition-transform duration-300 group-hover:translate-x-1"
						/>
					</a>

					<a
						href={asset(profile.links.cv)}
						download
						class="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-2/60 hover:text-accent-2"
					>
						<Icon name="download" class="size-4" />
						{m.download_cv({}, { locale })}
					</a>
				</div>

				<a
					href="#about"
					class="group mt-10 inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-muted uppercase transition-colors hover:text-white"
					in:fade={{ duration: 700 * motion, delay: 800 * motion }}
				>
					<span
						class="flex size-8 items-center justify-center rounded-full border border-white/15 transition-colors group-hover:border-accent-2/60"
					>
						<Icon name="arrow-down" class="size-4 animate-bounce" />
					</span>
					{m.scroll_hint({}, { locale })}
				</a>
			</div>

			<div class="relative hidden lg:block" aria-hidden="true">
				<div class="relative mx-auto flex size-[26rem] items-center justify-center">
					<div class="absolute inset-0 rounded-full border border-white/10"></div>
					<div class="absolute inset-8 rounded-full border border-dashed border-white/10"></div>
					<div class="absolute inset-16 rounded-full border border-white/5"></div>

					<div
						class="absolute inset-6 animate-spin-slow rounded-full opacity-60"
						style="background: conic-gradient(from 0deg, transparent 0deg, rgba(59,130,246,0.55) 70deg, transparent 150deg, rgba(56,189,248,0.55) 230deg, transparent 310deg); mask: radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1px)); -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1px));"
					></div>

					<div
						class="glass relative flex size-44 flex-col items-center justify-center rounded-full shadow-[0_0_90px_-20px_rgba(59,130,246,0.85)]"
					>
						<span class="text-gradient font-mono text-3xl font-bold tracking-tighter">DEV</span>
						<span class="mt-1.5 font-mono text-[10px] tracking-[0.25em] text-muted uppercase">
							{t.hero.role}
						</span>
					</div>

					{#each chips as chip (chip.label)}
						<div
							class="glass absolute flex animate-float items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-white/90 shadow-lg"
							style={chip.style}
						>
							<span class="size-1.5 rounded-full" style="background: {chip.dot}"></span>
							{chip.label}
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>

	<div class="marquee marquee-mask relative border-y border-white/5 py-4" aria-hidden="true">
		<div
			class="marquee-track items-center gap-8 font-mono text-xs tracking-[0.2em] text-muted/80 uppercase"
		>
			{#each [0, 1] as duplicate (duplicate)}
				{#each marqueeItems as item (item)}
					<span class="flex shrink-0 items-center gap-8">
						{item}
						<span class="text-accent-2/80">✦</span>
					</span>
				{/each}
			{/each}
		</div>
	</div>
</section>
