/* Runs the whole site as one document: each page is a <template>, chosen by the
   name after # in the address. Used only by: node build.mjs --hosted <folder> */
(() => {
  const site = document.getElementById('site');
  let shown = '', section = '', query = '';

  const goTo = (id) => {
    const el = id && document.getElementById(id);
    if (el) { el.scrollIntoView(); if (id === 'main') el.focus(); } else scrollTo({ top: 0, behavior: 'instant' });
  };

  function show() {
    const name = location.hash.slice(1) || 'home';
    const view = document.getElementById(`view-${name}`) || document.getElementById('view-home');
    if (view.id !== shown || query) {
      shown = view.id;
      document.documentElement.lang = view.dataset.lang;
      document.title = view.dataset.title;
      site.replaceChildren(view.content.cloneNode(true));
      window.startPage(query);
      window.startCard();
      window.Kantha.start(site);
      window.startTale();
      if (!section) scrollTo({ top: 0, behavior: 'instant' });
    }
    if (section) requestAnimationFrame(((s) => () => goTo(s))(section));
    section = query = '';
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const href = a.getAttribute('href');
    if (href.startsWith('#')) { e.preventDefault(); return goTo(href.slice(1)); }
    const m = href.match(/^(\.\.\/|bn\/)?([\w-]+)\.html(\?[^#]*)?(?:#(.*))?$/);
    if (!m) return;
    e.preventDefault();
    e.stopPropagation();
    const bn = (document.documentElement.lang === 'bn') !== !!m[1];
    const name = (bn ? 'bn-' : '') + (m[2] === 'index' ? 'home' : m[2]);
    query = m[3] || ''; section = m[4] || '';
    if (location.hash === `#${name}`) show(); else location.hash = name;
  }, true);
  addEventListener('hashchange', show);
  show();
})();
