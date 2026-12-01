"""Coffee OS: acha trechos parados no vídeo (regra: nenhum corte parado).

Uso: python mede_movimento.py peca.mp4 [--limite 1.0] [--min 0.5]
Mede a diferença média de pixel entre quadros vizinhos (em escala 0-255, imagem reduzida).
Trecho abaixo do limite por mais de --min segundos é listado. Precisa de numpy.
Propriedade da Coffee Assessoria.
"""
import argparse, subprocess
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from comum import acha_ffmpeg, info_video

ap = argparse.ArgumentParser(); ap.add_argument("video"); ap.add_argument("--limite", type=float, default=1.0)
ap.add_argument("--min", type=float, default=0.5); a = ap.parse_args()
import numpy as np
fps = info_video(a.video)["fps"]; w, h = 96, 170
r = subprocess.run([acha_ffmpeg(), "-v", "error", "-i", a.video, "-vf", f"scale={w}:{h}", "-f", "rawvideo", "-pix_fmt", "gray", "-"], capture_output=True)
q = np.frombuffer(r.stdout, np.uint8).reshape(-1, h, w).astype(np.int16)
dif = np.abs(np.diff(q, axis=0)).mean((1, 2))
parado = dif < a.limite
trechos, ini = [], None
for i, p in enumerate(list(parado) + [False]):
    if p and ini is None: ini = i
    if not p and ini is not None:
        if (i - ini) / fps >= a.min: trechos.append((ini / fps, i / fps))
        ini = None
print(f"{len(q)} quadros, movimento médio {dif.mean():.2f}")
for x, y in trechos: print(f"  PARADO {x:6.2f}s a {y:6.2f}s ({y - x:.2f}s)")
if not trechos: print("Nenhum trecho parado acima do mínimo.")
