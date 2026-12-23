<script lang="ts">
	import { reveal, spotlight, tilt } from '#lib/attachments.js';
	import { m } from '#lib/paraglide/messages.js';
	import type { Locale, ProfileContent } from '#lib/data/content.js';
	import CountUp from './CountUp.svelte';
	import Icon from './Icon.svelte';
	import SectionHeading from './SectionHeading.svelte';

	let { t, locale }: { t: ProfileContent; locale: Locale } = $props();
</script>

<section id="about" class="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
	<SectionHeading eyebrow={m.eyebrow_about({}, { locale })} title={t.about.heading} />

	<div class="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
		<div class="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
			{#each t.about.body as paragraph, i (paragraph)}
				<p data-reveal {@attach reveal(i * 90)}>{paragraph}</p>
			{/each}
		</div>

		<div class="grid content-start gap-4 sm:grid-cols-3 lg:grid-cols-1">
			{#each t.stats as stat, i (stat.label)}
				<div data-reveal {@attach reveal(150 + i * 90)}>
					<div class="tilt glass spotlight rounded-2xl p-5" {@attach spotlight} {@attach tilt(7)}>
						<div class="flex items-start justify-between gap-4">
							<CountUp
								value={stat.value}
								suffix={stat.suffix}
								class="text-gradient font-mono text-4xl font-bold tracking-tight"
							/>
							<Icon name="spark" class="size-4 text-accent-2/70" />
						</div>
						<p class="mt-2 text-sm text-muted">{stat.label}</p>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
