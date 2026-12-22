# Instruções para agentes (Codex, Claude e outros)

Portal estático da Virtus Biohacking, de caráter estritamente informativo e educacional. O GitHub Pages publica a raiz da branch `main` em https://virtusbiohacking.com. O cache pode levar cerca de 10 minutos para refletir alterações.

O domínio foi registrado no Netlify e o **DNS continua no Netlify** (4 registros A `185.199.108-111.153` no domínio e `www` como CNAME para `lukitho1.github.io`). O Netlify não hospeda mais o site: não publique nada por lá.

## Estrutura

- Edite os modelos em `gerar.py`, os fragmentos em `editorial/` e os dados em `dados/`. Gere novamente o HTML com `python3 gerar.py` e inclua os resultados no mesmo commit. Veja o fluxo de publicação em `README.md`.
- A home, `artigos/`, `protocolos/` e `calculadora/` são páginas estáticas. Os arquivos compartilhados de estilo e interação ficam em `assets/`. O identificador do Umami em `dados/metricas.js` pode ficar vazio.
- O único destino para a comunidade do WhatsApp é a constante `COMMUNITY_WHATSAPP_URL`. O menu, os dois convites da página inicial e os finais dos artigos devem usar o mesmo endereço.
- Ao publicar um texto, inclua sua imagem `img/og-artigo-<slug>.jpg` em 1200 × 630 px. O botão de copiar link usa a URL canônica.
- Preserve `CNAME`, `.nojekyll`, `404.html`, `manifest.webmanifest`, `sitemap.xml` e `robots.txt`.

## Tema claro e escuro

- O site tem fundo claro por padrão. A classe `claro` no elemento `html` controla a paleta. O botão de sol ou lua salva `virtus-tema` em `localStorage`. Mantenha tudo legível nos dois temas.
- Preserve o logo, os ícones e o caráter educativo das imagens. Não mostre embalagens rotuladas.

## Regras
1. Faça mudanças pequenas e focadas no escopo solicitado. Não reescreva nem reformate arquivos inteiros.
2. **Não altere textos existentes** (fichas, protocolos, artigos) sem solicitação explícita.
3. Não mova os dados de `dados/` de volta para o `index.html`.
4. Fontes: títulos em `Archivo` (variável `--display`, títulos grandes com `font-stretch:112%`), texto em `IBM Plex Sans`, números pequenos em `IBM Plex Mono`. Não adicione novas famílias.
5. **Celular e computador são ajustados separadamente.** Ao corrigir algo que falha só em um tipo de tela, use `@media (max-width:680px)` (celular) ou `@media (min-width:681px)` (computador) e preserve o outro. O iPhone (Safari) se comporta diferente do Chrome: evite `mask` em faixas muito largas com animação.
6. Animações: só `transform`/`opacity`, respeitar `prefers-reduced-motion` e nunca deixar conteúdo invisível se o JavaScript falhar (os cards e títulos que entram ao rolar têm varredura de segurança).
7. Caminhos sempre relativos (ex.: `img/foto.webp`).
8. Antes de terminar, abra o `index.html` (de preferência por um servidor local, ex.: `python -m http.server`) e confirme que não há erro de JavaScript no console, no celular e no computador.
9. Descreva no pull request o que mudou e em quais arquivos.
