---
name: guion-roblox-historias
description: >-
  Use when writing scripts, voiceover TTS, storyboards, titles, or thumbnails for
  01_Rule_Stories: Roblox 3D blocky stories ("en este pueblo...", "tiktok de
  roblox", "video de roblox", historias de reglas creativas, divertidas,
  intrigantes, bizarras o tensas 13+) for TikTok (50-75s) or YouTube Long
  (8:30-10:30 min). Do NOT use for generic Roblox gaming, gameplay, or Robux tips.
---

# Guion Roblox Historias — Ficción de Reglas 13+ (TikTok + YouTube Largo)

> **Modo obligatorio (`AGENTS.md`):** Actúa como guionista viral + director de retención para videos de historias 3D estética Roblox. Cada 5 segundos en TikTok (y cada 90 segundos en YouTube) debe escalar la historia, el caos o la expectativa con una premisa que dé gusto escuchar. Cero relleno, cero infantilismo COPPA, cero finales flojos.

---

## Entradas Esperadas y Puerta de Ideación
* **Si el usuario NO trae una premisa concreta** (ej. solo escribió *"Crea un tiktok de roblox"*): **DETENTE y ejecuta primero `ideas-virales`** para entregar únicamente el Top 7 limpio (sin JSON ni guion adelantado) y espera a que el usuario elija la idea.
* **Si el usuario YA eligió una idea del Top 7 o dio una premisa específica** (ej. *"Haz el TikTok de Roblox donde en este pueblo todo lo que cae al piso cobra vida"*): procede directo con este protocolo (y genera aquí los archivos/JSON si se requieren).
* **Formato:** `tiktok` (`50–75 s`, autocontenido), `youtube` (`8:30–10:30 min` con `[CORTE MID-ROLL]`) o `ambos`.
* **Idioma:** `es`, `en` o `es+en` (paralelo — por defecto si el usuario busca doble monetización).

---

## Protocolo de Ejecución

### Paso 1 — Lectura Obligatoria y Blindaje Anti-COPPA
1. Lee `01_Biblias/00_CORE_HOOKS.md`, `01_Biblias/01_RULE_STORIES.md` y **`01_Biblias/01B_TASTE_BIBLE.md`** (preferencias vivas del dueño).
2. Valida antes de escribir una sola línea:
   * ¿Es una **historia de ficción original en estética Roblox 3D** (NO gameplay ni consejos del juego Roblox) y **100% libre de jerga gamer en la narración** (prohibido decir *"servidor"*, *"mapa"*, *"avatar"*, *"spawn"*, *"emote"*, *"chat"* o *"cuenta"* en la voz en off; la historia se narra como un mundo real: *"En este pueblo…"* )?
   * ¿El gancho respeta **«En este pueblo [regla abierta]»** (`≤ 13 palabras`, sin doble lugar tipo *"en este pueblo, en la tienda..."* y sin spoilear el problema/castigo en la primera frase cuando sea regla abierta)?
   * ¿El tono es **13+ (reglas creativas/bizarras, caos en cadena, humor oscuro o suspenso psicológico limpio)** y NO infantil ni con conspiraciones artificiales forzadas?
   * ¿Está libre de gore explícito o temas de icono amarillo?
   * ¿El remate o giro nace **100% de la propia regla** y recontextualiza el arranque? → Si es obvio o saca monstruos/conspiraciones de la nada, reescríbelo antes de redactar.

### Paso 2A — Guion TIKTOK DE ROBLOX (`50 – 75 segundos` · Autocontenido)
* **Prohibido** dejar la historia incompleta para mandar tráfico a YouTube.
* Aplica la **estructura modular de 5 golpes** (`01_RULE_STORIES.md`, Sección 2):
  1. `LA REGLA` *(CORE — Obligatorio, `0:00–0:07`)* — gancho inmediato en 1.ª persona estilo *"En este pueblo / edificio / escuela..."*, frase corta y cortante con visual claro en 3D blocky.
  2. `LOS VECINOS` *(Opcional — `0:07–0:22`)* — úsalo cuando 2–3 manías visuales rápidas (1 plano cada 2–3 s) eleven el mundo o la comedia oscura; si ir directo al conflicto retiene más, omítelo o condénsalo.
  3. `EXCEPTO YO` (`0:22–0:34`) — la grieta o vulnerabilidad del protagonista.
  4. `ESCALADA / RUPTURA` (`0:34–0:52`) — el problema completo estalla (error, traición, hack fallido o caos en cadena nacido de la propia regla).
  5. `EL GIRO` (`0:52–1:08`) — `[pausa]` de `0.4 s` + inversión demoledora de la frase del segundo 0.
* **Extensión hablada:** `135–175 palabras` (`es`) / `125–160 palabras` (`en`).

### Paso 2B — Guion YOUTUBE LARGO (`8:30 – 10:30 min` · 1.250–1.550 palabras)
* Aplica la **arquitectura de 4 actos + Acto 0** (`01_RULE_STORIES.md`, Sección 3):
  * **Acto 0 (`0:00–0:30`):** Arranque *in media res* en mitad del peligro + promesa de las 3 reglas.
  * **Acto 1 (`0:30–2:30`):** Mundo + 3 reglas ordenadas de lo cotidiano a lo absurdo/extremo + 3 personajes clave contrastantes.
  * **Acto 2 (`2:30–5:20`):** 3 incidentes encadenados con lógica `PERO / POR LO TANTO` (mini-cliffhanger cada ~90 s).
  * **⚡ `[CORTE MID-ROLL]` (`~5:20`):** Marca explícita justo antes de abrir la puerta/expediente/revelación mayor.
  * **Acto 3 (`5:30–8:00`):** Revelación lógica del sistema oculto + clímax usando las propias reglas para sobrevivir.
  * **Acto 4 (`8:00–9:30`):** **Doble remate** (resolución del conflicto + detalle final sorprendente que dispara comentarios y re-visualizaciones).
* **Packaging CTR Obligatorio:**
  * **3 opciones de título** (≤ 60 caracteres, contraste alto, cero mentiras).
  * **Concepto de Portada (máx. 3 elementos):** Avatar en emoción extrema + señal/objeto de alto contraste + texto de 2–4 palabras que complemente (no repita) el título.

### Paso 3 — Transcreación Paralela (`ES` + `EN`) + Limpieza TTS
* Entrega **texto limpio para voz** (`tts_es.txt` y `tts_en.txt` cuando aplique `es+en`):
  * Sin acotaciones visuales, sin asteriscos ni emojis.
  * Pausas dramáticas marcadas limpiamente para ElevenLabs / Kokoro (`...` o `[short pause]`).
  * La versión en inglés se **transcrea** con ritmo nativo más seco y cortante (15% menos palabras, cero *spanglish*).

### Paso 4 — Storyboard Roblox 3D (`storyboard.json` / Tabla de Planos)
Entrega planos numerados (`S01`, `S02`...) pensados para ejecución ágil en estética 3D *blocky* / Roblox:
* `shot_id`, `timecode_est`, `narration_line`, `roblox_visual_action` (escenario, props legibles y acción física simple del avatar), `character_state` (expresión facial/postura), `lighting_mood` (día brillante / atardecer / noche tensa) y `sfx_cue` (golpe, puerta, reloj, pasos, silencio).

### Paso 5 — Registro en Memoria
Al finalizar el guion aprobado, registra el tema en `02_Proyectos/01_Rule_Stories/<es|en>/ideas/used_topics.json` guardando **`mecanismo`, `limite`, `costo` y `giro`** (no solo el título) para evitar repeticiones estructurales futuras, y agrega la fila pendiente en `.agents/skills/ideas-virales/references/pruebas.md`.

---

## Puerta de Auto-Auditoría (Antes de Entregar)
1. ¿El segundo 0–3 lanza la regla/conflicto directo sin intro ni muletillas IA?
2. ¿Cada plano del storyboard es visualmente claro y ejecutable en 3D blocky / Roblox?
3. ¿En YouTube el `[CORTE MID-ROLL]` cae en el pico exacto de curiosidad?
4. ¿El giro final invierte el sentido de la frase del segundo 0?
5. ¿El tono se mantiene 100% en categoría 13+ (cero riesgo COPPA)?
