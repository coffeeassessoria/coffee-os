"""Coffee OS: monta a entrega final juntando o vídeo renderizado com o áudio da mixagem (wav), sem renderizar de novo.

Uso: python finaliza.py render.mp4 mix.wav [--saida final.mp4] [--alvo -14]
- O áudio vem do wav (o AAC de alguns renders sai levemente atrasado).
- O vídeo é copiado sem recodificar; a cor é etiquetada em bt709.
- Mede o volume integrado (LUFS) e avisa se estiver longe do alvo das redes (-14).
Trocar a trilha depois = rodar de novo com outro wav. Propriedade da Coffee Assessoria.
"""
import argparse, json, re
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from comum import acha_ffmpeg, roda, duracao

ap = argparse.ArgumentParser(); ap.add_argument("video"); ap.add_argument("wav"); ap.add_argument("--saida")
ap.add_argument("--alvo", type=float, default=-14.0); a = ap.parse_args()
ff = acha_ffmpeg(); saida = a.saida or str(Path(a.video).with_name("final.mp4"))
dv, da = duracao(a.video), duracao(a.wav)
if abs(dv - da) > 0.1: print(f"[aviso] vídeo {dv:.2f}s e áudio {da:.2f}s têm durações diferentes.")
roda([ff, "-y", "-v", "error", "-i", a.video, "-i", a.wav, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy",
      "-c:a", "aac", "-b:a", "256k", "-shortest", "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709",
      "-movflags", "+faststart", saida])
r = roda([ff, "-v", "info", "-i", saida, "-af", "loudnorm=print_format=json", "-f", "null", "-"])
m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", r.stderr, re.S)
if m:
    i = float(json.loads(m.group(0))["input_i"])
    print(f"Volume integrado: {i:.1f} LUFS" + ("" if abs(i - a.alvo) <= 2 else f"  (alvo {a.alvo}: ajuste o ganho do mix)"))
print(f"Entrega: {saida}")
