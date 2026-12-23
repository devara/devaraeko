<script lang="ts">
	type IconName =
		| 'arrow-down'
		| 'arrow-right'
		| 'arrow-up'
		| 'briefcase'
		| 'cap'
		| 'check'
		| 'close'
		| 'copy'
		| 'download'
		| 'external'
		| 'globe'
		| 'linkedin'
		| 'mail'
		| 'map-pin'
		| 'menu'
		| 'spark';

	let { name, class: className = 'size-5' }: { name: IconName; class?: string } = $props();
</script>

<svg
	class={className}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="1.8"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
>
	{#if name === 'arrow-down'}
		<path d="M12 5v14m0 0-6-6m6 6 6-6" />
	{:else if name === 'arrow-right'}
		<path d="M5 12h14m0 0-6-6m6 6-6 6" />
	{:else if name === 'arrow-up'}
		<path d="M12 19V5m0 0-6 6m6-6 6 6" />
	{:else if name === 'briefcase'}
		<rect x="3" y="7" width="18" height="13" rx="2" />
		<path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
	{:else if name === 'cap'}
		<path d="M22 10 12 5 2 10l10 5 10-5z" />
		<path d="M6 12v5c3 2 9 2 12 0v-5" />
	{:else if name === 'check'}
		<path d="M20 6 9 17l-5-5" />
	{:else if name === 'close'}
		<path d="M6 6l12 12M18 6 6 18" />
	{:else if name === 'copy'}
		<rect x="9" y="9" width="11" height="11" rx="2" />
		<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
	{:else if name === 'download'}
		<path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5" />
		<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
	{:else if name === 'external'}
		<path d="M14 4h6v6M20 4l-9 9" />
		<path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
	{:else if name === 'globe'}
		<circle cx="12" cy="12" r="9" />
		<path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
	{:else if name === 'linkedin'}
		<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
		<rect x="2" y="9" width="4" height="12" />
		<circle cx="4" cy="4" r="2" />
	{:else if name === 'mail'}
		<rect x="3" y="5" width="18" height="14" rx="2" />
		<path d="m3 7 9 6 9-6" />
	{:else if name === 'map-pin'}
		<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
		<circle cx="12" cy="10" r="3" />
	{:else if name === 'menu'}
		<path d="M4 7h16M4 12h16M4 17h16" />
	{:else if name === 'spark'}
		<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
	{/if}
</svg>
