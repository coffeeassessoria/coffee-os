"""Coffee OS: transcreve a fala com Whisper local (grátis). Saída: <nome>.json (segmentos e palavras com tempo) e <nome>.srt.

Uso: python transcreve.py video.mp4 [--modelo small] [--idioma pt] [--dica "nomes e marcas"]
Precisa de: pip install faster-whisper   (ou openai-whisper)
Propriedade da Coffee Assessoria.
"""
import argparse, json
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from comum import erro, trava

def srt_tempo(t):
    h, r = divmod(t, 3600); m, s = divmod(r, 60)
    return f"{int(h):02}:{int(m):02}:{int(s):02},{int((s % 1) * 1000):03}"

ap = argparse.ArgumentParser()
ap.add_argument("arquivo"); ap.add_argument("--modelo", default="small")
ap.add_argument("--idioma", default="pt"); ap.add_argument("--dica", default="")
a = ap.parse_args()
saida = Path(a.arquivo).with_suffix("")
segs = []
with trava("pesado"):
    try:
        from faster_whisper import WhisperModel
        m = WhisperModel(a.modelo, compute_type="int8")
        it, _ = m.transcribe(a.arquivo, language=a.idioma, word_timestamps=True, initial_prompt=a.dica or None)
        for s in it:
            segs.append({"inicio": s.start, "fim": s.end, "texto": s.text.strip(),
                         "palavras": [{"p": w.word.strip(), "i": w.start, "f": w.end} for w in (s.words or [])]})
    except ImportError:
        try:
            import whisper
        except ImportError:
            erro("Instale o Whisper local: pip install faster-whisper")
        r = whisper.load_model(a.modelo).transcribe(a.arquivo, language=a.idioma, word_timestamps=True, initial_prompt=a.dica or None)
        for s in r["segments"]:
            segs.append({"inicio": s["start"], "fim": s["end"], "texto": s["text"].strip(),
                         "palavras": [{"p": w["word"].strip(), "i": w["start"], "f": w["end"]} for w in s.get("words", [])]})
Path(f"{saida}.json").write_text(json.dumps({"segmentos": segs}, ensure_ascii=False, indent=1), encoding="utf-8")
with open(f"{saida}.srt", "w", encoding="utf-8") as f:
    for n, s in enumerate(segs, 1):
        f.write(f"{n}\n{srt_tempo(s['inicio'])} --> {srt_tempo(s['fim'])}\n{s['texto']}\n\n")
print(f"{len(segs)} trechos. Saída: {saida}.json e {saida}.srt (rascunho: a legenda final usa o roteiro revisado).")
