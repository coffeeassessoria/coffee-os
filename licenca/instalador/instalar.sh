#!/bin/sh
# Instalador do Coffee OS para Mac e Linux. Uso: curl -fsSL <endereco>/instalar.sh | sh
set -eu
API='__API__'
PASTA="$HOME/.coffee-os"
mkdir -p "$PASTA"
chmod 700 "$PASTA"
if [ ! -f "$PASTA/maquina" ]; then
  (uuidgen 2>/dev/null || od -An -N16 -tx1 /dev/urandom | tr -d ' \n') > "$PASTA/maquina"
fi
MAQUINA=$(tr -dc 'A-Za-z0-9-' < "$PASTA/maquina")

CHAVE="${COFFEE_CHAVE:-}"
if [ -z "$CHAVE" ] && [ -f "$PASTA/chave" ]; then CHAVE=$(cat "$PASTA/chave"); fi
if [ -z "$CHAVE" ]; then
  printf 'Cole sua chave do Coffee OS (ela veio no e-mail da compra): '
  read -r CHAVE < /dev/tty
fi
CHAVE=$(printf %s "$CHAVE" | tr -dc 'A-Za-z0-9-' | tr 'a-z' 'A-Z')

echo 'Conferindo a chave...'
RESP=$(curl -sS -X POST -H 'content-type: application/json' \
  -d "{\"chave\":\"$CHAVE\",\"maquina\":\"$MAQUINA\"}" -w '\n%{http_code}' "$API") || {
  echo 'Nao consegui falar com o servidor. Confira a internet e tente de novo.'; exit 1; }
CODIGO=$(printf '%s\n' "$RESP" | tail -n 1)
CORPO=$(printf '%s\n' "$RESP" | sed '$d')
campo() { printf %s "$CORPO" | sed -n "s/.*\"$1\":\"\([^\"]*\)\".*/\1/p"; }
if [ "$CODIGO" != "200" ]; then
  MSG=$(campo mensagem)
  echo "${MSG:-Chave nao aceita.}"
  exit 1
fi
printf %s "$CHAVE" > "$PASTA/chave"
chmod 600 "$PASTA/chave"

VERSAO=$(campo versao)
echo "Baixando o Coffee OS $VERSAO..."
TMP=$(mktemp -d)
curl -fsSL "$(campo url)" -o "$TMP/coffee-os.zip"
rm -rf "$PASTA/plugin"
if command -v unzip >/dev/null 2>&1; then
  unzip -q "$TMP/coffee-os.zip" -d "$PASTA/plugin"
else
  python3 -m zipfile -e "$TMP/coffee-os.zip" "$PASTA/plugin"
fi
rm -rf "$TMP"

OK=0
if command -v claude >/dev/null 2>&1; then
  claude plugin marketplace add "$PASTA/plugin" >/dev/null 2>&1 || true
  claude plugin marketplace update coffee-os >/dev/null 2>&1 || true
  if claude plugin install coffee@coffee-os >/dev/null 2>&1; then OK=1; fi
fi
echo
if [ "$OK" = 1 ]; then
  echo "Coffee OS $VERSAO instalado."
else
  echo 'Arquivos prontos. Falta ligar no Claude Code: abra o Claude Code e digite:'
  echo "  /plugin marketplace add $PASTA/plugin"
  echo '  /plugin install coffee@coffee-os'
fi
echo 'Depois, numa pasta com o nome do seu negocio, digite /coffee:instalar no Claude Code.'
echo 'Para atualizar no futuro, rode este mesmo comando de novo.'
