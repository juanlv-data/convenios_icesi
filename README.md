# Visualizador de convenios · Universidad Icesi

## Estructura

- `index.html`: estructura de la página.
- `assets/`: estilos (`estilos.css`), lógica (`app.js`), logo, mapas (`geo/`) y librerías (`vendor/`: d3 y topojson-client).
- `datos/base.json`: base de convenios.
- `herramientas/convertir_csv.py`: genera `datos/base.json` a partir del CSV.

## Actualizar los datos

    python3 herramientas/convertir_csv.py Convenios.csv

El CSV debe tener encabezado y 40 columnas en el orden de la base original (se leen por posición).

## Ver en local

La página carga los datos por HTTP, así que no funciona al abrir el archivo directamente:

    python3 -m http.server 8000

Luego abrir <http://localhost:8000>.

## Publicación

GitHub Pages publica la rama `main`. El repositorio es público: los datos, incluidos los comentarios, son visibles para cualquiera.
