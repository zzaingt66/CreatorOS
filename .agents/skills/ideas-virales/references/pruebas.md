# Pruebas Binarias (`APROBADO / RECHAZADO`) y Bitácora de Rendimiento

> **Por qué NO usamos puntajes del 1 al 40:** Cuando un modelo se califica a sí mismo, infla casi todas sus candidatas a `38/40`. Las **6 pruebas binarias** son falsables: si una candidata falla **una sola prueba**, se descarta o se reescribe el mecanismo antes de entrar al Top 7.

---

## 1. Las 6 Pruebas Binarias (Filtro Obligatorio)

Evalúa cada candidata con rigor implacable (`APROBADO` o `RECHAZADO`):

| # | Prueba | Pregunta de Corte | Motivo de `RECHAZADO` automático |
| :--- | :--- | :--- | :--- |
| **P1** | **Intercambio de lugar** | Si mueves la historia a cualquier otro sitio genérico, ¿la trama sigue funcionando igual? | Si cambiar el escenario no rompe nada, el lugar es decorado vacío → **RECHAZADO**. |
| **P2** | **Hueco de escape** | ¿Un espectador despierto diría *"¿y por qué no simplemente hizo X?"*? | Si el `Límite` no cierra la salida obvia del protagonista → **RECHAZADO** (reescribir límite o eliminar). |
| **P3** | **Prueba del mudo (`0–3 s`)** | Si alguien ve los primeros 3 segundos **sin audio** en móvil, ¿entiende visualmente que algo raro o tenso ocurre? | Si el segundo 0 depende solo de voz en off explicando lore sin acción física legible en 3D *blocky* / gráfico → **RECHAZADO**. |
| **P4** | **Tres escenas distintas** | ¿El mecanismo genera 3 escaladas visualmente diferentes? | Si las escenas repiten el mismo chiste o regla con distinta ropa → **RECHAZADO**. |
| **P5** | **Pista sembrada del giro** | ¿El giro resignifica un detalle concreto visible **antes del segundo 35**? | Si el giro saca un monstruo, silueta o entidad aleatoria de la nada → **RECHAZADO**. |
| **P6** | **Prueba del competidor y duplicado estructural** | ¿Comparte **mecanismo + costo + giro** con `LLM_CLICHE_BLACKLIST`, `used_topics.json` o con otro finalista del mismo Top 7? | Mismo motor de giro (ej. dos historias de "suplente/clon" o dos de "figura oculta") o parecido temático/estructural a un tema usado → **RECHAZADO**. |

### Reglas Adicionales de Descalificación Inmediata
* **Para `01_Mystery_Stories`:** Cualquier rastro de gameplay Roblox (*Brookhaven, Blox Fruits, obby, Robux*), jerga gamer (*servidor, mapa, avatar, spawn, emote, chat, cuenta*), tono infantil (<13, riesgo COPPA) o gore explícito → **RECHAZADO**.
* **Para `04_Facts_2D` y `02_Sports_Feed` (hechos reales):** Falta de fuente real verificada vía `search_web` → **RECHAZADO**.
* **Para todos los proyectos:** Uso de muletillas de *Zero AI Tells* o *Engagement Bait* explícito → **REESCRIBIR O RECHAZAR**.

---

## 2. Bitácora de Rendimiento Real del Canal *(Calibración Empírica)*

> **Uso:** Cada vez que se publique un video del estudio, registra aquí su mecanismo, el tipo de gancho usado y sus métricas reales. Antes de elegir el Top 7 de futuras tandas, revisa esta tabla para priorizar los **mecanismos y tipos de gancho que realmente retienen y generan compartidos en tu canal** — los datos reales siempre ganan a la teoría genérica.

| Fecha | ID / Título | Proyecto | Mecanismo + Límite | Tipo de Gancho (`Consecuencia / Regla / Verdad`) | Retención 3 s (%) | Retención Final (%) | Compartidos / 1K | Aprendizaje / Veredicto |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| *(Pendiente)* | `EP01_La_Vitrina_de_Caras` | `01_Mystery_Stories` | Alquiler de rostros · vencimiento con pago rechazado a las 8:00 AM | Regla | — | — | — | Primer episodio en producción; completar tras publicación. |
| *(Pendiente)* | `EP02_La_Regla_de_la_Mirilla` | `01_Mystery_Stories` | Mirilla en cabina de peaje · cobro al bajar la guardia y doble con lentes | Regla | — | — | — | Segundo episodio en producción; completar tras publicación. |
