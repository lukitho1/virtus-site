# Instruções para agentes (Codex, Claude e outros)

Site estático da Virtus Biohacking (biblioteca e comunidade sobre peptídeos, **sem catálogo nem vendas**), publicado pelo **GitHub Pages** a partir da branch `main` em https://virtusbiohacking.com. Não há build: o que está no repositório é o que vai ao ar, 1 a 2 minutos depois do push. O GitHub Pages guarda arquivos em cache por cerca de 10 minutos.

O domínio foi registrado no Netlify e o **DNS continua no Netlify** (4 registros A `185.199.108-111.153` no domínio e `www` como CNAME para `lukitho1.github.io`). O Netlify não hospeda mais o site: não publique nada por lá.

## Como continuar o trabalho de outra IA

- Ao começar, leia este arquivo e confira os pull requests (PRs) abertos. Para uma tarefa nova, crie uma branch a partir da `main` atualizada.
- Se a tarefa já tem um PR, abra a branch indicada nele, sincronize com o GitHub e confira as alterações e os comentários mais recentes. Continue na mesma branch e no mesmo PR.
- Antes de trocar de IA, salve o progresso em um commit, envie a branch ao GitHub e deixe no PR um resumo curto do que foi feito, do que foi testado e do próximo passo. Abra o PR como rascunho se ainda houver trabalho. Como o repositório é público, mantenha dados de clientes e informações comerciais internas fora desse resumo.
- As duas IAs podem trabalhar ao mesmo tempo em tarefas diferentes, cada uma em sua branch. Se ambas precisarem editar o mesmo trecho, combinem a ordem. Ao retomar, incorpore os commits mais recentes antes de enviar novas alterações.
- Quando a alteração estiver pronta, peça a revisão do responsável pelo site. O merge na `main` dispara a publicação pelo GitHub Pages.

## Estrutura
- `index.html`: tudo da página inicial num arquivo só (HTML, CSS em `<style>` e JS em `<script>`):
  - topo, abertura com "Dúvidas comuns", biblioteca (protocolos, artigos e calculadora), artigos recentes, comunidade, como funciona e dúvidas frequentes;
  - **toda chamada para ação leva à comunidade do WhatsApp** (`https://chat.whatsapp.com/DASNEo40fi6L4tPEggiEGi`, constante `COMMUNITY` no script). O site não fala em compra, preço ou pedido;
  - endereços antigos de produto (`#<slug>`) abrem a ficha de pesquisa em `protocolos/#ficha/<slug>`;
  - calculadora de reconstituição (`#calculadora`) e artigos (`#artigos`, `#artigo-<slug>`, conteúdo em `<template id="tpl-<slug>">` + array `ARTIGOS`). Cada artigo tem também uma página própria só para a prévia de compartilhamento (WhatsApp): `artigos/<slug>/index.html`, com `og:*` e imagem `img/og-artigo-<slug>.jpg` (1200x630, JPG), que redireciona para `#artigo-<slug>`. **Artigo novo precisa dessa página e dessa imagem**; o botão "Compartilhar" do artigo envia esse endereço. Os artigos seguem o tema do site (classe `claro` também em `#artigos`).
- `blends/1` a `blends/8`: só redirecionam para o início (eram ofertas da Black Week).
- `dados/metricas.js`: ID do Umami (métricas sem cookies). Vazio = métricas desligadas.
- `protocolos/`: biblioteca de protocolos, de outro autor. Lista em `protocolos/index.html` + `protocolos.js`; cada ficha em `protocolos/<slug>/index.html`, com estilo compartilhado em `protocolos/bpc-157/bpc-157.css` e `bpc-157.js` (que mostra o botão "Tirar dúvidas na comunidade").
- `img/`: logo (`logo.png`, "VIRTUS / BIOHACKING"; o "BIOHACKING" é Montserrat; no tema claro fica escura por `filter`), fotos reais de frascos **sem marca** no topo das fichas (`foto-frasco-<categoria>.webp`, 720x960, Pexels, uso livre; crédito no `bpc-157.js`), capas e fotos dos artigos, ícones (`icone-180/192/512.png`), prévia de compartilhamento da página inicial (`og-comunidade.jpg`).
- `CNAME`, `.nojekyll`, `404.html`, `manifest.webmanifest`: infraestrutura do GitHub Pages. Não apagar.

## Tema claro e escuro
- **O site todo abre com fundo claro** (classe `claro` no `<html>` de cada página, inclusive fichas, biblioteca e 404). O botão de sol/lua troca para o escuro, e a escolha fica salva em `localStorage` (`virtus-tema`) e vale para todas as páginas (um script no `<head>` aplica antes de pintar).
- Cores do claro: `html.claro{...}` no `index.html`, em `protocolos/protocolos.css` e em `protocolos/bpc-157/bpc-157.css`. Componente novo precisa ficar legível nos dois fundos; cores fixas (`#fff`, fundos escuros) precisam de regra `html.claro` própria.
- Nunca mostre frasco com rótulo de marca (nem Virtus nem de terceiros).

## Comportamentos com data marcada
- O tema Black (classe `html.black`) já se desligou sozinho em 27/11/2026. O banner, os blends e os preços da Black saíram do site junto com o catálogo.

## Regras
1. Faça mudanças pequenas e focadas no que foi pedido. Não reescreva nem reformate arquivos inteiros.
2. **Não altere textos existentes** (fichas, protocolos, artigos) sem pedido explícito.
3. Não apague nem edite os blocos marcados com `TEMA BLACK` (no `index.html`, em `protocolos/protocolos.css`, `protocolos/bpc-157/bpc-157.css` e na primeira linha de `protocolos.js` e `bpc-157.js`).
4. Não mova os dados de `dados/` de volta para o `index.html`.
5. Fontes: títulos em `Archivo` (variável `--display`, títulos grandes com `font-stretch:112%`), texto em `IBM Plex Sans`, números pequenos em `IBM Plex Mono`. Não adicione novas famílias.
6. **Celular e computador são ajustados separadamente.** Ao corrigir algo que falha só em um tipo de tela, use `@media (max-width:680px)` (celular) ou `@media (min-width:681px)` (computador) e preserve o outro. O iPhone (Safari) se comporta diferente do Chrome: evite `mask` em faixas muito largas com animação.
7. Animações: só `transform`/`opacity`, respeitar `prefers-reduced-motion` e nunca deixar conteúdo invisível se o JavaScript falhar (os cards e títulos que entram ao rolar têm varredura de segurança).
8. Caminhos sempre relativos (ex.: `img/foto.webp`).
9. Antes de terminar, abra o `index.html` (de preferência por um servidor local, ex.: `python -m http.server`) e confirme que não há erro de JavaScript no console, no celular e no computador.
10. Descreva no pull request o que mudou e em quais arquivos.
