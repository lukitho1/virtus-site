(() => {
  const root = document.documentElement;
  const find = selector => document.querySelector(selector);
  const toggle = find('#tema');
  const menu = find('#menu');
  const nav = find('#navegacao');

  function syncTheme() {
    const light = root.classList.contains('claro');
    toggle.title = light ? 'Usar tema escuro' : 'Usar tema claro';
    toggle.setAttribute('aria-label', toggle.title);
    find('meta[name="theme-color"]').content = light ? '#ffffff' : '#0b1427';
  }
  toggle.addEventListener('click', () => {
    const light = root.classList.toggle('claro');
    try { localStorage.setItem('virtus-tema', light ? 'claro' : 'escuro'); } catch {}
    syncTheme();
  });
  syncTheme();

  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  find('#print')?.addEventListener('click', () => window.print());
  find('.copy')?.addEventListener('click', async e => {
    const span = e.currentTarget.querySelector('span');
    const url = find('link[rel="canonical"]').href;
    try {
      await navigator.clipboard.writeText(url);
      span.textContent = 'Link copiado';
      setTimeout(() => { span.textContent = 'Copiar link'; }, 2400);
    } catch {
      window.prompt('Copie o link do artigo', url);
    }
  });

  const grid = find('.mol-grid');
  if (grid) {
    const field = find('#pesquisa');
    const reset = find('#reset');
    const buttons = [...document.querySelectorAll('[data-filter]')];
    const more = find('#mais');
    const size = Number(grid.dataset.size);
    const normal = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
      .replace(/[-‐+]/g,'').trim();
    const entries = [...grid.children].map(node => ({
      node, topic:node.dataset.topic, words:normal(node.dataset.search+' '+node.textContent)
    }));
    let topic = '', limit = size;

    function render() {
      const term = normal(field.value);
      const tokens = term.split(/\s+/);
      let hits = 0;
      for (const item of entries) {
        const match = (!topic || topic === item.topic) && tokens.every(t => item.words.includes(t));
        if (match) hits++;
        item.node.hidden = !match || hits > limit;
      }
      for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === topic));
      more.hidden = hits <= limit;
      reset.hidden = !field.value && !topic;
      find('.results [role="status"]').textContent = !hits
        ? 'Nenhuma molécula encontrada. Tente outro termo ou categoria.'
        : hits === 1 ? '1 molécula encontrada' : 'Exibindo '+Math.min(hits,limit)+' de '+hits+' moléculas';
    }

    field.addEventListener('input', () => { limit = size; render(); });
    buttons.forEach(btn => btn.addEventListener('click', () => {
      topic = btn.dataset.filter;
      limit = size;
      render();
    }));
    more.addEventListener('click', () => {
      const visible = new Set([...grid.children].filter(node => !node.hidden));
      limit += size;
      render();
      const next = [...grid.children].find(node => !node.hidden && !visible.has(node));
      if (next) next.querySelector('a').focus({preventScroll:true});
    });
    reset.addEventListener('click', () => {
      field.value = '';
      topic = '';
      limit = size;
      render();
      field.focus();
    });
    render();
    window.addEventListener('pageshow', render);

    // Mantém os endereços antigos salvos pelos leitores.
    function legacyLink() {
      const key = location.hash.slice(1).replace(/^ficha\//,'');
      if (!key) return;
      if (/^artigo-[\w-]+$/.test(key) && find('.hero')) return location.replace('artigos/'+key.slice(7)+'/');
      if (['bpc-tb', 'glow', 'klow', 'illumineuro'].includes(key)) return location.replace(find('.brand').href+'#associacoes');
      if (key === 'ipamorelin-cjc') return location.replace(find('.brand').href+'protocolos/ipamorelin/');
      const molecule = entries.find(x => x.node.querySelector('a').href.endsWith('/protocolos/'+key+'/'));
      if (molecule && !document.getElementById(key)) location.replace(molecule.node.querySelector('a').href);
    }
    window.addEventListener('hashchange', legacyLink);
    legacyLink();
  }
  if (find('.hero')) {
    const sections = ['artigos','biblioteca','calculadora'];
    const links = [...nav.children];
    function highlight() {
      let section = 0;
      sections.forEach((id, i) => {
        if (document.getElementById(id).getBoundingClientRect().top <= 140) section = i;
      });
      links.forEach((link,i) => link.classList.toggle('ativo', i === section));
    }
    window.addEventListener('scroll', highlight, {passive:true});
    highlight();
  }
  if (window.VIRTUS_UMAMI_ID) {
    const script = document.createElement('script');
    script.src = 'https://cloud.umami.is/script.js';
    script.dataset.websiteId = window.VIRTUS_UMAMI_ID;
    document.head.appendChild(script);
  }
})();
