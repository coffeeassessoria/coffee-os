"""Coffee OS: versão leve para postar ou mandar no celular, sem perda visível.

Uso: python reduz.py final.mp4 [--largura 1080] [--ate-mb 9.5]
Sem --ate-mb: CRF 23 (17 s ficam em torno de 5 MB). Com --ate-mb: 2 passes no tamanho máximo.
Propriedade da Coffee Assessoria.
"""
import argparse, os, tempfile
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from comum import acha_ffmpeg, roda, duracao, trava

ap = argparse.ArgumentParser(); ap.add_argument("video"); ap.add_argument("--largura", type=int, default=1080)
ap.add_argument("--ate-mb", type=float); ap.add_argument("--saida")
a = ap.parse_args()
ff = acha_ffmpeg(); saida = a.saida or str(Path(a.video).with_name(Path(a.video).stem + "-reduzido.mp4"))
esc = f"scale='min({a.largura},iw)':-2"
with trava("pesado"):
    if not a.ate_mb:
        roda([ff, "-y", "-v", "error", "-i", a.video, "-vf", esc, "-c:v", "libx264", "-crf", "23", "-preset", "slow",
              "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", saida])
    else:
        dur = duracao(a.video)
        kbps = int(a.ate_mb * 8 * 1024 * 0.95 / dur) - 128
        if kbps < 600: esc = "scale='min(720,iw)':-2"
        log = os.path.join(tempfile.gettempdir(), "coffee-2pass")
        base = [ff, "-y", "-v", "error", "-i", a.video, "-vf", esc, "-c:v", "libx264", "-b:v", f"{kbps}k", "-preset", "slow",
                "-pix_fmt", "yuv420p", "-passlogfile", log]
        roda(base + ["-pass", "1", "-an", "-f", "mp4", os.devnull])
        roda(base + ["-pass", "2", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", saida])
print(f"{saida}: {os.path.getsize(saida) / 1048576:.1f} MB")
