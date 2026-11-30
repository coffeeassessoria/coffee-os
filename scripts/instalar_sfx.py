#!/usr/bin/env python3
"""Coffee OS: baixa (ou atualiza) a biblioteca de efeitos sonoros e gera o catálogo.

Uso:
  python3 instalar_sfx.py [--repo dono/repositorio] [--destino PASTA]

Só usa a biblioteca padrão do Python. Precisa do git instalado e com acesso ao
repositório (o login do GitHub fica no próprio git do computador; este script
nunca pede nem guarda senha ou token).
"""
import argparse, json, os, shutil, subprocess, sys, wave
from datetime import datetime, timezone
from pathlib import Path

REPO_PADRAO = "coffeeassessoria/coffee-sfx"
DESTINO_PADRAO = Path.home() / "Documents" / "coffee-os" / "sfx"
EXTENSOES = {".wav", ".mp3", ".ogg", ".m4a", ".aac", ".flac"}


def rodar(cmd, cwd=None):
    r = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, env={**os.environ, "GIT_TERMINAL_PROMPT": "0"})
    return r.returncode == 0, (r.stdout + r.stderr).strip()


def baixar(repo, destino):
    if not shutil.which("git"):
        sys.exit("FALTA_GIT: o git não está instalado neste computador.")
    url = f"https://github.com/{repo}.git"
    if (destino / ".git").exists():
        ok, saida = rodar(["git", "pull", "--ff-only"], cwd=destino)
        acao = "atualizada"
    else:
        destino.parent.mkdir(parents=True, exist_ok=True)
        ok, saida = rodar(["git", "clone", "--depth", "1", url, str(destino)])
        acao = "baixada"
    if not ok:
        sys.exit(f"FALHA_DOWNLOAD: não consegui acessar {url}.\n{saida[-600:]}")
    if shutil.which("git-lfs") or rodar(["git", "lfs", "version"])[0]:
        rodar(["git", "lfs", "pull"], cwd=destino)
    return acao


def duracao(caminho):
    if caminho.suffix.lower() != ".wav":
        return None
    try:
        with wave.open(str(caminho)) as w:
            return round(w.getnframes() / float(w.getframerate()), 3)
    except Exception:
        return None


def catalogar(destino):
    itens = []
    for arq in sorted(destino.rglob("*")):
        if ".git" in arq.parts or arq.suffix.lower() not in EXTENSOES:
            continue
        if arq.stat().st_size < 1024:  # ponteiro do Git LFS não baixado
            continue
        rel = arq.relative_to(destino)
        itens.append({
            "id": rel.with_suffix("").as_posix().lower().replace(" ", "-"),
            "arquivo": rel.as_posix(),
            "categoria": rel.parts[0] if len(rel.parts) > 1 else "geral",
            "grupo": rel.parts[1].strip("_ ") if len(rel.parts) > 2 else None,
            "duracao_s": duracao(arq),
            "bytes": arq.stat().st_size,
        })
    catalogo = {
        "gerado_em": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "raiz": str(destino),
        "total": len(itens),
        "categorias": sorted({i["categoria"] for i in itens}),
        "efeitos": itens,
    }
    (destino / "catalogo-sfx.json").write_text(json.dumps(catalogo, ensure_ascii=False, indent=2), encoding="utf-8")
    return catalogo


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--repo", default=os.environ.get("COFFEE_SFX_REPO", REPO_PADRAO))
    p.add_argument("--destino", type=Path, default=DESTINO_PADRAO)
    p.add_argument("--so-catalogar", action="store_true", help="não baixa, só refaz o catálogo")
    a = p.parse_args()
    acao = "mantida" if a.so_catalogar else baixar(a.repo, a.destino)
    c = catalogar(a.destino)
    print(f"OK: biblioteca {acao} em {a.destino}")
    print(f"OK: {c['total']} efeitos catalogados em {len(c['categorias'])} categorias: {', '.join(c['categorias'])}")
    print(f"OK: catálogo em {a.destino / 'catalogo-sfx.json'}")


if __name__ == "__main__":
    main()
