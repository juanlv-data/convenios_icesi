#!/usr/bin/env python3
"""Convierte el CSV de convenios (40 columnas, por posición, con encabezado) en datos/base.json.

Uso: python3 herramientas/convertir_csv.py Convenios.csv
"""
import csv, io, json, sys, unicodedata
from pathlib import Path

N_COL = 40
TEXTOS = (2, 3, 4, 5, 19, 39)   # columnas (base 0) que van al diccionario de textos
MARCAS = range(22, 39)          # áreas de usuarios y disciplinas


def marca(v, fila, col):
    s = unicodedata.normalize("NFD", v.strip().lower()).encode("ascii", "ignore").decode()
    if s in ("x", "1", "si"):
        return "1"
    if s in ("", "0", "no", "2"):
        return "0"
    if s in ("n/a", "na"):
        return "n"
    if s == "pdt confirmar":
        return "?"
    print(f"Aviso: fila {fila}, columna {col}: «{v}» se toma como no marcado", file=sys.stderr)
    return "0"


def ciudad(v, pais):
    """«Todas» o N/A en la ciudad indican alcance nacional en el país del registro."""
    s = v.strip().lower()
    if s == "todas" or (s == "n/a" and pais.strip().lower() not in ("", "n/a")):
        return "Nacional"
    return v


def convertir(filas):
    textos, indice, salida = [], {}, []

    def t(v):
        if v not in indice:
            indice[v] = len(textos)
            textos.append(v)
        return indice[v]

    for n, c in enumerate(filas, start=2):
        if not any(x.strip() for x in c):
            continue
        if any(x.strip() for x in c[N_COL:]):
            sys.exit(f"Fila {n}: hay datos después de la columna {N_COL}")
        c = (c + [""] * N_COL)[:N_COL]
        if any("|" in x for x in c[6:17]):
            sys.exit(f"Fila {n}: el carácter | no se admite en las columnas 7 a 17")
        salida.append([c[0], c[1], t(c[2]), t(c[3]), t(ciudad(c[4], c[3])), t(c[5]), "|".join(c[6:17]),
                       c[17], c[18], t(c[19]), c[20], c[21],
                       "".join(marca(c[i], n, i + 1) for i in MARCAS), t(c[39])])
    return {"t": textos, "r": salida}


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    crudo = Path(sys.argv[1]).read_bytes()
    try:
        texto = crudo.decode("utf-8-sig")
    except UnicodeDecodeError:
        texto = crudo.decode("cp1252")
    encabezado = texto.split("\n", 1)[0]
    sep = max(";,\t", key=encabezado.count)
    filas = list(csv.reader(io.StringIO(texto, newline=""), delimiter=sep))
    if len(filas) < 2 or len(filas[0]) < N_COL:
        sys.exit(f"Se esperaba un encabezado de {N_COL} columnas y al menos una fila")
    base = convertir(filas[1:])
    destino = Path(__file__).resolve().parent.parent / "datos" / "base.json"
    destino.write_text(json.dumps(base, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"{len(base['r'])} filas escritas en {destino}")


if __name__ == "__main__":
    main()
