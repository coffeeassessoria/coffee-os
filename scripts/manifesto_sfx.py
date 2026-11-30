#!/usr/bin/env python3
"""Ferramenta do mantenedor: gera as entradas do sfx/manifesto.json a partir de uma pasta de .zip.

Uso: python manifesto_sfx.py PASTA_DOS_ZIPS
Imprime o JSON com nome e sha256 de cada zip. Depois cole o link do Drive de cada um no campo "url".
"""
import hashlib, json, sys
from pathlib import Path

pasta = Path(sys.argv[1])
saida = []
for z in sorted(pasta.glob("*.zip")):
    h = hashlib.sha256()
    with open(z, "rb") as f:
        for bloco in iter(lambda: f.read(1024 * 1024), b""):
            h.update(bloco)
    saida.append({"nome": z.stem, "url": "COLE_AQUI_O_LINK_DO_DRIVE", "sha256": h.hexdigest(), "mb": round(z.stat().st_size / 1e6, 1)})
print(json.dumps({"pacotes": saida}, ensure_ascii=False, indent=2))
