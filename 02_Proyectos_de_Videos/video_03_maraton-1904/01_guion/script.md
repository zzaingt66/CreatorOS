# Video 03 — El Maratón Olímpico de 1904 (Oro con Veneno para Ratas)

- **Pipeline:** Remotion 4 + React/TypeScript en estilo **2.5D** (capas SVG/Canvas2D con parallax, luces direccionales, sombras proyectadas, desenfoque de profundidad y animación expresiva)
- **Formato:** Vertical `9:16` (`1080 × 1920`), `30 fps` determinista (`1962 frames`, `65.40 s`)
- **Audio:** Voz ElevenLabs real (`voice_elevenlabs.mp3`) + cama atmosférica vintage sutil + micro-SFX sincronizados a beats + silencios dramáticos, masterizados a **`-14.0 LUFS`**, True Peak `≤ -1.0 dBTP`
- **Subtítulos:** Bloques de `1–2 palabras` (máx. 15 caracteres), sincronizados acústicamente a `timings.json` en zona segura `9:16`

---

## 1. Narración Real Medida (`voice_elevenlabs.mp3` · `65.07 s`)

> Ganó el oro olímpico drogado con veneno para ratas. En los Juegos Olímpicos de 1904, el organizador tuvo una idea brillante: estudiar la deshidratación humana. Así que puso un solo pozo de agua en 40 kilómetros de tierra a 32 grados. Los coches de los jueces levantaban muros de polvo. Un corredor tragó tanto que colapsó con una hemorragia interna. A otro, un perro lo persiguió más de un kilómetro fuera de la ruta… ¡y aun así terminó noveno! De pronto, el primer atleta entró al estadio fresco y sonriendo. A punto de recibir el oro, confesó la verdad: se había acalambrado, hizo 18 kilómetros en coche y volvió corriendo de broma. Descalificado. Entonces el oro pasó al segundo lugar… que venía alucinando. Sus entrenadores se negaron a darle agua y, en cambio, le dieron dosis de veneno para ratas mezclado con clara de huevo y brandy francés. Cruzó la meta prácticamente cargado en el aire. De 32 corredores, solo 14 llegaron… y casi borran el maratón de los Juegos Olímpicos para siempre.

---

## 2. Arquitectura de 14 Beats Visuales 2.5D (Sincronizados al Audio)

| Beat | Tiempo | Frames (30 fps) | Escena 2.5D y Mood | Acción / Cámara / Luz |
|---|---|---|---|---|
| **01** | `0:00.0 – 0:04.0` | `0 – 120` | **Gancho Póster (`hook`)** — Medalla olímpica 1904 + frasco de estricnina tóxico | Frame 0 póster instantáneo: silueta del corredor tambaleante bajo foco dorado-verde, frasco HDR en primer plano desenfocado, titular superior *"ORO CON VENENO"* |
| **02** | `0:04.0 – 0:09.1` | `120 – 273` | **Estadio San Luis 1904 (`day_sepia`)** — Plano aéreo con parallax FG/MG/BG | Banderines de 1904 en primer plano cruzando rápido, gradas en plano medio y James Sullivan con bombín y portapapeles teniendo su "idea brillante" (bombilla irónica) |
| **03** | `0:09.1 – 0:11.5` | `273 – 345` | **Idea Brillante: Deshidratación (`heat`)** — Zoom expresivo a Sullivan + termómetro | Luz solar abrasadora, silueta de lupa/nota `"ESTUDIO: DESHIDRATACIÓN"`, expresión *smirk* con lentes brillando |
| **04** | `0:11.5 – 0:17.0` | `345 – 510` | **Mapa 2.5D: 1 Solo Pozo en 40 km (`heat`)** — Perspectiva inclinada de la ruta | Cámara recorre una carretera agrietada de 40 km bajo sol de 32°C; solo aparece 1 pequeño pozo azul brillante en el km 19 mientras el resto arde |
| **05** | `0:17.0 – 0:19.8` | `510 – 594` | **Muros de Polvo (`dust_chaos`)** — Parallax lateral agresivo + Canvas2D | Automóvil antiguo de jueces rugiendo a la derecha, disparando nubes densas de polvo ocre en 3 planos de profundidad sobre corredores tosiendo |
| **06** | `0:19.8 – 0:23.7` | `594 – 711` | **Colapso de William Garcia (`danger`)** — Contraluz ocre-rojo + *Hit-Stop* | Corredor inhalando nube de polvo (visualización interna sutil en rayos X rojos), cae de rodillas sobre tierra seca con *camera shake* |
| **07** | `0:23.7 – 0:29.8` | `711 – 894` | **Persecución del Perro (`comic_action`)** — Parallax veloz en maizal + sello `9.º` | Len Taunyane esprintando fuera del camino perseguido por un perro rabioso en silueta veloz con líneas de velocidad; pop-in cómico dorado `"¡9.º LUGAR!"` |
| **08** | `0:29.8 – 0:33.7` | `894 – 1011` | **Entrada Triunfal de Fred Lorz (`stadium_gold`)** — Focos cálidos + confeti | Fred Lorz entra al estadio fresco, reluciente y sonriendo con brazos en alto, rodeado de siluetas aplaudiendo y destellos de cámaras 1904 |
| **09** | `0:33.7 – 0:36.4` | `1011 – 1092` | **A Punto del Oro (`gold_close`)** — Primer plano de la medalla dorada | Mano ofreciendo la medalla de oro bajo foco cenital; Lorz se rasca la nuca con gota de sudor cómica antes de confesar |
| **10** | `0:36.4 – 0:41.5` | `1092 – 1245` | **Flashback en Coche (`rewind_comic`)** — Estética sepia rebobinada + parallax | Rebobinado rápido: Lorz acalambrado en el camino → sube a un automóvil de 1904 saludando relajado `18 KM EN COCHE` → salta a trotar al final |
| **11** | `0:41.5 – 0:42.9` | `1245 – 1287` | **¡DESCALIFICADO! (`stamp_hit`)** — *Hit-Stop* + silencio total de música | Sello rojo masivo `"DESCALIFICADO"` golpea la pantalla con *camera shake*, grietas de tinta y expresión `shock` de Lorz |
| **12** | `0:42.9 – 0:49.5` | `1287 – 1485` | **Thomas Hicks Alucinando (`toxic_delirium`)** — Balanceo holandés + distorsión | Fondo ondulante verdoso; Hicks tambaleándose con pupilas en espiral/alucinación; sus entrenadores apartan una jarra de agua con una `X` roja |
| **13** | `0:49.5 – 0:55.2` | `1485 – 1656` | **El Cóctel Mortal (`macro_poison`)** — **Plano Macro 2.5D** dramático | Composición radial en primer plano oscuro: frasco verde brillante de `ESTRICNINA (VENENO PARA RATAS)`, clara de huevo cayendo y botella de `BRANDY FRANCÉS` vertiéndose con luz lateral de estudio |
| **14** | `0:55.2 – 1:05.4` | `1656 – 1962` | **Meta en el Aire + 14 de 32 (`somber_finale`)** — Contraluz atardecer + remate | Los dos entrenadores cargan en el aire a un Hicks exhausto cruzando la cinta; luego dolly-out al marcador `32 SALIERON → 14 LLEGARON` (iconos apagándose) y placa final `"SAN LUIS, 1904"` |
