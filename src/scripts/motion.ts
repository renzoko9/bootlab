/**
 * Entrada por scroll de los bloques marcados con [data-reveal].
 * Respeta prefers-reduced-motion y no hace nada sin JS (el CSS deja todo visible por defecto).
 */

const REVEAL_SELECTOR = '[data-reveal]';

function initReveal(): void {
	const items = document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR);
	const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (reduced || !('IntersectionObserver' in window)) {
		items.forEach((el) => el.classList.add('in'));
		return;
	}
	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				entry.target.classList.add('in');
				observer.unobserve(entry.target);
			}
		},
		{ rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
	);
	items.forEach((el) => observer.observe(el));
}

initReveal();
