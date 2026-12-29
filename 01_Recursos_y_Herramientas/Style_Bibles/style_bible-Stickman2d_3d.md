# STYLE BIBLE MAESTRA DEL ESTUDIO v2.0 (2D Comic Stickman sobre 3D Pintado)

> **Documento maestro reutilizable** para todos los proyectos del estudio (`02_Proyectos_de_Videos\video_XX_<slug>\`).
> Pipeline validado: **Vite + Three.js + Canvas2D Rig + Playwright WebGL + FFmpeg + ElevenLabs**.
>
> **Filosofía de esta versión:** Separar estrictamente los **Estándares Técnicos Inamovibles** (calidad, legibilidad, coherencia) de la **Caja de Herramientas Cinematográficas** (luz, actuación, cámara y ritmo) para dar máxima libertad creativa en cada historia sin sacrificar el acabado de estudio.

---

## 1. Especificaciones Técnicas de Salida (Reglas Inamovibles)

| Parámetro | Estándar TikTok / Shorts / Reels (`9:16`) | Alternativa YouTube (`16:9`) | Alternativa Feed (`1:1`) |
|---|---|---|---|
| **Resolución** | `1080 × 1920` | `1920 × 1080` | `1080 × 1080` |
| **FPS** | `30 fps` (determinista vía `setTime(f / 30)`) | `30 fps` | `30 fps` |
| **Codec Video** | `H.264` (`libx264`, `-crf 16`, `-pix_fmt yuv420p`, `-movflags +faststart`) | igual | igual |
| **Codec Audio** | `AAC`, `48 kHz`, estéreo, `192 kbps` | igual | igual |
| **Loudness** | **`-14.0 LUFS`** integrados · True Peak **`≤ -1.0 dBTP`** | igual | igual |
| **Duración ideal** | `35 – 65 s` (la historia manda; cero relleno para alargar el reloj; beats cada **`1.5 – 3.5 s`**) | `60 – 180 s` | `35 – 60 s` |
---

## 2. Fórmula Narrativa y de Retención (Guion en Español)

1. **Gancho de 1 segundo (`0–3 s`):** Lanza al espectador en mitad del conflicto (*in media res*) con una consecuencia impactante, tabú o paradoja en máximo 8 palabras. **Cero saludos, cero intros, cero contexto previo.**
2. **Inmersión rápida (`3–12 s`):** Ubica el escenario con una sola referencia temporal/espacial natural (evita acumular fechas) y plantea el peligro o la situación anómala de inmediato.
3. **Escalada de tensión (`12–35 s`):** Conecta cada evento con **«pero»** (obstáculo) o **«por lo tanto»** (consecuencia), nunca como lista de datos. Cada escena debe empeorar la situación o abrir una nueva incógnita antes de cerrar la anterior.
4. **El giro y el Plano Macro Cotidiano (`~55–80%`):** Introduce la revelación clave de forma orgánica (sin preguntas artificiales de documental). Cuando exista un secreto físico, técnico o científico que explicar, usa el **recurso estrella del Plano Macro Cotidiano**: una analogía visual diaria que cualquiera entienda en 3 segundos (no forzarlo en historias puramente psicológicas).
5. **Remate seco (`últimos 5–7 s`):** Una última frase contundente que cierre el bucle y deje una imagen inquietante, irónica o memorable en la cabeza del espectador. **Sin moralejas, sin despedidas ni *CTAs*.**

### Reglas de estilo narrativo (Flexibles según el tono)
* **Cero «efecto Wikipedia»:** Máximo 1 o 2 fechas en todo el guion y solo si aportan impacto. Evita nombres técnicos o de investigadores salvo que sean esenciales para la historia.
* **Prohibido usar muletillas forzadas:** No repetir fórmulas fijas como *«Espera… ¿cómo sabemos que es real?»* o *«Verás…»*. Las transiciones deben nacer de la propia acción.
* **Tono adaptable:** Usar humor *deadpan* (ej. *«Por suerte… / Por desgracia…»*) **solo** en historias absurdas o irónicas; en casos de terror, misterio o suspenso puro, mantener la tensión continua sin romperla con chistes.

> **Regla de rigor:** Todo dato histórico, cifra o nombre debe verificarse en fuentes reales antes de aprobar el guion.

---

## 3. Personajes 2D y Actuación Viva (`StickmanRig` en Canvas2D)

### A. Proporciones y Coherencia (Inamovible)
- **Altura total:** `3.3 – 3.6` cabezas (lienzo de diseño `600 × 960`, pies anclados en `y = 930`).
- **Cabeza:** Óvalo/frijol ancho (`rx = 124, ry = 114`) directamente sobre el torso (**CERO cuello visible**).
- **Torso:** Cápsula redondeada (`roundRect` de `172 × 236`, radio `78`) con franja vertical de brillo especular (`rgba(255,255,255,0.22)`) en el lado iluminado y sombra gradual en el opuesto.
- **Extremidades tipo fideo (*noodle limbs*):** Brazos y piernas **SIEMPRE** con curvas Bézier (`quadraticCurveTo`, grosor `15–17 px`, color `#18141E`). Prohibidos los palos rectos rígidos.
- **Color facial universal:** Blanco tiza calibrado **`#ECEAE6`** (nunca `#FFFFFF` puro ni naranja plano) + media luna de sombra **`#C8C6D8`**.
  - *Motivo técnico:* Se percibe blanco nítido bajo `ACESFilmic`, pero queda por debajo del umbral de `UnrealBloomPass` (`1.32`) para evitar halos borrosos en rostros y ojos.
- **Contorno de tinta:** `#18141E`, grosor `14 px` en cabeza y torso.
- **Legibilidad en 0.2 s:** Cada personaje se identifica al instante por su **sombrero/cabello *oversized*** + patrón de vestuario + prop en mano + sombra de contacto radial en el suelo (`rgba(18, 12, 32, 0.62)`).
- **Biblioteca base de expresiones (9 mínimo):** `deadpan`, `smirk`, `happy`, `excited`, `shock`, `sweat_panic`, `dizzy`, `glasses_drop`, `rage`.

### B. Dinámica y Sensación de Vida (Caja de Herramientas Creativas)
Ningún personaje debe sentirse como un recorte estático esperando su turno. Elegir y combinar según lo que pida la escena:
- **Vida en reposo (*Micro-idle*):** Respiración sutil continua en el torso (escala vertical mínima), parpadeos asimétricos y micro-gestos de brazos al ritmo de la narración.
- **Física de resorte (*Spring Physics*):** Sombreros, adornos, capas y props en mano reaccionan con un ligero retraso (`2–4 frames`) respecto al movimiento del torso.
- **Anticipación + *Hit-Stop* + *Squash & Stretch*:** En golpes, caídas o revelaciones:
  1. Breve anticipación (ej. mirar hacia arriba en `shock` `0.2–0.3 s` antes).
  2. Impacto con congelado de **`2 frames` (*hit-stop*)** + destello de contraste + *camera shake*.
  3. Deformación elástica (*squash* al recibir el golpe, *stretch* al saltar o sorprenderse) con rebote suave (*overshoot*).
- **Recursos gráficos de cómic:** Líneas de velocidad, estelas de movimiento (*smear frames*) en gestos rápidos y partículas 3D/2D (polvo, chispas, estrellas en órbita) para acentuar la comedia y el peso físico.

---

## 4. Mundos 3D Cinematográficos, Luz y Foco Visual (Three.js)

### A. Arquitectura en 3 Capas (Profundidad y Parallax)
Para evitar escenarios "vacíos" o demasiado geométricos, cada plano debe construirse pensando en 3 planos de profundidad:
1. **Primer plano (*Foreground*):** Elementos oscuros o ligeramente desenfocados muy cerca de la cámara (hojas, rocas, antorchas, siluetas de herramientas). Al moverse la cámara, cruzan rápido y multiplican la sensación 3D.
2. **Plano medio (*Midground*):** Romper la monotonía de cajas rectas usando piedras irregulares, desniveles, vegetación *low-poly* pintada y micro-props narrativos. Usar carteles o gráficos diegéticos 3D legibles en español solo cuando aporten claridad o comedia, evitando que rompan la inmersión en escenas íntimas o de suspenso.
3. **Fondo (*Background*):** Siluetas orgánicas y asimétricas (montañas, edificios, nubes) en 2–3 planos separados por niebla atmosférica (`FogExp2`) para perder contraste a la distancia y nunca competir con el protagonista.

- **Tinta en 3D:** Aplicar `EdgesGeometry` (`threshold: 24°–30°`) con `LineBasicMaterial({ color: 0x16121c, opacity: 0.85 })` en arquitectura y props clave.
- **Separación espacial:** Ubicar cada locación en coordenadas limpias separadas (`x = 0`, `+180`, `+360`, `-180`) para cortes instantáneos sin fugas visuales.

### B. Dirección de Luz y Jerarquía Visual (Dónde mira el ojo)
El cerebro mira automáticamente hacia el punto de **mayor contraste y luz**. La escena debe guiar la mirada sin esfuerzo:
- **Regla de contraste figura-fondo:** Mantener el entorno 3D ligeramente más oscuro o desaturado (`15%–30%`) que el personaje u objeto protagonista en los momentos clave.
- **Foco de intención (*Key / Spot*):** Usar una luz dirigida o zona iluminada sobre el punto de acción (personaje, herramienta, cartel) dejando los bordes del encuadre caer en penumbra suave.
- **Integración 2D ↔ 3D mediante `SCENE_THEME`:** Definir un objeto de tokens compartido por cada *mood* (`ambientTint`, `rimLightColor`, `rimDirection`, `shadowOpacity`, `fogColor`) que alimente tanto a Three.js como al Canvas2D:
  - ***Rim Light* 2D:** Pintar un borde de luz sutil en el lado iluminado del personaje acorde al color de la luz principal 3D.
  - **Sombra reactiva:** Teñir la sombra facial lavanda (`#C8C6D8`) un `10%–15%` hacia el tono ambiental del *mood* actual.

### C. 4 Presets Base de Iluminación (Contraste Cálido vs. Frío)

| Mood | Fondo / Niebla (`FogExp2`) | Luz Solar / Clave | Uso narrativo |
|---|---|---|---|
| **`day`** | Cielo `#3A82DC` · Niebla `#3A70CF` (`0.0095`) | `#FFF0D4` (`int: 2.9`) + Hemi `#CCE4FF/#7C5C4A` | Gancho inicial, claridad, remate triunfal |
| **`golden`** | Cielo `#E88B68` · Niebla `#8C568A` (`0.0105`) | `#FFB56B` (`int: 3.2`) + disco solar emisivo | Tensión, épica, escalada en exteriores |
| **`night`** | Fondo `#0B1633` · Niebla `#112046` (`0.014`) | `#FFE0A8` (`int: 1.75`) + focos cálidos / láseres | Misterio, planos macro, revelación clave |
| **`cold`** | Fondo `#7B8681` · Niebla `#7E8A84` (`0.022`) | `#D6E0DA` (`int: 1.5`) + farol puntual cálido | Peligro, contraste decadente, fracaso rival |

### D. Post-Procesado Obligatorio (`EffectComposer`)
1. `RenderPass(scene, camera)`
2. `UnrealBloomPass(res, strength: 0.36, radius: 0.55, threshold: 1.32)` — Solo disparan bloom los materiales HDR con RGB > `1.32` (fuego, láseres, reflejos metálicos, lámparas); nunca rostros ni piel.
3. `OutputPass()` + `THREE.ACESFilmicToneMapping` (`toneMappingExposure = 1.0`).
4. *Opcional creativo:* Viñeteo muy sutil en bordes y grano de película ligero para unificar el 2D y el 3D en una sola textura visual.

---

## 5. Cámara, Ritmo, Eye-Trace y Subtítulos (`DirectorTimeline`)

- **Determinismo total:** `window.__DIRECTOR__.setTime(t)` resetea todo el estado antes de posar cada frame; buscar hacia adelante o atrás debe producir exactamente el mismo fotograma.
- **Ritmo de retención:** Planificar **beats visuales cada `1.5 – 3.5 s`** (alternando planos generales, medios, macros extremos y reacciones).
- **Trazado de mirada (*Eye-Trace*):** En cortes rápidos, procurar que el nuevo punto de interés del plano B aparezca cerca de la zona donde terminó el foco del plano A, evitando saltos visuales que fatiguen al espectador.
- **Gramática de cámara:**
  - *Frame 0* = plano póster compuesto con gancho visual inmediato (nunca pantalla negra).
  - Movimiento continuo con curvas elásticas (*snappy easing*): *push-ins*, *glides* con parallax, *Dutch tilts* (`±0.03–0.065 rad`), *impact kicks* (`0.24 s`) y *flash* breve (`0.16 s`) en golpes clave.
  - Incluir siempre al menos **1 plano aéreo/de establecimiento con parallax** y **1 plano macro extremo**.
- **Zonas seguras `9:16`:** Rostros y acción principal en el `18%–68%` vertical; `22%` inferior despejado para la UI de TikTok/Shorts.
- **Texto gancho en pantalla (`0–3 s`):** Opcional muy recomendado para retener a quien navega sin sonido. Titular breve de **3–5 palabras** en el tercio superior que complemente (sin repetir literalmente) la primera frase hablada.
- **Subtítulos quemados (español):**
  - Bloques de **1–2 palabras** (máx. 14 caracteres), sincronizados a `timings.json`.
  - Estilo: blanco puro `#FFFFFF` (resaltando palabras clave de impacto como *veneno, silencio, traición* en amarillo o rojo), `Arial Black` / sans ultra-bold `74 px`, `-webkit-text-stroke: 14px #0e0a14`, sombra sólida inferior, en `bottom: 27%` con *pop-in* (`0.84 → 1.06 → 1.00` en `0.13 s`).

---

## 6. Audio, Micro-SFX y Portada (Thumbnail)

- **Voz protagonista:** Audio final en **ElevenLabs** (`02_audio/voice_elevenlabs.mp3`), respetando pausas, susurros y énfasis reales.
- **Mezcla profesional y silencios dinámicos:** Cama atmosférica sutil (`~-22 dB` bajo la voz) con **cortes secos de música (`0.5 – 1.5 s` de silencio total)** justo antes del giro o en el remate final para multiplicar la tensión. Sumar micro-SFX precisos (*whoosh*, *bonk*, *shing*, *pings*, impactos) sincronizados a `timings.json`, masterizado a **`-14.0 LUFS`** y limitador `≤ -1.0 dBTP`.
- **Portada `9:16` (Thumbnail):** Rostro blanco `#ECEAE6` expresivo + objeto/gancho principal con luz de recorte + titular gigante en tercio superior (`12%–32%`) + pastilla de dato extremo; tercio inferior limpio.

---

## 7. Checklist de QA Obligatorio Antes de Renderizar

1. `npm run typecheck` y `npm run build` → **0 errores**.
2. Script de **Playwright (`qa_beats.py`)** a `1080×1920`:
   - **0 errores** de consola y WebGL (`ERRORS_COUNT=0`).
   - Inspección visual de **TODOS los beats**: verificar rostros `#ECEAE6` sin halo, extremidades curvas (*noodle limbs*), foco de luz claro sobre el protagonista, elementos en primer plano/parallax sin recortes accidentales y *reverse seek* limpio.
3. Render final a `30 fps` (Playwright → FFmpeg pipe directo) + validación con `ffprobe`.
4. Guardar entregables en:
   - `02_Proyectos_de_Videos\video_XX_<slug>\04_renders\` (beats QA)
   - `02_Proyectos_de_Videos\video_XX_<slug>\05_final\` (MP4 + Thumbnail)
   - `03_Videos_Finales\` (copia lista para subir)
   
### Contrato Espacial y QA Visual (Anti-Incoherencias)
1. **Cero coordenadas mágicas para props:** Todo objeto que interactúe con un personaje (brazalete, bisturí, sombrero, carta) DEBE montarse como hijo del socket correspondiente del rig (`hand`, `forearm`, `head`, `torso`).
2. **Contacto físico explícito:** Si un personaje se acuesta, se sienta o sostiene algo, la pose debe calcular su posición a partir de la superficie del mueble/objeto (`surfaceY`), nunca "a ojo".
3. **Compuerta visual obligatoria antes del render:** Antes de compilar el video final, generar fotogramas clave de cada beat (hoja de contactos) e inspeccionarlos con la skill `watch` verificando:
   - ¿La postura coincide con el guion (ej. acostado vs. parado)?
   - ¿Los props clave son visibles y están en contacto real con el personaje?
   - ¿El foco de luz dirige la mirada al elemento principal del beat?
   Si falla un solo punto, corregir el código y re-verificar antes de renderizar.

---

## 8. Prompt Rápido para Iniciar un Nuevo Video con Esta Biblia

```text
Lee mi biblia maestra v2.0 en:
C:\Users\Administrador\OneDrive\CreatorOS\01_Recursos_y_Herramientas\Style_Bibles\style_bible-Stickman2d_3d.md

Vamos a crear el proyecto video_XX_[TEMA] en formato 9:16 (1080x1920) en español siguiendo esta Style Bible.
Paso 1: Verifica los datos históricos/científicos y dame:
  a) Guion de alta retención + narración limpia para ElevenLabs.
  b) Escaleta visual rápida (beats cada 1.5–3.5 s) indicando plano, foco de luz y actuación clave del personaje.
Espera mi audio final antes de construir la escena.
```