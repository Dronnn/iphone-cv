// The store app: tabs, product pages and the buttons of an App Store, inside the sheet drawn by js/site.js.
window.Store = (sheet, iconHTML) => {
  const { apps } = window.SITE;
  const data = apps.store;
  const item = (x) => {
    const own = apps[x.id] || {};
    return { ...own, ...x, name: x.name || own.name, icon: x.icon || own.icon, shots: own.shots || [], text: x.text || own.text, points: x.points || own.points, links: own.links || [] };
  };
  const ios = data.ios.map((x) => ({ ...item(x), get: apps[x.id].links[0][1] }));
  const mac = data.mac.map(item);
  const all = [...ios, ...mac];
  const byId = (id) => all.find((a) => a.id === id);
  const out = 'target="_blank" rel="noopener"';

  const get = (a) => (a.get
    ? `<a class="get" href="${a.get}" ${out} aria-label="Get ${a.name} on the App Store">Get</a>`
    : '<span class="get get--soon">Soon</span>');
  const row = (a) => `<li class="row"><button class="row__open" data-product="${a.id}">${iconHTML(a)}<span><b>${a.name}</b><small>${a.tagline}</small></span></button>${get(a)}</li>`;
  const rows = (list) => `<ul class="rows">${list.map(row).join('')}</ul>`;
  const strip = (a, n) => a.shots.slice(0, n).map((src) => `<img src="${src}" alt="" draggable="false">`).join('');
  const feature = (a, title) => `<article class="feature" style="--app:${a.color}">
    <button class="feature__open" data-product="${a.id}"><small>${a.category}</small><b>${title}</b><span class="feature__shots">${strip(a, 3)}</span></button>
    <div class="feature__foot">${rows([a])}</div></article>`;
  const site = `<p class="store__more"><a href="${data.site}" ${out}>Open store.mrmaier.com</a></p>`;

  const tabs = {
    today: ['Today', '<path d="M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM8 8h8M8 12h8M8 16h5"/>', () => `
      ${feature(byId('mimodays'), 'Your life, in little pieces')}
      <section class="panel"><small>Coming soon</small><h3>New apps for Mac</h3>${rows(mac)}</section>
      ${feature(byId('emotionalcam'), 'Effects all around you')}${site}`],
    apps: ['Apps', '<path d="m12 3 9 5-9 5-9-5 9-5ZM3 12.5l9 5 9-5M3 17l9 5 9-5"/>', () => `
      <p class="store__lead">For iPhone and iPad. These open in the App Store.</p>
      ${ios.map((a) => `<section class="listed"><ul class="rows">${row(a)}</ul>${a.shots.length > 2 ? `<button class="listed__shots" data-product="${a.id}" tabindex="-1" aria-hidden="true">${strip(a, 3)}</button>` : ''}</section>`).join('')}${site}`],
    mac: ['Mac', '<path d="M5 5h14a1 1 0 0 1 1 1v10H4V6a1 1 0 0 1 1-1ZM2 19h20"/>', () => `
      <p class="store__lead">Coming to my own store, no App Store needed.</p>
      ${rows(mac)}${site}`],
  };

  const product = (a) => `
    <div class="product__top">${iconHTML(a)}<div><h2 id="sheet-title" tabindex="-1">${a.name}</h2><p>${a.tagline}</p>${get(a)}</div></div>
    <dl class="facts">${[['Category', a.category], ['Works on', a.works], ['Requires', a.requires], ['Developer', 'Andrew Maier']].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    ${a.shots.length ? `<div class="shots" tabindex="0" aria-label="Screenshots">${a.shots.map((src, i) => `<img src="${src}" alt="${a.name}, screenshot ${i + 1}" draggable="false">`).join('')}</div>` : ''}
    <p class="sheet__text">${a.text}</p>
    <ul class="points">${a.points.map((t) => `<li>${t}</li>`).join('')}</ul>
    <div class="product__links">${[...a.links.slice(a.get ? 1 : 0), ...(a.get ? [] : [['Page in the store', `${data.site}apps/${a.id}/`]])].map(([t, u]) => `<a href="${u}" ${out}>${t}</a>`).join('')}</div>`;

  let tab = 'today', from = null, kept = 0;
  const body = () => sheet.querySelector('.store__body');
  const draw = (html, title, back) => {
    sheet.querySelector('.store__head').innerHTML = back
      ? `<button class="store__back" data-store-back><svg viewBox="0 0 12 20" width="11" height="18" aria-hidden="true"><path d="M10 2 2 10l8 8"/></svg>${back}</button>`
      : `${title === 'Today' ? `<p>${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>` : ''}<h2 id="sheet-title" tabindex="-1">${title}</h2>`;
    body().innerHTML = html;
    body().scrollTop = 0;
    sheet.querySelectorAll('[data-tab]').forEach((b) => b.toggleAttribute('aria-current', b.dataset.tab === tab));
  };
  const showTab = (id) => { tab = id; from = null; draw(tabs[id][2](), tabs[id][0]); };
  const slide = (x) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    body().animate([{ transform: `translateX(${x}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.22, 1, .36, 1)' });
  };

  sheet.addEventListener('click', (e) => {
    const to = e.target.closest('[data-tab], [data-product], [data-store-back]');
    if (!to) return;
    if (to.dataset.tab) { showTab(to.dataset.tab); return; }
    if (to.dataset.product) {
      kept = body().scrollTop;
      from = to.dataset.product;
      draw(product(byId(from)), '', tabs[tab][0]);
      slide(60);
      document.getElementById('sheet-title').focus({ preventScroll: true });
      return;
    }
    const id = from;
    showTab(tab);
    body().scrollTop = kept;
    slide(-60);
    body().querySelector(`[data-product="${id}"]`)?.focus({ preventScroll: true });
  });

  return {
    html: () => `
      <button class="sheet__close" aria-label="Close">×</button>
      <div class="sheet__top store__head"></div>
      <div class="sheet__body store__body"></div>
      <nav class="tabs" aria-label="Store">${Object.entries(tabs).map(([id, [name, path]]) => `<button data-tab="${id}"><svg viewBox="0 0 24 24" width="25" height="25" aria-hidden="true">${path}</svg>${name}</button>`).join('')}</nav>`,
    start: () => showTab('today'),
  };
};
