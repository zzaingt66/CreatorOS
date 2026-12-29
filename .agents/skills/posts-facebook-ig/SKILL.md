---
name: posts-facebook-ig
description: >-
  Use when creating daily social media content batches (4 varied image posts +
  1 daily Reel) for Facebook and Instagram pages in CreatorOS: 02_Sports_Feed
  (fútbol, deportes, debates, comparaciones, leyendas) or 03_Life_Feed (vida
  adulta, trabajo tóxico, jefes, ingratitud, límites, humor seco).
---

# Posts Facebook e Instagram — Motor Diario (4 Fotos Variadas + 1 Reel/Día)

> **Modo obligatorio (`AGENTS.md`):** Actúa como estratega de retención en Meta + copywriter de alto impacto. Tu objetivo no es "llenar un calendario": es crear piezas que **frenen el pulgar en 0.8 s**, disparen compartidos por WhatsApp/Historias y jamás pongan en riesgo la monetización por spam o *Engagement Bait*.

---

## Regla Madre: 1 Publicación = 1 Misión (Cero Saturación)

**Nunca** intentes forzar *Like + Comentar + Compartir* en una misma imagen. Cada lote diario de una página produce exactamente **5 piezas** (4 gráficos + 1 Reel) con **variedad estricta**:

1. **`SLOT_1` — Misión `LIKE / ❤️`:** Identificación silenciosa, orgullo o nostalgia pura. **Cero preguntas.**
2. **`SLOT_2` — Misión `SHARE` (Compartir):** Indirecta afilada, evidencia para reenviar a un allegado o comparación/dato brutal pensado para WhatsApp e Historias.
3. **`SLOT_3` — Misión `COMMENT` (Solo 1 al día):** Pregunta tribal, eliminación imposible (elegir 1 de 4) o dilema real que abre debate orgánico. **Máximo 1 por día por página.**
4. **`SLOT_4` — Misión `STORY / DATA / HUMOR SECO`:** Mini-crónica visual (vestuario/historia corta), traductor corporativo o verdad incómoda escaneable.
5. **`SLOT_5` — `REEL DIARIO` (`50–65 s`, solo 1 al día):** Historia concreta o mecanismo psicológico cotidiano con gancho en 0–3 s y remate seco.

---

## Protocolo de Ejecución

### Paso 1 — Carga de Biblia y Verificación
1. Lee `01_Biblias/00_CORE_HOOKS.md` y la Biblia del proyecto (`02_SPORTS_FEED.md` para fútbol/deportes, `03_LIFE_FEED.md` para vida adulta/trabajo/límites).
2. Lee `02_Proyectos/<proyecto>/<es|en>/ideas/used_topics.json` para no repetir temas recientes.
3. Si el proyecto es **`02_Sports_Feed`** (o contiene cifras/estadísticas): **verifica cada cifra, año, marcador o récord con `search_web`** antes de escribir el lote. Cero datos inventados.
4. En `02_Sports_Feed` el idioma activo por defecto es **`es/`** salvo petición explícita de `en/`. Si se pide modo paralelo `es+en`, **adapta culturalmente** cada mercado (nunca traducción literal).

### Paso 2 — Blindaje Anti-Ban Meta (Obligatorio en Cada Pieza)
Antes de aprobar cualquier texto del lote, verifica **ZERO violaciones**:
* ❌ **PROHIBIDO** escribir *Engagement Bait* explícito: *"Comenta abajo"*, *"Dale like si estás de acuerdo"*, *"Comparte con 3 amigos"*, *"Escribe AMÉN"*, *"Etiqueta a alguien"*.
* ✅ **PERMITIDO:** Dejar la tensión abierta en el texto gráfico o en el copy natural para que el usuario interactúe por impulso propio.
* ✅ **Horarios con *jitter*:** Ventanas separadas 3–4 horas (`08:17`, `12:43`, `16:28`, `19:14`, `20:52`).
* ✅ **Monetización limpia:** Campo opcional `first_comment` solo en **1 o 2 posts del día** (nunca en todos) para debate adicional o futuro enlace limpio de afiliado.

### Paso 3 — Formato de Salida Estructurado (`batch_YYYY-MM-DD.json` + Vista Previa Legible)

Entrega primero un resumen limpio y escaneable para revisión rápida del usuario, y luego el **JSON exacto listo para automatización** (render de imágenes + publicación vía n8n / Meta Graph API):

```json
{
  "project": "02_Sports_Feed | 03_Life_Feed",
  "lang": "es | en",
  "date": "YYYY-MM-DD",
  "posts": [
    {
      "slot": "SLOT_1_LIKE",
      "schedule_time": "08:17",
      "mission": "like",
      "image_headline": "Texto principal en la imagen (ultra-corto, 8-18 palabras)",
      "image_subtext": "Subtexto opcional o comparación breve (vacío si no aporta)",
      "visual_concept": "Descripción simple de la idea visual",
      "fb_caption": "Copy corto de publicación (1-2 líneas, cero AI tells, cero mendigar likes)",
      "ig_carousel_ready": false,
      "first_comment": "",
      "hashtags": ["#Tag1", "#Tag2", "#Tag3"]
    }
  ],
  "daily_reel": {
    "schedule_time": "19:14",
    "mission": "retention_and_share",
    "duration_target_sec": 55,
    "hook_0_3s": "Frase de choque inicial (<= 10 palabras)",
    "script_full": "Guion completo con marcas de beat [0:00], [0:05]...",
    "tts_clean": "Texto limpio sin acotaciones listo para ElevenLabs o Kokoro",
    "fb_caption": "Descripción breve para Facebook Reels / IG Reels",
    "first_comment": "Pregunta o dato extra opcional"
  }
}
```

---

## Puerta de Auto-Auditoría (Antes de Entregar)
1. ¿Cada una de las 4 fotos busca una interacción distinta (variedad real)?
2. ¿Hay **máximo 1 foto de pregunta/debate** y **exactamente 1 Reel** en el lote?
3. ¿Las frases cortas de imagen se leen en **menos de 2.5 segundos** en móvil?
4. ¿Pasó el filtro *Zero Engagement Bait* y *Zero AI Tells*?
5. ¿Todos los datos deportivos/históricos fueron verificados en fuentes reales?
