"""Coffee OS: confere se o pico de cada efeito sonoro cai no quadro certo.

cues.json: [{"arquivo": "CFTUNE_HIT_03.wav", "em": 2.40, "evento": "logo entra"}, ...]
  "em" = segundo em que o efeito deve BATER (o pico), não o início do arquivo.
Uso: python pico_quadro.py cues.json [--fps 30] [--sfx ~/Documents/coffee-os/sfx]
Diz onde o arquivo tem que começar para o pico cair no quadro, e avisa pico na 2ª metade do quadro.
Precisa de numpy. Propriedade da Coffee Assessoria.
"""
import argparse, json
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from comum import audio_mono, PASTA_COFFEE

ap = argparse.ArgumentParser(); ap.add_argument("cues"); ap.add_argument("--fps", type=float, default=30)
ap.add_argument("--sfx", default=str(PASTA_COFFEE / "sfx")); a = ap.parse_args()
import numpy as np
cues = json.loads(Path(a.cues).read_text(encoding="utf-8"))
base = Path(a.sfx).expanduser()
for c in cues:
    arq = Path(c["arquivo"])
    if not arq.exists():
        achados = list(base.rglob(arq.name)); arq = achados[0] if achados else arq
    s, taxa = audio_mono(arq, 48000)
    pico = int(np.argmax(np.abs(s))) / taxa
    inicio = c["em"] - pico
    quadro = c["em"] * a.fps
    frac = quadro - int(quadro)
    c["pico_no_arquivo"] = round(pico, 4); c["comeca_em"] = round(inicio, 4)
    aviso = "  pico na 2ª metade do quadro: adiante ~1/2 quadro" if frac > 0.5 else ""
    if inicio < 0: aviso += "  começa antes do zero: mova o evento ou corte o começo do arquivo"
    print(f"{c.get('evento', arq.name):24} pico em {pico:.3f}s do arquivo -> começa em {inicio:7.3f}s (quadro {quadro:.1f}){aviso}")
Path(a.cues).with_name(Path(a.cues).stem + "-alinhado.json").write_text(json.dumps(cues, ensure_ascii=False, indent=1), encoding="utf-8")
print("Salvo com 'comeca_em' em", Path(a.cues).stem + "-alinhado.json")
