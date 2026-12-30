---
name: motion-studio-director
description: >-
  Use when directing, animating, rendering, or polishing studio-grade 2D, 2.5D,
  3D stylized (Blender bpy / EEVEE / Cycles or Three.js / R3F), stickman-over-3D,
  or UI/keynote videos with Blender, Remotion, HyperFrames, GSAP, SVG/Canvas,
  GLSL shaders, or Vite + Playwright WebGL + FFmpeg. Enforces art-direction
  profiles, reference-aware planning, audio-beat/VO sync, dual-round look-dev
  stills with visual inspection, and post-render QA before final export.
---

# Motion Studio Director (`motion-studio-director`)

Director de animación y pipeline de estudio por fases para lograr vídeos **prolijos y de acabado profesional** usando herramientas programáticas (`Blender bpy`, `Remotion`, `Three.js / R3F`, `HyperFrames`, `GSAP`, `SVG/Canvas`, `GLSL` y `Vite + Playwright WebGL + FFmpeg`).

> **Principio central:** La calidad de estudio nace de **no renderizar a ciegas** y elegir el **motor correcto por perfil**: **Blender (`bpy` + EEVEE Next / Cycles)** para tomas hero 3D estilo Roblox (`01_Rule_Stories`), **HyperFrames** para 2D/editorial rápido y **Remotion / FFmpeg** para montaje final, subtítulos cinéticos y sincronía de audio.

---

## 0. Entorno Dual (Nube o Local) — Skills y Biblias

**Siempre** que se pida un vídeo, detecta primero qué skills y binarios (`blender`, `ffmpeg`, `node`) están disponibles en el entorno actual (nube o local) y cárgalas según la fase:

- **Dirección, referencias y cámara:** `cinematic-camera`, `apple-launch-film`, `reference-to-motion`, `watch`, `rea-video`, `reverse-any-video`, `shot-director`.
- **Blender 3D por código (`01_Rule_Stories` / hero 3D):** `blender-modeling`, `blender-materials`, `blender-lighting`, `blender-animation`, `blender-rendering` (`bpy` headless).
- **Motores web y shaders:** `remotion-best-practices`, `remotion-render`, `remotion-create`, `remotion-captions`, `remotion-markup`, `hyperframes*`, `remotion-to-hyperframes`, `threejs-lighting`, `threejs-materials`, `threejs-postprocessing`, `threejs-shaders`, `threejs-animation`, `threejs-react-three-fiber`, `shader-glsl`.
- **Movimiento y pulido:** `animate`, `choreograph`, `animation-performance`, `review-animations`, `emil-design-eng`.
- **Biblias del estudio (`CreatorOS`, si aplica):** lee `01_Biblias/00_CORE_HOOKS.md` + la Biblia del proyecto (`01_RULE_STORIES.md` + `01B_TASTE_BIBLE.md`, `02_SPORTS_FEED.md`, `03_LIFE_FEED.md`, `04_FACTS_2D.md`) y `01_Recursos_y_Herramientas/Style_Bibles/style_bible-Stickman2d_3d.md` cuando corresponda.

---

## 1. Enrutamiento Inteligente de Motor

| Perfil / Proyecto | Motor Principal | Nota Clave |
| :--- | :--- | :--- |
| **3D Blocky Hero (`01_Rule_Stories` / Roblox)** | **Blender (`bpy` + EEVEE Next / Cycles) → Remotion / FFmpeg** | Blender genera los *beauty plates* 3D (luz real, biseles, HDRI, PBR, motion blur); Remotion o FFmpeg montan subtítulos cinéticos, HUD y audio. *(Three.js solo para previsualización rápida o escenas ligeras si no hay `blender`.)* |
| **2D / Editorial (`04_Facts_2D`) / UI** | **HyperFrames** (`GSAP` / `SVG` / `Canvas`) | Puede recibir composiciones 2D migradas desde Remotion vía `remotion-to-hyperframes`. |
| **3D Web ligero / Híbrido 2.5D+3D** | **Remotion + Three.js / R3F** | No convertir escenas 3D WebGL a HyperFrames al final (evita doble-render sin ganancia visual). |
| **Control frame a frame (2D sobre 3D pintado)** | **Vite + Three.js + Playwright WebGL + FFmpeg** | Determinismo absoluto por frame para rigs Canvas2D sobre mundos 3D. |

---

## 2. Perfiles de Dirección de Arte

1. **2D Cartoon Editorial (`04_Facts_2D`, *sin stickman*):**
   Capas vectoriales con paralaje, texturas de papel/grano sutil, paleta editorial de alto contraste, tipografía jerárquica y rigs SVG/Canvas con poses expresivas.
2. **3D Blocky Estilizado (`01_Rule_Stories` / Roblox cinematográfico — Blender primero):**
   - **En Blender (`bpy`, ruta principal):** Usar `blender-modeling` (personajes y props blocky con **Bevel** y proporciones coherentes, nunca cubos crudos sin bisel), `blender-materials` (Principled BSDF con variación real de *roughness*/micro-relieve), `blender-lighting` (HDRI / cielo físico + esquema 3 puntos + *rim* de recorte + color management **AgX**), `blender-animation` (poses clave en *Graph Editor*, anticipación y curvas Bezier, nunca lineal) y `blender-rendering` (**EEVEE Next** para iteración rápida / **Cycles** con denoiser para planos hero, `OpenEXR`/PNG 16-bit o ProRes/MP4 limpio).
   - **Si no hay `blender` instalado (fallback Three.js / R3F):** `THREE.ACESFilmicToneMapping` (`toneMappingExposure` 0.9–1.2), `sRGBColorSpace`, **HDRI / `PMREMGenerator` / `RoomEnvironment`**, 3 puntos + *rim*, `ContactShadows`, `RoundedBoxGeometry` / `.glb`, PBR procedural, `FogExp2` y post-procesado sutil.
3. **2D Comic Stickman sobre 3D Pintado:**
   Basado en `01_Recursos_y_Herramientas/Style_Bibles/style_bible-Stickman2d_3d.md`: siluetas 2D limpias con contorno expresivo montadas en escenarios 3D estilizados/pintados con iluminación coherente.
4. **UI / Keynote Launch:**
   Basado en `apple-launch-film`: superficies limpias, tipografía protagonista, transiciones elásticas calibradas, captions breves por escena y alto espacio negativo.

---

## 3. Pipeline Obligatorio de 6 Fases (Autónomo)

### Fase 1 — Shot List, Referencias y Audio
1. Define formato (`1080×1920` 9:16 o `1920×1080` 16:9), FPS (`30` o `60`), márgenes seguros (en 9:16 evitar texto en 180 px superiores y 280 px inferiores).
2. Selecciona el **Perfil de Dirección de Arte**, motor (`blender`, `hyperframes`, `remotion+three`, `vite+playwright`) y paleta (base, secundaria, texto, acento) + máximo 2 tipografías.
3. **Referencias (`CreatorOS` — flujo en 2 etapas):** Lee `01_Recursos_y_Herramientas/Referencias/INDEX.md`, elige **1–2 fichas** del perfil correspondiente (`2d-editorial`, `3d-blocky`, `stickman-3d` o `ui-keynote`) y usa su ficha `.md` + `timings.json` para guiar ritmo, encuadre, luz y paleta. Si el usuario aporta un vídeo/URL nuevo, analízalo **una sola vez** con `watch` / `rea-video` / `reference-to-motion` siguiendo `TEMPLATE_FICHA.md`, genera su `contact_sheet.png` y regístralo en `INDEX.md`.
4. **Audio y sincronía:** Parte de la voz en off provista o TTS con **timestamps por palabra** para alinear cortes, énfasis y subtítulos cinéticos.
5. Redacta `SHOT_LIST.md`: por plano indica `frames`, `encuadre`, `movimiento de cámara`, `foco`, `texto/subtítulos`, `transición` y `cue de audio`.

### Fase 2 — Base Visual de Estudio (Cero Look de Prototipo)
Construye escenas modulares respetando el perfil elegido:
- **En Blender (`bpy`):** escena organizada en colecciones, escala real, cámara con *focal length* intencional (35–50 mm narrativo, 24–28 mm tensión/escala, 85 mm close-up), biseles, Principled BSDF, AgX + HDRI + 3 puntos + *rim*.
- **En Three.js / Web:** prohibido `ambientLight` plano + 1 luz o primitivas sin bisel/textura.
- **En 2D:** prohibidos fondos `#000`/`#fff` planos sin capas, textura ni jerarquía tipográfica.

### Fase 3 — Doble Ronda Obligatoria de *Look-Dev* (GATE antes de renderizar todo)
**Prohibido** lanzar el render completo de la animación sin pasar **2 rondas** de inspección visual de fotogramas clave:

- **Ronda 1:** Renderiza 6–10 stills clave (hook, punto medio de cada escena, clímax, plano con más texto, cierre) en `_qa/lookdev_r1/`:
  - **Blender headless:**
    ```bash
    blender -b escena.blend -P render_stills.py -- --out _qa/lookdev_r1
    ```
    (o un frame: `blender -b escena.blend -o _qa/lookdev_r1/f#### -F PNG -f 15`)
  - **Remotion:** `npx remotion still <CompId> _qa/lookdev_r1/f015.png --frame=15`
  - **HyperFrames / Vite:** captura headless en el timestamp/frame exacto.
  - Contact sheet:
    ```bash
    ffmpeg -y -pattern_type glob -i "_qa/lookdev_r1/*.png" \
      -vf "scale=480:-1,tile=3x3:padding=12:color=0x111111" _qa/lookdev_r1_sheet.png
    ```
  - Inspecciona con `view_file` y **anota defectos concretos** (silueta, luz plana, *clipping*, *z-fighting*, sombras duras/ruido, contraste, legibilidad, composición).
  - **Corrige el código / `.blend`.**
- **Ronda 2:** Re-renderiza los stills en `_qa/lookdev_r2/`, genera `_qa/lookdev_r2_sheet.png`, inspecciona con `view_file` y confirma:
  - [ ] Silueta clara separada del fondo.
  - [ ] Jerarquía de luz visible (key / shadow / rim).
  - [ ] Texto legible y dentro de márgenes seguros.
  - [ ] Cero artefactos (`z-fighting`, objetos flotando, ruido excesivo o *fireflies*, sombras rotas).
  - [ ] Coherencia de paleta en todas las escenas.

### Fase 4 — Animación, Cámara y Coreografía
- **Cero lineal robótico:** usa curvas Bezier/F-Curves calibradas (Blender), `spring()` (Remotion) o GSAP easing (HyperFrames).
- **Principios:** anticipación, *overshoot* sutil, *stagger* (2–5 frames entre elementos hermanos) y *follow-through*.
- **Cámara motivada:** push-in, órbita suave, paralaje o micro-deriva orgánica; nunca cámara estática tipo diapositiva.
- **Micro-vida continua:** partículas, polvo volumétrico leve, brillo o respiración sutil.
- **Sincronía exacta:** cortes y subtítulos cinéticos atados a los timestamps de la voz/audio.

### Fase 5 — Slice de Prueba (5 s) → Render Master → Compositing
1. Renderiza un tramo corto a media escala (`50%`) para validar movimiento, transiciones y sincronía de audio (y estimar tiempo real por frame en Blender antes de lanzar horas de render).
2. Renderiza los **plates 3D / secuencias** (ej. secuencia PNG o H.264 de altísimo bitrate CRF 12–14) en Blender con denoiser activo (`use_denoising = True`).
3. **Compositing final** en Remotion o FFmpeg: integra subtítulos cinéticos, HUD/gráficos, voz, música y SFX, exportando el master final en `h264`, `yuv420p`, `crf=16`.

### Fase 6 — QA Post-Render
1. Verifica metadatos con `ffprobe` (resolución, FPS, duración, `yuv420p`, pista de audio, bitrate sano).
2. Extrae hoja de contacto final + frames alrededor de cortes clave:
   ```bash
   ffmpeg -y -i <output.mp4> -vf "fps=1/5,scale=480:-1,tile=3x3:padding=10:color=0x111111" _qa/final_sheet.png
   ```
3. Inspecciona `_qa/final_sheet.png` con `view_file` buscando frames negros, parpadeo de sombras/denoiser, texto cortado o diferencias respecto al *look-dev* aprobado.

---

## Tabla Anti-Racionalizaciones

| Excusa común | Acción obligatoria |
| :--- | :--- |
| "El render es rápido, exporto todo de una vez." | Prohibido renderizar a ciegas. Ejecuta **siempre** Ronda 1 y Ronda 2 de *Look-Dev*. |
| "Hago el Roblox 3D en Three.js con cajas simples." | Si `blender` está disponible, **usa Blender (`bpy` + biseles + AgX + 3 puntos + HDRI)** para las tomas hero de `01_Rule_Stories`. |
| "Con `ambientLight` / World gris y una luz basta." | La luz plana delata amateurismo. Usa entorno/HDRI + esquema 3 puntos + *rim*. |
| "Con interpolación lineal es más simple." | Se ve robótico. Usa curvas Bezier / `spring()` + *stagger* + *overshoot* sutil. |
| "Salió exit code 0, ya está listo." | Exit code 0 no ve texto cortado, *fireflies* ni audio desincronizado. Corre Fase 6 completa. |
| "Convierto el 3D a HyperFrames al final." | No dupliques renders 3D. HyperFrames es para ruta 2D/editorial o migración de composiciones 2D. |
