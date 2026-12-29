---
name: guion-curiosidades-2d
description: >-
  Use when writing real-world, fact-checked scripts for 04_Facts_2D
  (curiosidades 2D, historias reales raras, errores de ingeniería, casos
  judiciales, cuerpo humano, ciencia) for TikTok/Shorts (50-65s) or YouTube
  compilations (9-12 min). Not for fiction or Roblox stories.
---

# Guion Curiosidades 2D — Historias Reales Verificadas (Short + Compilado YT)

> **Modo obligatorio (`AGENTS.md`):** Actúa como investigador periodístico obsesivo + guionista de thriller documental viral. Un solo dato falso o una historia reciclada del Top 20 de ChatGPT arruina la credibilidad del canal. **Rigor absoluto + ritmo cinematográfico.**

---

## Entradas Esperadas y Puerta de Ideación
* **Si el usuario NO trae un tema aprobado** (ej. *"Crea un short de curiosidades 2D"*): ejecuta primero **`ideas-virales`** (con búsqueda web obligatoria) para entregar el Top 7 real y verificado antes de guionar.
* **Si el usuario YA eligió 1 tema** (modo `short`, 50–65 s) **o 5–6 temas conectados** (modo `compilation`, YouTube 9–12 min): ejecuta este protocolo directamente.
* **Idioma:** `es`, `en` o `es+en` (paralelo).

---

## Protocolo de Ejecución

### Paso 1 — Verificación Factual Obligatoria (Puerta Bloqueante)
1. Lee `01_Biblias/00_CORE_HOOKS.md` (verifica que el tema **NO** esté en `LLM_CLICHE_BLACKLIST`) y `01_Biblias/04_FACTS_2D.md`.
2. **Usa búsqueda web (`search_web`)** para validar cada hecho en al menos **2 fuentes confiables**:
   * Fecha exacta, lugar, nombres clave, cifras exactas y desenlace real.
   * Detecta y **elimina cualquier mito urbano embellecido** que circule en TikTok sobre el caso. Si el dato real es menos dramático que el mito, busca el ángulo real más potente o descarta la historia.
3. Documenta una sección corta `Fuentes Verificadas` al inicio del guion (solo para control interno del estudio, no para leer en voz alta).

### Paso 2A — Modo `SHORT` (`50 – 65 segundos` · 135–160 palabras)
Aplica los 5 bloques exactos de `04_FACTS_2D.md`:
1. **Gancho de Choque (`0:00–0:04`):** Paradoja o consecuencia extrema en **≤ 10 palabras**. Cero contexto previo.
2. **Ancla Real (`0:04–0:11`):** Lugar + época + problema concreto (máx. 1–2 nombres propios en todo el video).
3. **Escalada `PERO / ASÍ QUE` (`0:11–0:36`):** 3 complicaciones progresivas que aumentan el absurdo o el peligro.
4. **El Giro / Mecanismo (`0:36–0:50`):** Revelación real o **analogía cotidiana visual** si se explica un fenómeno físico/del cuerpo humano.
5. **Remate Seco (`0:50–0:60`):** Consecuencia final verificada + cierre memorable. **Cero moralejas, cero «suscríbete».**

### Paso 2B — Modo `COMPILATION` para YouTube Largo (`9 – 12 min` · 1.350–1.750 palabras)
**Blindado contra la política *Inauthentic Content* de YouTube (PROHIBIDO pegar Shorts sueltos):**
1. **Tesis Unificadora:** Define un título y ángulo macro que una las 5–6 historias bajo una sola obsesión psicológica (ej. *errores de 1 milímetro*, *orgullo letal*, *mecanismos ocultos del cuerpo humano*).
2. **Apertura Propia de YouTube (`0:00–0:35`):** Promesa de valor + 3 adelantos rápidos (*teasers*) guardando la historia más loca para el puesto #1 al final.
3. **Capítulos Expandidos (`~1:45 min` cada historia):** Añade **profundidad nueva que no estaba en el Short** (el error humano exacto, el contexto de época, el juicio posterior o la explicación científica).
4. **Puentes Narrativos Originales (`10–15 s` entre capítulos):** Conecta explícitamente el cierre de una historia con el arranque de la siguiente para que el video fluya como un solo documental.
5. **⚡ `[CORTE MID-ROLL]` (`~5:30`):** Marcado en el pico de suspenso del capítulo intermedio.
6. **Cierre de Bucle (`últimos 25 s`):** Conecta el caso #1 con el caso final en una reflexión afilada (sin relleno).
7. **Packaging CTR:** 3 títulos de alto clic + concepto de portada 2D (3 elementos máximo, texto de 2–4 palabras).

### Paso 3 — Entrega Paralela (`ES` + `EN`) + Guion Técnico 2D
Para cada guion entrega:
1. **Guion narrativo por beats** (timestamp estimado, texto hablado, idea visual 2D editorial en pantalla y SFX sugerido — sin stickman).
2. **`tts_es.txt`** (números/nombres adaptados fonéticamente para español limpio + pausas exactas).
3. **`tts_en.txt`** (transcreación nativa en inglés de ritmo rápido, 15% más concisa, lista para ElevenLabs o Kokoro-82M).

### Paso 4 — Registro en Memoria
Al cerrar un guion aprobado, registra el tema en `02_Proyectos/04_Facts_2D/<es|en>/ideas/used_topics.json`.

---

## Puerta de Auto-Auditoría (Antes de Entregar)
1. ¿Todos los datos, cifras y fechas pasaron verificación real (cero alucinaciones)?
2. ¿La historia está **100% fuera** de `LLM_CLICHE_BLACKLIST`?
3. ¿Se siente como un thriller/relato humano y **NO** como un artículo leído de Wikipedia?
4. ¿Cero frases de la lista negra *Zero AI Tells*?
5. Si es compilado de YouTube, ¿tiene tesis única, puentes originales y valor añadido frente a los Shorts?
