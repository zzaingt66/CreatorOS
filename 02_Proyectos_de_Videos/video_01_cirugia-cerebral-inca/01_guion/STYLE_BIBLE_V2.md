# Style Bible Técnica 1-of-1 (Reverse-Engineered con `/watch` de 3 Shorts de Ricks Clips)

**Referencias inspeccionadas cuadro por cuadro:**
- `7xS87iActkU` — *Why Perfect Railroads Don't Work* (`65.2 s`, 10 keyframes)
- `Mz72MuPgnGY` — *Why Sailors Carried Storm Oil* (`64.6 s`, 10 keyframes)
- `eQR3pgMiUF0` — *The Window That Breaks Japan's Gambling Law* (`45.1 s`, 10 keyframes)

---

## 1. Storytelling & Script Formula
- **Gancho (0–5 s):** Paradoja absurda o acción ilegal/ilógica planteada como hecho directo en la primera frase, sin saludo ni introducción (*«He sawed gaps every 39 feet…»*, *«He poured cooking oil into the sea…»*, *«Gambling is illegal in Japan, yet…»*).
- **Ritmo por beats (2–5 s):** Cada 2 a 5 segundos cambia la escena, el ángulo o el prop narrativo; cero planos muertos. Duración total óptima: **45–65 s** (o ritmo dinámico si usamos voz externa ya grabada).
- **Tono y cadencia:** Narración *deadpan* (seca, segura, irónica), con micro-diálogos sarcásticos incrustados y un giro claro marcado por **«You see / Verás»** hacia el 60% del video.
- **Metáfora visual obligatoria (Macro Insert):** En el momento explicativo, la escena salta a un **plano macro cotidiano** que vuelve obvio el mecanismo (ej. soplar sobre un plato cenital de sopa dorada con gotas de aceite, calibrador midiendo un espacio de riel con calendario «MAY»).
- **Remate irónico:** Cierre seco en la última palabra donde la acción «absurda» del inicio salva el día o demuestra la paradoja (el tren rival serpentea, la ola cae justo sobre los piratas, en papel nadie apostó).

---

## 2. 2D Stickman Design & Animation (`StickmanRig`)
- **Proporciones clave (evidencia directa de los 30 frames):**
  - Altura total: **~3.3–3.6 cabezas**. Cabeza grande tipo *bean/oval* ligeramente más ancha que alta (`H/W ≈ 0.92`), **sin cuello visible** (la cabeza descansa directamente sobre el torso ovalado).
  - Torso: cápsula redondeada tipo frijol (`bean torso`) de ~1.1 alturas de cabeza, con brillo especular vertical sutil en el lado iluminado y sombra curva fría en el lado opuesto.
- **Color facial, contorno y sombreado:**
  - Rostro **blanco tiza (`#FAF8F5`)** en TODOS los personajes (nunca naranja plano), con **media luna de sombra gris-lavanda** en el borde opuesto a la luz — excepto gags de estado extremo (cara morada `#8A2BE2` de furia con vapor saliendo de los oídos).
  - Contorno de tinta oscuro (`#18141E`), grosor variable (más grueso en la base/sombra, ~4–6% del ancho de cabeza).
- **Biblioteca de expresiones minimalistas pero ultra-expresivas:**
  - *Deadpan/Smirk* (párpados rectos semi-cerrados + micro sonrisa ladeada), *Happy* (ojos en arco `^ ^`), *Scheming/Excited* (ojos abiertos con sonrisa de dientes), *Shock* (ojos pegados con pupila diminuta + boca ovalada negra), *Angry* (cejas en V + cara morada).
- **Extremidades tipo fideo (*noodle limbs*):**
  - Brazos y piernas son **curvas Bézier flexibles** (nunca palos rígidos rectos): se arquean al arrodillarse, cuelgan con rodilla doblada en una viga, sujetan ollas/periódicos/brazos en jarra y se estiran con *squash-and-stretch* al caminar o inclinarse.
  - Pies simples en «L» curva o zapatitos mínimos; manos tipo punto/mitón que agarran props reales.
- **Legibilidad por vestuario y props (claves de silueta):**
  - Sombreros y cabello oversized hacen reconocible a cada rol en 0.2 s: gorra rayada de maquinista + pañuelo rojo + tirantes, bombín + chaleco con cadena de reloj, gorro de chef plisado, sombrero pirata con pluma gigante + loro en el sombrero, peluca/lentes oscuros + cámara colgando.
- **Gags 2D superpuestos:** nubes de vapor blanco saliendo de la cabeza, periódicos 2D con titulares legibles en pantalla (*«THE CLICKETY CLACK LINE!»*), cadenas y candado dibujados sobre la caja registradora, gotas y destellos.

---

## 3. 3D Painted World & Shaders (Three.js-ready)
- **Geometría estilizada y densa en props narrativos:**
  - Cero escenarios vacíos: cada plano cuenta la historia con micro-props 3D (durmientes con grava real en relieve, cajas de botellas de cerveza apiladas en el callejón, máquinas expendedoras, taburetes rojos en perspectiva, pilas de balas de cañón, catenarias y banderines triangulares).
- **Contornos y pliegues de tinta en 3D:**
  - Líneas finas negras (`1.5–2.5 px` en 1080p) en bordes de silueta y pliegues arquitectónicos (`EdgesGeometry` / pase de normales + profundidad), manteniendo a los personajes 2D fuera del pase global para que usen su propia tinta orgánica.
- **Texturas pintadas/procedurales:**
  - Estratos de cañón pintados a pincel (terracota, ocre, magenta), tablones de madera con vetas oscuras marcadas, alfombras geométricas de pachinko, baldosas ajedrezadas reflectantes.
- **VFX y Shaders estilizados:**
  - **Shader térmico en rieles:** gradiente emisivo magenta → naranja → amarillo brillante cuando el metal se calienta al sol.
  - **Shader de agua/sopa:** espuma estilizada azul eléctrico en tormenta y anillos de aceite refractivos/dorados en plano cenital macro.
  - **Humo volumétrico oscuro** de locomotora y reflejos de neón sobre asfalto húmedo.

---

## 4. Lighting, Shadows & Post-Processing
- **Contraste cálido vs. frío (firma absoluta del canal):**
  - Exteriores día: sol cálido brillante sobre roca/madera terracota contra **niebla azul cobalto intenso** en el cañón profundo (`#2450C8`).
  - Nocturnos / Callejón: **azul/índigo frío ambiental** (`#162248`) partido por **luces prácticas cálidas** (faro de locomotora, ventanilla iluminada en `#FFD27D`, linterna roja japonesa, reflejos neón magenta `#B832E8` en el piso).
  - Interiores: tiras fluorescentes cálidas en techo con fuerte caída de luz y reflejo en superficies.
- **Sombras direccionales:** Sombras proyectadas nítidas y largas sobre tablones y baldosas (tanto de arquitectura 3D como de los personajes 2D) para anclar cada *stickman* al suelo.
- **Post-procesado Three.js:**
  - `ACESFilmicToneMapping` (exposición ~`1.05–1.15`).
  - `UnrealBloomPass` selectivo (umbral `~0.85–1.0`, fuerza `0.45–0.65`) solo en luces prácticas, faros, rieles calientes, pantallas y láseres.
  - Niebla atmosférica (`FogExp2` / `Fog`) teñida del color del horizonte + **DOF macro** suave en primeros planos y tomas de callejón.

---

## 5. Framing, Camera Choreography & Captions
- **Zona segura `9:16` (`1080×1920`):** Acción principal y rostros concentrados en el tercio central-superior (`y: 18% – 68%`); los últimos `22%` inferiores quedan libres para la UI de TikTok/Shorts.
- **Coreografía de cámara (`cinematic-skills`):**
  - **Establecimiento vertiginoso:** ángulos picados o contrapicados extremos con fuerte escala (puente sobre cañón abismal, mástil de barco en tormenta).
  - **Macro inserts:** cámara a centímetros del prop clave (calibrador, sopa cenital, monedas empujadas por la ventanilla).
  - **Movimiento continuo:** *push-ins* constantes, *Dutch tilts* en tensión/tormenta, *whip zooms* en giros y *over-the-shoulder* en diálogos.
- **Transiciones:** Cortes limpios en ritmo de palabra + **disolvencias / crossfades suaves de 6–10 frames** en cambios de tiempo o ubicación (ver `Mz72MuPgnGY` f0003 y `eQR3pgMiUF0` f0007).
- **Subtítulos quemados palabra por palabra (1–2 palabras):**
  - **Blanco puro (`#FFFFFF`)**, tipografía sans-serif ultra-bold (`Montserrat Black` / `Arial Black`), **borde negro grueso** (`-webkit-text-stroke` + sombra sólida), centrados en la zona media-baja (`bottom: ~28–30%`), con micro *pop-in* en cada palabra.
