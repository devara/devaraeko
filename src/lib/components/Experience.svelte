<script lang="ts">
	import { reveal, spotlight } from '#lib/attachments.js';
	import { m } from '#lib/paraglide/messages.js';
	import type { Locale, ProfileContent } from '#lib/data/content.js';
	import Icon from './Icon.svelte';
	import SectionHeading from './SectionHeading.svelte';

	let { t, locale }: { t: ProfileContent; locale: Locale } = $props();
</script>

<section id="experience" class="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
	<SectionHeading
		eyebrow={m.eyebrow_experience({}, { locale })}
		title={t.experience.heading}
		subtitle={t.experience.subheading}
	/>

	<ol class="relative mt-14 space-y-6">
		<span
			class="absolute top-3 bottom-3 left-[7px] w-px bg-gradient-to-b from-accent/70 via-accent-2/30 to-transparent sm:left-[11px]"
			aria-hidden="true"
		></span>

		{#each t.experience.items as job, i (job.company)}
			<li class="relative pl-8 sm:pl-12" data-reveal {@attach reveal(i * 70)}>
				<span
					class="absolute top-7 left-0 flex size-4 items-center justify-center sm:size-6"
					aria-hidden="true"
				>
					{#if job.current}
						<span class="absolute size-4 animate-pulse-ring rounded-full bg-emerald-400/30"></span>
						<span
							class="relative size-2 rounded-full bg-emerald-400 shadow-[0_0_12px_2px_rgba(52,211,153,0.8)]"
						></span>
					{:else}
						<span class="relative size-2 rounded-full bg-white/30"></span>
					{/if}
				</span>

				<article
					class="glass spotlight rounded-2xl p-5 transition-colors duration-300 hover:border-white/20 sm:p-7"
					{@attach spotlight}
				>
					<header class="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
						<div class="min-w-0">
							<h3 class="text-lg font-semibold text-white sm:text-xl">{job.role}</h3>
							<p class="mt-1 text-sm font-medium text-accent-2 sm:text-base">{job.company}</p>
							{#if job.current}
								<span
									class="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-emerald-300 uppercase"
								>
									<span class="size-1.5 rounded-full bg-emerald-400"></span>
									{m.current_badge({}, { locale })}
								</span>
							{/if}
						</div>

						<div
							class="flex flex-col items-start gap-1.5 font-mono text-xs text-muted sm:items-end"
						>
							<span class="rounded-full border border-white/10 bg-white/5 px-2.5 py-1">
								{job.period}
							</span>
							<span class="inline-flex items-center gap-1">
								<Icon name="map-pin" class="size-3" />
								{job.location}
							</span>
						</div>
					</header>

					<ul class="mt-5 space-y-2.5 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
						{#each job.highlights as point (point)}
							<li class="flex gap-3">
								<span
									class="mt-[0.5rem] size-1.5 shrink-0 rounded-full bg-gradient-to-r from-accent to-accent-2"
									aria-hidden="true"
								></span>
								<span>{point}</span>
							</li>
						{/each}
					</ul>

					<ul class="mt-5 flex flex-wrap gap-2">
						{#each job.tags as tag (tag)}
							<li
								class="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-white/70 transition-colors hover:border-accent-2/50 hover:text-white"
							>
								{tag}
							</li>
						{/each}
					</ul>
				</article>
			</li>
		{/each}
	</ol>
</section>
