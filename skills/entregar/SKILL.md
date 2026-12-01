---
name: entregar
description: >
  Revisa uma entrega pelo Padrão Coffee de Qualidade e fecha a rodada: organiza a pasta, escreve o LEIA-ME,
  registra no histórico e atualiza a ficha do cliente. Use quando o usuário disser "está pronto", "fecha essa
  entrega", "organiza para mandar ao cliente", "revisa antes de entregar" ou rodar /coffee:entregar.
---

# /coffee:entregar

Siga o Padrão Coffee e `padrao/QUALIDADE.md`.

1. **Ache a entrega**: pergunte qual é, se não estiver claro. Descubra o cliente (`clientes/<nome>/`) ou se é do próprio negócio (`entregas/`).
2. **Revise** pelo checklist de diretor de arte do tipo da peça (arte, vídeo ou página). Consulte a lista "Nunca usar" do `CLIENTE.md` antes. Mostre o que passou e o que falhou. Se algo falhar, corrija ou pergunte; não entregue com falha conhecida sem avisar.
3. **Organize** em `clientes/<nome>/entregas/<AAAA-MM-DD>-<peça>/` (ou `entregas/...`): só os arquivos finais, com nomes claros. Rascunhos vão para `_rascunhos/` ao lado. Nunca apague: mova.
4. **Escreva o `LEIA-ME.txt`** da pasta, em português simples: o que é cada arquivo; como foi feito; custo de geração paga (se houve, com o valor que o usuário aprovou); o que foi conferido; o que fica para depois.
5. **Se for post**, deixe a legenda pronta num `legenda.txt` (chamada para salvar, enviar ou clicar no link; nada de pedir comentário vazio).
6. **Registre**:
   - `HISTORICO.md` do cliente: `data | entrega | status`.
   - `CLIENTE.md`: o que o cliente aprovou vai em "Aprovado"; o que reprovou ou pediu para tirar vai em "Nunca usar", com as palavras dele e a data.
   - Dúvidas que ficaram em aberto: `A-CONFIRMAR.md` na pasta do cliente, uma por linha.
7. **Não envie nada**. Feche com 3 linhas: onde está a pasta, o que foi conferido e o rascunho da mensagem para o cliente (se o usuário quiser mandar). Envio só depois do "pode mandar".
