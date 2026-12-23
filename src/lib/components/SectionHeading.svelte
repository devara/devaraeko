<script lang="ts">
	import { reveal } from '#lib/attachments.js';

	let { eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string } =
		$props();
</script>

<div class="max-w-2xl" data-reveal {@attach reveal()}>
	<span class="font-mono text-xs font-medium tracking-[0.2em] text-accent-2 uppercase">
		{eyebrow}
	</span>
	<h2 class="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
		{title}
	</h2>
	{#if subtitle}
		<p class="mt-3 text-base leading-relaxed text-muted sm:text-lg">{subtitle}</p>
	{/if}
</div>
