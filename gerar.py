"""Renderiza a edição estática do portal com a biblioteca padrão do Python."""
import json
import math
import re
import sys
from html import escape as esc
from pathlib import Path
from urllib.parse import quote_plus

sys.dont_write_bytecode = True
from editorial.icones import icon

ROOT = Path(__file__).resolve().parent
SITE = "https://virtusbiohacking.com/"
COMMUNITY_WHATSAPP_URL = "https://chat.whatsapp.com/DASNEo40fi6L4tPEggiEGi"
TOPICS = {
    "cognicao": "Cognição e Equilíbrio Emocional",
    "sono": "Sono",
    "energia": "Energia Celular",
    "metabolismo": "Metabolismo",
    "recuperacao": "Recuperação Estrutural",
    "pele": "Pele e Estética",
    "sexual": "Saúde Sexual",
}
BADGES = {
    "fda": "★★ Princípio ativo aprovado pela FDA",
    "clinica": "★ Base clínica robusta",
    "manipulacao": "★ Manipulação regulada nos EUA",
    "limitada": "Evidência limitada",
    "preclinica": "Evidência pré-clínica",
}
MONTHS = "Jan Fev Mar Abr Mai Jun Jul Ago Set Out Nov Dez".split()
urls = []


def read(path):
    return (ROOT / path).read_text(encoding="utf-8").strip()


def write(path, text):
    output = ROOT / path
    output.parent.mkdir(exist_ok=True, parents=True)
    output.write_text(text.strip() + "\n", encoding="utf-8")


def load_records(key):
    records = json.loads(read(f"dados/{key}.json"))
    slugs = {r["slug"] for r in records}
    if len(slugs) != len(records) or not all(re.fullmatch("[a-z0-9-]+", s) for s in slugs):
        raise ValueError(f"Verifique os endereços em dados/{key}.json")
    return records


articles = load_records("artigos")
molecules = load_records("moleculas")
for item in articles:
    item["texto"] = read(f"editorial/artigos/{item['slug']}.inc")
    words = re.sub("<[^>]+>", " ", item["texto"]).split()
    item["minutos"] = math.ceil(len(words) / 210)


def whatsapp(label="Entrar na comunidade", css="btn primary"):
    return f'<a class="{css}" href="{COMMUNITY_WHATSAPP_URL}" target="_blank" rel="noopener noreferrer">{icon("whatsapp")}{label}</a>'


def logo(prefix):
    return f'<a href="{prefix}" class="brand" aria-label="Virtus Biohacking, início"><img src="{prefix}img/logo.png" alt="Virtus Biohacking" width="372" height="154"></a>'


def nav(prefix, current):
    links = [("Artigos", "artigos/"), ("Biblioteca", "protocolos/"), ("Calculadora", "calculadora/")]
    items = ""
    for label, path in links:
        href = "#" + label.lower() if not current and label != "Calculadora" else prefix + path
        active = ' aria-current="page"' if current.startswith(path) else ""
        if not current and label == "Artigos":
            active = ' class="ativo"'
        items += f'<a href="{href}"{active}>{label}</a>'
    return f"""<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<header class="topo"><div class="wrap bar">
{logo(prefix)}
<nav id="navegacao" aria-label="Menu principal">{items}</nav>
<div class="actions">
<button id="tema" type="button" title="Alternar tema" aria-label="Alternar tema">{icon('lua')}{icon('sol')}</button>
{whatsapp('Comunidade','btn community-link')}
<button id="menu" type="button" aria-expanded="false" aria-controls="navegacao" aria-label="Menu">{icon('menu')}{icon('fechar')}</button>
</div></div></header>"""


def footer(prefix):
    return f"""<footer><div class="wrap">
<div class="footer-row">{logo(prefix)}
<nav aria-label="Rodapé"><a href="{prefix}artigos/">Artigos</a><a href="{prefix}protocolos/">Biblioteca</a><a href="{prefix}calculadora/">Calculadora</a><a href="{prefix}#faq">Perguntas frequentes</a></nav></div>
<div class="legal"><small>© 2026 Virtus Biohacking</small>
<p>Conteúdo de caráter estritamente educacional e informativo. Os textos e as ferramentas não substituem avaliação, diagnóstico ou orientação de um profissional de saúde.</p></div></div></footer>"""


def page(path, title, description, body, article=None, calc=False, kind="WebPage"):
    error = path == "404.html"
    prefix = "/" if error else "../" * path.count("/") or "./"
    canonical = SITE + path
    img = SITE + ("img/og-artigo-" + article["slug"] + ".jpg" if article else "img/og-portal.jpg")
    alt = article["alt"] if article else "Estrutura molecular em azul e vidro"
    tags = {
        "og:title": title, "og:description": description, "og:url": canonical,
        "og:type": "article" if article else "website", "og:locale": "pt_BR",
        "og:site_name": "Virtus Biohacking", "og:image": img, "og:image:secure_url": img,
        "og:image:type": "image/jpeg", "og:image:width": "1200", "og:image:height": "630", "og:image:alt": alt
    }
    schema = {"@context":"https://schema.org","@type":kind,"name":title,"description":description,
              "inLanguage":"pt-BR","url":canonical,"image":img,
              "publisher":{"@type":"Organization","name":"Virtus Biohacking","url":SITE}}
    if article:
        schema.update(headline=article["titulo"], articleSection=article["categoria"],
                      mainEntityOfPage=canonical, timeRequired=f"PT{article['minutos']}M")
        tags["article:section"] = article["categoria"]
    meta = "\n".join(f'<meta property="{k}" content="{esc(v)}">' for k,v in tags.items())
    extra = ''
    if calc:
        extra += f'<link rel="stylesheet" href="{prefix}assets/calculadora.css">\n<script src="{prefix}assets/calculadora.js" defer></script>'
    if not path:
        extra += '<link rel="preload" href="img/molecula.webp" as="image" fetchpriority="high">'
    html = f"""<!doctype html>
<html lang="pt-BR" class="claro">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(description)}">
<meta name="robots" content="{'noindex' if error else 'index, follow, max-image-preview:large'}">
<link rel="canonical" href="{canonical}">
{meta}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{esc(title)}">
<meta name="twitter:description" content="{esc(description)}">
<meta name="twitter:image" content="{img}">
<meta name="twitter:image:alt" content="{esc(alt)}">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="{prefix}favicon.ico">
<link rel="apple-touch-icon" href="{prefix}img/icone-180.png">
<link rel="manifest" href="{prefix}manifest.webmanifest">
<link rel="preload" href="{prefix}fontes/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{prefix}assets/portal.css">
<script>try{{if(localStorage.getItem("virtus-tema")==="escuro")document.documentElement.classList.remove("claro")}}catch(e){{}}</script>
<script type="application/ld+json">{json.dumps(schema, ensure_ascii=False)}</script>
<script src="{prefix}dados/metricas.js" defer></script>
<script src="{prefix}assets/portal.js" defer></script>
{extra}
</head>
<body>
{nav(prefix,path)}
<main id="conteudo">
{body}
</main>
{footer(prefix)}
</body>
</html>"""
    write(path if error else path+"index.html", html)
    if not error:
        urls.append(canonical)


def metadata(a):
    year, month = a["data"].split("-")
    return f"""<div class="meta"><span>{icon('tempo')}{a['minutos']} min de leitura</span><time datetime="{a['data']}">{icon('calendario')}{MONTHS[int(month)-1]} {year}</time></div>"""


def story_card(a, prefix):
    h = "h3" if prefix == "./" else "h2"
    return f"""<article class="story">
<a href="{prefix}artigos/{a['slug']}/">
<div class="story-img"><img src="{prefix}img/{a['miniatura']}" alt="" loading="lazy"></div>
<div class="story-content"><span class="tag">{esc(a['categoria'])}</span>
<{h}>{esc(a['titulo'])}</{h}><p>{esc(a['resumo'])}</p>{metadata(a)}</div>
</a></article>"""


def invite():
    return f"""<aside class="invite"><span class="group">{icon('comunidade')}</span>
<p>Receba novos guias e novidades sobre peptídeos direto no WhatsApp</p>{whatsapp()}</aside>"""


def story(a):
    anchors = re.findall(r'<h2 id="([^"]+)">([^<]+)</h2>', a['texto'])
    contents = ''.join(f'<li><a href="#{s}">{label}</a></li>' for s,label in anchors)
    toc = f'<details class="sumario"><summary>Neste artigo</summary><ol>{contents}</ol></details>' if anchors else ''
    return f"""<article class="reading wrap">
<div class="controls"><a href="../">{icon('lista')}Todos os artigos</a>
<button type="button" class="copy">{icon('duplicar')}<span aria-live="polite">Copiar link</span></button></div>
<header><span class="tag">{esc(a['categoria'])}</span><h1>{esc(a['titulo'])}</h1>
<p class="lead">{esc(a['resumo'])}</p>{metadata(a)}</header>
<img class="cover" src="../../img/{a['capa']}" alt="{esc(a['alt'])}" fetchpriority="high">
<div class="prose">{toc}
{a['texto']}</div>
{invite()}
</article>"""


def badge(m):
    return f'<span class="badge {m["evidencia"]}">{BADGES[m["evidencia"]]}</span>'


def card(m, prefix):
    h = "h3" if prefix == "./" else "h2"
    tags = esc(' '.join([m['termos'], m['slug'], TOPICS[m['categoria']]]))
    return f"""<article class="mol" data-topic="{m['categoria']}" data-search="{tags}">
{badge(m)}<{h}>{esc(m['nome'])}</{h}>
<p>{esc(m['resumo'])}</p><p class="mechanism">{esc(m['mecanismo'])}</p>
<a href="{prefix}protocolos/{m['slug']}/" aria-label="Ler ficha técnica de {esc(m['nome'])}">{icon('folhas')}Ler ficha técnica</a></article>"""


def library(home=False):
    prefix = "./" if home else "../"
    heading = "h2" if home else "h1"
    more = '<a class="text-link" href="protocolos/">'+icon("biblioteca")+'Biblioteca completa</a>' if home else ''
    topics = ''.join(f'<button type="button" data-filter="{key}" aria-pressed="false">{label}</button>' for key,label in TOPICS.items())
    cards = "\n".join(card(m,prefix) for m in molecules)
    return f"""<section class="tint band" id="biblioteca"><div class="wrap">
<div class="section-head"><{heading}>Biblioteca de moléculas</{heading}>{more}</div>
<p class="intro">Busque por objetivo ou molécula para consultar os mecanismos de ação e os limites das evidências disponíveis.</p>
<div class="search">{icon('busca')}<input type="search" id="pesquisa" aria-label="Buscar por objetivo ou molécula" placeholder="Buscar por objetivo ou molécula" autocomplete="off"></div>
<div class="topics" role="group" aria-label="Categorias"><button type="button" data-filter="" aria-pressed="true">Todas</button>{topics}</div>
<div class="results"><span role="status"></span><button type="button" id="reset" hidden>Limpar filtros</button></div>
<div class="mol-grid" data-size="{6 if home else 12}">{cards}</div>
<div class="more"><button class="btn secondary" type="button" id="mais" hidden>{icon('mais')}Mostrar mais moléculas</button></div>
<details class="legend"><summary>Selos de evidência científica</summary>
<p>{badge({'evidencia':'fda'})} A aprovação se aplica a um medicamento e a indicações específicas. Consulte o contexto em cada ficha.</p>
<p>{badge({'evidencia':'clinica'})} Há ensaios clínicos controlados de grande porte. Resultados negativos também contam como evidência.</p>
<p>{badge({'evidencia':'manipulacao'})} O enquadramento provisório americano tem restrições e não comprova eficácia clínica.</p>
<p>Quando faltam ensaios conclusivos, indicamos se a evidência é limitada ou vem principalmente de modelos pré-clínicos.</p></details>
</div></section>"""


def sheet(m):
    links = ''.join(f'<li><a href="{esc(ref["url"])}" target="_blank" rel="noopener noreferrer">{esc(ref["titulo"])}</a></li>' for ref in m['referencias'])
    if not links:
        links = f'<li><a href="https://pubmed.ncbi.nlm.nih.gov/?term={quote_plus(m["slug"])}" target="_blank" rel="noopener noreferrer">Consultar a literatura sobre {esc(m["nome"])} no PubMed</a></li>'
    return f"""<article class="wrap sheet">
<div class="controls"><a href="../">{icon('biblioteca')}Biblioteca de moléculas</a>
<button type="button" id="print">{icon('imprimir')}Imprimir ficha</button></div>
<header><span class="tag">{TOPICS[m['categoria']]}</span>
<h1>{esc(m['nome'])}</h1><p class="lead">{esc(m['resumo'])}</p></header>
<div class="prose"><h2>Mecanismo de ação na literatura</h2><p>{esc(m['mecanismo'])}</p>
<h2>Nível de evidência</h2>{badge(m)}<p>{esc(m['nota'])}</p>
<h2>Referências</h2><ul class="art-src">{links}</ul></div></article>"""


def home():
    cards = "\n".join(story_card(a, "./") for a in articles if a["destaque"])
    return f"""<section class="hero">
<div class="wrap">
<div class="hero-content">
<div class="eyebrow">Portal educacional</div>
<h1>Ciência aplicada ao<br><em>biohacking.</em></h1>
<p>Guias, revisões de literatura e ferramentas educativas sobre peptídeos, metabolismo e longevidade.</p>
<div class="buttons"><a href="#artigos" class="btn primary">{icon('livro')}Explorar artigos</a>
<a href="#biblioteca" class="btn secondary">{icon('biblioteca')}Abrir biblioteca</a></div>
</div></div></section>
<section class="wrap band highlights" id="artigos">
<div class="section-head"><h2>Artigos em destaque</h2>
<a href="artigos/" class="text-link">{icon('lista')}Todos os artigos</a></div>
<div class="stories">{cards}</div>
{invite()}
</section>
{library(True)}
{read('editorial/associacoes.inc')}
<section class="tint band" id="calculadora">
<div class="wrap"><div class="section-head"><h2>Calculadora de reconstituição</h2>
<a class="text-link" href="calculadora/">{icon('folhas')}Abrir calculadora</a></div>
{read('editorial/calculadora.inc')}</div>
</section>
<section id="comunidade" class="community">
<div class="wrap"><div><span class="eyebrow">Grupo de estudos</span>
<h2>Comunidade Virtus Biohacking</h2>
<p>Receba novidades sobre peptídeos, novos artigos do portal e atualizações de estudos pelo WhatsApp. Na comunidade, você também encontra os grupos de discussão por tema.</p></div>
{whatsapp()}</div></section>
{read('editorial/faq.inc')}"""


def render():
    page("", "Virtus Biohacking | Ciência, peptídeos e longevidade",
         "Explore artigos sobre metabolismo e longevidade, consulte a biblioteca de moléculas e use a calculadora educativa de reconstituição.", home(), calc=True, kind="WebSite")
    grid = "\n".join(story_card(a, "../") for a in sorted(articles, key=lambda a:a['data'], reverse=True))
    page("artigos/", "Artigos | Virtus Biohacking",
         "Guias e revisões da literatura sobre peptídeos, nutrição e metabolismo. Leia os estudos e entenda as limitações das evidências.",
         f'<section class="wrap band archive"><h1>Artigos</h1><div class="stories">{grid}</div>{invite()}</section>', kind="CollectionPage")
    for a in articles:
        page(f"artigos/{a['slug']}/", a["titulo"] + " | Virtus Biohacking", a["resumo"], story(a), article=a, kind="BlogPosting")
    page("calculadora/", "Calculadora de reconstituição e escala U-100 | Virtus Biohacking",
         "Calcule a concentração em mg/mL e o volume de uma amostra. Veja o resultado nas escalas de 50 e 100 UI e na tabela de referência.",
         f"""<section class="wrap band standalone"><h1>Calculadora de reconstituição</h1>
         <p class="intro">Compare massa, concentração e volume nas escalas U-100 de 50 e 100 UI.</p>
         {read('editorial/calculadora.inc')}
         <div class="explanation"><h2>Como funciona o cálculo?</h2>
         <p>Divida a massa total em miligramas pelo volume final em mililitros para obter a concentração em mg/mL. A massa da amostra em mg dividida pela concentração dá o volume em mL. Na escala U-100, multiplique esse volume por 100 para encontrar a marcação correspondente.</p>
         <p>Por exemplo, em uma solução de 10 mg em 2 mL, a concentração é 5 mg/mL. Uma amostra de 500 mcg equivale a 0,5 mg e ocupa 0,1 mL, ou 10 divisões unitárias da escala U-100.</p></div></section>""", calc=True)
    page("protocolos/", "Biblioteca de moléculas | Virtus Biohacking",
         "Busque moléculas e peptídeos por objetivo e compare mecanismos de ação, referências e níveis de evidência científica.", library(), kind="CollectionPage")
    for m in molecules:
        page(f"protocolos/{m['slug']}/", f"{m['nome']} | Biblioteca Virtus Biohacking", m["resumo"] + " Consulte o mecanismo de ação e as evidências científicas.", sheet(m))
    for slug in ["glow","klow","bpc-tb","ipamorelin-cjc"]:
        dest = "../../#associacoes" if slug != "ipamorelin-cjc" else "../"
        canonical = SITE + ("#associacoes" if slug != "ipamorelin-cjc" else "protocolos/")
        write(f"protocolos/{slug}/index.html", f"""<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><title>Biblioteca | Virtus Biohacking</title>
<link rel="canonical" href="{canonical}"><meta http-equiv="refresh" content="0; url={dest}">
</head><body><a href="{dest}">Consultar a biblioteca da Virtus Biohacking</a></body></html>""")
    page("404.html", "Página não encontrada | Virtus Biohacking", "Retorne à página inicial do portal.",
         '<section class="wrap band standalone"><h1>Página não encontrada</h1><a class="btn primary" href="/">Voltar ao início</a></section>')
    write("robots.txt", "User-agent: *\nAllow: /\n\nSitemap: "+SITE+"sitemap.xml")
    links = "\n".join(f'  <url><loc>{esc(url)}</loc></url>' for url in urls)
    write("sitemap.xml", f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{links}\n</urlset>')
    print(f"{len(urls)} páginas no mapa do site.")


if __name__ == "__main__":
    render()
