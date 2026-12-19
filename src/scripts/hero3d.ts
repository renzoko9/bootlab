/**
 * Escena 3D del inicio: el trebol del logo gira sobre su tallo, que baja hasta el anillo de conexion,
 * y por debajo pasan los rieles de la operacion con bloques que viajan por ellos.
 * Se carga bajo demanda desde Hero.astro; si no hay WebGL, queda la imagen estatica del trebol.
 */
import {
	AmbientLight,
	BoxGeometry,
	BufferAttribute,
	BufferGeometry,
	Color,
	CylinderGeometry,
	DirectionalLight,
	DoubleSide,
	ExtrudeGeometry,
	Group,
	HemisphereLight,
	InstancedMesh,
	Mesh,
	MeshBasicMaterial,
	MeshStandardMaterial,
	Object3D,
	OrthographicCamera,
	Scene,
	Shape,
	TorusGeometry,
	Vector3,
	WebGLRenderer,
} from 'three';

interface PixelRect {
	x: number;
	y: number;
	width: number;
	height: number;
	opacity?: number;
}
interface CloverData {
	petal: string;
	pixels: PixelRect[];
}
interface RailLabel {
	title: string;
	body: string;
}

const LIME = new Color('#c8ff2f');
const BG = new Color('#0a0a0a');
const RAIL = new Color('#3f4433');
const RAIL_HOT = new Color('#8fae2c');

/** Mitad del largo de los rieles a lo largo de Z. */
const REACH = 40;
/** Radio del trebol en unidades de escena. */
const CLOVER_RADIUS = 3.5;
const CLOVER_HEIGHT = 5.6;

type P2 = [number, number];

/** Riel que entra por abajo a la izquierda, pasa por el anillo y sale arriba a la derecha. */
function hubRail(inX: number, midX: number, outX: number): P2[] {
	const gate = 3.4;
	return [
		[inX, REACH],
		[inX, gate + Math.abs(inX - midX)],
		[midX, gate],
		[midX, -gate],
		[outX, -gate - Math.abs(outX - midX)],
		[outX, -REACH],
	];
}

/** Riel de fondo con un solo quiebre: da profundidad sin pasar por el anillo. */
function sideRail(x: number, jogAt: number, jogTo: number): P2[] {
	return [
		[x, REACH],
		[x, jogAt + Math.abs(jogTo - x)],
		[jogTo, jogAt],
		[jogTo, -REACH],
	];
}

/** Redondea los quiebres de una polilinea y devuelve puntos espaciados. */
function smoothPath(points: P2[], radius = 1.3, step = 0.18): P2[] {
	const out: P2[] = [points[0]];
	for (let i = 1; i < points.length - 1; i++) {
		const [ax, az] = points[i - 1];
		const [bx, bz] = points[i];
		const [cx, cz] = points[i + 1];
		const lenIn = Math.hypot(bx - ax, bz - az);
		const lenOut = Math.hypot(cx - bx, cz - bz);
		const r = Math.min(radius, lenIn / 2, lenOut / 2);
		const p0: P2 = [bx + ((ax - bx) / lenIn) * r, bz + ((az - bz) / lenIn) * r];
		const p2: P2 = [bx + ((cx - bx) / lenOut) * r, bz + ((cz - bz) / lenOut) * r];
		out.push(p0);
		for (let t = 0.125; t < 1; t += 0.125) {
			const u = 1 - t;
			out.push([u * u * p0[0] + 2 * u * t * bx + t * t * p2[0], u * u * p0[1] + 2 * u * t * bz + t * t * p2[1]]);
		}
		out.push(p2);
	}
	out.push(points[points.length - 1]);

	// Remuestreo a paso constante para que los bloques viajen a velocidad pareja.
	const even: P2[] = [out[0]];
	let carry = 0;
	for (let i = 1; i < out.length; i++) {
		const [ax, az] = out[i - 1];
		const [bx, bz] = out[i];
		const seg = Math.hypot(bx - ax, bz - az);
		let d = step - carry;
		while (d <= seg) {
			const t = d / seg;
			even.push([ax + (bx - ax) * t, az + (bz - az) * t]);
			d += step;
		}
		carry = seg - (d - step);
	}
	return even;
}

interface Rail {
	points: P2[];
	length: number;
	mesh: Mesh<BufferGeometry, MeshBasicMaterial>;
	label?: RailLabel;
	screen: { x: number; y: number }[];
}

function ribbon(points: P2[], width: number): BufferGeometry {
	const n = points.length;
	const positions = new Float32Array(n * 2 * 3);
	const colors = new Float32Array(n * 2 * 3);
	const index: number[] = [];
	const fadeLen = 9;
	const step = Math.hypot(points[1][0] - points[0][0], points[1][1] - points[0][1]);
	const total = step * (n - 1);
	const c = new Color();
	for (let i = 0; i < n; i++) {
		const prev = points[Math.max(0, i - 1)];
		const next = points[Math.min(n - 1, i + 1)];
		let tx = next[0] - prev[0];
		let tz = next[1] - prev[1];
		const tl = Math.hypot(tx, tz) || 1;
		tx /= tl;
		tz /= tl;
		const nx = -tz * (width / 2);
		const nz = tx * (width / 2);
		const [px, pz] = points[i];
		positions.set([px + nx, 0, pz + nz, px - nx, 0, pz - nz], i * 6);
		const along = i * step;
		const fade = Math.min(1, along / fadeLen, (total - along) / fadeLen);
		c.copy(BG).lerp(RAIL, Math.max(0, fade));
		colors.set([c.r, c.g, c.b, c.r, c.g, c.b], i * 6);
		if (i < n - 1) {
			const a = i * 2;
			index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
		}
	}
	const geo = new BufferGeometry();
	geo.setAttribute('position', new BufferAttribute(positions, 3));
	geo.setAttribute('color', new BufferAttribute(colors, 3));
	geo.setIndex(index);
	return geo;
}

function parsePetal(points: string, scale: number): Shape {
	const pts = points
		.trim()
		.split(/\s+/)
		.map((pair) => pair.split(',').map(Number) as P2);
	const shape = new Shape();
	pts.forEach(([x, y], i) => (i === 0 ? shape.moveTo(x * scale, -y * scale) : shape.lineTo(x * scale, -y * scale)));
	shape.closePath();
	return shape;
}

export function mountHero(section: HTMLElement): void {
	const canvas = section.querySelector<HTMLCanvasElement>('canvas[data-scene]');
	const tip = section.querySelector<HTMLElement>('[data-rail-tip]');
	if (!canvas) return;

	const clover = JSON.parse(section.dataset.clover ?? '{}') as CloverData;
	const labels = JSON.parse(section.dataset.rails ?? '[]') as RailLabel[];
	const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

	let renderer: WebGLRenderer;
	try {
		renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
	} catch {
		return;
	}
	renderer.setClearColor(0x000000, 0);
	renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

	const scene = new Scene();
	const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
	const viewDir = new Vector3(1, 0.82, 1).normalize();
	camera.position.copy(viewDir.clone().multiplyScalar(80));
	camera.lookAt(0, 0, 0);

	scene.add(new HemisphereLight(0xffffff, 0x1a1a1a, 1.1));
	scene.add(new AmbientLight(0xffffff, 0.25));
	const key = new DirectionalLight(0xffffff, 1.9);
	key.position.set(6, 14, 4);
	scene.add(key);
	const rim = new DirectionalLight(0xc8ff2f, 0.5);
	rim.position.set(-8, 4, -6);
	scene.add(rim);

	// ---------- Rieles ----------
	const railDefs: { path: P2[]; label?: RailLabel }[] = [
		{ path: hubRail(-9.5, -1.25, -6.5), label: labels[0] },
		{ path: hubRail(-6.8, -0.75, -3.2), label: labels[1] },
		{ path: hubRail(-4.2, -0.25, -0.8), label: labels[2] },
		{ path: hubRail(3.8, 0.25, 2.4), label: labels[3] },
		{ path: hubRail(6.6, 0.75, 5.2), label: labels[4] },
		{ path: hubRail(9.6, 1.25, 8.4), label: labels[5] },
		{ path: sideRail(-14, -8, -11.5) },
		{ path: sideRail(-12.6, 10, -15.5) },
		{ path: sideRail(12.8, 6, 15) },
		{ path: sideRail(15.2, -12, 12) },
	];
	const rails: Rail[] = railDefs.map(({ path, label }) => {
		const points = smoothPath(path);
		const mesh = new Mesh(ribbon(points, label ? 0.3 : 0.2), new MeshBasicMaterial({ vertexColors: true, side: DoubleSide }));
		mesh.position.y = 0.01;
		scene.add(mesh);
		const length = 0.18 * (points.length - 1);
		return { points, length, mesh, label, screen: [] };
	});

	// ---------- Bloques que viajan ----------
	const packetMat = new MeshStandardMaterial({
		color: LIME,
		emissive: LIME,
		emissiveIntensity: 0.22,
		roughness: 0.55,
		metalness: 0,
	});
	const packetGeo = new BoxGeometry(1, 1, 1);
	packetGeo.translate(0, 0.5, 0);
	const packets = rails.flatMap((rail, i) => {
		const count = rail.label ? 2 : 1;
		return Array.from({ length: count }, (_, k) => {
			const mesh = new Mesh(packetGeo, packetMat);
			scene.add(mesh);
			return {
				rail,
				mesh,
				phase: ((i * 0.37 + k * 0.5) % 1) * rail.length,
				speed: (rail.label ? 3.4 : 2.4) + ((i * 7 + k * 3) % 5) * 0.35,
				len: rail.label ? 1.9 : 1.4,
			};
		});
	});

	// ---------- Anillo, tallo y trebol ----------
	const limeMat = new MeshStandardMaterial({
		color: LIME,
		emissive: LIME,
		emissiveIntensity: 0.14,
		roughness: 0.38,
		metalness: 0.12,
	});
	const ring = new Mesh(new TorusGeometry(2.05, 0.11, 14, 120), limeMat);
	ring.rotation.x = Math.PI / 2;
	ring.position.y = 0.08;
	scene.add(ring);

	const stem = new Mesh(new CylinderGeometry(0.075, 0.075, CLOVER_HEIGHT, 16), limeMat);
	stem.position.y = CLOVER_HEIGHT / 2;
	scene.add(stem);

	const pivot = new Group();
	pivot.position.y = CLOVER_HEIGHT;
	scene.add(pivot);
	const tilt = new Group();
	pivot.add(tilt);
	const inner = new Group();
	inner.rotation.z = (33 * Math.PI) / 180;
	tilt.add(inner);

	const s = CLOVER_RADIUS / 126;
	const depth = 0.42;
	if (clover.petal) {
		const petalGeo = new ExtrudeGeometry(parsePetal(clover.petal, s), {
			depth,
			bevelEnabled: true,
			bevelThickness: 0.05,
			bevelSize: 0.04,
			bevelSegments: 3,
			curveSegments: 1,
		});
		petalGeo.translate(0, 0, -depth / 2);
		[0, Math.PI / 2, Math.PI].forEach((rot) => {
			const petal = new Mesh(petalGeo, limeMat);
			petal.rotation.z = rot;
			inner.add(petal);
		});
	}

	const pixels = clover.pixels ?? [];
	const pixelMesh = new InstancedMesh(new BoxGeometry(1, 1, 1), limeMat, Math.max(1, pixels.length));
	const base = pixels.map((p) => ({
		x: (p.x + p.width / 2) * s,
		y: -(p.y + p.height / 2) * s,
		size: p.width * s,
		loose: (p.opacity ?? 1) < 1,
		opacity: p.opacity ?? 1,
	}));
	inner.add(pixelMesh);
	const dummy = new Object3D();
	const placePixels = (t: number) => {
		base.forEach((b, i) => {
			const drift = b.loose ? (1 - b.opacity) * 0.9 * (0.5 + 0.5 * Math.sin(t * 1.4 + i)) : 0;
			dummy.position.set(b.x + drift, b.y + drift * 0.35, 0);
			const size = b.size * (b.loose ? 0.45 + 0.55 * b.opacity : 1);
			dummy.scale.set(size, size, Math.min(size, depth + 0.1));
			dummy.rotation.set(b.loose ? t * 0.8 + i : 0, b.loose ? t * 0.6 : 0, 0);
			dummy.updateMatrix();
			pixelMesh.setMatrixAt(i, dummy.matrix);
		});
		pixelMesh.instanceMatrix.needsUpdate = true;
	};
	placePixels(0);

	// ---------- Encuadre ----------
	let width = 1;
	let height = 1;
	const frame = () => {
		const rect = section.getBoundingClientRect();
		width = Math.max(1, rect.width);
		height = Math.max(1, rect.height);
		renderer.setSize(width, height, false);
		const compact = width < 900;
		// Alto visible en unidades de escena; en pantallas chicas se acerca un poco.
		const viewH = compact ? 27 : Math.max(24, 30 * (820 / Math.max(height, 600)) * 0.92);
		const viewW = viewH * (width / height);
		// Posicion del anillo en pantalla (fraccion desde arriba a la izquierda).
		const ax = compact ? 0.5 : 0.31;
		const ay = compact ? 0.44 : 0.62;
		camera.left = -viewW * ax;
		camera.right = viewW * (1 - ax);
		camera.top = viewH * ay;
		camera.bottom = -viewH * (1 - ay);
		camera.updateProjectionMatrix();
		projectRails();
	};

	const v = new Vector3();
	function projectRails() {
		rails.forEach((rail) => {
			rail.screen = [];
			if (!rail.label) return;
			for (let i = 0; i < rail.points.length; i += 3) {
				const [x, z] = rail.points[i];
				v.set(x, 0, z).project(camera);
				rail.screen.push({ x: (v.x * 0.5 + 0.5) * width, y: (-v.y * 0.5 + 0.5) * height });
			}
		});
	}

	// ---------- Interaccion ----------
	let active: Rail | null = null;
	let pointerX = 0.5;
	let pointerY = 0.5;
	let lastPX: number | null = null;
	let spin = Math.PI / 4 + 0.35;
	let spinVel = 0.32;
	let tiltX = 0;
	let tiltZ = 0;

	const setActive = (next: Rail | null, at?: { x: number; y: number }) => {
		if (next !== active) {
			active = next;
			rails.forEach((r) => {
				const color = r.mesh.material.color;
				if (!active) color.setScalar(1);
				else if (r === active) color.setRGB(RAIL_HOT.r / RAIL.r, RAIL_HOT.g / RAIL.g, RAIL_HOT.b / RAIL.b);
				else color.setScalar(0.45);
			});
			if (reduced) render(0);
		}
		if (!tip) return;
		if (next?.label && at) {
			tip.querySelector('strong')!.textContent = next.label.title;
			tip.querySelector('span')!.textContent = next.label.body;
			tip.style.transform = `translate(${Math.round(at.x)}px, ${Math.round(at.y)}px)`;
			tip.dataset.show = 'true';
		} else {
			tip.dataset.show = 'false';
		}
	};

	const onMove = (e: PointerEvent) => {
		const rect = section.getBoundingClientRect();
		const x = e.clientX - rect.left;
		const y = e.clientY - rect.top;
		const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
		if (!inside) {
			setActive(null);
			lastPX = null;
			return;
		}
		pointerX = x / rect.width;
		pointerY = y / rect.height;
		if (lastPX !== null && !reduced) spinVel += (x - lastPX) * 0.0026;
		lastPX = x;
		if (!finePointer) return;
		let best: Rail | null = null;
		let bestD = 18 * 18;
		let bestP: { x: number; y: number } | undefined;
		rails.forEach((rail) => {
			rail.screen.forEach((p) => {
				const d = (p.x - x) ** 2 + (p.y - y) ** 2;
				if (d < bestD) {
					bestD = d;
					best = rail;
					bestP = p;
				}
			});
		});
		setActive(best, bestP);
	};
	window.addEventListener('pointermove', onMove, { passive: true });
	section.addEventListener('pointerleave', () => setActive(null));

	// ---------- Animacion ----------
	const tangent = (rail: Rail, dist: number): { x: number; z: number; yaw: number } => {
		const f = Math.max(0, Math.min(rail.points.length - 1.001, dist / 0.18));
		const i = Math.floor(f);
		const t = f - i;
		const [ax, az] = rail.points[i];
		const [bx, bz] = rail.points[i + 1];
		return { x: ax + (bx - ax) * t, z: az + (bz - az) * t, yaw: Math.atan2(bx - ax, bz - az) };
	};

	let elapsed = 0;
	let flow = 1;
	function render(dt: number) {
		elapsed += dt;
		const slow = active ? 0.25 : 1;
		flow += (slow - flow) * Math.min(1, dt * 6);

		packets.forEach((p) => {
			const linked = !active || p.rail === active;
			p.phase = (p.phase + dt * p.speed * flow) % (p.rail.length + 6);
			const d = p.phase - 3;
			const pos = tangent(p.rail, d);
			const edge = Math.min(1, Math.max(0, Math.min(d, p.rail.length - d) / 6));
			const k = edge * (linked ? 1 : 0.55);
			p.mesh.visible = k > 0.02;
			p.mesh.position.set(pos.x, 0.02, pos.z);
			p.mesh.rotation.y = pos.yaw;
			p.mesh.scale.set(0.3 * k, 0.32 * k, p.len * k);
		});

		if (!reduced) {
			spinVel += (0.32 - spinVel) * Math.min(1, dt * 1.2);
			spin += spinVel * dt;
		}
		const targetTiltX = (pointerY - 0.5) * 0.22;
		const targetTiltZ = (pointerX - 0.5) * -0.12;
		tiltX += (targetTiltX - tiltX) * Math.min(1, dt * 3);
		tiltZ += (targetTiltZ - tiltZ) * Math.min(1, dt * 3);
		pivot.rotation.y = spin;
		tilt.rotation.x = tiltX;
		tilt.rotation.z = tiltZ;
		pivot.position.y = CLOVER_HEIGHT + (reduced ? 0 : Math.sin(elapsed * 1.1) * 0.12);
		placePixels(reduced ? 0 : elapsed);

		renderer.render(scene, camera);
	}

	let running = false;
	let raf = 0;
	let last = performance.now();
	const loop = (now: number) => {
		const dt = Math.min(0.05, (now - last) / 1000);
		last = now;
		render(dt);
		raf = requestAnimationFrame(loop);
	};
	const start = () => {
		if (running || reduced) return;
		running = true;
		last = performance.now();
		raf = requestAnimationFrame(loop);
	};
	const stop = () => {
		running = false;
		cancelAnimationFrame(raf);
	};

	new ResizeObserver(() => {
		frame();
		if (!running) render(0);
	}).observe(section);
	new IntersectionObserver(([entry]) => (entry.isIntersecting && !document.hidden ? start() : stop())).observe(
		section,
	);
	document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

	frame();
	render(reduced ? 0 : 0.016);
	section.classList.add('is-3d');
}
