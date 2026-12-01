"""Coffee OS: mede o contraste de cada texto contra o PIOR trecho do fundo atrás dele, no PNG final.

regioes.json: [{"nome": "titulo", "caixa": [x0, y0, x1, y1], "texto": "#0A0A0A", "minimo": 4.5}, ...]
Uso: python contraste.py arte.png regioes.json
Mínimo 4,5:1; entre 3 e 4,5 só para texto grande (anote "minimo": 3). Propriedade da Coffee Assessoria.
"""
import json
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from comum import hex_rgb
import numpy as np
from PIL import Image

def lum(c):
    c = np.asarray(c, float) / 255
    c = np.where(c <= 0.03928, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    return 0.2126 * c[..., 0] + 0.7152 * c[..., 1] + 0.0722 * c[..., 2]

if len(sys.argv) != 3: sys.exit(__doc__)
im = np.asarray(Image.open(sys.argv[1]).convert("RGB"))
falhou = 0
for r in json.loads(Path(sys.argv[2]).read_text(encoding="utf-8")):
    x0, y0, x1, y1 = r["caixa"]; zona = im[y0:y1, x0:x1].reshape(-1, 3)
    lt = lum(hex_rgb(r["texto"])); lz = lum(zona)
    # ignora os pixels do próprio texto (parecidos com a cor dele)
    cr = (np.maximum(lt, lz) + 0.05) / (np.minimum(lt, lz) + 0.05)
    fundo = cr[cr > 0.5 * cr.max()] if cr.max() > 1.2 else cr  # descarta o texto e a borda suavizada dele
    pior = float(np.percentile(fundo, 2))
    mn = r.get("minimo", 4.5); ok = pior >= mn; falhou += not ok
    print(f"{r['nome']:20} {pior:5.2f}:1  {'ok' if ok else 'FALHA (mínimo ' + str(mn) + ')'}")
sys.exit(1 if falhou else 0)
