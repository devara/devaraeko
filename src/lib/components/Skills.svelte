<script lang="ts">
	import { reveal, spotlight, tilt } from '#lib/attachments.js';
	import { m } from '#lib/paraglide/messages.js';
	import type { Locale, ProfileContent } from '#lib/data/content.js';
	import SectionHeading from './SectionHeading.svelte';

	let { t, locale }: { t: ProfileContent; locale: Locale } = $props();
</script>

<section id="skills" class="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
	<SectionHeading
		eyebrow={m.eyebrow_skills({}, { locale })}
		title={t.skills.heading}
		subtitle={t.skills.subheading}
	/>

	<div class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
		{#each t.skills.groups as group, i (group.label)}
			<div data-reveal {@attach reveal(i * 80)}>
				<div
					class="tilt glass spotlight h-full rounded-2xl p-5 sm:p-6"
					{@attach spotlight}
					{@attach tilt(6)}
				>
					<div class="flex items-center gap-2.5">
						<span
							class="size-2 rounded-full bg-gradient-to-r from-accent to-accent-2 shadow-[0_0_12px_2px_rgba(59,130,246,0.5)]"
							aria-hidden="true"
						></span>
						<h3 class="font-mono text-xs font-medium tracking-[0.16em] text-white/85 uppercase">
							{group.label}
						</h3>
					</div>

					<ul class="mt-4 flex flex-wrap gap-2">
						{#each group.items as item (item)}
							<li
								class="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/75 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-2/50 hover:text-white"
							>
								{item}
							</li>
						{/each}
					</ul>
				</div>
			</div>
		{/each}
	</div>
</section>
