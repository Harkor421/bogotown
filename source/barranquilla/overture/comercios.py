"""Crea una capa de puntos comerciales independientes de los polígonos del juego."""

import argparse
import collections
import difflib
import gzip
import hashlib
import json
import pathlib
import re
import unicodedata

from consultar import STAC
from contraste import distancia, ejes, sello
from puntos import leer

CATEGORIAS = {
    "restaurant": "Restaurante",
    "fast_food_restaurant": "Comida rápida",
    "casual_eatery": "Comidas",
    "hotel": "Hotel",
    "cafe": "Café",
    "coffee_shop": "Café",
    "bar": "Bar",
    "dance_club": "Discoteca",
    "fashion_and_apparel_store": "Moda",
    "food_and_beverage_store": "Alimentos y bebidas",
    "pharmacy_and_drug_store": "Droguería",
    "vehicle_parts_store": "Repuestos",
    "auto_dealer": "Concesionario",
    "vehicle_dealer": "Concesionario",
    "hardware_home_and_garden_store": "Hogar y ferretería",
    "bank_or_credit_union": "Banco o cooperativa",
    "shopping_mall": "Centro comercial",
    "electronics_store": "Electrónica",
    "gym": "Gimnasio",
    "department_store": "Almacén",
    "gas_station": "Estación de servicio",
    "animal_and_pet_store": "Mascotas",
    "superstore": "Supermercado",
    "warehouse_club_store": "Mayorista",
    "sporting_goods_store": "Tienda deportiva",
    "books_music_and_video_store": "Libros y música",
    "flowers_and_gifts_store": "Flores y regalos",
    "movie_theater": "Cine",
    "convenience_store": "Tienda",
    "office_supply_store": "Papelería",
    "discount_store": "Almacén",
    "toys_and_games_store": "Juguetería",
    "arts_crafts_and_hobby_store": "Artesanías",
    "smoothie_juice_bar": "Juguería",
    "musical_instrument_and_pro_audio_store": "Música",
    "personal_care_and_beauty_store": "Cosmética",
    "brewery": "Cervecería",
    "automotive_service": "Servicio automotor",
    "amusement_park": "Parque de atracciones",
}
DETALLE = {
    "bakery": "Panadería",
    "pizza_restaurant": "Pizzería",
    "grocery_store": "Tienda de alimentos",
    "ice_cream_shop": "Heladería",
    "butcher_shop": "Carnicería",
    "hardware_store": "Ferretería",
    "jewelry_store": "Joyería",
    "eyewear_store": "Óptica",
    "furniture_store": "Muebles",
    "motorcycle_dealer": "Motocicletas",
    "liquor_store": "Licorera",
    "seafood_restaurant": "Restaurante de mariscos",
}
FUENTES = {
    "CDLA-Permissive-2.0": {
        "Overture",
        "meta",
        "Microsoft",
        "Uberall",
        "DAC",
        "PinMeTo",
        "OpenTravel",
    },
    "CC0-1.0": {"AllThePlaces"},
}


def norma(n):
    return " ".join(
        re.findall(
            "[a-z0-9]+",
            unicodedata.normalize("NFKD", n.lower()).encode("ascii", "ignore").decode(),
        )
    )


def compacto(n):
    return norma(n).replace(" ", "")


def limpiar(n):
    return " ".join(unicodedata.normalize("NFC", n or "").split())


def direccion(e):
    for d in e.get("addresses") or []:
        txt = limpiar(d.get("freeform"))
        m = re.match(
            r"^(?:calle|cal|cll?|carrera|cra?|kr?a?|krr?|crr?a?|diagonal|dg|transversal|tv|avenida|av|via)\.?\s*\d{1,3}[a-z]?(?:\s*(?:bis|sur|norte|oeste|este|de julio|b|a))?(?:\s*(?:#?\s*(?:no\.?|n°|nº|#|con))?\s*\d{1,3}[a-z]?(?:\s*[-– ]\s*\d{1,3}[a-z]?)?)?(?!\d)",
            txt,
            re.IGNORECASE,
        )
        if (
            m
            and len(re.findall(r"\d+", m[0])) > 1
            and not re.search(
                r"\d{5}|@|\b(apto|apartamento|casa|interior|torre)\b",
                txt,
                re.IGNORECASE,
            )
        ):
            return m[0].strip()
    return ""


def revisar(nombre):
    return (
        3 <= len(nombre) <= 74
        and not re.search(
            r"(?:@|[<>_/\\{}]|www\.|\.com|\.co\b|https?|\d{5}|\b(?:dr|dra|doctor|profe|lic|dra|dueño|propietario|abogado|ortodoncia|cel|celular|tel|whatsapp|instagram|facebook|online|domicilios)\b)",
            nombre,
            re.IGNORECASE,
        )
        and len(re.findall(r"\d", nombre)) <= 5
        and len(compacto(nombre)) >= 3
    )


def grupo(n):
    n = norma(n)
    for clave in [
        "mcdonald",
        "bancolombia",
        "bancobogota",
        "bancodebogota",
        "davivienda",
        "bancoavvillas",
        "bancopopular",
        "terpel",
        "texaco",
        "carulla",
        "juanvaldez",
        "olimpica",
        "supertiendaolimpica",
        "exito",
        "tiendasara",
        "tiendadara",
        "superinter",
        "dollarcity",
        "smartfit",
        "subway",
        "farmatodo",
        "drogaslarebaja",
        "laclinica",
        "heladospopsy",
        "popsy",
        "elcorral",
        "homecenter",
        "jumbo",
        "crepeswaffles",
        "crepesandwaffles",
        "dunkin",
        "littlecaesars",
        "kfc",
        "burgerking",
        "starbucks",
        "pizzahut",
        "dominos",
        "frisby",
        "drogueriascolsubsidio",
        "almacenesexito",
        "bancocajasocial",
        "supergiros",
        "totto",
        "lafam",
        "presto",
        "supermercadosara",
        "exitoexpress",
        "d1",
    ]:
        if clave in n.replace(" ", "") and (
            len(clave) >= 4 or re.search(r"\b" + clave + r"\b", n)
        ):
            return clave
    return ""


def tokens(n):
    return "".join(
        x
        for x in norma(n).split()
        if x
        not in {
            "barranquilla",
            "colombia",
            "restaurante",
            "la",
            "de",
            "el",
            "los",
            "las",
            "centro",
            "comercial",
            "cc",
            "c",
            "hotel",
            "bar",
            "tiendas",
            "tienda",
            "sucursal",
            "sede",
            "local",
            "almacenes",
            "almacen",
            "farmacia",
            "drogueria",
            "droguerias",
            "supermercados",
            "supermercado",
        }
    )


def firmas(n, b):
    return compacto(n), tokens(n), grupo(n) or grupo(b), compacto(b)


def coincide(a, b, d):
    if a[0] == b[0] or a[2] and a[2] == b[2] or a[3] and a[3] == b[3]:
        return True
    if a[1] and a[1] == b[1]:
        return True
    if d > 750**2:
        return False
    aa, bb = sorted((a[1], b[1]), key=len)
    if len(aa) < 4:
        return False
    if aa in bb and (len(aa) >= 6 or len(aa) * 2 >= len(bb)):
        return True
    return bool(
        d < 500**2
        and len(aa) >= 5
        and difflib.SequenceMatcher(None, aa, bb).ratio() >= 0.83
    )


def sha(ruta):
    return hashlib.sha256(ruta.read_bytes()).hexdigest()


def generar(base, datos, salida):
    c = collections.Counter()
    src = collections.Counter()
    grid = collections.defaultdict(list)
    radio = 1250
    for n, x, z, *_ in json.loads(gzip.decompress(base.read_bytes()))["sitios"]:
        if n:
            grid[x // radio, z // radio].append((x, z, firmas(n, ""), "OSM"))
    elegidos = []
    for e, x, z in leer(datos):
        c["total_distrito_en_juego"] += 1
        if not e["sources"] or any(
            k["dataset"] not in FUENTES.get(k["license"], {}) for k in e["sources"]
        ):
            c["otras_licencias"] += 1
            continue
        co = e["confidence"] or 0
        if co < 0.80 or e["operating_status"] not in (None, "open"):
            c["confianza_o_estado"] += 1
            continue
        cat = CATEGORIAS.get(e["basic_category"])
        if not cat:
            c["otras_categorias"] += 1
            continue
        cat = DETALLE.get((e.get("taxonomy") or {}).get("primary"), cat)
        n = limpiar((e["names"] or {}).get("primary"))
        b = limpiar(((e["brand"] or {}).get("names") or {}).get("primary"))
        a = direccion(e)
        if not revisar(n) or (not a and co < 0.9 and not b):
            c["nombre_o_direccion"] += 1
            continue
        elegidos.append(
            (co, e["id"], x, z, n, cat, a, b, e["sources"], e["operating_status"])
        )
    resultado = []
    firmas_validas = set(
        pathlib.Path(__file__).with_name("revision.sha256").read_text().splitlines()
    )
    resumen = {}
    vias = ejes(base.parent, resumen)
    separaciones = []
    for co, i, x, z, n, cat, a, b, fuentes, status in sorted(elegidos, reverse=True):
        gx, gz = x // radio, z // radio
        f = firmas(n, b)
        vec = [
            (xx, zz, ff, s)
            for j in range(gx - 1, gx + 2)
            for k in range(gz - 1, gz + 2)
            for xx, zz, ff, s in grid[j, k]
        ]
        dup = next(
            (
                s
                for xx, zz, ff, s in vec
                if (dist := (xx - x) ** 2 + (zz - z) ** 2) <= radio**2
                and coincide(f, ff, dist)
            ),
            None,
        )
        if dup:
            c["duplicados_" + dup] += 1
            continue
        grid[gx, gz].append((x, z, f, "Overture"))
        fila = [n, x, z, i, cat, a, round(co, 6)]
        if sello(fila) not in firmas_validas:
            c["sin_revision_favorable"] += 1
            continue
        da, db = distancia(vias, x, z, a)
        if da is None or db is None:
            c["sin_cruce_contrastable"] += 1
            continue
        if da > 120 or db > 240:
            c["alejados_de_vias"] += 1
            continue
        separaciones.append((da, db))
        resultado.append(fila)
        src.update(sorted({d["dataset"] for d in fuentes}))
        if status == "open":
            c["estado_abierto_explicito"] += 1
    assert len({r[3] for r in resultado}) == len(resultado) > 0
    assert all(
        revisar(r[0])
        and len(r) == 7
        and r[6] >= 0.80
        and not re.search("@|http|\\d{5}", r[5])
        for r in resultado
    )
    salida.mkdir(parents=True, exist_ok=True)
    destino = salida / "comercios.bin"
    destino.write_bytes(
        gzip.compress(
            json.dumps(resultado, separators=(",", ":"), ensure_ascii=False).encode(),
            mtime=0,
        )
    )
    c["seleccionados"] = len(resultado)
    c["con_direccion"] = sum(bool(r[5]) for r in resultado)
    c["confianza_090_o_superior"] = sum(r[6] >= 0.90 for r in resultado)
    diag = {
        "fuente": STAC,
        "conteos": c,
        "proveedores": src,
        "categorias": collections.Counter(r[4] for r in resultado),
        "sha256": {
            ruta.name: sha(ruta) for ruta in [base, datos / "distrito.geojson", destino]
        },
    }
    import statistics

    diag["sha256"].update(resumen)
    diag["medianas_distancia_m"] = [
        round(statistics.median(col), 2) for col in zip(*separaciones)
    ]
    (salida / "diagnostico_comercios.json").write_text(
        json.dumps(diag, ensure_ascii=False, indent=2) + "\n"
    )
    print(c, src)


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("base", type=pathlib.Path)
    p.add_argument("datos", type=pathlib.Path)
    p.add_argument("salida", type=pathlib.Path)
    a = p.parse_args()
    generar(a.base, a.datos, a.salida)
