"""Coffee OS: descobre o atraso entre duas gravações do mesmo momento pelo som (ex.: câmera e tela).

Uso: python sincroniza.py camera.mp4 tela.mp4 [--janela 120]
Resultado positivo: a tela começou depois da câmera (some esse valor ao tempo da câmera para achar a tela).
Precisa de numpy. Propriedade da Coffee Assessoria.
"""
import argparse
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from comum import audio_mono

ap = argparse.ArgumentParser(); ap.add_argument("a"); ap.add_argument("b"); ap.add_argument("--janela", type=float, default=120)
x = ap.parse_args()
import numpy as np
taxa = 4000
sa, _ = audio_mono(x.a, taxa); sb, _ = audio_mono(x.b, taxa)
n = int(x.janela * taxa); sa, sb = sa[:n], sb[:n]
def env(s): s = np.abs(s - s.mean()); return (s - s.mean()) / (s.std() + 1e-9)
ea, eb = env(sa), env(sb)
tam = 1 << (len(ea) + len(eb)).bit_length()
corr = np.fft.irfft(np.fft.rfft(ea, tam) * np.conj(np.fft.rfft(eb, tam)), tam)
corr = np.concatenate([corr[-(len(eb) - 1):], corr[:len(ea)]])
k = int(np.argmax(corr)) - (len(eb) - 1)
conf = corr.max() / (np.sort(corr)[-50:].mean() + 1e-9)
print(f"deslocamento: {k / taxa:.3f} s  (confiança {conf:.2f}; perto de 1,0 = duvidoso, confira ouvindo)")
