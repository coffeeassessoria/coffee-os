"""Coffee OS: relatório de anúncios a partir da exportação CSV do Gerenciador do Meta ou do Google Ads.

Uso: python relatorio_ads.py export.csv [--plataforma meta|google] [--saida relatorio.md] [--cpl-alvo 25]
Lê colunas em português ou inglês. Regras de alerta (as mesmas da skill relatorio-ads):
  custo por resultado 30% acima da média; CTR abaixo de 1% (Meta) ou 3% (Google pesquisa); frequência acima de 3;
  gasto acima de 2x o CPL alvo sem resultado.
Nunca inventa número: coluna que não existe no arquivo aparece como "sem dado". Propriedade da Coffee Assessoria.
"""
import argparse, csv, io, re, unicodedata
from pathlib import Path

COLS = {
    "nome": ["nome da campanha", "campanha", "campaign name", "campaign", "nome do anuncio", "anuncio", "ad name", "nome do conjunto de anuncios"],
    "gasto": ["valor usado (brl)", "valor usado", "valor gasto", "amount spent (brl)", "amount spent", "custo", "cost", "gasto"],
    "impressoes": ["impressoes", "impressions", "impr."],
    "cliques": ["cliques no link", "link clicks", "cliques", "clicks"],
    "resultados": ["resultados", "results", "conversoes", "conversions", "conv."],
    "alcance": ["alcance", "reach"],
    "frequencia": ["frequencia", "frequency"],
}

def limpa(t): return unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode().strip().lower()

def num(v):
    v = (v or "").strip().replace("R$", "").replace("%", "").strip()
    if not v or v in {"--", "-"}: return None
    if re.search(r",\d{1,2}$", v): v = v.replace(".", "").replace(",", ".")
    else: v = v.replace(",", "")
    try: return float(v)
    except ValueError: return None

ap = argparse.ArgumentParser(); ap.add_argument("csv"); ap.add_argument("--plataforma", choices=["meta", "google"])
ap.add_argument("--saida"); ap.add_argument("--cpl-alvo", type=float); a = ap.parse_args()
texto = Path(a.csv).read_text(encoding="utf-8-sig", errors="replace")
linhas = texto.splitlines()
# o Google Ads exporta 2 linhas de título antes do cabeçalho
ini = next((i for i, l in enumerate(linhas[:6]) if l.count(",") + l.count(";") + l.count("\t") >= 3), 0)
amostra = linhas[ini]; sep = max([",", ";", "\t"], key=amostra.count)
rd = csv.DictReader(io.StringIO("\n".join(linhas[ini:])), delimiter=sep)
mapa = {}
for chave, nomes in COLS.items():
    for c in rd.fieldnames:
        if limpa(c) in nomes or any(limpa(c).startswith(n) for n in nomes):
            mapa[chave] = c; break
plat = a.plataforma or ("google" if "impr." in [limpa(c) for c in rd.fieldnames] or "cost" in [limpa(c) for c in rd.fieldnames] else "meta")
if "nome" not in mapa or "gasto" not in mapa:
    raise SystemExit(f"Não achei as colunas de nome e gasto. Colunas do arquivo: {rd.fieldnames}")
itens = []
for r in rd:
    nome = (r.get(mapa["nome"]) or "").strip()
    if not nome or limpa(nome).startswith(("total", "resultados de")): continue
    d = {k: num(r.get(c)) for k, c in mapa.items() if k != "nome"}; d["nome"] = nome
    if d.get("gasto") is None: continue
    if d.get("impressoes") and d.get("cliques") is not None: d["ctr"] = 100 * d["cliques"] / d["impressoes"]
    if d.get("resultados"): d["cpr"] = d["gasto"] / d["resultados"]
    itens.append(d)
gasto = sum(i["gasto"] for i in itens); res = sum(i.get("resultados") or 0 for i in itens)
media = gasto / res if res else None
lim_ctr = 1.0 if plat == "meta" else 3.0
for i in itens:
    al = []
    if media and i.get("cpr") and i["cpr"] > 1.3 * media: al.append(f"custo por resultado {100 * (i['cpr'] / media - 1):.0f}% acima da média")
    if i.get("ctr") is not None and i["ctr"] < lim_ctr: al.append(f"CTR {i['ctr']:.2f}% (abaixo de {lim_ctr:.0f}%)")
    if i.get("frequencia") and i["frequencia"] > 3: al.append(f"frequência {i['frequencia']:.1f} (público cansando)")
    if a.cpl_alvo and not i.get("resultados") and i["gasto"] > 2 * a.cpl_alvo: al.append(f"gastou R$ {i['gasto']:.2f} sem resultado (mais de 2x o alvo)")
    i["alertas"] = [x.replace(".", ",") for x in al]
f = lambda v, p="": "sem dado" if v is None else f"{p}{v:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")
out = [f"# Relatório de anúncios ({plat.title()})", "", f"Arquivo: `{Path(a.csv).name}`", "",
       f"- Gasto total: {f(gasto, 'R$ ')}", f"- Resultados: {f(res) if res else 'sem dado'}", f"- Custo médio por resultado: {f(media, 'R$ ')}", "",
       "| Nome | Gasto | Resultados | Custo/resultado | CTR | Frequência | Alertas |", "|---|---|---|---|---|---|---|"]
for i in sorted(itens, key=lambda x: -x["gasto"]):
    out.append(f"| {i['nome']} | {f(i['gasto'], 'R$ ')} | {f(i.get('resultados'))} | {f(i.get('cpr'), 'R$ ')} | "
               f"{f(i.get('ctr')) + '%' if i.get('ctr') is not None else 'sem dado'} | {f(i.get('frequencia'))} | {'; '.join(i['alertas']) or 'ok'} |")
melhor = min((i for i in itens if i.get("cpr")), key=lambda x: x["cpr"], default=None)
out += ["", "## Leitura rápida"]
if melhor: out.append(f"- Melhor custo por resultado: **{melhor['nome']}** ({f(melhor['cpr'], 'R$ ')}).")
n = sum(1 for i in itens if i["alertas"]); out.append(f"- {n} item(ns) com alerta. Decisões de pausar ou escalar são do usuário (escalar no máximo 20% por vez).")
md = "\n".join(out); saida = a.saida or str(Path(a.csv).with_suffix(".relatorio.md"))
Path(saida).write_text(md, encoding="utf-8"); print(md); print(f"\nSalvo em {saida}")
