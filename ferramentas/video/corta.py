"""Coffee OS: corta os trechos que ficam em arquivos curtos que começam em 0 (leves para o editor).
Câmera e tela cortadas no MESMO intervalo, o que mantém a sincronia.

Uso: python corta.py camera.mp4 trechos.json saida/ [--tela tela.mp4 --desloc 1.234]
Saída: MP4 H.264, 30 fps constantes, AAC. Propriedade da Coffee Assessoria.
"""
import argparse, json
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from comum import acha_ffmpeg, roda, trava

ap = argparse.ArgumentParser(); ap.add_argument("video"); ap.add_argument("trechos"); ap.add_argument("saida")
ap.add_argument("--tela"); ap.add_argument("--desloc", type=float, default=0.0)
a = ap.parse_args()
out = Path(a.saida); out.mkdir(parents=True, exist_ok=True)
tr = json.loads(Path(a.trechos).read_text(encoding="utf-8"))
ff = acha_ffmpeg()
def corta(src, ini, dur, dest):
    roda([ff, "-y", "-v", "error", "-ss", f"{ini:.3f}", "-i", src, "-t", f"{dur:.3f}", "-r", "30",
          "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", str(dest)])
with trava("pesado"):
    for n, t in enumerate(tr, 1):
        dur = t["ate"] - t["de"]
        corta(a.video, t["de"], dur, out / f"{n:03}-camera.mp4")
        if a.tela:
            corta(a.tela, max(0, t["de"] - a.desloc), dur, out / f"{n:03}-tela.mp4")
print(f"{len(tr)} trechos em {out}.")
