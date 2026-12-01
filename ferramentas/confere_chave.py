"""Coffee OS: diz ONDE a chave está configurada, nunca a chave.

Uso: python confere_chave.py [NOME]   (padrão OPENAI_API_KEY)
Propriedade da Coffee Assessoria.
"""
import os, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from comum import chave

nome = sys.argv[1] if len(sys.argv) > 1 else "OPENAI_API_KEY"
if os.environ.get(nome):
    print(f"{nome}: configurada na variável de ambiente.")
elif chave(nome):
    print(f"{nome}: configurada em {Path.home() / '.coffee' / 'chaves.env'}.")
else:
    print(f"{nome}: não encontrada. Configure você mesmo (nunca cole a chave no chat):")
    print(f"  crie o arquivo {Path.home() / '.coffee' / 'chaves.env'} com a linha {nome}=sua-chave")
    sys.exit(1)
