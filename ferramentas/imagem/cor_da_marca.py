"""Coffee OS: puxa o fundo colorido da foto para a cor EXATA da marca e corta na proporção da peça.

Uso: python cor_da_marca.py foto.jpg saida.png --cor "#FF6B1A" [--tolerancia 60] [--corte 1080x1440]
Só os pixels parecidos com a cor dominante da borda (o fundo) mudam; a pessoa fica intacta.
Precisa de numpy e Pillow. Propriedade da Coffee Assessoria.
"""
import argparse
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from comum import hex_rgb

ap = argparse.ArgumentParser(); ap.add_argument("foto"); ap.add_argument("saida"); ap.add_argument("--cor", required=True)
ap.add_argument("--tolerancia", type=float, default=60); ap.add_argument("--corte"); a = ap.parse_args()
import numpy as np
from PIL import Image
im = np.asarray(Image.open(a.foto).convert("RGB")).astype(float)
borda = np.concatenate([im[:8].reshape(-1, 3), im[:, :8].reshape(-1, 3), im[:, -8:].reshape(-1, 3)])
fundo = np.median(borda, 0)
dist = np.sqrt(((im - fundo) ** 2).sum(2))
peso = np.clip(1 - dist / a.tolerancia, 0, 1)[..., None]
alvo = np.array(hex_rgb(a.cor), float)
# mantém a luz (sombra e brilho) e troca o tom
lum = im.mean(2, keepdims=True) / max(fundo.mean(), 1)
novo = np.clip(alvo * lum, 0, 255)
out = Image.fromarray((im * (1 - peso) + novo * peso).astype(np.uint8))
if a.corte:
    W, H = map(int, a.corte.lower().split("x")); w, h = out.size
    if w / h > W / H: nw = int(h * W / H); out = out.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else: nh = int(w * H / W); out = out.crop((0, 0, w, nh))  # corta embaixo, preserva o rosto em cima
    out = out.resize((W, H), Image.LANCZOS)
out.save(a.saida); print(f"Fundo {tuple(int(x) for x in fundo)} -> {a.cor}. Saída: {a.saida} {out.size}")
