# 00 — CORE HOOKS: Biblia Maestra de Psicología, Retención y Originalidad

> **Biblia raíz obligatoria para TODOS los proyectos del estudio (`01` a `04`).**
> Antes de idear, filtrar o escribir cualquier publicación o guion, toda skill debe cumplir estas reglas sin excepción.

---

## 1. La Regla del Segundo 0.8 (El Consumidor Impaciente)

Asume siempre que tu audiencia está en el baño, en el transporte o tirada en la cama haciendo *scroll* a velocidad automática con **0.8 segundos de paciencia**.
* **Si el primer impacto explica contexto, perdiste.** Lanza al usuario **en mitad de la consecuencia, el absurdo, la regla rota o la verdad incómoda**.
* **Cero intros, cero saludos, cero marcas de agua parlantes:** Prohibido *"Hola a todos"*, *"Hoy vamos a hablar de..."*, *"En este video verás..."*.
* **Gancho con claridad primero:** Máximo **10 palabras** en feeds/datos (`02`, `03`, `04`) y máximo **13 palabras** en ficción (`01`, respetando la firma limpia *«En este pueblo [regla / condición / misterio]»* y presentando el sitio concreto después del gancho). Prioriza siempre que se entienda al instante en `0.8 s`: una regla de 6 palabras confusa pierde frente a una de 11–12 que pinta una imagen nítida. Una sola imagen mental que abra un **bucle cognitivo** imposible de cerrar sin ver/leer lo siguiente.

### Los 6 Disparadores Primarios de Retención
Todo gancho debe activar al menos **uno** de estos circuitos biológicos:
1. **Regla Rota / Anomalía:** *"En este edificio está prohibido bajar al piso -1 después de medianoche."*
2. **Paradoja / Contraste Violento:** *"Un error de 0,66 milímetros dejó al capitán colgando fuera del avión."*
3. **Ego / Desafío Tribal:** *"El 90% elige mal cuando tiene que borrar a uno de estos cuatro."*
4. **Indirecta / Verdad Incómoda:** *"Curioso cómo te llaman 'cambiado' el día que dejaste de hacer favores gratis."*
5. **Peligro Inminente / Cuenta Regresiva:** *"Lo que pasa en tu cuerpo a la hora 48 sin dormir."*
6. **Justicia Poética / Traición:** *"Despidió al único empleado que sabía cómo funcionaba el sistema… el lunes la empresa no pudo abrir."*

---

## 2. Protocolo «OUT-OF-MATRIX» (Anti-Cliché IA Obligatorio)

El mayor veneno para un estudio automatizado es sonar idéntico a los miles de canales hechos con prompts genéricos. **Cualquier idea o frase que viole esta sección se descarta automáticamente.**

### A. Lista Negra Permanente de Temas Quemados por IA (`LLM_CLICHE_BLACKLIST`)
Queda **prohibido** proponer en `ideas-virales` o `guion-curiosidades-2d` los siguientes temas sobreexplotados por canales IA (salvo instrucción explícita del dueño):
* **Historia / Curiosidades quemadas:** Victor Lustig (venta de la Torre Eiffel), Atraco de Amberes / sándwich de salami, Tarrare, Guerra de los Emús (Australia 1932), Peste del Baile (Estrasburgo 1518), Batalla de Karánsebes, Phineas Gage, Paso Dyatlov, D. B. Cooper, Operación Mincemeat, Mary Celeste, Vuelo 571 de los Andes, Fuga de Alcatraz 1962, Maratón Olímpico 1904 *(ya producido)*, Quirófano Mudo / Curare *(ya producido)*, Trepanación Inca *(ya producido)*, Frane Selak, Timothy Dexter, Wojtek el oso soldado, Rasputín inmortal, Titanic / Violet Jessop, Chernóbil genérico.
* **Ficción / Misterio quemado:** *"Un pueblo donde todos sonríen"* sin giro radical, *"El piso 13 de un hotel embrujado"*, *"Un espejo que se mueve solo"*, *"La casa donde todos desaparecen"* sin sistema de reglas original.
* **Frases de redes quemadas:** *"El éxito es levantarse una vez más"*, *"Rodéate de águilas"*, *"Si quieres, puedes"*, *"Sé la mejor versión de ti mismo"*.

### B. Método de Extracción Profunda (Cómo Encontrar Oro que Nadie Más Sube)
Para escapar del "promedio del LLM", **nunca** pidas ideas desde el vacío. Aplica siempre al menos **2 de estas 5 puertas traseras**:
1. **Búsqueda en Hemeroteca y Archivos Reales (Obligatorio en hechos reales):** Buscar en prensa regional (LATAM, Europa del Este, Japón, África, EE. UU. estatal), fallos judiciales insólitos, accidentes industriales/navales/ferroviarios menores, récords deportivos olvidados de 1920–2025 o casos médicos reales de revistas clínicas poco citadas.
2. **Inversión de Perspectiva:** En lugar de contar la historia desde el héroe o el protagonista obvio, cuéntala desde el error técnico mínimo, el testigo secundario o la consecuencia burocrática absurda.
3. **Micro-Detalle Hiper-Específico:** Cambia lo genérico (*"Un jefe tóxico"*) por el detalle quirúrgico que dispara memoria real (*"Cuando te piden 'ponerte la camiseta' el viernes a las 5:58 PM"*).
4. **Colisión de Dos Mundos:** Cruza una situación 100% cotidiana con una regla o consecuencia extrema (*ej. un supermercado de barrio + reglas de cuarentena nocturna*; *ej. un fichaje de fútbol + psicología de la traición*).
5. **Semillas Externas + Pruebas Binarias + Datos Reales:** En `ideas-virales`, rompe el promedio del modelo usando el generador combinatorio (`scripts/semillas.py`), filtra con pruebas binarias `APROBADO / RECHAZADO` en lugar de puntajes subjetivos y registra en `.agents/skills/ideas-virales/references/pruebas.md` el mecanismo, tipo de gancho, retención a 3 s y compartidos de cada video publicado para calibrar con resultados reales del canal.

### C. Lista Negra de Frases Robóticas de IA (*Zero AI Tells*)
**Prohibido escribir:**
* *"En un mundo donde..."*, *"Alguna vez te has preguntado..."*, *"Imagina por un momento..."*
* *"No es X, es Y"* / *"No se trata de X, sino de Y"* (di Y directamente).
* *"Lo que pasó después te dejará sin palabras / te sorprenderá"*.
* *"Quédate hasta el final para descubrirlo"* (gana la retención con tensión, no mendigándola).
* *"Acompáñame en este viaje"*, *"Prepárate para conocer"*, *"Sin más preámbulos"*, *"En conclusión"*, *"Y tú, ¿qué opinas? Déjalo en los comentarios y suscríbete"* (en cierres secos de historia, **cero CTAs mendigados**).

---

## 3. Arquitectura del Botón «Compartir» vs. «Comentar» vs. «Like»

**Regla de Oro de Interacción Única:** En publicaciones cortas/gráficas, **no persigas las 3 interacciones a la vez**. Diseña cada pieza para detonar **1 emoción dominante**:

| Misión Objetivo | Qué siente el usuario | Fórmula de diseño del texto |
| :--- | :--- | :--- |
| **COMPARTIR** *(el multiplicador de alcance)* | **3 detonadores clave:**<br>1. **Evidencia / «¡Mira, justo esto te decía!»:** *"Le voy a mandar esto a mi hijo, pareja o amigo para que vea cómo funciona esa situación o cómo le explica exactamente lo que está viviendo."*<br>2. **Indirecta:** *"Quiero que X persona lea esto en mi estado sin tener que decírselo de frente."*<br>3. **Impacto / Tribu:** *"Mira esta locura"* (reenviado al grupo de WhatsApp). | Explicaciones claras y contundentes que sirven como **prueba/consejo irrefutable** para un allegado (salud, trabajo, ingratitud, límites, finanzas), indirectas afiladas o comparaciones/datos brutales. |
| **COMENTAR** *(tiempo de permanencia)* | *"Tengo que corregir esto / elegir mi bando / contar mi anécdota."* | Eliminaciones imposibles (elegir 1 de 4), dilemas morales sin respuesta perfecta, anécdotas de rabia/nostalgia compartida. **Prohibido el Engagement Bait explícito** (*"Comenta AMÉN"*, *"Dale like si..."*). |
| **LIKE / ❤️** *(afinidad y retorno)* | *"Qué verdad tan limpia / qué respeto / qué recuerdo."* | Reconocimiento silencioso, nostalgia pura, frases de identificación emocional honesta sin hacer preguntas forzadas. |

---

## 4. Ritmo Narrativo Universal (Audio y Guion)

1. **Conector «PERO / POR LO TANTO» (Nunca «Y luego»):** Si dos frases pueden conectarse con *"y luego..."*, es una lista aburrida. Cada frase debe **complicar** la anterior (*«pero…»*) o **desatar una consecuencia** (*«así que…»*).
2. **Frases cortas y verbos físicos:** En voz en off, máximo 14–18 palabras por oración. Prefiere acciones visibles (*«rompió la puerta»*, *«tragó polvo hasta sangrar»*) sobre adjetivos vacíos (*«fue una experiencia terrible y aterradora»*).
3. **Respiración y silencios:** Marca pausas reales antes de cada giro o remate cómico (`[pausa]`). Un silencio de `0.4 s` antes del golpe vale más que 10 efectos de sonido.
4. **Remate seco o bucle perfecto:** La última frase cierra el sentido del segundo 0, invierte lo que el espectador creía o deja una imagen imposible de sacar de la cabeza.

---

## 5. Protocolo Bilingüe Paralelo (`ES` + `EN`)

Cada proyecto opera en paralelo en **Español (volumen viral + comunidad)** e **Inglés (RPM 3×–5× superior en Tier-1)**.
* **Prohibido traducir literalmente.** Se **transcrea**:
  * Ajusta modismos, nombres de marcas cotidianas, ligas/contexto cultural (en `02_Sports_Feed` `en/` prioriza Premier League, Champions, Selecciones globales; en `es/` prioriza Champions, LaLiga, Libertadores, Selecciones LATAM/España).
  * En inglés, las frases deben ser aún más cortas y directas (el inglés viral usa 15–20% menos palabras que el español para la misma duración).
* **Formato TTS limpio obligatorio:** Todo guion debe entregar una versión limpia para voz (números escritos como se pronuncian si el motor TTS tropieza, signos de pausa claros, sin emojis ni acotaciones técnicas mezcladas con el texto hablado).
