"""Coffee OS: lista o que precisa subir comparando a pasta local com o último envio (por SHA-256).

Uso: python manifesto.py pasta-do-site/            (mostra o que é novo e o que mudou)
     python manifesto.py pasta-do-site/ --gravar   (depois de publicar: grava .coffee-manifesto.json como o retrato do que está no ar)
     python manifesto.py pasta-do-site/ --zip envio.zip   (pacote só com o que muda, para o gerenciador de arquivos da Hostinger)
Nunca lista para apagar: arquivo que sumiu localmente aparece como aviso. Propriedade da Coffee Assessoria.
"""
import argparse, hashlib, json, zipfile
from pathlib import Path
IGNORA = {".git", "node_modules", ".coffee-manifesto.json", ".DS_Store", "_backup", "_rascunhos"}
ap = argparse.ArgumentParser(); ap.add_argument("pasta"); ap.add_argument("--gravar", action="store_true"); ap.add_argument("--zip")
a = ap.parse_args(); base = Path(a.pasta)
atual = {}
for f in sorted(base.rglob("*")):
    if f.is_file() and not (set(f.relative_to(base).parts) & IGNORA) and not f.name.startswith("_backup"):
        atual[f.relative_to(base).as_posix()] = hashlib.sha256(f.read_bytes()).hexdigest()
arq = base / ".coffee-manifesto.json"
antes = json.loads(arq.read_text(encoding="utf-8")) if arq.exists() else {}
novos = [p for p in atual if p not in antes]; mudou = [p for p in atual if p in antes and antes[p] != atual[p]]
sumiu = [p for p in antes if p not in atual]
nomes_ruins = [p for p in atual if not p.isascii() or " " in p]
ordem = sorted(novos + mudou, key=lambda p: (p.endswith(".htaccess"), not p.endswith((".sql", ".php")), p))
for p in novos: print("NOVO   ", p)
for p in mudou: print("MUDOU  ", p)
for p in sumiu: print("AVISO   sumiu daqui mas continua no ar (não será apagado):", p)
for p in nomes_ruins: print("AVISO   nome com acento ou espaço (pode não abrir no site):", p)
print(f"{len(ordem)} arquivo(s) para subir, nesta ordem (.htaccess por último)." if ordem else "Nada para subir.")
if a.zip and ordem:
    with zipfile.ZipFile(a.zip, "w", zipfile.ZIP_DEFLATED) as z:
        for p in ordem: z.write(base / p, p)
    print("Pacote:", a.zip)
if a.gravar:
    arq.write_text(json.dumps(atual, indent=1), encoding="utf-8"); print("Retrato do que está no ar gravado.")
