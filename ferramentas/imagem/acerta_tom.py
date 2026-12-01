"""Coffee OS: devolve à foto editada o tom da foto aprovada (edição em cima de edição puxa a cor).

Uso: python acerta_tom.py aprovada.jpg editada.jpg saida.jpg
Iguala média e contraste de cada canal. Precisa de numpy e Pillow. Propriedade da Coffee Assessoria.
"""
import sys
import numpy as np
from PIL import Image
if len(sys.argv) != 4: sys.exit(__doc__)
ref = np.asarray(Image.open(sys.argv[1]).convert("RGB")).astype(float)
ed = np.asarray(Image.open(sys.argv[2]).convert("RGB")).astype(float)
out = (ed - ed.mean((0, 1))) / (ed.std((0, 1)) + 1e-6) * ref.std((0, 1)) + ref.mean((0, 1))
Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save(sys.argv[3], quality=95)
print(f"Tom acertado: {sys.argv[3]}")
