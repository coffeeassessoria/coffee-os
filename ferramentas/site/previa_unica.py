"""Coffee OS: junta a página estática num HTML só (CSS, JS e imagens embutidos) para mandar no celular de quem aprova.

Uso: python previa_unica.py pasta-do-site/ previa.html [--pagina index.html]
Falha se sobrar placeholder [[...]] ou link interno para outra página. Propriedade da Coffee Assessoria.
"""
import argparse, base64, mimetypes, re, sys
from pathlib import Path
ap = argparse.ArgumentParser(); ap.add_argument("pasta"); ap.add_argument("saida"); ap.add_argument("--pagina", default="index.html")
a = ap.parse_args(); base = Path(a.pasta); html = (base / a.pagina).read_text(encoding="utf-8")
def local(u): return not re.match(r"^(https?:|//|data:|mailto:|tel:|#)", u)
def dado(u):
    p = base / u.split("?")[0]
    return f"data:{mimetypes.guess_type(p.name)[0] or 'application/octet-stream'};base64,{base64.b64encode(p.read_bytes()).decode()}" if p.exists() else u
html = re.sub(r'<link[^>]+href="([^"]+\.css)[^"]*"[^>]*>', lambda m: f"<style>{(base / m.group(1)).read_text(encoding='utf-8')}</style>" if local(m.group(1)) else m.group(0), html)
html = re.sub(r'<script([^>]*) src="([^"]+\.js)[^"]*"></script>', lambda m: f"<script{m.group(1)}>{(base / m.group(2)).read_text(encoding='utf-8')}</script>" if local(m.group(2)) else m.group(0), html)
html = re.sub(r'(src|poster)="([^"]+)"', lambda m: f'{m.group(1)}="{dado(m.group(2))}"' if local(m.group(2)) else m.group(0), html)
html = re.sub(r'url\((["\']?)([^)"\']+)\1\)', lambda m: f"url({dado(m.group(2))})" if local(m.group(2)) else m.group(0), html)
probs = re.findall(r"\[\[[^\]]+\]\]", html) + [h for h in re.findall(r'href="([^"]+)"', html) if local(h) and h.endswith(".html")]
Path(a.saida).write_text(html, encoding="utf-8")
if probs: print("FALTA TROCAR:", ", ".join(sorted(set(probs)))); sys.exit(1)
print(f"Prévia: {a.saida} ({Path(a.saida).stat().st_size // 1024} KB)")
