"""Genera cards.json a partir de cartas_src.py."""
import json, pathlib, collections, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cartas_src as s

CATS = [
  ("dilema", "Dilema", "DIL", s.DILEMA),
  ("prefieres", "¿Qué prefieres?", "QPR", s.QUE_PREFIERES),
  ("loca", "Situación loca", "LOC", s.SITUACION),
  ("confiesa", "Confiesa", "CON", s.CONFIESA),
  ("sobreti", "Sobre ti", "TI", s.SOBRE_TI),
  ("reto", "Mini reto", "RET", s.MINI_RETO),
]
out, seen = [], set()
for key, name, pre, rows in CATS:
    for i, (lvl, text, opts) in enumerate(rows, 1):
        assert lvl in (1, 2, 3), text
        assert text not in seen, "duplicada: " + text
        seen.add(text)
        c = {"id": f"{pre.lower()}-{i:03d}", "cat": key, "nivel": lvl, "texto": text}
        if opts: c["opciones"] = opts
        out.append(c)
root = pathlib.Path(__file__).resolve().parent.parent
(root / "data").mkdir(exist_ok=True)
(root / "data/cards.json").write_text(json.dumps({"version": 1, "licencia": "CC BY-NC-SA 4.0", "cartas": out}, ensure_ascii=False, indent=1))
cnt = collections.Counter((c["cat"], c["nivel"]) for c in out)
for key, *_ in CATS:
    print(key, sum(v for (k, l), v in cnt.items() if k == key), [cnt[(key, l)] for l in (1, 2, 3)])
print("TOTAL", len(out))
