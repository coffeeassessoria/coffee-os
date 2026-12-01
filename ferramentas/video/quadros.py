"""Coffee OS: tira quadros do vídeo para OLHAR e mede a margem do conteúdo até a borda.

Uso: python quadros.py final.mp4 pasta/ [--cada 2] [--fundo "#101010"]
     python quadros.py final.mp4 capa/ 0      (só o quadro 0, que vira a capa do Reel)
Margem abaixo de 7% está apertada; abaixo de 4% estourando. Precisa de Pillow e numpy.
Propriedade da Coffee Assessoria.
"""
import argparse
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from comum import acha_ffmpeg, roda, duracao, hex_rgb

ap = argparse.ArgumentParser(); ap.add_argument("video"); ap.add_argument("pasta"); ap.add_argument("tempos", nargs="*", type=float)
ap.add_argument("--cada", type=float, default=2.0); ap.add_argument("--fundo")
a = ap.parse_args()
out = Path(a.pasta); out.mkdir(parents=True, exist_ok=True)
tempos = a.tempos or [i * a.cada for i in range(int(duracao(a.video) / a.cada) + 1)]
import numpy as np
from PIL import Image
pior = 1.0
for t in tempos:
    dest = out / f"q_{t:07.2f}.png"
    roda([acha_ffmpeg(), "-y", "-v", "error", "-ss", f"{t:.3f}", "-i", a.video, "-frames:v", "1", str(dest)])
    if not dest.exists(): continue
    if a.fundo:
        im = np.asarray(Image.open(dest).convert("RGB")).astype(int)
        dif = np.abs(im - np.array(hex_rgb(a.fundo))).sum(2) > 40
        ys, xs = np.nonzero(dif)
        if len(xs):
            h, w = dif.shape
            m = min(xs.min() / w, (w - 1 - xs.max()) / w, ys.min() / h, (h - 1 - ys.max()) / h)
            pior = min(pior, m)
            aviso = "  ESTOURANDO" if m < 0.04 else ("  apertado" if m < 0.07 else "")
            print(f"{t:7.2f}s margem {m * 100:4.1f}%{aviso}")
print(f"{len(tempos)} quadros em {out}." + (f" Pior margem: {pior * 100:.1f}%." if a.fundo else " Agora olhe cada um."))
