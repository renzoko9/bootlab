/**
 * Geometria del trebol y de los tres circuitos (pilares).
 * Todo esta en unidades del diseno base de 1440px de ancho; los SVG escalan con viewBox.
 */
import logoSource from '../../docs/logo-dark.svg?raw';

/** Posicion X de los tres carriles en el diseno base (coincide con --lane-1..3). */
export const LANE_X = { left: 250, center: 720, right: 1190 } as const;

export const HERO = { width: 1440, height: 900 } as const;

const CLOVER = { centerX: 520, centerY: 440, scale: 1.5, rotationDeg: -33 } as const;

/** Poligono de un petalo, definido una sola vez y reutilizado con rotaciones. */
export const PETAL_POINTS =
	'0,-17.39 38.42,-52.98 51.95,-80.64 41.52,-115.84 15.58,-125.98 -15.58,-125.98 -41.52,-115.84 -51.95,-80.64 -38.42,-52.98';

export interface PixelRect {
	x: number;
	y: number;
	width: number;
	height: number;
	opacity?: number;
}

/** Los cuadrados del cuarto petalo se leen del logo oficial para no duplicar geometria. */
export function cloverPixels(): PixelRect[] {
	const rects = logoSource.match(/<rect\b[^>]*\/?>/g) ?? [];
	const num = (tag: string, attr: string) => {
		const m = tag.match(new RegExp(String.raw`\b${attr}="([^"]+)"`));
		return m ? Number(m[1]) : undefined;
	};
	return rects.flatMap((tag) => {
		const x = num(tag, 'x');
		const y = num(tag, 'y');
		const width = num(tag, 'width');
		const height = num(tag, 'height');
		if (x === undefined || y === undefined || width === undefined || height === undefined) return [];
		return [{ x, y, width, height, opacity: num(tag, 'opacity') ?? num(tag, 'fill-opacity') }];
	});
}

export const cloverTransform = `translate(${CLOVER.centerX} ${CLOVER.centerY}) scale(${CLOVER.scale}) rotate(${CLOVER.rotationDeg})`;

const THETA = (33 * Math.PI) / 180;

/** Convierte un punto del marco local del trebol a coordenadas de la pagina. */
function toPage(x: number, y: number): [number, number] {
	return [
		CLOVER.centerX + CLOVER.scale * (x * Math.cos(THETA) + y * Math.sin(THETA)),
		CLOVER.centerY + CLOVER.scale * (-x * Math.sin(THETA) + y * Math.cos(THETA)),
	];
}

const fmt = ([x, y]: [number, number]) => `${x.toFixed(1)} ${y.toFixed(1)}`;

export interface HeroTraces {
	stem: string;
	gap: string;
	trail: string;
}

/** Los tres trazos que salen del trebol y terminan alineados con los carriles. */
export function heroTraces(): HeroTraces {
	const bottom = HERO.height;

	// Tallo original, luego diagonal a 45 grados hasta el carril central.
	const stemStart = toPage(-13.36, 13.36);
	const stemBend = toPage(-80.2, 80.2);
	const stemDown = toPage(-80.2, 108.5);
	const stemJoin: [number, number] = [LANE_X.center, stemDown[1] + (LANE_X.center - stemDown[0])];
	const stem = `M${fmt(stemStart)} L${fmt(stemBend)} L${fmt(stemDown)} L${fmt(stemJoin)} L${LANE_X.center} ${bottom}`;

	// Hueco entre petales hacia la izquierda, luego baja por el carril izquierdo.
	const gapStart = toPage(-13.36, -13.36);
	const gapElbowX = 330;
	const gapElbowY = gapStart[1] - 0.208 * ((gapStart[0] - gapElbowX) / 0.978);
	const gap = `M${fmt(gapStart)} L${gapElbowX} ${gapElbowY.toFixed(1)} L${LANE_X.left} ${(gapElbowY + 80).toFixed(1)} L${LANE_X.left} ${bottom}`;

	// Estela de pixeles: sube, cruza y baja por el carril derecho.
	const trailStart = toPage(167.6, -67.5);
	const top = 112;
	const chamfer = 24;
	const trail = `M${fmt(trailStart)} L${trailStart[0].toFixed(1)} ${top} L${LANE_X.right - chamfer} ${top} L${LANE_X.right} ${top + chamfer} L${LANE_X.right} ${bottom}`;

	return { stem, gap, trail };
}

/** Convergencia de los tres carriles hacia el contacto (viewBox 1440 x CONVERGE.height). */
export const CONVERGE = { width: 1440, height: 440, spread: 60, nodeY: 433 } as const;

export function convergePaths(): string[] {
	const { spread, nodeY } = CONVERGE;
	const { left, center, right } = LANE_X;
	// Las diagonales a 45 grados arrancan arriba del bloque y se unen junto al carril central.
	return [
		`M${left} 0 L${center - spread} ${center - spread - left} L${center - spread} ${nodeY}`,
		`M${center} 0 L${center} ${nodeY}`,
		`M${right} 0 L${center + spread} ${right - center - spread} L${center + spread} ${nodeY}`,
	];
}
