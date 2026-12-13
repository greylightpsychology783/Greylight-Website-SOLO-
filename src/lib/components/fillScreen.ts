/**
 * Makes a page header fill the first screen together with an element that follows it
 * (for example a sticky area bar), so the next section never peeks in at the bottom.
 */
export function fillScreen(node: HTMLElement, below?: HTMLElement | null) {
	const update = () => {
		const top = node.getBoundingClientRect().top + window.scrollY;
		const extra = below ? below.getBoundingClientRect().height : 0;
		node.style.minHeight = `calc(100svh - ${Math.round(top + extra)}px)`;
	};
	const ro = new ResizeObserver(update);
	ro.observe(document.documentElement);
	if (below) ro.observe(below);
	update();
	return {
		update(next?: HTMLElement | null) {
			below = next;
			update();
		},
		destroy: () => ro.disconnect()
	};
}
