/* Insira apenas o Website ID público do Umami Cloud. Vazio desativa as métricas. */
(() => {
  const websiteId = "90b51763-a1b3-4597-ae25-086a71afafe6";
  if (!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(websiteId)) return;
  if (!["virtusbiohacking.com", "www.virtusbiohacking.com"].includes(location.hostname)) return;
  if (document.querySelector('meta[name="robots"][content*="noindex"]')) return;
  if (navigator.doNotTrack === "1" || navigator.globalPrivacyControl === true) return;

  // Os artigos da página antiga abrem em uma janela na própria home.
  // Use a mesma URL editorial nas duas versões para preservar a série histórica.
  function pagePath() {
    if (!document.getElementById("artRead")) return location.pathname;
    const key = location.hash.slice(1);
    if (key === "artigos" || key === "calculadora") return "/" + key + "/";
    const article = /^artigo-([a-z0-9-]+)$/.exec(key);
    if (article && document.getElementById("tpl-" + article[1])) {
      return "/artigos/" + article[1] + "/";
    }
    return "/";
  }

  let lastView;
  window.umamiConfig = {
    excludeSearch: true,
    excludeHash: true,
    doNotTrack: true,
    beforeSend(type, payload) {
      const path = pagePath();
      // Não registrar a home intermediária de um link antigo para um artigo.
      if (document.querySelector(".hero .hero-content") && location.hash.startsWith("#artigo-")) return false;
      if (!payload.name) {
        if (lastView === path) return false;
        lastView = path;
      }
      // Preservar somente a origem do tráfego, sem buscas ou parâmetros.
      let referrer = "";
      if (payload.referrer) {
        try { referrer = new URL(payload.referrer, location.origin).origin; } catch {}
      }
      return { ...payload, url: location.origin + path, referrer };
    }
  };
  window.VIRTUS_UMAMI_ID = websiteId;

  function prepare() {
    if (document.getElementById("artRead")) {
      // Esta versão já registra o evento comunidade ao clicar.
      window.addEventListener("hashchange", () => window.umami?.track());
      return;
    }
    for (const link of document.querySelectorAll('a[href^="https://chat.whatsapp.com/"]')) {
      const origin = link.closest(".topo") ? "menu"
        : link.closest(".highlights") ? "destaques"
        : link.closest(".reading") ? "fim_artigo"
        : link.closest(".archive") ? "indice_artigos"
        : "comunidade";
      link.dataset.umamiEvent = "comunidade";
      link.dataset.umamiEventOrigem = origin;
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", prepare, {once:true});
  else prepare();
})();
