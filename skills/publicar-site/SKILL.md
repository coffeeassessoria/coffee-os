---
name: publicar-site
description: >
  Checklist de qualidade e publicação de site ou landing page na Hostinger, com cópia do que está no ar,
  conferência antes e depois e caminho para desfazer. Use quando o usuário disser "publica o site", "sobe no
  servidor", "coloca no ar", "atualiza o site" ou rodar /coffee:publicar-site. Publicar só com o "pode" do usuário.
---

# /coffee:publicar-site

Siga o Padrão Coffee e `padrao/QUALIDADE.md`. **Publicar é decisão do usuário.** Peça o "pode" mostrando a lista do que vai subir. Se você não puder publicar daqui, entregue um `.zip` e o passo a passo do gerenciador de arquivos da Hostinger.

## 1. QA (se falhar qualquer item, não publica)
- [ ] Abre no celular e no computador; sem rolagem lateral; botão principal visível sem rolar.
- [ ] Todos os links funcionam; nenhum 404 interno; nenhum `[[placeholder]]` esquecido.
- [ ] Formulário envia e o lead chega (teste real, com dado de teste).
- [ ] WhatsApp abre com a mensagem certa e identificação da campanha.
- [ ] Title, description e H1 únicos por página.
- [ ] Imagem de compartilhamento (1200x630) aparece no preview do WhatsApp.
- [ ] Nenhuma chave, senha ou token em arquivo público ou no Git.
- [ ] `robots.txt` e `sitemap.xml` acessíveis.
- [ ] GA4 e Pixel disparando (Pixel nunca na página do botão de pagar).
- [ ] Preço, datas e contatos conferidos com o usuário; nada inventado.

## 2. Publicar
1. Liste o que vai subir comparando com o que está no ar (arquivos novos e alterados). Mostre ao usuário e espere o "pode".
2. Baixe uma cópia do que está no ar para `clientes/<nome>/site/_backup-<AAAA-MM-DD>/` (ou `entregas/site/_backup-...`).
3. Suba por SSH (se a Hostinger do usuário tiver) ou pelo gerenciador de arquivos: banco e dados antes do código; `.htaccess` por último, comparado com o do servidor.
4. **Nunca apague nada no servidor.** Arquivo que sai é renomeado ou movido para uma pasta `_antigo/`.
5. Chaves ficam num arquivo acima da pasta pública, que o usuário preenche sozinho no painel.

## 3. Depois de subir
- Confira o site inteiro: cada página abre (código 200), mostra o título certo e o botão principal. Compare com a conferência de antes.
- Mudou CSS ou JS? Troque o `?v=` para quem já visitou ver a versão nova.
- Algo quebrou? Desfaça com a cópia do passo 2 antes de qualquer outra coisa e avise.
- Valide no Search Console, no PageSpeed (LCP abaixo de 2,5 s, CLS abaixo de 0,1) e no teste de resultados avançados do Google.
- Registre no `HISTORICO.md` e feche com `/coffee:entregar`.

## Ferramentas Coffee
- `python "${CLAUDE_PLUGIN_ROOT}/ferramentas/site/manifesto.py" pasta/ [--zip envio.zip]` lista o que é novo e o que mudou, na ordem certa, e monta o pacote; depois de publicar, `--gravar`.
- `node "${CLAUDE_PLUGIN_ROOT}/ferramentas/site/confere_site.mjs" paginas.json antes.json` antes de subir e `... depois.json --comparar antes.json` depois.
