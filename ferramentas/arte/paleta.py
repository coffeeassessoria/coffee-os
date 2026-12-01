"""Coffee OS: mede a paleta que o cliente já usa (as cores mais frequentes de várias artes ou da logo).

Uso: python paleta.py arte1.png arte2.jpg logo.png [--cores 8]
Saída: hex e % de cada cor. Dê um papel a cada uma no guia (fundo, texto, destaque, apoio).
Precisa de numpy e Pillow. Propriedade da Coffee Assessoria.
"""
import argparse
import numpy as np
from PIL import Image
ap = argparse.ArgumentParser(); ap.add_argument("imagens", nargs="+"); ap.add_argument("--cores", type=int, default=8); a = ap.parse_args()
px = []
for f in a.imagens:
    im = Image.open(f).convert("RGBA"); im.thumbnail((300, 300))
    arr = np.asarray(im).reshape(-1, 4); px.append(arr[arr[:, 3] > 200, :3])
px = np.concatenate(px).astype(float)
rng = np.random.default_rng(7); c = px[rng.choice(len(px), a.cores, replace=False)]
for _ in range(25):
    d = ((px[:, None] - c[None]) ** 2).sum(2); lab = d.argmin(1)
    c = np.array([px[lab == k].mean(0) if (lab == k).any() else c[k] for k in range(a.cores)])
cont = np.bincount(lab, minlength=a.cores) / len(px)
for k in np.argsort(-cont):
    print(f"#{''.join(f'{int(v):02X}' for v in c[k])}  {cont[k] * 100:5.1f}%")
