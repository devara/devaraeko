<script lang="ts">
	import { onMount } from 'svelte';

	let {
		value,
		suffix = '',
		duration = 1200,
		class: className = ''
	}: { value: number; suffix?: string; duration?: number; class?: string } = $props();

	let el: HTMLSpanElement | undefined = $state();
	let display = $state(0);

	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			display = value;
			return;
		}

		let frame = 0;
		let started = false;

		const run = () => {
			if (started) return;
			started = true;
			const start = performance.now();
			const tick = (now: number) => {
				const progress = Math.min(1, (now - start) / duration);
				const eased = 1 - Math.pow(1 - progress, 3);
				display = Math.round(eased * value);
				if (progress < 1) frame = requestAnimationFrame(tick);
			};
			frame = requestAnimationFrame(tick);
		};

		const observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((entry) => entry.isIntersecting)) {
					run();
					observer.disconnect();
				}
			},
			{ threshold: 0.4 }
		);

		if (el) observer.observe(el);

		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	});
</script>

<span bind:this={el} class={className}>{display}{suffix}</span>
