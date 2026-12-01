"""Coffee OS: recorta pessoa ou objeto de fundo verde chapado (melhor recorte de cabelo), com sombra opcional.

Uso: python recorte_verde.py foto-verde.jpg pessoa.png [--sombra] [--cor-sombra "#000000"]
Tira o verde que vaza na borda (despill). Olhe o resultado a 200% e 400% sobre o fundo final.
Precisa de numpy e Pillow. Propriedade da Coffee Assessoria.
"""
import argparse
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from comum import hex_rgb

ap = argparse.ArgumentParser(); ap.add_argument("foto"); ap.add_argument("saida"); ap.add_argument("--sombra", action="store_true")
ap.add_argument("--cor-sombra", default="#000000"); a = ap.parse_args()
import numpy as np
from PIL import Image, ImageFilter
im = np.asarray(Image.open(a.foto).convert("RGB")).astype(float)
r, g, b = im[..., 0], im[..., 1], im[..., 2]
verdice = g - np.maximum(r, b)
ref = np.percentile(verdice, 99)
alfa = np.clip(1 - verdice / max(ref, 1), 0, 1)
alfa = np.clip((alfa - 0.08) / 0.84, 0, 1)
g2 = np.minimum(g, np.maximum(r, b))  # despill
rgb = np.stack([r, g2, b], -1)
out = Image.fromarray(np.dstack([rgb, alfa * 255]).astype(np.uint8), "RGBA")
if a.sombra:
    w, h = out.size; esc = h / 1500
    sombra = Image.new("RGBA", out.size, hex_rgb(a.cor_sombra) + (0,))
    m = out.getchannel("A").point(lambda v: int(v * 0.55)).filter(ImageFilter.GaussianBlur(24 * esc))
    sombra.putalpha(m)
    pad = int(60 * esc); tela = Image.new("RGBA", (w + pad, h + pad), (0, 0, 0, 0))
    tela.alpha_composite(sombra, (int(22 * esc), int(30 * esc))); tela.alpha_composite(out, (0, 0)); out = tela
out.save(a.saida); print(f"Recorte: {a.saida}")
