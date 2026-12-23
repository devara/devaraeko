<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import type { Locale } from '#lib/data/content.js';
	import Icon from './Icon.svelte';

	let { locale }: { locale: Locale } = $props();

	const year = new Date().getFullYear();
</script>

<footer class="relative border-t border-white/5">
	<div
		class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:px-8"
	>
		<p class="order-2 sm:order-1">© {year} Devara Eko Katon Mahardika</p>
		<p class="order-1 text-center font-mono text-xs text-muted/70 sm:order-2">
			{m.built_with({}, { locale })}
		</p>
		<a
			href="#top"
			class="order-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs transition hover:border-accent-2/50 hover:text-white"
		>
			<Icon name="arrow-up" class="size-3.5" />
			{m.back_to_top({}, { locale })}
		</a>
	</div>
</footer>
