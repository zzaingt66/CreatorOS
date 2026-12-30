---
name: ideas-virales
description: >-
  Use when the user asks for ideas, temas, hooks, or says "crea un tiktok / video /
  reel / post / short" WITHOUT an already-approved premise — including "tiktok de
  roblox", "video de roblox", "en este pueblo", historias de reglas creativas,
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

### Paso 2 — Semillas Externas + Exploración Ambiciosa (Romper el Promedio del Modelo)
* **OBLIGATORIO ejecutar el generador de semillas antes de idear:**
  ```powershell
  python .agents/skills/ideas-virales/scripts/semillas.py --proyecto <reglas|facts|sports|life> --n 12
  ```
* Usa esas semillas como trampolín para explorar internamente **30 candidatas ambiciosas** desde tonos variados: humor bizarro/caos, **historias nocturnas**, **terror o suspenso psicológico**, **conspiraciones y thrillers a gran escala**, y **sci-fi / sobrenatural original** (bucles temporales, dimensiones, entidades inéditas).
  * Puedes mezclar libremente **ideas 100% originales** y **chispas externas llevadas al extremo** (hechos reales, neurología, Borges/Cortázar/Kafka/Ted Chiang, noticias insólitas, experimentos mentales) — **sin cuotas fijas**: ganan las 7 más potentes.
* **Si el proyecto es de hechos reales (`04_Facts_2D` o datos/Reels de `02_Sports_Feed`):**
  * **OBLIGATORIO usar `search_web`** guiado por las semillas de `región × dominio × lente` para reunir hechos 100% documentados con su **Ficha de Evidencia** (`references/motor-narrativo.md`, Sección 4). Sin fuente verificable, se descarta.

### Paso 3 — Construcción «Regla Abierta → Escalada Ambiciosa»
Para cada candidata de ficción (`01_Rule_Stories`) construye internamente la **Ficha de Mecanismo** (`references/motor-narrativo.md`, Sección 1):
1. `Regla` *(creativa, bizarra, inquietante o épica; abre un mundo con potencial visual alto)*
2. `Límite / Detonador` *(qué dispara el caos o multiplica el riesgo)*
3. `Costo o efecto creciente`
4. `Excepto yo / Posición del protagonista`
5. `Tres escaladas visuales ambiciosas` *(escenas memorables para Blender/3D — pueden incluir noche, escala masiva, atmósfera o giros de género)*
6. `Decisión del protagonista`
7. `Remate o giro` *(libertad total: ironía, hackeo de la regla, giro cómico, thriller/conspiración con pista sembrada, revelación sci-fi o sobrenatural original)*
8. `Pista sembrada o preparación` *(detalle temprano que hace estallar el remate)*

*No redactes el gancho todavía.* Para hechos reales (`04_Facts_2D` / `02_Sports_Feed`), construye la **Ficha de Evidencia** + cadena `PERO / POR LO TANTO` + remate. Para `03_Life_Feed`, define la micro-situación, emoción única (`COMPARTIR / COMENTAR / LIKE`) y remate seco.

### Paso 4 — Selección Ambiciosa (Factor WOW + Originalidad + Visual Blender/3D)
En lugar de descartar ideas potentes por pruebas binarias rígidas, evalúa las 30 candidatas con los **4 criterios de alto nivel** de `references/pruebas.md`:
1. **Factor WOW / Imán de scroll (`0–3 s`):** ¿Sorprende incluso a alguien que ya vio 100 vídeos de reglas?
2. **Originalidad real y cero duplicados:** ¿Se siente fresca frente a `LLM_CLICHE_BLACKLIST`, `used_topics.json` y los otros 6 finalistas?
3. **Ambición visual (Blender / 3D / 2D de estudio):** ¿Regala planos épicos, contraste de luz (día, neón o noche), atmósfera y siluetas inolvidables?
4. **Escalabilidad narrativa y remate:** ¿Sostiene una gran historia (cómica, oscura, thriller, conspiración o sci-fi) con cierre que dé ganas de compartir o debatir?

*Solo se descartan de forma automática:* gore explícito, jerga gamer/gameplay de Roblox, tono infantil COPPA, clichés IA quemados y hechos reales sin fuente verificada. Selecciona exactamente **7 ganadoras** con **7 motores y tonos variados** (sin cuota fija entre originales y chispa externa).

**Solo ahora redacta los ganchos:**
* **Regla de firma obligatoria en `01_Rule_Stories` (identidad de marca):**
  1. Mantén limpia la estructura **«En este pueblo [regla de mundo abierta]»** (`≤ 13 palabras`, claridad primero) y **PROHIBIDO pegar un doble lugar al inicio** (*NO* escribir *"En este pueblo, en la panadería…"*).
  2. **NO cuentes el problema ni el castigo dentro de la regla inicial:** abre con una premisa de mundo intrigante y abierta (*«En este pueblo puedes intercambiar de cuerpo por cinco minutos»*, *«En este pueblo, todo lo que dibujas en papel cobra vida»*) para que nadie adivine la trama en el segundo 1.
  3. El **sitio concreto** y el **problema completo** (mezclando la regla con una segunda idea/complicación real, incluso oscura, nocturna, conspirativa o sci-fi) se despliegan **después del gancho**.
* Para feeds/datos (`02`, `03`, `04`) redacta hasta 3 variantes de gancho (`≤ 10 palabras`, claridad primero, cero *AI Tells*).

### Paso 5 — Entrega Limpia del Top 7 (CERO JSON Prematuro)
Mantén la respuesta escaneable, filosa y fácil de elegir (**sin bloques JSON**, sin guion adelantado y sin volcar las 30 fichas internas):

1. **Resumen del filtro (1–2 líneas máximo):** Semillas ejecutadas y criterio usado (variedad de tonos, factor WOW, ambición visual y descarte de clichés/duplicados).
2. **El TOP 7 ganador** (numerado del **1 al 7**):
   * **Para `01_Rule_Stories`:**
     * **Título corto + Tono / Tipo de giro**
     * **Mecanismo y límite (1–2 líneas):** Regla + detonador + costo creciente.
     * **Gancho limpio (`0–3 s` · «En este pueblo [regla abierta]» — sin contar el problema):** «En este pueblo…»
     * **Sitio donde ocurre la historia (entra después del gancho):** Dónde se despliega el conflicto y atmósfera visual (día, noche, neón, escala épica, etc.).
     * **Visual mudo (`0–3 s`):** Qué plano potente se entiende en Blender/3D *blocky* sin audio.
     * **Escaladas y ruptura (`Excepto yo`):** Las 3 escenas clave en 2 líneas cortas.
     * **Giro + Pista sembrada:** Qué da la vuelta al segundo 0 y qué detalle temprano lo preparó.
   * **Para `02_Sports_Feed`, `03_Life_Feed` y `04_Facts_2D`:**
     * **Título corto + Misión / Ángulo**
     * **3 variantes de gancho (`0–3 s`):** *Consecuencia* / *Regla o Dato* / *Verdad incómoda*
     * **Premisa y evidencia:** 2 frases concretas *(con fuente verificada obligatoria si son hechos reales)*.
     * **Remate / Giro:** Cómo cierra el bucle.
3. **Cierre en 1 línea:** Pregunta qué número(s) del **1 al 7** (y qué variante de gancho) quiere desarrollar a guion completo.
4. **Fase 2 (tras elección del usuario):** Activa la skill especialista (`guion-roblox-historias`, `posts-facebook-ig` o `guion-curiosidades-2d`), genera guion/TTS/storyboard y registra en `used_topics.json` el **mecanismo, costo y giro** para bloquear duplicados estructurales.
