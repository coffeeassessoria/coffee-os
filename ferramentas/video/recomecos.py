"""Coffee OS: ajuda a achar recomeços e respiros numa transcrição e monta a lista de trechos que ficam.

1) Folha de leitura numerada com sugestões:
   python recomecos.py camera.json --leitura folha.txt
2) Depois de LER A FOLHA INTEIRA e marcar os cortes em cortes.json
   ([{"de": "12.3", "ate": "15.0"}, {"de": "s14", "ate": "s15"}]  segundos ou s<segmento>),
   gere os trechos que ficam:
   python recomecos.py camera.json --manual cortes.json --trechos trechos.json [--respiro 1.2] [--pausa-fica 2]

O detector sugere; quem decide é a leitura. Fica sempre a ÚLTIMA tentativa.
Propriedade da Coffee Assessoria.
"""
import argparse, json, re
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from comum import erro

BASTIDOR = ["gravando", "vou parar", "pode cortar", "corta", "de novo", "vamos de novo", "recomeçar", "vamos lá"]

def norm(t): return re.sub(r"[^\wà-ú ]", "", t.lower()).split()

ap = argparse.ArgumentParser()
ap.add_argument("transcricao"); ap.add_argument("--leitura"); ap.add_argument("--manual")
ap.add_argument("--trechos", default="trechos.json"); ap.add_argument("--respiro", type=float, default=1.2)
ap.add_argument("--pausa-fica", type=float, default=0)
a = ap.parse_args()
segs = json.loads(Path(a.transcricao).read_text(encoding="utf-8"))["segmentos"]

def sugestoes(i, s):
    out = []
    t = s["texto"].lower()
    if any(b in t for b in BASTIDOR): out.append("fala de bastidor")
    if t.endswith(("...", "…")) or len(norm(t)) <= 2: out.append("frase não fecha")
    if i + 1 < len(segs):
        a1, a2 = norm(t)[:4], norm(segs[i + 1]["texto"])[:4]
        if len(a1) >= 2 and a1[:2] == a2[:2]: out.append(f"recomeço provável (s{i+1} começa igual)")
        pausa = segs[i + 1]["inicio"] - s["fim"]
        if pausa >= 4: out.append(f"pausa longa {pausa:.1f}s: decisão do usuário")
    return out

if a.leitura:
    with open(a.leitura, "w", encoding="utf-8") as f:
        f.write("FOLHA DE LEITURA: leia tudo. O detector acha menos da metade dos recomeços.\n\n")
        for i, s in enumerate(segs):
            marca = sugestoes(i, s)
            f.write(f"s{i} [{s['inicio']:.2f}-{s['fim']:.2f}] {s['texto']}\n")
            if marca: f.write(f"     >> {'; '.join(marca)}\n")
    print(f"Folha em {a.leitura}.")

if a.manual:
    def t(v, lado):
        v = str(v)
        if v.startswith("s"): return segs[int(v[1:])]["inicio" if lado == "de" else "fim"]
        return float(v)
    cortes = sorted((t(c["de"], "de"), t(c["ate"], "ate")) for c in json.loads(Path(a.manual).read_text(encoding="utf-8")))
    falas = []
    for s in segs:
        pal = s.get("palavras") or [{"i": s["inicio"], "f": s["fim"]}]
        for p in pal:
            if not any(c0 <= p["i"] and p["f"] <= c1 + 0.05 for c0, c1 in cortes):
                falas.append([p["i"], p["f"]])
    if not falas: erro("Nada ficou depois dos cortes.")
    trechos = [falas[0][:]]
    for i0, f0 in falas[1:]:
        gap = i0 - trechos[-1][1]
        if gap < a.respiro: trechos[-1][1] = f0
        elif a.pausa_fica and gap >= 4: trechos[-1][1] += a.pausa_fica; trechos.append([i0, f0])
        else: trechos.append([i0, f0])
    trechos = [{"de": round(max(0, x - 0.08), 3), "ate": round(y + 0.12, 3)} for x, y in trechos]
    Path(a.trechos).write_text(json.dumps(trechos, indent=1), encoding="utf-8")
    bruto = segs[-1]["fim"] - segs[0]["inicio"]; fica = sum(x["ate"] - x["de"] for x in trechos)
    print(f"{len(trechos)} trechos, {fica:.0f}s de {bruto:.0f}s ({100 - 100 * fica / bruto:.0f}% fora). Saída: {a.trechos}")
