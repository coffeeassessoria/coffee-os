"""Coffee OS: funções comuns das ferramentas.

Propriedade da Coffee Assessoria. Ferramenta original do Coffee OS.
Roda em Windows, Mac e Linux com Python 3.9+.
"""
import contextlib
import json
import os
import shutil
import subprocess
import sys
import time
from pathlib import Path

PASTA_COFFEE = Path.home() / "Documents" / "coffee-os"


def erro(msg, codigo=1):
    print(f"[coffee] {msg}", file=sys.stderr)
    sys.exit(codigo)


def acha_ffmpeg(nome="ffmpeg"):
    """Procura ffmpeg ou ffprobe: variável COFFEE_FFMPEG, PATH, ou o que vem com o Remotion."""
    env = os.environ.get("COFFEE_FFMPEG")
    if env and nome == "ffmpeg" and Path(env).exists():
        return env
    achado = shutil.which(nome)
    if achado:
        return achado
    for base in [Path.cwd(), *Path.cwd().parents]:
        nm = base / "node_modules"
        if nm.is_dir():
            for p in nm.glob(f"@remotion/compositor-*/{nome}*"):
                if p.is_file():
                    return str(p)
    erro(f"Não achei o {nome}. Instale (Windows: winget install ffmpeg; Mac: brew install ffmpeg) e rode de novo.")


def roda(cmd, capturar=True):
    r = subprocess.run(cmd, capture_output=capturar, text=True, encoding="utf-8", errors="replace")
    if r.returncode != 0:
        erro(f"Falhou: {' '.join(map(str, cmd[:3]))}...\n{(r.stderr or '')[-1500:]}")
    return r


def duracao(arquivo):
    r = roda([acha_ffmpeg("ffprobe"), "-v", "error", "-show_entries", "format=duration",
              "-of", "default=nw=1:nk=1", str(arquivo)])
    return float(r.stdout.strip())


def info_video(arquivo):
    r = roda([acha_ffmpeg("ffprobe"), "-v", "error", "-select_streams", "v:0", "-show_entries",
              "stream=width,height,r_frame_rate", "-of", "json", str(arquivo)])
    s = json.loads(r.stdout)["streams"][0]
    n, d = s["r_frame_rate"].split("/")
    return {"largura": s["width"], "altura": s["height"], "fps": float(n) / float(d)}


def audio_mono(arquivo, taxa=16000):
    """Lê o áudio como lista de amostras float (mono). Usa numpy se houver."""
    r = subprocess.run([acha_ffmpeg(), "-v", "error", "-i", str(arquivo), "-ac", "1", "-ar", str(taxa),
                        "-f", "f32le", "-"], capture_output=True)
    if r.returncode != 0:
        erro(f"Não consegui ler o áudio de {arquivo}.")
    import numpy as np
    return np.frombuffer(r.stdout, dtype="<f4"), taxa


@contextlib.contextmanager
def trava(recurso="pesado", espera_max=3600):
    """Um trabalho pesado por vez (render, transcrição, geração). Regra 8 do Padrão de Qualidade."""
    pasta = PASTA_COFFEE / ".trabalho"
    pasta.mkdir(parents=True, exist_ok=True)
    arq = pasta / f".trava-{recurso}"
    inicio = time.time()
    avisou = False
    while True:
        try:
            fd = os.open(arq, os.O_CREAT | os.O_EXCL | os.O_WRONLY)
            os.write(fd, str(os.getpid()).encode())
            os.close(fd)
            break
        except FileExistsError:
            if time.time() - arq.stat().st_mtime > 6 * 3600:
                arq.unlink(missing_ok=True)  # trava esquecida
                continue
            if not avisou:
                print(f"[coffee] Esperando a vez ({recurso})...", file=sys.stderr)
                avisou = True
            if time.time() - inicio > espera_max:
                erro("Esperei demais pela vez. Confira se outro trabalho travou.")
            time.sleep(3)
    try:
        yield
    finally:
        arq.unlink(missing_ok=True)


def chave(nome="OPENAI_API_KEY"):
    """Acha a chave sem nunca imprimi-la: variável de ambiente ou ~/.coffee/chaves.env."""
    if os.environ.get(nome):
        return os.environ[nome]
    arq = Path.home() / ".coffee" / "chaves.env"
    if arq.exists():
        for linha in arq.read_text(encoding="utf-8").splitlines():
            if linha.strip().startswith(nome + "="):
                return linha.split("=", 1)[1].strip().strip('"')
    return None


def hex_rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
