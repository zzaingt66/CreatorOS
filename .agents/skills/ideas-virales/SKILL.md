---
name: ideas-virales
description: >-
  Use when the user asks for ideas, temas, hooks, or says "crea un tiktok / video /
  reel / post / short" WITHOUT an already-approved premise — including "tiktok de
  roblox", "video de roblox", "en este pueblo", historias de misterio/reglas,
  fútbol/deportes, vida adulta/trabajo tóxico, or curiosidades/historias reales 2D.
  Always run BEFORE script skills when no approved idea exists.
---

# Ideas Virales — Motor de Mecanismos + Pruebas Binarias (`Semillas → Top 7`)

> **Modo obligatorio (`AGENTS.md`):** Actúa en modo **ALL-IN / OUT-OF-MATRIX**. Prohibido inventar ganchos huecos primero, reciclar el promedio del LLM o auto-ponerte puntajes inflados. Primero se construye un **mecanismo con límite real**, se filtra con **6 pruebas binarias (`APROBADO / RECHAZADO`)** y el gancho se redacta al final en 3 variantes.

---

## Reglas Críticas de Enrutamiento (Leer ANTES de Idear)

1. **En `CreatorOS`, «Roblox» = `01_Rule_Stories` (SIEMPRE):**
   * Si el usuario escribe *"tiktok de roblox"*, *"video de roblox"*, *"en este pueblo"* o *"historia de reglas"*, el proyecto es **SIEMPRE `02_Proyectos/01_Rule_Stories`** (ficción original 13+ en estética 3D *blocky / Roblox* — historias creativas, intrigantes, divertidas, bizarras o tensas).
   * **PROHIBIDO** proponer contenido del videojuego Roblox (*Brookhaven, Blox Fruits, obby, códigos, Robux, hackers, top juegos*) y **PROHIBIDO** preguntar si quiere gameplay.
   * **PROHIBIDO meter jerga gamer en la trama:** Roblox es únicamente el estilo visual 3D. Cero *"servidor"*, *"mapa"*, *"avatar"*, *"spawn"*, *"emotes"*, *"chat"* o *"cuenta"* dentro de ideas o ganchos.
2. **Prompt corto sin premisa (`"Crea un tiktok de roblox"`):**
   * **NO** improvises 1 guion suelto, **NO** escribas el guion de la #1 por adelantado, **NO** imprimas JSON y **NO** abras skills de render (`remotion-*`, `threejs-*`).
   * Entrega únicamente el **Top 7 ganador** en formato limpio y espera a que el usuario elija qué número(s) pasa a guion.
   * *Excepción:* si el usuario pide explícitamente *"dame ideas y escribe de una vez el guion de la #1"*, ejecuta el filtro y continúa directo con la skill de guion.

---

## Protocolo Obligatorio en 5 Pasos

### Paso 1 — Contexto, Memoria y Rendimiento Real
1. Lee **`01_Biblias/00_CORE_HOOKS.md`** (`LLM_CLICHE_BLACKLIST`, *Zero AI Tells* y regla de gancho).
2. Lee la **Biblia del proyecto detectado**:
   * **Roblox / Historias de Reglas 13+** → `01_Biblias/01_RULE_STORIES.md` **y obligatoriamente `01_Biblias/01B_TASTE_BIBLE.md`** (ADN creativo y preferencias vivas del dueño)
   * **Fútbol / Deportes FB+IG** → `01_Biblias/02_SPORTS_FEED.md`
   * **Vida Adulta / Trabajo Tóxico / Límites FB+IG** → `01_Biblias/03_LIFE_FEED.md`
   * **Curiosidades / Historias Reales 2D** → `01_Biblias/04_FACTS_2D.md`
3. Lee **`02_Proyectos/<proyecto>/<es|en>/ideas/used_topics.json`** (`es` por defecto si no se indica idioma).
4. Consulta **`references/motor-narrativo.md`** y **`references/pruebas.md`** (incluyendo la bitácora de rendimiento real del canal si ya tiene datos registrados).
5. Solo haz 2–3 preguntas previas si el usuario no indicó **ningún** proyecto ni pista.

### Paso 2 — Semillas Externas + Minería (Romper el Promedio del Modelo)
* **OBLIGATORIO ejecutar el generador de semillas antes de idear:**
  ```powershell
  python .agents/skills/ideas-virales/scripts/semillas.py --proyecto <reglas|facts|sports|life> --n 12
  ```
* Usa esas semillas como puntos de partida obligatorios para expandir internamente **30 candidatas reales** fuera de tu promedio por defecto:
  * **Mezcla obligatoria en las 30 candidatas (`01_Rule_Stories`):**
    * **~20–22 candidatas 100% originales puras** (reglas de mundo abiertas + colisión con una segunda idea/complicación).
    * **~8–10 candidatas basadas en chispa externa llevada al extremo:** hechos o fenómenos reales (placebo, neurología, sesgos), libros/cuentos clásicos (Borges, Cortázar, Kafka, Saramago, Ted Chiang), noticias históricas insólitas o experimentos mentales — siempre transformadas en una regla abierta *«En este pueblo…»* totalmente irreconocible y ejecutable en 3D *blocky*.
* **Si el proyecto es de hechos reales (`04_Facts_2D` o datos/Reels de `02_Sports_Feed`):**
  * **OBLIGATORIO usar `search_web`** guiado por las semillas de `región × dominio × lente` para reunir hechos 100% documentados con su **Ficha de Evidencia** (`references/motor-narrativo.md`, Sección 4). Sin fuente verificable, se descarta.

### Paso 3 — Construcción «Regla Creativa → Problema Orgánico» (Sin Conspiraciones Forzadas)
Para cada candidata de ficción (`01_Rule_Stories`) construye internamente la **Ficha de Mecanismo** (`references/motor-narrativo.md`, Sección 1):
1. `Regla` *(creativa, bizarra o hiper-relatable; puede ser pura y dejar que el problema nazca después al desarrollarla)*
2. `Límite / Detonador` *(qué dispara el caos o cierra salidas obvias)*
3. `Costo o efecto creciente`
4. `Excepto yo / Posición del protagonista`
5. `Tres escaladas visuales distintas` *(escenas nacidas 100% de la propia regla, nunca relleno de conspiración)*
6. `Decisión del protagonista`
7. `Remate o giro` *(efecto dominó, intento de hackear la regla, ventaja absurda, ironía o inversión personal — **PROHIBIDO** forzar alcaldes corruptos, bóvedas, sótanos secretos o monstruos en sombras)*
8. `Pista sembrada o preparación` *(detalle temprano que hace estallar el remate)*

*No redactes el gancho todavía.* Para hechos reales (`04_Facts_2D` / `02_Sports_Feed`), construye la **Ficha de Evidencia** + cadena `PERO / POR LO TANTO` + remate. Para `03_Life_Feed`, define la micro-situación, emoción única (`COMPARTIR / COMENTAR / LIKE`) y remate seco.

### Paso 4 — Filtro Binario (`6 Pruebas APROBADO / RECHAZADO`)
Sustituye cualquier puntaje subjetivo por las **6 pruebas binarias** de `references/pruebas.md`:
1. **P1 — Intercambio de lugar:** ¿El escenario importa de verdad?
2. **P2 — Hueco de escape:** ¿El límite cierra la salida obvia?
3. **P3 — Prueba del mudo (`0–3 s`):** ¿Se entiende visualmente sin audio en móvil?
4. **P4 — Tres escenas distintas:** ¿Produce 3 escaladas visuales diferentes?
5. **P5 — Pista sembrada:** ¿El giro resignifica un detalle temprano (cero monstruos sacados de la nada)?
6. **P6 — Competidor y duplicado por mecanismo:** ¿Es distinto en **`mecanismo + costo + giro`** a `LLM_CLICHE_BLACKLIST`, a `used_topics.json` y a los otros 6 finalistas?

Toda candidata que falle **una sola prueba** se rechaza (o se rehace su mecanismo y vuelve a pasar las 6). Selecciona exactamente **7 aprobadas** con **7 mecanismos y motores de desarrollo distintos**:
* **Ponderación obligatoria en el Top 7:** **Pondera SIEMPRE más las ideas 100% originales** (mínimo **4–5 originales puras** en el Top 7). Las ideas basadas en libro, hecho real, noticia o experimento mental ocupan como máximo **2–3 plazas** y solo entran si su salto al extremo supera el estándar de originalidad.

**Solo ahora redacta los ganchos:**
* **Regla de firma obligatoria en `01_Rule_Stories`:**
  1. Mantén limpia la estructura **«En este pueblo [regla de mundo abierta]»** (`≤ 13 palabras`, claridad primero) y **PROHIBIDO pegar un doble lugar al inicio** (*NO* escribir *"En este pueblo, en la panadería…"*).
  2. **NO cuentes el problema ni el castigo dentro de la regla inicial:** abre con una premisa de mundo intrigante y abierta (*«En este pueblo puedes intercambiar de cuerpo por cinco minutos»*, *«En este pueblo, todo lo que dibujas en papel cobra vida»*) para que nadie adivine la trama en el segundo 1.
  3. El **sitio concreto** y el **problema completo** (mezclando la regla con una segunda idea/complicación real) se despliegan **después del gancho**.
* Para feeds/datos (`02`, `03`, `04`) redacta hasta 3 variantes de gancho (`≤ 10 palabras`, claridad primero, cero *AI Tells*).

### Paso 5 — Entrega Limpia del Top 7 (CERO JSON Prematuro)
Mantén la respuesta escaneable, filosa y fácil de elegir (**sin bloques JSON**, sin guion adelantado y sin volcar las 30 fichas internas):

1. **Resumen del filtro (1–2 líneas máximo):** Semillas ejecutadas y cuántas candidatas cayeron en las pruebas binarias (citando los fallos principales, ej. hueco de escape, mudo o giro repetido).
2. **El TOP 7 ganador** (numerado del **1 al 7**):
   * **Para `01_Rule_Stories`:**
     * **Título corto + Tipo de giro**
     * **Mecanismo y límite (1–2 líneas):** Regla + límite que cierra huecos + costo creciente.
     * **3 variantes de gancho (`0–3 s` · «En este pueblo [regla / condición / misterio]»):**
       * *Regla:* «En este pueblo…»
       * *Consecuencia:* «En este pueblo…»
       * *Anomalía:* «En este pueblo…»
     * **Sitio donde ocurre la historia (entra después del gancho):** Dónde se despliega el conflicto y por qué ese lugar importa.
     * **Visual mudo (`0–3 s`):** Qué se entiende en 3D *blocky* sin audio.
     * **Escaladas y ruptura (`Excepto yo`):** Las 3 escenas clave en 2 líneas cortas.
     * **Giro + Pista sembrada:** Qué da la vuelta al segundo 0 y qué detalle temprano lo preparó.
   * **Para `02_Sports_Feed`, `03_Life_Feed` y `04_Facts_2D`:**
     * **Título corto + Misión / Ángulo**
     * **3 variantes de gancho (`0–3 s`):** *Consecuencia* / *Regla o Dato* / *Verdad incómoda*
     * **Premisa y evidencia:** 2 frases concretas *(con fuente verificada obligatoria si son hechos reales)*.
     * **Remate / Giro:** Cómo cierra el bucle.
3. **Cierre en 1 línea:** Pregunta qué número(s) del **1 al 7** (y qué variante de gancho) quiere desarrollar a guion completo.
4. **Fase 2 (tras elección del usuario):** Activa la skill especialista (`guion-roblox-historias`, `posts-facebook-ig` o `guion-curiosidades-2d`), genera guion/TTS/storyboard y registra en `used_topics.json` el **mecanismo, costo y giro** para bloquear duplicados estructurales.
