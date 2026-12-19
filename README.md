# Pepe Flock: Aprieto

Juego de cartas para una cita o una quedada. Cada carta te pone en un aprieto: tienes que elegir y explicar por qué.

**Jugar:** https://merinodpepe.github.io/KaNight/

- 306 cartas originales en castellano de España, en seis palos: Dilema, ¿Qué prefieres?, Situación loca, Confiesa, Sobre ti y Mini reto.
- Tres niveles de tensión: suave (I), medio (II) y fuerte (III).
- Pensado para una pantalla cuadrada (una tableta o una pantalla en la mesa). El escenario mide 800 × 800 y se escala a cualquier tamaño. En un móvil en vertical usa una maqueta fluida.
- **Modo libre:** carta al azar, giro al tocarla, deslizar para pasar, filtros por palo y nivel.
- **Modo cita:** turnos con nombres, contador de cartas y tiempo, escalera de nivel cada 8 cartas (los dos tienen que aceptar), pase gratis una vez y luego con castigo (la otra persona elige tu siguiente palo), y una carta de cierre.
- **Voto a ciegas** en los dilemas y en los ¿qué prefieres?: cada uno elige sin que el otro mire y se revela a la vez.
- **Imprimir:** `imprimir.html` saca 9 naipes de 63 × 88 mm por folio A4, con dorsos opcionales para doble cara. Se guarda como PDF desde el diálogo de impresión.
- **Sin conexión:** es una PWA; se puede instalar y funciona sin red.
- Modo claro y oscuro. Sin cookies, sin analítica y sin dependencias.

## Estructura

| Ruta | Qué es |
|---|---|
| `index.html`, `css/app.css`, `js/app.js` | El juego |
| `imprimir.html`, `css/imprimir.css`, `js/imprimir.js` | Cartas para recortar |
| `data/cards.json` | Las cartas (generado) |
| `tools/cartas_src.py` | Fuente de las cartas: se editan aquí |
| `tools/build_cards.py` | Genera `data/cards.json` y cuenta cartas por palo y nivel |
| `sw.js`, `manifest.webmanifest` | PWA |
| `assets/` | Logo de Pepe Flock (oveja PMD con un sargento en la casilla libre), iconos y fuentes |
| `RESEARCH.md` | Investigación de la fase 1 |

Para añadir o cambiar cartas, edita `tools/cartas_src.py`, ejecuta `python3 tools/build_cards.py` y sube `VERSION` en `sw.js`.

## Licencias

- Cartas (`data/cards.json`, `tools/cartas_src.py`): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es). Todas son originales; no hay texto copiado ni traducido de otros juegos ni webs.
- Código: MIT (`LICENSE`).
- Fuentes: Gloock y Familjen Grotesk, SIL Open Font License (`assets/fonts/OFL-*.txt`).
