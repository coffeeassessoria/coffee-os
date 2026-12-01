"""Coffee OS: prévia leve (720 de largura) para mandar no celular de quem aprova, com a cor etiquetada.

Uso: python previa_720.py peca.mp4 [--audio opcao-1.mp3] [--saida previa.mp4]
Com --audio, troca só o som (útil para mandar 2 ou 3 opções de trilha sem renderizar de novo).
Propriedade da Coffee Assessoria.
"""
import argparse
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from comum import acha_ffmpeg, roda

ap = argparse.ArgumentParser(); ap.add_argument("video"); ap.add_argument("--audio"); ap.add_argument("--saida"); a = ap.parse_args()
saida = a.saida or str(Path(a.video).with_name(Path(a.video).stem + (f"-{Path(a.audio).stem}" if a.audio else "") + "-previa720.mp4"))
cmd = [acha_ffmpeg(), "-y", "-v", "error", "-i", a.video]
if a.audio: cmd += ["-i", a.audio, "-map", "0:v:0", "-map", "1:a:0", "-shortest"]
cmd += ["-vf", "scale=720:-2", "-c:v", "libx264", "-crf", "26", "-preset", "veryfast", "-pix_fmt", "yuv420p",
        "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", saida]
roda(cmd); print(saida)
