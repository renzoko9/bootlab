/**
 * Movimiento por scroll: entrada de bloques y dibujo progresivo de los carriles.
 * Respeta prefers-reduced-motion y no hace nada sin JS (el CSS deja todo visible por defecto).
 */

const REVEAL_SELECTOR = '[data-reveal]';
/** Fraccion de la altura del viewport hasta la que se dibujan los carriles. */
const LANE_VIEWPORT_RATIO = 0.88;

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initReveal(): void {
	const items = document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR);
	if (prefersReducedMotion || !('IntersectionObserver' in window)) {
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

function initLanes(): void {
	const track = document.querySelector<HTMLElement>('.track');
	if (!track || prefersReducedMotion) return;

	let frame = 0;
	const update = () => {
		frame = 0;
		const top = track.getBoundingClientRect().top;
		const draw = Math.max(0, window.innerHeight * LANE_VIEWPORT_RATIO - top);
		track.style.setProperty('--lane-draw', `${Math.round(draw)}px`);
	};
	const schedule = () => {
		if (!frame) frame = requestAnimationFrame(update);
	};

	update();
	window.addEventListener('scroll', schedule, { passive: true });
	window.addEventListener('resize', schedule);
}

initReveal();
initLanes();

/** Menu movil: se cierra al elegir un enlace o con Escape. */
function initMenu(): void {
	const menu = document.querySelector<HTMLDetailsElement>('.menu');
	if (!menu) return;
	menu.addEventListener('click', (event) => {
		if ((event.target as Element).closest('a')) menu.open = false;
	});
	document.addEventListener('keydown', (event) => {
		if (event.key === 'Escape') menu.open = false;
	});
}

initMenu();
