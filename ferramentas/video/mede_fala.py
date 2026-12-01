"""Coffee OS: mede o volume da fala e das pausas. Diz se o vídeo já tem música e compara com a última peça aprovada.

Uso: python mede_fala.py video.mp4 [--comparar aprovado.mp4]
Pausas bem baixas (-35 a -46 dB) = sem música, pode pôr trilha. Pausas altas = já tem música: pergunte antes.
Precisa de numpy. Propriedade da Coffee Assessoria.
"""
import argparse
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from comum import audio_mono

def mede(arq):
    import numpy as np
    s, taxa = audio_mono(arq, 16000)
    j = int(0.05 * taxa); n = len(s) // j
    rms = np.sqrt((s[: n * j].reshape(n, j) ** 2).mean(1) + 1e-12)
    db = 20 * np.log10(rms)
    corpo = np.percentile(db, 90); pausa = np.percentile(db, 15)
    return corpo, pausa

ap = argparse.ArgumentParser(); ap.add_argument("video"); ap.add_argument("--comparar"); a = ap.parse_args()
c, p = mede(a.video)
print(f"fala (corpo): {c:.1f} dB   pausas: {p:.1f} dB")
print("pausas baixas: sem música de fundo." if p < -35 else "pausas altas: provavelmente já tem música. Ouça e pergunte antes de pôr trilha.")
if a.comparar:
    c2, _ = mede(a.comparar)
    d = c - c2
    print(f"aprovada: {c2:.1f} dB  diferença: {d:+.1f} dB" + ("  (vai soar mais baixo no feed; proponha subir com limitador)" if d < -3 else ""))
