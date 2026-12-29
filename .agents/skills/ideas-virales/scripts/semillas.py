#!/usr/bin/env python3
"""
Generador de semillas combinatorias anti-promedio para la skill `ideas-virales`.

Inyecta entropía externa antes de idear para evitar que el modelo colapse
en las mismas premisas, escenarios o giros típicos de IA.

Uso:
    python scripts/semillas.py --proyecto mystery --n 12
    python scripts/semillas.py --proyecto facts --n 12
    python scripts/semillas.py --proyecto sports --n 10
    python scripts/semillas.py --proyecto life --n 10
"""

from __future__ import annotations

import argparse
import json
import random
import sys
from typing import Dict, List


POOLS: Dict[str, Dict[str, List[str]]] = {
    "mystery": {
        "lugar": [
            "una lavandería 24 horas",
            "un edificio de alquiler barato",
            "el pasillo de casilleros de una escuela",
            "una panadería de barrio",
            "una cabina de peaje en la niebla",
            "una casa de empeño con neón",
            "la oficina postal del pueblo",
            "un supermercado en turno nocturno",
            "una sala de espera dental",
            "una piscina municipal cubierta",
            "un mercado de pulgas de domingo",
            "una estación de autobús interurbano",
            "una biblioteca con sótano cerrado",
            "una azotea compartida entre vecinos",
            "una bolera casi vacía",
            "un condominio donde todas las casas son iguales",
            "una barbería que solo atiende con cita",
            "un estacionamiento subterráneo de cinco niveles",
        ],
        "acto_cotidiano": [
            "pedir algo prestado",
            "devolver el cambio exacto",
            "sentarse en el único asiento vacío",
            "dejar propina sobre el mostrador",
            "firmar un recibo sin leerlo",
            "colgar ropa al aire libre",
            "prestar el cargador o una herramienta",
            "tocar el timbre dos veces",
            "abrir correspondencia que llegó por error",
            "cambiar de fila para avanzar más rápido",
            "guardar el lugar de otra persona",
            "decir «perdón» o «gracias» en voz alta",
            "regalar algo usado a un vecino",
            "apagar una luz que otro dejó encendida",
            "olvidar una prenda o mochila",
            "reclamar un objeto en objetos perdidos",
            "caminar sin pisar las líneas pintadas",
            "mirar por la mirilla antes de abrir",
        ],
        "costo_creciente": [
            "envejeces en bloques de tiempo exactos",
            "pierdes un recuerdo reciente específico",
            "la deuda se transfiere con intereses a tu casa o rutina",
            "pierdes temporalmente una habilidad cotidiana",
            "un objeto de tu entorno cambia de lugar o función",
            "pagas con horas de sueño reales",
            "heredas un problema o error que otro evitó",
            "tu rostro, voz o etiqueta visible se altera ante los demás",
            "pierdes derecho a entrar en un espacio que necesitas",
            "un desconocido adquiere un favor legal sobre ti",
            "el reloj de ese lugar avanza distinto al tuyo",
            "tu cuerpo o entorno repite la última acción que evitaste",
        ],
        "limite": [
            "solo funciona una vez por persona; la segunda invierte el efecto",
            "caduca al amanecer o a una hora exacta con recargo automático",
            "requiere un testigo presencial para activarse o cerrarse",
            "no aplica si dices la verdad completa sin omitir nada",
            "solo puedes salir del contrato si otro acepta ocupar tu lugar",
            "se acumula en silencio cada vez que intentas compensarlo",
            "se desactiva únicamente si devuelves lo recibido en mejor estado",
            "afecta solo a quien pisa un área física delimitada",
            "te obliga a obedecer la letra exacta, nunca la intención",
            "solo se cobra cuando bajas la guardia o te quedas quieto",
            "únicamente quien administra el lugar conoce el saldo real",
            "el costo se duplica si intentas advertir a alguien más",
        ],
        "inspiracion_externa": [
            "ORIGINAL PURA (sin referencia externa — prioridad máxima)",
            "ORIGINAL PURA (sin referencia externa — prioridad máxima)",
            "ORIGINAL PURA (sin referencia externa — prioridad máxima)",
            "ORIGINAL PURA (sin referencia externa — prioridad máxima)",
            "ORIGINAL PURA (sin referencia externa — prioridad máxima)",
            "ORIGINAL PURA (sin referencia externa — prioridad máxima)",
            "ORIGINAL PURA (sin referencia externa — prioridad máxima)",
            "ORIGINAL PURA (sin referencia externa — prioridad máxima)",
            "LIBRO / LITERATURA AL EXTREMO (Borges, Cortázar, Kafka, Saramago, Dahl, Chiang)",
            "FENÓMENO REAL / NEUROLOGÍA O CIENCIA (placebo, mano ajena, memoria, sesgos)",
            "EXPERIMENTO MENTAL / PSICOLOGÍA (malvavisco, dilema del prisionero, efecto mariposa)",
            "ANÉCDOTA / NOTICIA HISTÓRICA INSÓLITA (año bisiesto, vacío legal, atrapado en aeropuerto)",
        ],
        "tipo_de_giro": [
            "efecto dominó en cadena (un error pequeño desata caos total alrededor)",
            "intento de hackear la regla que sale al revés por su propia lógica",
            "ventaja absurda de ser el peor bajo esa regla (el defecto se vuelve arma)",
            "escalada de mal día imposible (intentar sobrevivir a un evento clave bajo la regla)",
            "letra pequeña literal (la regla cumple exactamente lo que dijiste o hiciste)",
            "inversión personal de la regla (descubres que tú ya estabas dentro del efecto)",
            "remate irónico-cómico nacido 100% de la regla (sin conspiraciones externas)",
            "giro emocional seco nacido de la regla (la consecuencia pega donde menos esperabas)",
        ],
    },
    "facts": {
        "region": [
            "Latinoamérica (hemeroteca regional 1920-2024)",
            "Europa del Este / Balcanes",
            "Japón o Corea del Sur",
            "EE. UU. (casos estatales o municipales poco citados)",
            "Reino Unido / Irlanda (archivos judiciales o navales)",
            "África o Medio Oriente (infraestructura / ciencia)",
            "Países Nórdicos o Canadá (clima extremo / logística)",
            "Oceanía o Sudeste Asiático (marítimo / aviación)",
        ],
        "dominio": [
            "error mínimo de ingeniería con efecto mariposa",
            "vacío legal o fallo judicial insólito",
            "caso médico clínico raro documentado en revista",
            "accidente naval, ferroviario o industrial olvidado",
            "logística o supervivencia absurda verificada",
            "fraude burocrático o experimento estatal olvidado",
            "fenómeno biológico o del cuerpo humano medible",
            "error cartográfico, de traducción o de estándar técnico",
        ],
        "lente_narrativo": [
            "desde el detalle técnico de milímetros o segundos",
            "desde el empleado menor o testigo que notó la falla",
            "desde la consecuencia legal o burocrática absurda",
            "desde el cálculo matemático que nadie revisó",
            "desde el objeto cotidiano que delató todo",
            "desde el protocolo de seguridad que nació ese día",
        ],
    },
    "sports": {
        "slot_o_territorio": [
            "dato histórico olvidado de liga o torneo (1950-2025)",
            "regla explotada al límite en un partido oficial",
            "fichaje fallido o cláusula contractual insólita",
            "dilema tribal (elegir 1 o eliminar 1 entre 4 leyendas)",
            "estadística contraintuitiva que rompe un mito popular",
            "gesto silencioso de vestuario o rivalidad real verificada",
        ],
        "emocion_objetivo": [
            "COMPARTIR (evidencia irrefutable para el grupo de WhatsApp)",
            "COMENTAR (debate limpio sin engagement bait)",
            "LIKE / ORGULLO (nostalgia y respeto real)",
            "REEL HISTORIA (giro deportivo real en 55 s)",
        ],
        "ambito": [
            "Champions League / fútbol europeo",
            "Copas del Mundo y eliminatorias",
            "Copa Libertadores / fútbol sudamericano",
            "LaLiga / Premier League / Serie A",
            "juegos olímpicos / récord multideporte",
        ],
    },
    "life": {
        "entorno_adulto": [
            "oficina / jefe tóxico el viernes a última hora",
            "familia que solo llama cuando necesita favores",
            "amistades unilaterales y lealtad selectiva",
            "dinero prestado y límites invisibles",
            "pareja y desgaste silencioso por falta de reciprocidad",
            "crecimiento personal sin frases cliché de autoayuda",
        ],
        "micro_situacion": [
            "cuando dejas de responder mensajes al segundo",
            "cuando te piden «ponerte la camiseta» sin pago extra",
            "cuando te llaman «cambiado» el día que dices que no",
            "cuando ayudas diez veces y fallas una",
            "cuando celebran tu esfuerzo pero ascienden al más cercano al jefe",
            "cuando descubres quién se alegra de verdad cuando te va bien",
        ],
        "mision_objetivo": [
            "COMPARTIR (evidencia: «mira, justo esto te decía»)",
            "COMPARTIR (indirecta limpia para estado/historia)",
            "COMENTAR (anécdota real de rabia o límite sano)",
            "LIKE (verdad seca que pega en silencio)",
        ],
        "formato_remate": [
            "comparación de dos columnas sin adornos",
            "micro-escena dialogada de 3 líneas con humor seco",
            "verdad incómoda en 1 frase quirúrgica",
            "inversión de expectativa (lo que te dijeron vs. lo que pasa)",
        ],
    },
}


def sample_unique(pool: List[str], n: int, rng: random.Random) -> List[str]:
    """Devuelve `n` elementos maximizando diversidad antes de repetir."""
    result: List[str] = []
    while len(result) < n:
        chunk = list(pool)
        rng.shuffle(chunk)
        result.extend(chunk)
    return result[:n]


def generate_seeds(proyecto: str, n: int, seed: int | None) -> List[Dict[str, str]]:
    rng = random.Random(seed)
    dims = POOLS[proyecto]
    sampled = {k: sample_unique(v, n, rng) for k, v in dims.items()}
    return [
        {"seed_id": f"S{i + 1:02d}", **{k: sampled[k][i] for k in dims}}
        for i in range(n)
    ]


def main() -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")

    parser = argparse.ArgumentParser(
        description="Genera semillas combinatorias anti-cliché para ideas-virales."
    )
    parser.add_argument(
        "--proyecto",
        choices=sorted(POOLS.keys()),
        default="mystery",
        help="Proyecto destino (default: mystery).",
    )
    parser.add_argument(
        "--n",
        type=int,
        default=12,
        help="Cantidad de semillas a generar (default: 12).",
    )
    parser.add_argument(
        "--seed",
        type=int,
        default=None,
        help="Semilla numérica opcional para reproducibilidad.",
    )
    parser.add_argument(
        "--json",
        action="store_true",
        help="Imprime salida en JSON estructurado.",
    )
    args = parser.parse_args()

    if args.n < 1 or args.n > 50:
        print("Error: --n debe estar entre 1 y 50.", file=sys.stderr)
        return 2

    seeds = generate_seeds(args.proyecto, args.n, args.seed)

    if args.json:
        print(json.dumps({"proyecto": args.proyecto, "count": len(seeds), "seeds": seeds}, ensure_ascii=False, indent=2))
        return 0

    print(f"=== SEMILLAS ANTI-PROMEDIO ({args.proyecto.upper()} · n={len(seeds)}) ===")
    for item in seeds:
        sid = item["seed_id"]
        parts = [f"{k}={v}" for k, v in item.items() if k != "seed_id"]
        print(f"- [{sid}] " + " | ".join(parts))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
