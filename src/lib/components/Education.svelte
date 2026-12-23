<script lang="ts">
	import { reveal, spotlight } from '#lib/attachments.js';
	import { m } from '#lib/paraglide/messages.js';
	import type { Locale, ProfileContent } from '#lib/data/content.js';
	import Icon from './Icon.svelte';
	import SectionHeading from './SectionHeading.svelte';

	let { t, locale }: { t: ProfileContent; locale: Locale } = $props();
</script>

<section id="education" class="relative mx-auto max-w-6xl px-5 pb-24 sm:px-8 sm:pb-28">
	<SectionHeading eyebrow={m.eyebrow_education({}, { locale })} title={t.education.heading} />

	<div class="mt-10 space-y-4">
		{#each t.education.items as item, i (item.school)}
			<div data-reveal {@attach reveal(i * 90)}>
				<article
					class="glass spotlight flex flex-wrap items-center gap-4 rounded-2xl p-5 sm:p-6"
					{@attach spotlight}
				>
					<span
						class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent/25 to-accent-2/20 text-accent-2"
						aria-hidden="true"
					>
						<Icon name="cap" class="size-5" />
					</span>
					<div class="min-w-0 flex-1">
						<h3 class="font-semibold text-white">{item.school}</h3>
						<p class="mt-0.5 text-sm text-muted">{item.degree}</p>
					</div>
					<span
						class="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-muted"
					>
						{item.period}
					</span>
				</article>
			</div>
		{/each}
	</div>
</section>
