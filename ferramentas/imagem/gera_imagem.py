"""Coffee OS: gera ou edita imagem com a chave do PRÓPRIO usuário (OpenAI ou Google Gemini). Pago na conta dele.
Nunca usa conta ou crédito da Coffee. Como conectar: ferramentas/imagem/CONECTAR.md

Sem --custo-ok, só mostra o pedido e onde conferir o preço. Com --custo-ok (depois do "sim" do usuário), gera.
Uso:
  python gera_imagem.py "prompt" saida.png [--tamanho 1024x1536] [--qualidade medium] [--modelo gpt-image-1]
  python gera_imagem.py --prompt-arquivo prompts/x.txt saida.png --ref ref1.jpg --ref ref2.jpg   (edição com referências)
  python gera_imagem.py "a solid matte pink ceramic brain" cerebro.png --objeto   (fundo transparente para recorte)
  --provedor gemini usa GEMINI_API_KEY (bom para foto fiel com referências); padrão openai usa OPENAI_API_KEY.
A chave vem da variável de ambiente ou de ~/.coffee/chaves.env e nunca é impressa.
Salva o prompt ao lado (saida.prompt.txt). Propriedade da Coffee Assessoria.
"""
import argparse, base64, json, mimetypes, uuid, urllib.request, urllib.error
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from comum import chave, erro, trava

ap = argparse.ArgumentParser()
ap.add_argument("prompt", nargs="?"); ap.add_argument("saida"); ap.add_argument("--prompt-arquivo")
ap.add_argument("--ref", action="append", default=[]); ap.add_argument("--tamanho", default="1024x1536")
ap.add_argument("--qualidade", default="medium", choices=["low", "medium", "high"]); ap.add_argument("--modelo")
ap.add_argument("--provedor", choices=["openai", "gemini"], default="openai")
ap.add_argument("--objeto", action="store_true"); ap.add_argument("--custo-ok", action="store_true")
a = ap.parse_args()
prompt = Path(a.prompt_arquivo).read_text(encoding="utf-8") if a.prompt_arquivo else a.prompt
if not prompt: erro("Falta o prompt.")
if a.objeto: prompt += " Isolated single object on a plain background, no text, no logos, no numbers."
for r in a.ref:
    if not Path(r).exists(): erro(f"Referência não está em disco: {r}")
a.modelo = a.modelo or ("gpt-image-1" if a.provedor == "openai" else "gemini-2.5-flash-image")
print(f"Pedido: {a.provedor} {a.modelo}, {a.tamanho}, qualidade {a.qualidade}, {len(a.ref)} referência(s), 1 imagem.")
if not a.custo_ok:
    site = "https://platform.openai.com/docs/pricing" if a.provedor == "openai" else "https://ai.google.dev/pricing"
    print(f"É PAGO na conta do usuário. Confira o preço de hoje em {site}, diga ao usuário e espere o 'sim'.")
    print("Depois rode de novo com --custo-ok."); sys.exit(2)
nome_chave = "OPENAI_API_KEY" if a.provedor == "openai" else "GEMINI_API_KEY"
k = chave(nome_chave)
if not k: erro(f"{nome_chave} não configurada. Mostre ao usuário o passo a passo de ferramentas/imagem/CONECTAR.md (a chave é DELE, nunca no chat).")
if a.provedor == "gemini":
    partes = [{"text": prompt + (f" Aspect ratio {a.tamanho}." if ":" in a.tamanho else "")}]
    for r in a.ref:
        partes.append({"inline_data": {"mime_type": mimetypes.guess_type(r)[0] or "image/jpeg", "data": base64.b64encode(Path(r).read_bytes()).decode()}})
    req = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{a.modelo}:generateContent",
                                 json.dumps({"contents": [{"parts": partes}]}).encode(), {"Content-Type": "application/json", "x-goog-api-key": k})
    with trava("geracao"):
        try:
            with urllib.request.urlopen(req, timeout=300) as r:
                dados = json.load(r)
        except urllib.error.HTTPError as e:
            erro(f"A API recusou ({e.code}). {e.read().decode(errors='replace')[:400]}")
    img = None
    for p in dados.get("candidates", [{}])[0].get("content", {}).get("parts", []):
        d = p.get("inlineData") or p.get("inline_data")
        if d: img = d["data"]
    if not img: erro("O Gemini não devolveu imagem. Ajuste o prompt e tente de novo (no máximo 3 tentativas).")
    Path(a.saida).write_bytes(base64.b64decode(img))
    Path(a.saida).with_suffix(".prompt.txt").write_text(prompt, encoding="utf-8")
    print(f"Imagem: {a.saida}. Agora revise (rosto, mãos uma a uma, nenhum texto ou marca)."); sys.exit(0)
campos = {"model": a.modelo, "prompt": prompt, "size": a.tamanho, "quality": a.qualidade, "n": "1"}
if a.objeto: campos["background"] = "transparent"
if a.ref:
    b = uuid.uuid4().hex; corpo = b""
    for c, v in campos.items():
        corpo += f"--{b}\r\nContent-Disposition: form-data; name=\"{c}\"\r\n\r\n{v}\r\n".encode()
    for r in a.ref:
        tipo = mimetypes.guess_type(r)[0] or "image/png"
        corpo += f"--{b}\r\nContent-Disposition: form-data; name=\"image[]\"; filename=\"{Path(r).name}\"\r\nContent-Type: {tipo}\r\n\r\n".encode()
        corpo += Path(r).read_bytes() + b"\r\n"
    corpo += f"--{b}--\r\n".encode()
    req = urllib.request.Request("https://api.openai.com/v1/images/edits", corpo, {"Content-Type": f"multipart/form-data; boundary={b}"})
else:
    campos["n"] = 1
    req = urllib.request.Request("https://api.openai.com/v1/images/generations", json.dumps(campos).encode(), {"Content-Type": "application/json"})
req.add_header("Authorization", f"Bearer {k}")
with trava("geracao"):
    try:
        with urllib.request.urlopen(req, timeout=300) as r:
            dados = json.load(r)
    except urllib.error.HTTPError as e:
        erro(f"A API recusou ({e.code}). {e.read().decode(errors='replace')[:400]}")
Path(a.saida).write_bytes(base64.b64decode(dados["data"][0]["b64_json"]))
Path(a.saida).with_suffix(".prompt.txt").write_text(prompt, encoding="utf-8")
print(f"Imagem: {a.saida}. Agora revise (rosto, mãos uma a uma, nenhum texto ou marca).")
