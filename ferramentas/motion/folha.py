"""Coffee OS: folha de conferência para quem aprova: quadros do MP4 final, rotulados com o tempo, numa imagem só.

Uso: python folha.py peca.mp4 folha.jpg [--cada 1.5] [--colunas 6]
Propriedade da Coffee Assessoria. Precisa de Pillow.
"""
import argparse, tempfile
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from comum import acha_ffmpeg, roda, duracao

ap = argparse.ArgumentParser(); ap.add_argument("video"); ap.add_argument("saida")
ap.add_argument("--cada", type=float, default=1.5); ap.add_argument("--colunas", type=int, default=6); a = ap.parse_args()
from PIL import Image, ImageDraw
d = duracao(a.video); tempos = [i * a.cada for i in range(int(d / a.cada) + 1)]
tmp = Path(tempfile.mkdtemp()); ims = []
for t in tempos:
    p = tmp / f"{t:.2f}.png"
    roda([acha_ffmpeg(), "-y", "-v", "error", "-ss", f"{t:.3f}", "-i", a.video, "-frames:v", "1", "-vf", "scale=270:-2", str(p)])
    if p.exists(): ims.append((t, Image.open(p).convert("RGB")))
w, h = ims[0][1].size; cols = a.colunas; linhas = -(-len(ims) // cols)
folha = Image.new("RGB", (cols * (w + 8) + 8, linhas * (h + 30) + 8), "#0A0A0A")
dr = ImageDraw.Draw(folha)
for n, (t, im) in enumerate(ims):
    x, y = 8 + (n % cols) * (w + 8), 8 + (n // cols) * (h + 30)
    folha.paste(im, (x, y)); dr.text((x + 4, y + h + 6), f"{t:.1f}s", fill="#FF6B1A")
folha.save(a.saida, quality=88)
print(f"{len(ims)} quadros em {a.saida}.")
