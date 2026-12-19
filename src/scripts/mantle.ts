/**
 * Manto de partículas del hero (three.js).
 * Un mar de puntos calmado con olas pequeñas (ruido simplex); una montaña se levanta y,
 * cuando su cima se rompe, el trébol de BootLab sale armado con las mismas partículas
 * (primero los pétalos, al final los píxeles de la cuarta hoja). El puntero ilumina el manto.
 */
import {
	BufferAttribute,
	BufferGeometry,
	Color,
	PerspectiveCamera,
	Points,
	Scene,
	ShaderMaterial,
	Vector2,
	Vector3,
	Vector4,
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

/**
 * Tiempos de la entrada, en segundos. Es un solo movimiento: las etapas se solapan y no hay mesetas.
 * swell: los montículos avanzan desde los lados; collide: chocan y forman la loma;
 * burst/emerge: la cima se abre y sale el trébol mientras la loma aún sube;
 * tide: la marea empieza a bajar justo en la cresta, como una ola que llega arriba y regresa.
 */
const TIMELINE = {
	swellStart: 0.0,
	collide: 3.6,
	/** Traspaso: los montículos se funden en la loma desde (collide - before) hasta (collide + after). */
	mergeBefore: 0.6,
	mergeAfter: 1.2,
	burstStart: 4.3,
	burstLength: 1.4,
	emergeStart: 4.2,
	emergeLength: 2.0,
	riseFromBelow: 1.6,
	tideStart: 4.6,
	tideLength: 5.0,
	/** Altura que conserva la loma después de la marea (fracción de la montaña). */
	tideRest: 0.6,
};
const FINAL_T = 14;
/** Desde aquí solo queda el oleaje y el render baja a ~30 fps. */
const INTRO_END = 11.5;

/** Montículos que llegan al punto de choque: desde dónde salen (relativo a la cima) y cuánto crecen. */
const SWELLS = [
	// Al llegar suman ~75% de la loma (0.68): la loma termina de crecer durante el traspaso,
	// así la altura sube sin pausa hasta la cresta y no salta.
	{ from: [-2.2, -0.45], amp: 0.2 },
	{ from: [1.7, 0.35], amp: 0.17 },
	{ from: [0.9, -0.85], amp: 0.14 },
] as const;

const SIMPLEX = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const SURFACE = /* glsl */ `
uniform float uTime; uniform float uRise; uniform float uBurst; uniform float uCrater; uniform vec3 uPeak;
uniform vec4 uSwell[3]; uniform vec2 uRipple;
// Mar en movimiento: trenes de olas que avanzan en dos direcciones más ruido que se desplaza.
float waves(vec2 p){
  // Oleaje largo que siempre se desplaza (como en la referencia) y olas cortas encima.
  return 0.045*sin(dot(p,vec2(0.92,0.38))*3.0-uTime*0.9)
       + 0.032*sin(dot(p,vec2(-0.6,0.8))*2.4-uTime*0.62+1.7)
       + 0.020*sin(dot(p,vec2(-0.45,0.89))*8.3-uTime*1.6)
       + 0.010*sin(dot(p,vec2(0.2,-0.98))*13.0-uTime*2.1);
}
float sea(vec2 p){
  return waves(p)
       + 0.032*snoise(vec3(p*1.45+vec2(uTime*0.12,uTime*0.05), uTime*0.18))
       + 0.014*snoise(vec3(p*3.6+7.0-vec2(uTime*0.2,0.0), uTime*0.3))
       + 0.006*snoise(vec3(p*8.0-3.0, uTime*0.45));
}
// Montículos que viajan hacia la cima (crestas alargadas, perpendiculares a su avance) y la onda del choque.
float tide(vec2 p){
  float h=0.0;
  for(int i=0;i<3;i++){
    vec4 sw=uSwell[i];
    if(sw.z<=0.0) continue;
    vec2 d=p-sw.xy;
    vec2 dir=normalize(uPeak.xz-sw.xy+vec2(0.0001));
    float along=dot(d,dir), across=dot(d,vec2(-dir.y,dir.x));
    // Lejos son crestas largas; al llegar se redondean hasta tener la forma exacta de la loma (w = 1),
    // así el traspaso de los montículos a la loma no cambia la silueta.
    vec2 dm=d; dm.x*=0.85;
    float crest=exp(-(along*along/0.4+across*across/(2.0*0.85*0.85)));
    float mound=exp(-pow(length(dm)/0.82,1.35));
    h+=sw.z*mix(crest,mound,sw.w);
  }
  if(uRipple.y>0.0){
    float rr=length(p-uPeak.xz)-uRipple.x;
    h+=uRipple.y*(exp(-rr*rr/0.012)-0.55*exp(-(rr+0.22)*(rr+0.22)/0.012));
  }
  return h;
}
float mountainAt(vec2 p, float flow){
  if(uRise<=0.001) return 0.0;
  vec2 d=p-uPeak.xz; d.x*=0.85;
  float r=length(d);
  float folds=1.0+0.04*flow+0.02*sin(atan(d.y,d.x)*7.0+r*10.0-uTime*0.25);
  float shape=exp(-pow(r/0.82,1.35));
  float h=uPeak.y*shape*folds;
  // Oleaje suave que baja por las laderas: la loma sigue viva después de la marea.
  h+=0.022*sin(r*11.0-uTime*1.3)*shape*smoothstep(0.05,0.3,r)+0.012*sin(d.x*9.0+d.y*6.0-uTime*0.9)*shape;
  h-=uCrater*0.06*exp(-r*r/0.010);
  return h*uRise;
}
float flowAt(vec2 p){ return uRise<=0.001?0.0:snoise(vec3((p-uPeak.xz)*2.2, uTime*0.06)); }
float surface(vec2 p){ return sea(p)+tide(p)+mountainAt(p, flowAt(p)); }
// Versión barata para las normales: solo la octava grande del mar y la montaña con el pliegue ya calculado.
float surfaceLite(vec2 p, float flow){ return waves(p)+0.032*snoise(vec3(p*1.45+vec2(uTime*0.12,uTime*0.05), uTime*0.18))+tide(p)+mountainAt(p, flow); }`;

const MANTLE_VERTEX = /* glsl */ `
attribute float aSeed;
uniform float uSize; uniform vec3 uPointer; uniform float uAspect; uniform vec2 uCopy;
varying vec3 vColor; varying float vShade;
${SIMPLEX}
${SURFACE}
void main(){
  vec2 p=position.xz;
  float flow=flowAt(p);
  float h=sea(p)+tide(p)+mountainAt(p, flow);
  float e=0.014;
  float hl=surfaceLite(p, flow);
  vec3 n=normalize(vec3(-(surfaceLite(p+vec2(e,0.0), flow)-hl)/e,1.0,-(surfaceLite(p+vec2(0.0,e), flow)-hl)/e));
  vec3 pos=vec3(p.x,h,p.y);
  vec2 dp=p-uPeak.xz; float r=length(dp);
  // uBurst es el avance de la ruptura (0 a 1): las cuentas saltan y la gravedad las devuelve al manto.
  float burstPulse=sin(3.14159*uBurst);
  if(uBurst>0.0 && uBurst<1.0 && r<0.2){
    float k=(0.2-r)/0.2;
    vec2 dir=r>0.0001?dp/r:vec2(aSeed-0.5,0.5);
    pos.xz+=dir*burstPulse*k*(0.04+aSeed*0.06);
    pos.y+=burstPulse*k*(0.03+aSeed*0.06);
  }
  vec3 L=normalize(vec3(0.45,0.8,0.5));
  float diff=max(dot(n,L),0.0);
  float hn=clamp(h/max(uPeak.y,0.001),0.0,1.0);
  float rim=pow(clamp(1.0-n.y,0.0,1.0),1.1);
  float light=0.45*pow(diff,4.0)*(0.4+0.8*hn)+0.85*rim*(0.25+0.9*hn)+1.1*pow(rim,2.2)*hn+0.07;
  // Las crestas que miran a la cámara captan luz: así se ve avanzar el oleaje y los montículos.
  light+=2.2*clamp(n.z*0.9-n.x*0.25,0.0,1.0)*(1.0-0.6*hn);
  light+=0.5*smoothstep(0.08,0.6,h)*(1.0-hn);
  float spark=0.0;
  if(uBurst>0.0 && uBurst<1.0){
    spark=0.5*burstPulse*max(0.0,(0.2-r)/0.2);
    spark+=exp(-pow((r-uBurst*0.9)/0.05,2.0))*(1.0-uBurst)*0.6;
  }
  vec4 mv=modelViewMatrix*vec4(pos,1.0);
  gl_Position=projectionMatrix*mv;
  // Brillo del puntero en pantalla; se apaga sobre la zona del texto (abajo a la izquierda).
  vec2 ndc=gl_Position.xy/gl_Position.w;
  vec2 dd=(ndc-uPointer.xy)*vec2(uAspect,1.0);
  float glow=uPointer.z*exp(-dot(dd,dd)/0.012);
  glow*=max(smoothstep(0.15,0.45,ndc.x),smoothstep(-0.25,0.05,ndc.y));
  float fog=smoothstep(-1.95,-0.55,p.y)*(1.0-smoothstep(1.25,1.65,p.y));
  vec3 deep=vec3(0.08,0.24,0.01); vec3 lime=vec3(0.784,1.0,0.184);
  vColor=mix(deep,lime,clamp(light+glow*0.85+spark,0.0,1.0))*fog*(0.55+0.45*clamp(light*1.6+glow+spark,0.0,1.0));
  // Las filas cercanas se funden con la banda verde del fondo, no con el negro.
  vColor=mix(vColor,vec3(0.17,0.45,0.0),smoothstep(0.5,1.5,p.y)*0.6);
  // Detrás del texto las cuentas se atenúan para que el titular y el párrafo se lean bien.
  float copyFree=max(smoothstep(uCopy.x,uCopy.x+0.35,ndc.x),smoothstep(uCopy.y,uCopy.y+0.3,ndc.y));
  vColor*=mix(0.38,1.0,copyFree);
  vShade=1.0;
  gl_PointSize=uSize*(1.0+glow*0.7)/(-mv.z);
}`;

const CLOVER_VERTEX = /* glsl */ `
attribute vec2 aInfo; attribute float aSeed;
uniform float uSize; uniform float uEmerge; uniform float uSway; uniform float uScale; uniform vec3 uAnchor;
varying vec3 vColor; varying float vShade;
void main(){
  float kind=aInfo.x;
  // Orden: tallo y anillo, luego pétalos y al final los píxeles de la cuarta hoja.
  float delay=kind>1.5?aSeed*0.1:(kind>0.5?0.35+aSeed*0.3:0.08+aSeed*0.25);
  // uEmerge va de 0 a 1; se estira para que el último píxel (retraso 0.65) también llegue.
  float t=clamp((uEmerge*1.1-delay)/0.45,0.0,1.0);
  float e=1.0-pow(1.0-t,3.0);
  vec3 target=vec3(position.x*uScale,-position.y*uScale,(aSeed-0.5)*0.03);
  float c=cos(uSway), s=sin(uSway);
  target=vec3(c*target.x+s*target.z,target.y,-s*target.x+c*target.z);
  // Parten desde dentro de la montaña: el manto las tapa hasta que atraviesan la superficie.
  vec3 start=vec3(target.x*0.7,-0.22-aSeed*0.08,target.z);
  vec3 pos=uAnchor+mix(start,target,e);
  pos.y+=sin(e*3.14159)*0.04*(fract(aSeed*13.0)-0.5);
  vColor=(kind>0.5&&kind<1.5)?vec3(0.86,1.0,0.36):vec3(0.784,1.0,0.184);
  vShade=e*aInfo.y;
  vec4 mv=modelViewMatrix*vec4(pos,1.0);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=uSize*e/(-mv.z);
}`;

/** Cada punto se sombrea como una pequeña esfera, como en la referencia. */
const BEAD_FRAGMENT = /* glsl */ `
varying vec3 vColor; varying float vShade;
void main(){
  vec2 q=gl_PointCoord*2.0-1.0; float d=dot(q,q);
  if(d>1.0||vShade<0.02) discard;
  vec3 n=vec3(q.x,-q.y,sqrt(1.0-d));
  float lambert=max(dot(n,normalize(vec3(-0.35,0.55,0.75))),0.0);
  float spec=pow(max(dot(reflect(-normalize(vec3(-0.35,0.55,0.75)),n),vec3(0.0,0.0,1.0)),0.0),18.0);
  gl_FragColor=vec4(vColor*(0.35+0.85*lambert)+vColor*spec*0.6,1.0);
}`;

function seeded(seed: number) {
	let s = seed;
	return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

function insidePolygon(poly: number[][], x: number, y: number) {
	let inside = false;
	for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
		const [xi, yi] = poly[i];
		const [xj, yj] = poly[j];
		if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
	}
	return inside;
}

function rotate(x: number, y: number, deg: number): [number, number] {
	const a = (deg * Math.PI) / 180;
	return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
}

/** Puntos del trébol en el marco del logo (unidades del SVG). kind: 0 pétalo, 1 píxel, 2 tallo y anillo. */
function cloverGeometry(data: CloverData) {
	const rand = seeded(7);
	const petal = data.petal.split(/\s+/).map((pair) => pair.split(',').map(Number));
	const pos: number[] = [];
	const info: number[] = [];
	const seeds: number[] = [];
	const push = (x: number, y: number, kind: number, alpha: number) => {
		const [rx, ry] = rotate(x, y, -33);
		pos.push(rx, ry, 0);
		info.push(kind, alpha);
		seeds.push(rand());
	};
	for (const angle of [0, -90, 180]) {
		let n = 0;
		while (n < 1500) {
			const x = -56 + rand() * 112;
			const y = -130 + rand() * 116;
			if (!insidePolygon(petal, x, y)) continue;
			const [px, py] = rotate(x, y, angle);
			push(px, py, 0, 1);
			n++;
		}
	}
	for (const p of data.pixels) {
		// Margen dentro de cada cuadrado para que se lean los huecos de la rejilla de píxeles.
		const count = Math.max(3, Math.round(p.width * p.height * 0.32));
		for (let i = 0; i < count; i++)
			push(p.x + p.width * (0.17 + rand() * 0.66), p.y + p.height * (0.17 + rand() * 0.66), 1, p.opacity ?? 1);
	}
	const stem = [
		[-13.36, 13.36],
		[-80.2, 80.2],
		[-80.2, 108.5],
	];
	for (let s = 0; s < 2; s++) {
		const [ax, ay] = stem[s];
		const [bx, by] = stem[s + 1];
		const len = Math.hypot(bx - ax, by - ay);
		const dx = (bx - ax) / len;
		const dy = (by - ay) / len;
		for (let i = 0; i < len * 2.2; i++) {
			const t = rand();
			const w = (rand() - 0.5) * 6.3;
			push(ax + (bx - ax) * t - dy * w, ay + (by - ay) * t + dx * w, 2, 1);
		}
	}
	for (let i = 0; i < 160; i++) {
		const a = rand() * Math.PI * 2;
		const r = 7.1 + (rand() - 0.5) * 4.7;
		push(-80.2 + Math.cos(a) * r, 110.6 + Math.sin(a) * r, 2, 1);
	}
	const geo = new BufferGeometry();
	geo.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
	geo.setAttribute('aInfo', new BufferAttribute(new Float32Array(info), 2));
	geo.setAttribute('aSeed', new BufferAttribute(new Float32Array(seeds), 1));
	return geo;
}

function mantleGeometry(cols: number, rows: number) {
	const rand = seeded(3);
	const pos = new Float32Array(cols * rows * 3);
	const seeds = new Float32Array(cols * rows);
	const [x0, x1, z0, z1] = [-2.7, 2.7, -1.95, 1.6];
	let k = 0;
	for (let j = 0; j < rows; j++) {
		for (let i = 0; i < cols; i++) {
			pos[k * 3] = x0 + ((x1 - x0) * (i + (j % 2) * 0.5)) / cols;
			pos[k * 3 + 2] = z0 + ((z1 - z0) * j) / rows;
			seeds[k] = rand();
			k++;
		}
	}
	const geo = new BufferGeometry();
	geo.setAttribute('position', new BufferAttribute(pos, 3));
	geo.setAttribute('aSeed', new BufferAttribute(seeds, 1));
	return geo;
}

/** Centro del anillo del tallo en el marco del logo ya rotado (SVG: x a la derecha, y hacia abajo). */
const RING = (() => {
	const a = (-33 * Math.PI) / 180;
	const [x, y] = [-80.2, 110.6];
	return { x: x * Math.cos(a) - y * Math.sin(a), y: x * Math.sin(a) + y * Math.cos(a) };
})();

const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);

const smooth = (a: number, b: number, x: number) => {
	const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
	return t * t * (3 - 2 * t);
};

export function mountMantle(section: HTMLElement): void {
	const canvas = section.querySelector<HTMLCanvasElement>('[data-mantle-canvas]');
	if (!canvas) return;
	const data = JSON.parse(section.dataset.clover ?? '{}') as CloverData;
	const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
	const finePointer = window.matchMedia('(pointer: fine)').matches;

	const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'default' });
	renderer.setClearColor(new Color(0x000000), 0);
	const scene = new Scene();
	const camera = new PerspectiveCamera(36, 1, 0.05, 30);

	// Vista compacta (montaña centrada, como en la referencia): celulares y cualquier pantalla vertical.
	const isCompact = () => {
		const { width, height } = section.getBoundingClientRect();
		return width <= 760 || height > width * 1.05;
	};
	const density = () => (compact ? [170, 120] : [300, 175]);

	const surfaceUniforms = {
		uTime: { value: 0 },
		uRise: { value: 0 },
		uBurst: { value: 0 },
		uCrater: { value: 0 },
		uPeak: { value: new Vector3(0.78, 0.68, -0.55) },
		uSwell: { value: SWELLS.map(() => new Vector4()) },
		uRipple: { value: new Vector2() },
		uSize: { value: 30 },
		uPointer: { value: new Vector3(0, 0, 0) },
		uAspect: { value: 1 },
		/** Bordes (en NDC) de la zona del texto: a la izquierda de x y por debajo de y. */
		uCopy: { value: new Vector2(0.05, -0.15) },
	};
	const mantleMaterial = new ShaderMaterial({
		uniforms: surfaceUniforms,
		vertexShader: MANTLE_VERTEX,
		fragmentShader: BEAD_FRAGMENT,
	});
	let compact = isCompact();
	let [cols, rows] = density();
	const mantle = new Points(mantleGeometry(cols, rows), mantleMaterial);
	mantle.frustumCulled = false;
	scene.add(mantle);

	const cloverUniforms = {
		uSize: { value: 26 },
		uEmerge: { value: 0 },
		uSway: { value: 0 },
		uScale: { value: 0.002 },
		uAnchor: { value: new Vector3() },
	};
	const clover = new Points(
		cloverGeometry(data),
		new ShaderMaterial({ uniforms: cloverUniforms, vertexShader: CLOVER_VERTEX, fragmentShader: BEAD_FRAGMENT }),
	);
	clover.frustumCulled = false;
	scene.add(clover);

	// ?mantle-t=<segundos> congela un fotograma: sirve para revisar la composición en un instante dado.
	const fixedParam = new URLSearchParams(location.search).get('mantle-t');
	const fixedNumber = fixedParam === null ? NaN : Number(fixedParam);
	const fixedT = fixedParam === null ? null : Number.isFinite(fixedNumber) ? fixedNumber : FINAL_T;
	const isStatic = () => fixedT !== null || reduced.matches;

	let clock = 0;
	let size = '';
	function layout() {
		const { width, height } = section.getBoundingClientRect();
		const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
		const key = `${Math.round(width)}x${Math.round(height)}@${dpr}`;
		if (key === size) return;
		size = key;
		renderer.setPixelRatio(dpr);
		renderer.setSize(width, height, false);
		camera.aspect = width / Math.max(1, height);
		surfaceUniforms.uAspect.value = camera.aspect;
		const nowCompact = isCompact();
		if (nowCompact !== compact) {
			compact = nowCompact;
			[cols, rows] = density();
			mantle.geometry.dispose();
			mantle.geometry = mantleGeometry(cols, rows);
		}
		if (compact) {
			surfaceUniforms.uPeak.value.set(0.0, 0.78, -0.6);
			camera.position.set(0, 0.95, 3.4);
			camera.lookAt(0, 0.12, -0.35);
			cloverUniforms.uScale.value = 0.0016;
			surfaceUniforms.uCopy.value.set(9, 0.12);
		} else {
			surfaceUniforms.uPeak.value.set(0.78, 0.68, -0.55);
			camera.position.set(0, 0.92, 3.45);
			camera.lookAt(0.1, 0.5, -0.25);
			cloverUniforms.uScale.value = 0.002;
			surfaceUniforms.uCopy.value.set(0.05, -0.15);
		}
		camera.updateProjectionMatrix();
		// Tamaño del punto en píxeles de pantalla a la distancia de la cámara.
		const unit = (height * dpr) / (2 * Math.tan((camera.fov * Math.PI) / 360));
		surfaceUniforms.uSize.value = unit * (compact ? 0.0105 : 0.0085);
		cloverUniforms.uSize.value = unit * (compact ? 0.0105 : 0.0074);
		// setSize borra el lienzo: se redibuja al instante para que no quede en blanco.
		frame(isStatic() ? (fixedT ?? FINAL_T) : clock);
	}

	// Puntero en coordenadas de pantalla (NDC); el brillo se calcula en el shader.
	let pointerTarget = 0;
	let pointerOn = 0;
	if (finePointer) {
		section.addEventListener('pointermove', (ev) => {
			const r = section.getBoundingClientRect();
			surfaceUniforms.uPointer.value.x = ((ev.clientX - r.left) / r.width) * 2 - 1;
			surfaceUniforms.uPointer.value.y = -((ev.clientY - r.top) / r.height) * 2 + 1;
			pointerTarget = 1;
		});
		section.addEventListener('pointerleave', () => (pointerTarget = 0));
	}

	function frame(t: number, dt = 0) {
		surfaceUniforms.uTime.value = t;
		const T = TIMELINE;
		const peak = surfaceUniforms.uPeak.value;
		// 1) Montículos: entran desde los lados a velocidad constante y crecen al acercarse.
		const travel = Math.min(1, Math.max(0, (t - T.swellStart) / (T.collide - T.swellStart)));
		// 2) Choque: el traspaso es uno solo; lo que pierden los montículos lo gana la montaña.
		const handoff = smooth(T.collide - T.mergeBefore, T.collide + T.mergeAfter, t);
		const spread = compact ? 0.5 : 1;
		surfaceUniforms.uSwell.value.forEach((v, i) => {
			const sw = SWELLS[i];
			const x = peak.x + sw.from[0] * spread * (1 - travel);
			const z = peak.z + sw.from[1] * (1 - travel);
			const grow = smooth(0, 0.2, travel) * (0.55 + 0.45 * travel);
			// w: cuánto se ha redondeado el montículo hacia la forma de la loma.
			v.set(x, z, sw.amp * grow * (1 - handoff), smooth(0.55, 1, travel));
		});
		// 3) La marea baja hasta una loma que sigue respirando con el mar.
		const ebb = smooth(T.tideStart, T.tideStart + T.tideLength, t);
		const breathe = 1 + 0.08 * Math.sin(t * 0.7) * ebb;
		surfaceUniforms.uRise.value = handoff * (1 - (1 - T.tideRest) * ebb) * breathe;
		// Onda que se expande desde el punto del choque.
		const since = t - T.collide;
		surfaceUniforms.uRipple.value.set(0.25 + Math.max(0, since) * 0.6, since > 0 ? 0.09 * Math.exp(-since / 2.8) * smooth(0, 0.5, since) : 0);
		const burst = (t - T.burstStart) / T.burstLength;
		surfaceUniforms.uBurst.value = burst <= 0 || burst >= 1 ? 0 : burst;
		surfaceUniforms.uCrater.value = smooth(T.burstStart, T.burstStart + 0.5, t);
		const emerge = Math.min(1, Math.max(0, (t - T.emergeStart) / T.emergeLength));
		cloverUniforms.uEmerge.value = emerge;
		cloverUniforms.uSway.value = 0.08 * Math.sin(t * 0.2) * smooth(3, 5, t);
		// El trébol sube como una pieza desde la cima y queda con el anillo apoyado en el agua:
		// sigue la altura de la cima, así baja con la marea y respira con la loma.
		const scale = cloverUniforms.uScale.value;
		const summit = (peak.y - 0.06 * surfaceUniforms.uCrater.value) * surfaceUniforms.uRise.value;
		// El oleaje suma hasta ~0.1 sobre la loma: este margen evita que el mar tape el anillo.
		const restY = summit + RING.y * scale + 0.1;
		// Sin rebote: un rebote encima de la bajada de la marea se leía como un segundo arranque.
		const lift = easeOutCubic(Math.min(1, Math.max(0, (t - T.emergeStart) / T.riseFromBelow)));
		cloverUniforms.uAnchor.value.set(peak.x - RING.x * scale, restY - 0.35 * (1 - lift), peak.z + 0.02);
		// Suavizado del brillo independiente de los fps.
		pointerOn += (pointerTarget - pointerOn) * (1 - Math.exp(-dt * 5));
		surfaceUniforms.uPointer.value.z = pointerOn;
		renderer.render(scene, camera);
	}

	let raf = 0;
	let visible = true;
	let last = 0;
	const loop = (now: number) => {
		raf = 0;
		const dt = last ? Math.min(0.25, (now - last) / 1000) : 0;
		// Terminada la entrada solo queda el oleaje: basta con ~30 fps.
		if (clock > INTRO_END && last && now - last < 31) {
			raf = requestAnimationFrame(loop);
			return;
		}
		// El reloj solo avanza mientras se ve, así la entrada no se pierde fuera de pantalla.
		clock += dt;
		last = now;
		frame(clock, dt);
		if (visible && !document.hidden && !isStatic()) raf = requestAnimationFrame(loop);
	};
	const start = () => {
		if (isStatic()) {
			frame(fixedT ?? FINAL_T);
			return;
		}
		if (!raf && visible && !document.hidden) {
			last = 0;
			raf = requestAnimationFrame(loop);
		}
	};
	const stop = () => {
		cancelAnimationFrame(raf);
		raf = 0;
	};

	layout();
	new ResizeObserver(layout).observe(section);
	// Cambio de pantalla con otra densidad de píxeles: ResizeObserver no se entera.
	const watchDpr = () => {
		const mq = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
		mq.addEventListener('change', () => {
			layout();
			watchDpr();
		}, { once: true });
	};
	watchDpr();
	canvas.addEventListener('webglcontextrestored', () => frame(isStatic() ? (fixedT ?? FINAL_T) : clock));

	new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		if (visible) start();
		else stop();
	}).observe(section);
	document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
	reduced.addEventListener('change', () => {
		stop();
		start();
	});
	section.dataset.mantleReady = 'true';
	start();
}
