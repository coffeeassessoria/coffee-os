#!/usr/bin/env python3
"""Coffee OS: baixa (ou atualiza) a biblioteca de efeitos sonoros e gera o catálogo.

Uso:
  python3 instalar_sfx.py                    # baixa os pacotes listados em sfx/manifesto.json
  python3 instalar_sfx.py --so-catalogar     # só refaz o catálogo da pasta local
  python3 instalar_sfx.py --origem PASTA     # cataloga uma pasta que o usuário já tem

Os arquivos ficam num Google Drive (ou outro link direto), em pacotes .zip. O manifesto
diz o link de cada pacote e a soma de verificação (sha256). Só usa a biblioteca padrão do
Python e nunca pede senha ou token.
"""
import argparse, hashlib, json, re, shutil, sys, tempfile, urllib.request, wave, zipfile
from datetime import datetime, timezone
from pathlib import Path

RAIZ_PLUGIN = Path(__file__).resolve().parent.parent
MANIFESTO = RAIZ_PLUGIN / "sfx" / "manifesto.json"
DESTINO_PADRAO = Path.home() / "Documents" / "coffee-os" / "sfx"
EXTENSOES = {".wav", ".mp3", ".ogg", ".m4a", ".aac", ".flac"}


def link_direto(pacote):
    url = pacote.get("url", "")
    achado = re.search(r"(?:/d/|id=)([A-Za-z0-9_-]{20,})", url) if url else None
    drive_id = pacote.get("drive_id") or (achado.group(1) if achado and "google" in url else None)
    if drive_id:
        return f"https://drive.usercontent.google.com/download?id={drive_id}&export=download&confirm=t"
    return url


def baixar_arquivo(url, alvo):
    pedido = urllib.request.Request(url, headers={"User-Agent": "coffee-os-instalador"})
    with urllib.request.urlopen(pedido, timeout=60) as resp, open(alvo, "wb") as saida:
        tipo = resp.headers.get("Content-Type", "")
        if "text/html" in tipo:
            raise RuntimeError("o link abriu uma página em vez do arquivo (confira se o compartilhamento está como 'qualquer pessoa com o link')")
        shutil.copyfileobj(resp, saida, length=1024 * 1024)


def sha256(caminho):
    h = hashlib.sha256()
    with open(caminho, "rb") as f:
        for bloco in iter(lambda: f.read(1024 * 1024), b""):
            h.update(bloco)
    return h.hexdigest()


def instalar_pacotes(destino):
    if not MANIFESTO.exists():
        sys.exit(f"SEM_MANIFESTO: não achei {MANIFESTO}.")
    manifesto = json.loads(MANIFESTO.read_text(encoding="utf-8"))
    pacotes = manifesto.get("pacotes", [])
    if not pacotes:
        sys.exit("SEM_PACOTES: o manifesto ainda não tem links de download.")
    destino.mkdir(parents=True, exist_ok=True)
    controle = destino / ".pacotes-instalados.json"
    instalados = json.loads(controle.read_text(encoding="utf-8")) if controle.exists() else {}
    falhas = []
    for p in pacotes:
        nome = p["nome"]
        if p.get("sha256") and instalados.get(nome) == p["sha256"]:
            print(f"OK: {nome} já instalado")
            continue
        with tempfile.TemporaryDirectory() as tmp:
            arquivo = Path(tmp) / f"{nome}.zip"
            try:
                print(f"Baixando {nome}...", flush=True)
                baixar_arquivo(link_direto(p), arquivo)
                soma = sha256(arquivo)
                if p.get("sha256") and soma != p["sha256"]:
                    raise RuntimeError("o arquivo baixado veio diferente do esperado (download incompleto?)")
                with zipfile.ZipFile(arquivo) as z:
                    for item in z.namelist():  # proteção contra caminhos fora da pasta
                        if item.startswith("/") or ".." in Path(item).parts:
                            raise RuntimeError(f"caminho inválido no zip: {item}")
                    z.extractall(destino / p.get("pasta", ""))
                instalados[nome] = p.get("sha256") or soma
                controle.write_text(json.dumps(instalados, indent=2), encoding="utf-8")
                print(f"OK: {nome} instalado")
            except Exception as erro:
                falhas.append(f"{nome}: {erro}")
                print(f"FALHA: {nome}: {erro}")
    return falhas


def duracao(caminho):
    if caminho.suffix.lower() != ".wav":
        return None
    try:
        with wave.open(str(caminho)) as w:
            return round(w.getnframes() / float(w.getframerate()), 3)
    except Exception:
        return None


def catalogar(raiz):
    itens = []
    for arq in sorted(raiz.rglob("*")):
        if arq.suffix.lower() not in EXTENSOES or arq.stat().st_size < 1024:
            continue
        rel = arq.relative_to(raiz)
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
        "raiz": str(raiz),
        "total": len(itens),
        "categorias": sorted({i["categoria"] for i in itens}),
        "efeitos": itens,
    }
    (raiz / "catalogo-sfx.json").write_text(json.dumps(catalogo, ensure_ascii=False, indent=2), encoding="utf-8")
    return catalogo


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(errors="replace")
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--destino", type=Path, default=DESTINO_PADRAO)
    p.add_argument("--origem", type=Path, help="pasta local que já tem os sons (não baixa nada)")
    p.add_argument("--so-catalogar", action="store_true")
    a = p.parse_args()
    falhas = []
    raiz = a.origem or a.destino
    if not (a.origem or a.so_catalogar):
        falhas = instalar_pacotes(a.destino)
    c = catalogar(raiz)
    print(f"OK: {c['total']} efeitos catalogados em {len(c['categorias'])} categorias: {', '.join(c['categorias'])}")
    print(f"OK: catálogo em {raiz / 'catalogo-sfx.json'}")
    if falhas:
        print("PACOTES_COM_FALHA:\n- " + "\n- ".join(falhas))
        sys.exit(2)


if __name__ == "__main__":
    main()
