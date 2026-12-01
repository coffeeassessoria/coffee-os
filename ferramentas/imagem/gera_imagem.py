"""Coffee OS: gera ou edita imagem pela API da OpenAI (PAGO, na conta do usuário).

Sem --custo-ok, só mostra o pedido e onde conferir o preço. Com --custo-ok (depois do "sim" do usuário), gera.
Uso:
  python gera_imagem.py "prompt" saida.png [--tamanho 1024x1536] [--qualidade medium] [--modelo gpt-image-1]
  python gera_imagem.py --prompt-arquivo prompts/x.txt saida.png --ref ref1.jpg --ref ref2.jpg   (edição com referências)
  python gera_imagem.py "a solid matte pink ceramic brain" cerebro.png --objeto   (fundo transparente para recorte)
A chave vem de OPENAI_API_KEY ou ~/.coffee/chaves.env e nunca é impressa.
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
ap.add_argument("--qualidade", default="medium", choices=["low", "medium", "high"]); ap.add_argument("--modelo", default="gpt-image-1")
ap.add_argument("--objeto", action="store_true"); ap.add_argument("--custo-ok", action="store_true")
a = ap.parse_args()
prompt = Path(a.prompt_arquivo).read_text(encoding="utf-8") if a.prompt_arquivo else a.prompt
if not prompt: erro("Falta o prompt.")
if a.objeto: prompt += " Isolated single object on a plain background, no text, no logos, no numbers."
for r in a.ref:
    if not Path(r).exists(): erro(f"Referência não está em disco: {r}")
print(f"Pedido: {a.modelo}, {a.tamanho}, qualidade {a.qualidade}, {len(a.ref)} referência(s), 1 imagem.")
if not a.custo_ok:
    print("É PAGO. Confira o preço de hoje em https://platform.openai.com/docs/pricing, diga ao usuário e espere o 'sim'.")
    print("Depois rode de novo com --custo-ok."); sys.exit(2)
k = chave("OPENAI_API_KEY")
if not k: erro("Chave não configurada. Rode confere_chave.py para ver como o usuário configura (nunca no chat).")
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
