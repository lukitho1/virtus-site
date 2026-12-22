# Virtus Biohacking

Portal editorial em [virtusbiohacking.com](https://virtusbiohacking.com/). O GitHub Pages serve os arquivos estáticos da raiz da branch `main`. O navegador recebe os artigos, as fichas e os links da comunidade no próprio HTML.

## Publicar um artigo

1. Atualize sua cópia do repositório. Em `dados/artigos.json`, duplique um registro e use um identificador único em `slug`, com letras minúsculas, números e hífens. Informe o mês original em `data`, no formato `AAAA-MM`. O campo `destaque` controla a aparição na página inicial, na ordem do arquivo.
2. Escreva o corpo em `editorial/artigos/<slug>.inc` com HTML editorial. Inclua referências e use `<h2 id="tema">` para cada seção do sumário. O gerador inclui o título, o tempo de leitura estimado e o convite ao final. Os caminhos internos partem de `artigos/<slug>/`.
3. Coloque a miniatura, a capa e a imagem de compartilhamento `og-artigo-<slug>.jpg` (1200 × 630 px) em `img/`. Informe os nomes da miniatura e da capa no JSON, além de um texto alternativo para a capa.
4. Na raiz, execute `python3 gerar.py` com Python 3.10 ou mais recente, sem dependências externas. A geração atualiza as páginas, o mapa do site e as instruções de rastreamento. Confira a edição com `python3 -m http.server 3000` em `http://localhost:3000/`.
5. Inclua as fontes e os arquivos gerados na mesma alteração. Confira o resultado no celular e no computador antes de integrar à branch principal. Ao retirar um texto, mantenha um redirecionamento para um destino relevante no endereço antigo.

## Manutenção

- Edite as fichas em `dados/moleculas.json`. Registre a indicação e os limites da evidência nas notas, com as respectivas fontes.
- Atualize os textos compartilhados em `editorial/`, os estilos e interações em `assets/` e o convite em `COMMUNITY_WHATSAPP_URL` dentro de `gerar.py`. Execute a geração após alterar textos, dados ou modelos.
- A URL do mapa para o Google Search Console é `https://virtusbiohacking.com/sitemap.xml`. O envio e a consulta da cobertura de indexação exigem acesso à propriedade do domínio.
- As fontes locais em `fontes/` foram distribuídas pelo Fontsource sob a SIL Open Font License. As licenças acompanham os arquivos.

## Acompanhar as visitas

Em [Umami Cloud](https://cloud.umami.is/), abra **Websites** e selecione **Virtus Biohacking**. Escolha o período no painel. Na seção **Pages**, filtre por `/artigos/` e consulte os caminhos individuais para comparar os textos. Os sites de origem aparecem em **Referrers**.

Em **Events**, o evento `comunidade` registra o clique no convite. A propriedade `origem` diferencia o menu, os destaques, a seção da comunidade, o índice e o final do artigo. O clique não confirma que alguém entrou no grupo.

A coleta depende do identificador público `websiteId` em `dados/metricas.js`. O valor vem de **Websites → Edit → Tracking code**, no atributo `data-website-id`. Mantenha senhas e chaves de API fora do repositório. Um valor vazio desativa a integração. A contagem começa após a ativação no domínio. As prévias e os testes locais não contam. Os campos da calculadora, as buscas e o endereço do convite não são enviados como eventos.
