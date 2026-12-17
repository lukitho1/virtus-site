/* TEMA BLACK: liga ate o fim da Black */
if(Date.now()<=Date.parse("2026-11-27T23:59:59-03:00"))document.documentElement.classList.add("black");
const printButton = document.querySelector('#print');
printButton.hidden = false;
printButton.addEventListener('click', () => window.print());

/* ===== FICHA PREMIUM (visual e estrutura; nenhum texto da ficha e alterado) ===== */
(function(){
  "use strict";
  try{
  var RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function(s, r){ return (r || document).querySelector(s); };
  var $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var el = function(tag, cls, html){ var n = document.createElement(tag); if(cls) n.className = cls; if(html != null) n.innerHTML = html; return n; };
  var esc = function(t){ return String(t).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); };
  var slug = (location.pathname.match(/protocolos\/([^\/]+)\/?/) || [])[1] || "";
  var ROOT = "../../";
  /* foto real de frascos sem marca, uma por categoria (Fotos: Thirdman e Jess Loiterton / Pexels (licença Pexels, uso livre)) */
  var FOTO = {"semax":"cognicao","n-acetyl-semax":"cognicao","n-acetyl-selank":"cognicao","selank":"cognicao","illumineuro":"cognicao","dsip":"sono","nad":"energia","mots-c":"energia","ss-31":"energia","tesamorelin":"metabolismo","retatrutida":"metabolismo","tirzepatida":"metabolismo","cagrilintide":"metabolismo","epitalon":"energia","5-amino-1mq":"metabolismo","aod-9604":"metabolismo","bpc-157":"recuperacao","tb-500":"recuperacao","bpc-tb":"recuperacao","ipamorelin-cjc":"recuperacao","thymosin-alpha-1":"recuperacao","ara-290":"recuperacao","cartalax":"recuperacao","kpv":"recuperacao","glutationa":"recuperacao","ghk-cu":"pele","glow":"pele","klow":"pele","melanotan-2":"pele","pt-141":"libido"};
  var FICHAS = [["5-amino-1mq","5-Amino-1MQ"],["aod-9604","AOD-9604"],["ara-290","ARA-290"],["bpc-157","BPC-157"],["bpc-tb","BPC-157 + TB-500"],["cartalax","Cartalax"],["dsip","DSIP"],["epitalon","Epitalon"],["ghk-cu","GHK-Cu"],["glow","GLOW"],["glutationa","Glutationa"],["ipamorelin-cjc","Ipamorelin + CJC-1295"],["klow","KLOW"],["kpv","KPV"],["melanotan-2","Melanotan II"],["mots-c","MOTS-C"],["nad","NAD+"],["pt-141","PT-141"],["retatrutida","Retatrutida"],["selank","Selank"],["semax","Semax"],["tb-500","TB-500"],["tesamorelin","Tesamorelin"],["thymosin-alpha-1","Timosina Alfa-1"],["tirzepatida","Tirzepatida"]];
  var page = $(".page"), tr = $(".transcription"), head = $(".protocol-head"), h1 = $(".protocol-head h1");
  if(page && head && !tr){
    // fichas sem o bloco .transcription: agrupa o conteudo para o mesmo layout
    tr = el("div", "transcription");
    head.parentNode.insertBefore(tr, head);
    var n = tr.nextElementSibling;
    while(n && !n.classList.contains("closing")){ var nx = n.nextElementSibling; tr.appendChild(n); n = nx; }
  }
  if(!page || !tr || !head) return;
  document.documentElement.classList.add("fx");

  // ---- Topo fixo com progresso de leitura
  var sh = $(".site-header");
  if(sh){ sh.classList.add("fx-top"); sh.appendChild(el("span", "fx-progress")); }

  // ---- Um so "voltar" (o do topo); compartilhar no celular
  var tools = $(".page-tools");
  if(tools){
    var back = $("a", tools); if(back) back.classList.add("fx-dup");
    if(navigator.share || navigator.clipboard){
      var shb = el("button", "fx-share", "Compartilhar"); shb.type = "button";
      shb.addEventListener("click", function(){
        var d = {title: document.title, url: location.href};
        if(navigator.share){ navigator.share(d).catch(function(){}); }
        else navigator.clipboard.writeText(location.href).then(function(){ shb.textContent = "Link copiado"; setTimeout(function(){ shb.textContent = "Compartilhar"; }, 1800); });
      });
      tools.appendChild(shb);
    }
  }

  // ---- Abertura: foto do frasco + dados rapidos + compra
  var size = h1 && $("span", h1) ? $("span", h1).textContent.replace(/[()]/g, "").trim() : "";
  var frasco = (size.match(/(\d+[\.,]?\d*)\s*mg/i) || [])[1];
  var rows = $$("#dosagem tbody tr");
  var freq = rows.length && rows[0].children[2] ? rows[0].children[2].textContent.trim() : "";
  var nrefs = $$(".references > li").length;
  var heroWrap = el("div", "fx-hero");
  head.parentNode.insertBefore(heroWrap, head);
  heroWrap.appendChild(head);
  if(FOTO[slug]){
    var fig = el("figure", "fx-vial");
    fig.innerHTML = '<img src="' + ROOT + 'img/foto-frasco-' + FOTO[slug] + '.webp" alt="" width="720" height="960" fetchpriority="high">';
    heroWrap.appendChild(fig);
  }
  var facts = [];
  if(size) facts.push(["Frasco", size.replace(/^frasco de\s*/i, "")]);
  if(freq) facts.push(["Frequência", freq]);
  if(rows.length) facts.push(["Fases de dose", String(rows.length)]);
  if(nrefs) facts.push(["Referências", nrefs + (nrefs === 1 ? " estudo" : " estudos")]);
  if(facts.length){
    var fx = el("div", "fx-facts", facts.map(function(f){ return '<div><small>' + f[0] + '</small><b>' + esc(f[1]) + '</b></div>'; }).join(""));
    head.appendChild(fx);
  }
  var buyBox = el("div", "fx-buy"); head.appendChild(buyBox);
  /* Comunidade no lugar da compra: o site e biblioteca e comunidade, sem catalogo */
  var COMMUNITY = "https://chat.whatsapp.com/DASNEo40fi6L4tPEggiEGi";
  buyBox.innerHTML = '<a class="fx-btn fx-btn-main" href="' + COMMUNITY + '" target="_blank" rel="noopener">Tirar dúvidas na comunidade <span>WhatsApp</span></a>';

  // ---- Indice que acompanha a leitura
  var secs = $$(".protocol-section, .editorial").filter(function(s){ return s.id && $("h2", s); });
  var toc = el("nav", "fx-toc"); toc.setAttribute("aria-label", "Seções da ficha");
  toc.innerHTML = secs.map(function(s, i){ return '<a href="#' + s.id + '"><i>' + String(i + 1).padStart(2, "0") + '</i>' + esc($("h2", s).textContent.trim()) + '</a>'; }).join("");
  var body = el("div", "fx-body");
  tr.parentNode.insertBefore(body, tr);
  body.appendChild(toc); body.appendChild(tr);
  var links = $$("a", toc);
  secs.forEach(function(s, i){ var h = $("h2", s); h.insertAdjacentHTML("afterbegin", '<span class="fx-n" aria-hidden="true">' + String(i + 1).padStart(2, "0") + '</span>'); });

  // ---- Dosagem: mini-seringa (escala U-100) + calculadora
  rows.forEach(function(r){
    var c = r.children[r.children.length - 1]; if(!c) return;
    var m = c.textContent.match(/(\d+[\.,]?\d*)\s*unidades/i); if(!m) return;
    var u = parseFloat(m[1].replace(",", "."));
    var w = Math.min(100, u);
    c.insertAdjacentHTML("beforeend", '<span class="fx-syr' + (u > 100 ? " over" : "") + '" aria-hidden="true"><span class="b"><i style="width:' + w + '%"></i></span><span class="p"></span></span>');
  });
  var recon = $$(".summary-table > div").filter(function(d){ return /reconstitu/i.test(($("dt", d) || {}).textContent || ""); })[0];
  var rm = recon ? recon.textContent.match(/(\d+[\.,]?\d*)\s*mL\s+por\s+frasco\s+de\s+(\d+[\.,]?\d*)\s*mg/i) : null;
  var tbl = $("#dosagem .table-scroll");
  if(tbl){
    var cb = el("a", "fx-btn fx-btn-line fx-calc", "Abrir na calculadora de reconstituição");
    cb.href = ROOT + "#calculadora";
    cb.addEventListener("click", function(){
      var x = {mg: rm ? rm[2].replace(",", ".") : (frasco || "").replace(",", "."), water: rm ? rm[1].replace(",", ".") : null};
      try{ localStorage.setItem("virtus-calc-prefill", JSON.stringify(x)); }catch(e){}
    });
    tbl.insertAdjacentElement("afterend", cb);
  }

  // ---- Materiais: cards com icone
  var mat = $("#materiais");
  if(mat){
    var hs = $$("h3", mat);
    if(hs.length){
      var grid = el("div", "fx-mat");
      hs.forEach(function(h){
        var card = el("div", "fx-mat-card");
        var t = h.textContent.toLowerCase();
        card.dataset.ic = /serin/.test(t) ? "syr" : /água|agua/.test(t) ? "drop" : /álcool|alcool|compress/.test(t) ? "wipe" : "vial";
        h.parentNode.insertBefore(card, h);
        card.appendChild(h);
        var n = card.nextElementSibling;
        while(n && n.tagName !== "H3" && !n.classList.contains("fx-mat-card")){ var nx = n.nextElementSibling; card.appendChild(n); n = nx; }
        grid.appendChild(card);
      });
      mat.appendChild(grid);
    }
  }

  // ---- Referencias recolhidas
  var refs = $(".references");
  if(refs){
    var det = el("details", "fx-refs");
    det.innerHTML = '<summary>Ver as ' + nrefs + ' referências</summary>';
    refs.parentNode.insertBefore(det, refs); det.appendChild(refs);
    var openRefs = function(){ if(location.hash === "#referencias") det.open = true; };
    openRefs(); addEventListener("hashchange", openRefs);
    $$('a[href="#referencias"]').forEach(function(a){ a.addEventListener("click", function(){ det.open = true; }); });
  }

  // ---- Fechamento: anterior / proximo
  var idx = FICHAS.map(function(f){ return f[0]; }).indexOf(slug);
  var closing = $(".closing");
  if(idx >= 0 && closing){
    var pv = FICHAS[(idx - 1 + FICHAS.length) % FICHAS.length], nx = FICHAS[(idx + 1) % FICHAS.length];
    var card = function(f, dir){ return '<a class="fx-pn ' + dir + '" href="../' + f[0] + '/">' + (FOTO[f[0]] ? '<img src="' + ROOT + 'img/foto-frasco-' + FOTO[f[0]] + '.webp" alt="" loading="lazy" width="720" height="960">' : '<span class="ph"></span>') + '<span><small>' + (dir === "prev" ? "← Anterior" : "Próximo →") + '</small><b>' + esc(f[1]) + '</b></span></a>'; };
    closing.insertAdjacentHTML("beforebegin", '<nav class="fx-prevnext" aria-label="Outras fichas">' + card(pv, "prev") + card(nx, "next") + '</nav>');
  }

  // ---- Barra fixa no celular (compra)
  var mbar = el("div", "fx-mbar"); document.body.appendChild(mbar);
  var syncBar = function(){ if(!buyBox.firstChild) return; if(!mbar.firstChild){ mbar.innerHTML = buyBox.innerHTML.replace('id="fxAdd"', 'id="fxAdd2"'); var a2 = $("#fxAdd2"); if(a2) a2.addEventListener("click", function(){ var a1 = $("#fxAdd"); if(a1) a1.click(); mbar.innerHTML = ""; }); } };

  // ---- Rolagem: progresso, indice ativo, entrada suave
  if(!RM) secs.forEach(function(s){ s.classList.add("fx-rv"); });
  var tk = false;
  var onScroll = function(){
    tk = false;
    var d = document.documentElement, p = d.scrollTop / Math.max(1, d.scrollHeight - innerHeight);
    if(sh) sh.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
    var cur = null;
    secs.forEach(function(s){ var r = s.getBoundingClientRect(); if(r.top < innerHeight * .35) cur = s.id; if(r.top < innerHeight * .9 && r.bottom > 0) s.classList.add("in"); });
    links.forEach(function(a){ var on = a.getAttribute("href") === "#" + cur; if(on && !a.classList.contains("on") && toc.scrollWidth > toc.clientWidth + 4) toc.scrollTo({left: a.offsetLeft - 16, behavior: RM ? "auto" : "smooth"}); a.classList.toggle("on", on); });
    syncBar();
    var hb = buyBox.getBoundingClientRect();
    mbar.classList.toggle("on", !!buyBox.firstChild && hb.bottom < 0);
  };
  addEventListener("scroll", function(){ if(!tk){ tk = true; requestAnimationFrame(onScroll); } }, {passive:true});
  addEventListener("resize", onScroll);
  onScroll();
  setTimeout(function(){ secs.forEach(function(s){ if(s.getBoundingClientRect().top < innerHeight * 1.2) s.classList.add("in"); }); onScroll(); }, 1200);
  }catch(err){ document.documentElement.classList.remove("fx"); if(window.console) console.warn("ficha-ux", err); }
})();

/* Tema do site: claro e o padrao; o botao troca para o escuro (vale para o site todo e fica salvo no aparelho) */
(function(){
  var host = document.querySelector(".header-inner"); if(!host) return;
  var b = document.createElement("button"); b.type = "button"; b.className = "tema-btn";
  b.innerHTML = '<svg class="sol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' + '<svg class="lua" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var meta = document.querySelector('meta[name="theme-color"]');
  function set(c){ document.documentElement.classList.toggle("claro", c); b.setAttribute("aria-label", c ? "Usar fundo escuro" : "Usar fundo claro"); if(meta) meta.content = c ? "#FFFFFF" : "#080e1b"; }
  set(document.documentElement.classList.contains("claro"));
  b.addEventListener("click", function(){ var c = !document.documentElement.classList.contains("claro"); set(c); try{ localStorage.setItem("virtus-tema", c ? "claro" : "escuro"); }catch(e){} });
  window.addEventListener("pageshow", function(){ var c = true; try{ c = localStorage.getItem("virtus-tema") !== "escuro"; }catch(e){} set(c); });
  host.appendChild(b);
})();
