# Mundo do Pica-Pau

Um cantinho para conhecer o Pica-Pau e seus amigos.

## API utilizada

**MediaWiki REST API — Wikipédia**

Endpoint utilizado no JavaScript:

`https://en.wikipedia.org/api/rest_v1/page/summary/Woody_Woodpecker`

A aplicação consulta o resumo de cada personagem para obter texto, imagem e link do artigo. A API é pública e não exige chave.

**Observação:** não foi identificada uma API pública oficial dedicada exclusivamente a Pica-Pau. Por isso, o projeto usa a API pública da Wikipédia para carregar informações dos artigos dos personagens, sem apresentar essa fonte como uma API oficial do desenho.

## Como executar

1. Baixe ou clone o repositório.
2. Abra a pasta no VS Code.
3. Inicie a extensão Live Server ou execute `python -m http.server 8000`.
4. Acesse `http://localhost:8000`.

## Onde o código chama a API?

No arquivo `script.js`, na função `getCharacterInfo()`. A chamada acontece com `fetch(url)` para o endpoint REST da Wikipédia.

## Página principal

`index.html`

## O que o projeto faz?

Exibe cards dos personagens, pesquisa por nome e mostra resumo, imagem e link da Wikipédia quando esses dados estão disponíveis na API.

## Publicar no GitHub Pages

1. Crie um repositório público com o nome `mundo-do-pica-pau`.
2. Envie os arquivos para a raiz do repositório.
3. Acesse **Settings → Pages**.
4. Selecione **Deploy from a branch**, branch `main` e pasta `/ (root)`.
5. Salve e aguarde a publicação.
