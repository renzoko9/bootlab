# Herramientas de diseño y verificación

Guía para Claude (y cualquier agente) que trabaje en la landing. Todo está instalado a nivel de proyecto en `.claude/` (skills en `.claude/skills/`, subagentes en `.claude/agents/`, hooks en `.claude/settings.json`), así que cualquier sesión de Claude Code abierta en este repo lo tiene disponible. Las skills se invocan con `/<nombre>` o Claude las carga sola cuando la petición encaja con su descripción.

Objetivo del proyecto con estas herramientas: llevar la landing a un nivel visual increíble y futurista **sin perder la identidad de marca** (trébol + circuito, `#C8FF2F` sobre `#0A0A0A`, los tres carriles). Todas estas skills empujan contra el "diseño genérico de IA"; úsalas como crítica y oficio, no para reemplazar la dirección visual existente.

## Cuál usar según la tarea

| Quiero… | Herramienta |
|---|---|
| Revisar una sección y saber qué mejorar primero | `/impeccable critique <sección>` |
| Auditoría técnica (accesibilidad, rendimiento, responsive) | `/impeccable audit <página>` |
| Hacer una sección más audaz / más "futurista" | `/impeccable bolder <sección>` o `/impeccable overdrive <sección>` |
| Pulido final antes de publicar | `/impeccable polish <sección>` |
| Crear o animar algo con el timing correcto | `/animate` (Emil) |
| Coordinar varias animaciones a la vez (entrada del hero, stagger) | `/choreograph` (Emil) |
| Revisar las animaciones existentes con un criterio estricto | `/review-animations` (Emil) |
| Animaciones que se traban | `/animation-performance` (Emil) |
| Rediseño fuerte o sección nueva con dirección de arte | `design-taste-frontend` (Taste Skill) |
| Reescribir copy en lenguaje claro | `taste-copywriting` o `/impeccable clarify` |
| Ver la página renderizada, hacer clic, capturas, probar en móvil | `playwright-cli` |
| Tests end-to-end que se puedan repetir | `@playwright/test` |

---

## 1. Impeccable (`pbakaus/impeccable`)

**Qué es.** Una skill de diseño (`impeccable`, v4.13) con 24 comandos, un detector determinista de "slop" (63 reglas, sin LLM) y subagentes revisores. Es la más fuerte sobre interfaces que **ya existen**: apúntala a una sección concreta e itera. Objetivos estrechos dan mejores resultados que "toda la página".

**Instalado:**
- `.claude/skills/impeccable/` (skill + `reference/` con un playbook por comando + `scripts/impeccable`, el lanzador del motor).
- `.claude/agents/impeccable-*.md`: subagentes `finish-reviewer`, `motion-reviewer`, `documenter`, `asset-producer`, `manual-edit-applier`. La skill los delega sola.
- **Hooks** en `.claude/settings.json`: al iniciar sesión, después de cada `Edit`/`Write` sobre archivos de UI (chequeo rápido) y al terminar cada turno (pasada profunda, hasta 30 s). Los hallazgos vuelven a Claude antes de dar el trabajo por terminado. Para desactivarlos, borra esa sección de `.claude/settings.json`.
- El motor (binario `impeccable-engine` 0.1.51) se descarga una vez, verificado por SHA-256 contra `scripts/engine-checksums.txt`, y queda en caché fuera del repo.

**Primer uso en este proyecto.** Correr `/impeccable init` (lee el código, pregunta lo que no puede inferir y escribe `PRODUCT.md`) y luego `/impeccable document` (captura el sistema visual actual en `DESIGN.md`). Todos los demás comandos leen esos dos archivos; sin ellos las propuestas pueden salirse de la marca. Para la landing el modo correcto es **Persuade**.

**Comandos** (`/impeccable <comando> <objetivo>`):

| Grupo | Comandos |
|---|---|
| Dirigir | `bolder` (amplifica diseños tímidos), `quieter` (calma lo estridente), `distill` (quita lo que sobra), `colorize`, `typeset` (tipografía y jerarquía), `layout` (espaciado y ritmo), `animate`, `delight` (personalidad), `overdrive` (shaders, física de muelles, efectos ligados al scroll) |
| Revisar | `critique` (revisión UX puntuada y priorizada), `audit` (accesibilidad, rendimiento, theming, responsive; hallazgos P0–P3) |
| Terminar | `polish`, `harden` (errores, overflow, i18n, casos borde), `clarify` (copy), `adapt` (tamaños de pantalla), `optimize` (carga y render), `onboard` |
| Iterar en vivo | `live` (overlay sobre el dev server: eliges un elemento, cicla variantes y la aceptada se escribe al código; soporta Astro), `generate` |
| Planear | `shape` (UX antes del código), `init`, `document`, `extract` |

`/impeccable pin audit` crea el atajo `/audit`. Sin comando, `/impeccable redo this hero section` también funciona.

**Detector por CLI** (sin agente):
```bash
.claude/skills/impeccable/scripts/impeccable detect src/              # patrones en el código
.claude/skills/impeccable/scripts/impeccable detect http://localhost:4321   # reglas que necesitan la página renderizada (contraste, texto diminuto)
```
Código de salida `2` = hay hallazgos, `1` = no pudo escanear. Para aceptar una fuente de marca: `impeccable ignores add-value overused-font <Fuente> --reason "Fuente de marca"`.

**Cuidado.** El modo `live` solo para el checkout local, nunca sobre un sitio desplegado.

---

## 2. Taste Skill (`leonxlnx/taste-skill`)

**Qué es.** Skill de dirección de arte para sitios web, landings y portfolios (v2.6). Propone **un experimento de diseño a partir del brief**, construye y revisa el resultado en un navegador local a tamaño de escritorio y de móvil. Muy opinada contra los clichés de IA.

**Instalado** (paquete compacto oficial, generado con `tools/pack.mjs`; el kit completo pesa 122 MB):
- `.claude/skills/design-taste-frontend/`: la skill principal, guías de estilo en `subskills/` (type, signal, space, print, objects, photographic…), herramientas offline en `scripts/` y referencias de escritura.
- `.claude/skills/taste-copywriting/`: solo escritura de copy en lenguaje llano; respeta el idioma del lector (aquí, español).

**Herramientas útiles** (Node 22+, `<skill>` = `.claude/skills/design-taste-frontend`):
```bash
node <skill>/scripts/style.mjs site "<oficio, hechos distintivos, acción deseada>"   # propone direcciones de estilo
node <skill>/scripts/look.mjs index.html --kind site --full                       # revisión visual (capturas en .taste-skill/look/)
node <skill>/scripts/button.mjs "Etiqueta"                                         # un botón coherente
```
Para inspeccionar la landing renderizada, pásale la URL del dev server (solo loopback/local).

**Encaje con esta landing.** Su lista de cosas a evitar es útil como checklist (cards en trío, glow, badges, eyebrows en mono mayúscula, numeración 01/02, neón preestablecido). Choca en parte con la estética actual (circuitos, mono, acento lima): **la marca manda**. Úsala para cuestionar cada recurso, no para borrarlo en bloque. Sus reglas de "mínimo ocho secciones" y de pipeline completo aplican a páginas nuevas; para refinamientos, limita el alcance.

---

## 3. Skills de Emil Kowalski (`emilkowalski/skills`)

**Qué son.** 23 skills de ingeniería de diseño centradas en **animación y movimiento**, basadas en su experiencia en Vercel y Linear. Corrigen errores típicos de los agentes: `ease-in` en entradas, duraciones largas, animar propiedades que no son de composición, animaciones que no se pueden interrumpir.

**Instaladas** en `.claude/skills/<nombre>/`. Las más relevantes para la landing:

| Skill | Para qué |
|---|---|
| `emil-design-eng` | Filosofía general: estados hover/press, transiciones vs keyframes, clip-path, detalles invisibles. |
| `animate` | Construir una animación decidiendo en orden: ¿debe animarse?, propósito, herramienta, propiedades, curva, duración, interrupción, salida. |
| `choreograph` | Varios elementos que se mueven juntos: entrada del hero, stagger de las cards, qué lidera y qué queda quieto. |
| `review-animations` | Revisión estricta del movimiento existente (solo manual: `/review-animations`). |
| `improve-animations` | Auditoría de todas las animaciones del código y planes priorizados (solo lectura). |
| `find-animation-opportunities` | Dónde *sí* conviene animar y dónde no (solo lectura). |
| `remove-animations` | Quitar movimiento innecesario (fade-in en cada sección, etc.). |
| `animation-performance` | Animaciones que pierden frames; `will-change`, capas, CSS vs JS. |
| `interrupt-ui` | Interrumpir cada animación a la mitad y arreglar las que saltan. |
| `fix-layout-shift` | Encuentra y corrige CLS (fuentes, imágenes) con videos antes/después. |
| `mobile-native` | Que se sienta nativa en el móvil: 100vh, tap highlight, hover pegajoso, safe areas. |
| `break-ui` | Estresar la UI con datos extremos (textos largos, vacíos). |
| `ui-research` | Investigar cómo lo resuelven los mejores productos antes de construir. |
| `prototype` | Varias versiones distintas de una pieza con un selector para compararlas (manual). |
| `animation-vocabulary` | Nombre exacto de un efecto descrito vagamente, para pedirlo mejor. |
| `apple-design` | Principios de Apple (movimiento físico, materiales, tipografía) llevados a la web. |
| `learn-taste` | Al cerrar una sesión, convierte las correcciones de diseño en reglas en `DESIGN.md` (manual). |
| `ask-emil` | Router: describe la situación y te dice qué skill o secuencia usar (manual). |
| `pick-ui-library` | Elegir librería de UI de una lista curada (manual). |

No aplican a este proyecto (instaladas porque vienen en el repo): `animate-expo` (React Native), `gestures` (drag/swipe/sheets), `ask-sonner` (toasts de React), `write-swift`.

**Encaje con esta landing.** El movimiento actual vive en `src/scripts/motion.ts` (reveal por scroll y dibujo progresivo de carriles) y en los estilos de cada componente. Toda propuesta debe seguir degradando a contenido visible sin JS y con `prefers-reduced-motion`.

---

## 4. Playwright (`microsoft/playwright`)

**Qué es.** Automatización de navegadores de Microsoft. Aquí cumple dos papeles:

1. **`@playwright/cli` + skill `playwright-cli`** (`.claude/skills/playwright-cli/`): la interfaz pensada para agentes. Más barata en contexto que el MCP: el agente abre la página, toma un *snapshot* con referencias (`e15`) y actúa con comandos cortos. Es la forma de **ver la landing de verdad** después de cada cambio: capturas en escritorio y móvil, clics, scroll, consola, red.
2. **`@playwright/test`**: el runner de tests, para cuando queramos tests e2e repetibles (aún no hay suite ni `playwright.config.ts`).

**Uso típico** (instalado como dependencia local, así que va con `npx`):
```bash
npx playwright-cli open http://localhost:4321     # con el dev server corriendo (astro dev --background)
npx playwright-cli snapshot                       # árbol de la página con referencias
npx playwright-cli resize 390 844                 # vista móvil
npx playwright-cli screenshot
npx playwright-cli close
```
La skill trae referencias en `references/` para tests, mocking de red, tracing, grabación de video y sesiones. Las salidas van a `.playwright-cli/` (ignorado en git).

**Navegador.** `@playwright/test` usa su Chromium propio (Chrome for Testing 161, en `~/.cache/ms-playwright/`). El CLI detectó el Chrome del sistema (v134, viejo); si algo falla con él, ábrelo con el Chromium de Playwright.

**Node.** Todos los comandos `npx`/`npm` de este repo van con Node 22.24.0 (`.nvmrc`): `source ~/.nvm/nvm.sh && nvm use` antes, porque el default de la máquina es 22.17.0 y Astro no corre con él.

---

## Flujo recomendado para mejorar una sección

1. `/impeccable critique <sección>` para saber qué está más débil.
2. Cambio con la skill adecuada (`/impeccable bolder|layout|typeset…`, `design-taste-frontend` para rediseños, `/animate` o `/choreograph` para movimiento).
3. Verificar en el navegador con `playwright-cli` a 1440px, 1024px, 768px y 390px (los carriles y el layout compacto cambian en 1024px y 640px).
4. `/review-animations` si hubo movimiento; `/impeccable audit` antes de dar por cerrada la página.
5. `npm run check` en 0 errores.
