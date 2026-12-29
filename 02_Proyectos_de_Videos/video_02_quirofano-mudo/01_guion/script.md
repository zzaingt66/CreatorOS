# Video 02 — El Quirófano Mudo (El Secreto del Curare)

- **Biblia aplicada:** `STYLE BIBLE MAESTRA DEL ESTUDIO v2.0` (`style_bible-Stickman2d_3d.md`)
- **Formato:** Vertical 9:16 (`1080 × 1920`), `30 fps` determinista (`1971 frames`), `65.70 s`
- **Audio:** Voz ElevenLabs real (`voice_elevenlabs.mp3`) + cama atmosférica sutil (`~-22 dB`, silencio bajo el susurro `53.2–56.2 s`) + micro-SFX masterizados a **`-14.0 LUFS`**, True Peak `≤ -1.0 dBTP`
- **Subtítulos:** `1–2 palabras` (máx. 14 caracteres), sincronizados a `timings.json` medido acústicamente sobre el audio real (`178 palabras`, `103 bloques`)

---

## 1. Narración Real Medida (`voice_elevenlabs.mp3` · `65.57 s`)

> Sentí el bisturí, pero no pude gritar. En los años 40, los hospitales empezaron a usar curare, un veneno amazónico que paraliza el cuerpo en segundos. Como el paciente quedaba completamente quieto en la camilla, muchos cirujanos bajaron la anestesia, creyendo que ese silencio era sueño profundo. El problema es que el veneno jamás apagaba el cerebro. La gente escuchaba a los médicos hablar, sentía cada corte y no podía ni parpadear. Cuando despertaban en pánico describiendo toda la operación, los doctores los callaban diciendo que solo habían tenido una pesadilla. Treinta años después, un anestesiólogo decidió comprobar si mentían. Antes de inyectar el paralizante, apretó un brazalete en el brazo de un paciente, igual que cuando pinzas una manguera de jardín para cortar el paso del agua. El químico congeló todo su cuerpo... menos esa mano. En plena cirugía, el doctor se acercó a su oído y susurró: «Si estás despierto, aprieta.» Y los dedos se cerraron con desesperación. Durante tres décadas no durmieron a miles de pacientes, solo les habían apagado los músculos para pedir ayuda.

---

## 2. Mapa de 20 Beats Visuales (2–5 s · Escena 3D · Pose/Expresión · Micro-Gag Visual)

| Beat | Tiempo | Escena 3D y Mood (`SCENE_THEME`) | Pose y Expresión (`StickmanRig` `#ECEAE6`) | Micro-Gag / VFX Visual |
|---|---|---|---|---|
| **01** | `0:00–0:01.5` | Quirófano retro (`cold`) · Frame 0 póster con foco cenital | Paciente inmóvil (`sweat_panic`), cirujano detrás (`deadpan` + `scalpel`) | Bisturí 3D HDR (`bloom > 1.32`) bajando + destello en el filo |
| **02** | `0:01.5–0:03.4` | Quirófano (`night`) · Extreme CU ojos + *Hit-Stop* `2f` | Paciente `sweat_panic` con pupilas temblando rápido (cero parpadeo) | Líneas cómic de pánico + *flash* blanco `0.16 s` en «gritar» |
| **03** | `0:03.4–0:06.7` | Selva amazónica (`golden`) · Plano aéreo con parallax FG/MG/BG | Químico con salacot (`smirk` + `vial_curare`, *Spring Physics*) | Vial gigante de curare verde esmeralda HDR + cartel `CURARE` |
| **04** | `0:06.7–0:10.1` | Quirófano (`day`) · Jeringa cargada y parálisis súbita | Cirujano (`excited` + `syringe_curare`), paciente cae en `fall_limp` | Burbujas verdes de veneno + *squash* al caer los brazos |
| **05** | `0:10.1–0:13.1` | Quirófano (`day`) · Camilla quieta bajo lámpara | Cirujano (`smirk` + `lean_inspect`), paciente `deadpan` congelado | Silencio clínico engañoso; paciente sin *micro-idle* |
| **06** | `0:13.1–0:15.3` | Máquina de anestesia (`cold`) · Insert válvula + *Hit-Stop* `2f` | Cirujano gira válvula roja hacia `MÍN` | Aguja del dial `ANESTESIA` cae a zona roja + estallido cómic |
| **07** | `0:15.3–0:18.2` | Quirófano (`day`) · Contraste irónico confiado | Cirujano en `happy` (`^ ^`) con rebote *spring* en gorro | Paciente inmóvil detrás mientras el médico sonríe |
| **08** | `0:18.2–0:21.6` | Quirófano (`night` súbito) · *Whip-zoom* al rostro | Paciente en `shock` con pupilas diminutas temblando | Cerebro cómic rojo/amarillo con rayo eléctrico pulsando encima |
| **09** | `0:21.6–0:24.3` | Quirófano (`night`) · Plano contrapicado desde la camilla | Dos médicos gesticulando (`excited` y `smirk`) | Ondas sonoras 2D de charla flotando sobre la camilla |
| **10** | `0:24.3–0:27.0` | Quirófano (`cold`) · CU bisturí y ojo inmóvil | Paciente `sweat_panic` con `blink = 0` absoluto | Filo metálico HDR cruzando primer plano + líneas de temblor |
| **11** | `0:27.0–0:30.5` | Despacho médico (`cold`) · Sala con persianas venecianas | Paciente `sweat_panic` agitando brazos (*smear frames*), jefe `deadpan` | Tablilla `SUEÑO` en mano del jefe impasible |
| **12** | `0:30.5–0:34.1` | Despacho (`cold`) · Sello rojo con *Hit-Stop* `2f` | Jefe baja `stamp_red` sobre escritorio; paciente en `shock` | Sello cómic `¡PESADILLA!` + cartel 3D `EXPEDIENTE CERRADO` |
| **13** | `0:34.1–0:38.0` | Despacho (`night`) · Dutch tilt + caminata real | Dr. Tunstall (`walk` con piernas animadas + `bp_bulb`) | Cartel 3D `30 AÑOS DESPUÉS · 1977` |
| **14** | `0:38.0–0:41.9` | Quirófano (`night`) · Foco cálido sobre el brazo | Tunstall (`smirk` bombeando `bp_bulb`), paciente con brazalete negro | Destello sobre el torniquete negro con franja dorada |
| **15** | `0:41.9–0:45.6` | **PLANO MACRO COTIDIANO (`night`)** · Jardín oscuro y manguera 3D | Sin personajes — protagonismo total del mecanismo físico | Líquido verde neón HDR choca contra pinza roja (`BLOQUEO`) con *Hit-Stop* `2f`; tramo derecho seco |
| **16** | `0:45.6–0:48.1` | Quirófano (`cold`) · Cuerpo cubierto por aura fría | Paciente con brazalete (`shock`) inmóvil | Cápsula translúcida cian congelando todo el torso |
| **17** | `0:48.1–0:49.8` | **Macro Mano Aislada (`night`)** · *Eye-Trace* desde la manguera | Brazo 3D con brazalete negro + dial `PRESIÓN` subiendo | Dedos 3D `#ECEAE6` temblando vivos bajo foco cálido |
| **18** | `0:49.8–0:56.1` | Quirófano íntimo (`night`) · Susurro real al oído | Tunstall (`whisper_lean` + `whisper`), paciente `sweat_panic` | Ondas suaves de susurro 2D en silencio de audio total |
| **19** | `0:56.1–0:58.7` | **Macro Mano 3D (`night`)** · Clímax + *Hit-Stop* `2f` | Dedos 3D se cierran de golpe sobre la mano azul del médico; jefe atrás en `glasses_drop` | Estallido de impacto + *camera shake* `0.2` + lentes cayendo |
| **20** | `0:58.7–1:05.7` | Quirófano (`cold` → `night`) · Remate seco final | Paciente inmóvil `#ECEAE6` mirando a cámara bajo foco estrecho | Cartel `3 DÉCADAS · 0% VOZ` + corte a negro con clic de lámpara |
