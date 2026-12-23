export function reveal(delay = 0) {
	return (node: Element) => {
		(node as HTMLElement).style.setProperty('--reveal-delay', `${delay}ms`);

		const skipped =
			typeof IntersectionObserver === 'undefined' ||
			window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		if (skipped) {
			node.classList.add('is-visible');
			return;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;
					node.classList.add('is-visible');
					observer.unobserve(node);
				}
			},
			{ threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
		);
		observer.observe(node);

		return () => observer.disconnect();
	};
}

export function spotlight(node: Element) {
	const move = (event: Event) => {
		const pointer = event as PointerEvent;
		if (pointer.pointerType !== 'mouse') return;
		const rect = node.getBoundingClientRect();
		const style = (node as HTMLElement).style;
		style.setProperty('--mx', `${pointer.clientX - rect.left}px`);
		style.setProperty('--my', `${pointer.clientY - rect.top}px`);
	};

	node.addEventListener('pointermove', move);

	return () => node.removeEventListener('pointermove', move);
}

export function tilt(max = 5) {
	return (node: Element) => {
		const el = node as HTMLElement;

		const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		const move = (event: Event) => {
			const pointer = event as PointerEvent;
			if (pointer.pointerType !== 'mouse' || reduced()) return;
			const rect = node.getBoundingClientRect();
			const px = (pointer.clientX - rect.left) / rect.width - 0.5;
			const py = (pointer.clientY - rect.top) / rect.height - 0.5;
			el.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateZ(0)`;
		};

		const leave = () => {
			el.style.transform = '';
		};

		node.addEventListener('pointermove', move);
		node.addEventListener('pointerleave', leave);

		return () => {
			node.removeEventListener('pointermove', move);
			node.removeEventListener('pointerleave', leave);
			el.style.transform = '';
		};
	};
}
