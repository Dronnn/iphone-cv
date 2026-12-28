(() => {
  const { apps, home, dock, notifications } = window.SITE;
  const $ = (id) => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const framed = matchMedia('(min-width: 600px) and (min-height: 560px)');
  const phone = $('phone'), screen = $('screen'), homeEl = $('home'), pages = $('pages'), scrim = $('scrim'), folder = $('folder'), search = $('search'), sheet = $('sheet'), lock = $('lock');

  // ---------- Templates ----------
  const iconHTML = (a) => {
    if (a.folder) return `<span class="icon icon--folder">${a.folder.map((id) => iconHTML(apps[id])).join('')}</span>`;
    const art = a.icon
      ? `<img src="${a.icon}" alt="" draggable="false">`
      : `<svg viewBox="0 0 100 100" style="background:linear-gradient(${a.bg})" aria-hidden="true">${a.glyph}</svg>`;
    return `<span class="icon${a.round ? ' icon--round' : ''}">${art}</span>`;
  };
  const tileHTML = (id) => {
    const a = apps[id];
    const inner = `${iconHTML(a)}<span class="tile__label">${a.label || a.name}</span>`;
    return a.url
      ? `<a class="tile" href="${a.url}" target="_blank" rel="noopener">${inner}</a>`
      : `<button class="tile" data-open="${id}" aria-label="${a.name}">${inner}</button>`;
  };
  const heatmap = (weeks) => {
    const { levels, from } = window.GITHUB;
    const pad = new Date(from + 'T00:00:00Z').getUTCDay();
    const cells = [...' '.repeat(pad), ...levels];
    const start = Math.max(0, Math.ceil(cells.length / 7) - weeks) * 7;
    const rects = cells.slice(start).map((l, i) => l === ' ' ? ''
      : `<rect class="l${l}" x="${Math.floor(i / 7) * 13}" y="${(i % 7) * 13}" width="10.5" height="10.5" rx="2.6"/>`);
    return { box: `0 0 ${Math.ceil((cells.length - start) / 7) * 13 - 2.5} 88.5`, rects: rects.join('') };
  };
  // Call times: weekdays 10:00 to 20:00 in Yerevan (UTC+4, no daylight saving), shown in the visitor's own time, nights left out.
  const callDays = () => {
    const days = new Map();
    const today = new Date(Date.now() + 4 * 36e5).setUTCHours(0, 0, 0, 0);
    for (let d = 1; d < 14; d++) {
      const day = new Date(today + d * 864e5);
      if (day.getUTCDay() % 6 === 0) continue;
      for (let h = 10; h <= 20; h += 2) {
        const slot = new Date(+day + (h - 4) * 36e5);
        if (slot - Date.now() < 12 * 36e5 || slot.getHours() < 7) continue;
        const key = slot.toDateString();
        days.set(key, [...(days.get(key) || []), slot]);
      }
    }
    return [...days.values()].slice(0, 8);
  };
  const clock = (d, o) => d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', ...o });
  const date = (d, o) => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', ...o });
  const slotsHTML = (slots) => slots.map((s, i) => `<label class="chip"><input type="radio" name="slot" value="${+s}"${i ? '' : ' checked'}>${clock(s)}</label>`).join('');
  const callHTML = () => {
    const days = callDays();
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g, ' ');
    return `<form class="mail" data-call>
      <fieldset><legend>Day</legend><div class="days">${days.map(([s]) => `<label class="chip"><input type="radio" name="day" value="${+s}"${s === days[0][0] ? ' checked' : ''}><small>${date(s, { month: undefined, day: undefined })}</small>${date(s, { weekday: undefined })}</label>`).join('')}</div></fieldset>
      <fieldset><legend>Your time (${zone})</legend><div class="slots">${slotsHTML(days[0])}</div></fieldset>
      <p class="mail__note" aria-live="polite">${callNote(days[0][0])}</p>
      <div class="links"><button value="mail">Send by email</button><button value="telegram">Send in Telegram</button></div></form>`;
  };
  const callNote = (slot) => (clock(slot) === clock(slot, yerevan) ? '' : `In Yerevan: ${date(slot, yerevan)}, ${clock(slot, yerevan)}`);
  const siteHTML = (a) => `
    <button class="sheet__close" aria-label="Close">×</button>
    <div class="sheet__top"><h2 class="sr-only" id="sheet-title" tabindex="-1">${a.name}</h2><a href="${a.site}" target="_blank" rel="noopener">${new URL(a.site).host}</a></div>
    <iframe src="${a.site}" title="${a.name}"></iframe>`;
  const sheetHTML = (a) => {
    const part = (v, html) => (v && v.length ? html(v) : '');
    const year = a.heatmap && heatmap(53);
    return `
      <button class="sheet__close" aria-label="Close">×</button>
      <div class="sheet__top">${iconHTML(a)}<div><h2 id="sheet-title" tabindex="-1">${a.name}</h2><p class="sheet__meta">${a.meta}</p></div></div>
      <div class="sheet__body">
        ${a.status ? `<p class="status-pill">${a.status}</p>` : ''}
        ${part(a.text, (t) => `<p class="sheet__text">${t}</p>`)}
        ${year ? `<p class="sheet__text">${window.GITHUB.total} contributions in the last year.</p><div class="months" tabindex="0" aria-label="Contribution calendar"><svg class="heat" viewBox="${year.box}" aria-hidden="true">${year.rects}</svg></div>` : ''}
        ${part(a.shots, (s) => `<div class="shots" tabindex="0" aria-label="Screenshots">${s.map((src, i) => `<img src="${src}" alt="${a.name}, screenshot ${i + 1}" draggable="false">`).join('')}</div>`)}
        ${part(a.points, (p) => `<ul class="points">${p.map((t) => `<li>${t}</li>`).join('')}</ul>`)}
        ${part(a.jobs, (j) => `<ul class="jobs">${j.map(([co, role, when, what]) => `<li><h3>${co}</h3><p>${role}</p><p class="when">${when}</p>${what ? `<p>${what}</p>` : ''}</li>`).join('')}</ul>`)}
        ${part(a.reviews, (r) => `<ul class="reviews">${r.map(([who, role, how, text]) => `<li><blockquote>${text}</blockquote><p><b>${who}</b><br>${role}<br>${how}</p></li>`).join('')}</ul>`)}
        ${part(a.tags, (t) => `<dl class="tags">${t.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`)}
        ${part(a.compose, (c) => `<form class="mail" data-mail="${a.mail}">
          <fieldset><legend>What is it about?</legend><div class="chips">${c.map((t, i) => `<label class="chip"><input type="radio" name="topic" value="${t}"${i ? '' : ' checked'}>${t}</label>`).join('')}</div></fieldset>
          <label class="mail__label" for="mail-text">Message</label><textarea id="mail-text" placeholder="Hi Andreas, ..."></textarea>
          <div class="links"><button>Write email</button><button type="button" data-copy="${a.mail}" aria-live="polite">Copy address</button></div></form>`)}
        ${a.call ? callHTML() : ''}
        ${part(a.links, () => 1) ? `<div class="links${a.compose ? ' links--more' : ''}">
          ${a.links.map(([t, u]) => `<a href="${u}"${u.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`).join('')}</div>` : ''}
      </div>`;
  };

  // ---------- Home ----------
  $('grid').insertAdjacentHTML('beforeend', home.map(tileHTML).join(''));
  $('dock').innerHTML = dock.map(tileHTML).join('');
  $('projects').innerHTML = window.SITE.projects.map(tileHTML).join('');
  homeEl.querySelectorAll('.grid, .dock').forEach((g) => [...g.children].forEach((t, i) => {
    t.style.setProperty('--i', i);
    t.style.setProperty('--from', i < 2 ? '-24px' : '18px');
  }));
  $('gh-total').textContent = window.GITHUB.total;
  const mini = heatmap(13);
  $('gh-mini').setAttribute('viewBox', mini.box);
  $('gh-mini').innerHTML = mini.rects;

  // ---------- Pages ----------
  const dots = [...$('dots').children];
  const wide = () => 'wide' in phone.dataset; // two panes: both pages are on screen
  const page = () => Math.round(pages.scrollLeft / pages.clientWidth);
  const goPage = (i, smooth = !calm) => pages.scrollTo({ left: i * pages.clientWidth, behavior: smooth ? 'smooth' : 'instant' });
  const markPage = () => dots.forEach((d, i) => d.toggleAttribute('aria-current', i === page()));
  markPage();
  pages.addEventListener('scroll', markPage, { passive: true });
  dots.forEach((d, i) => d.addEventListener('click', () => goPage(i)));
  // Fingers and trackpads scroll natively; a mouse drags.
  let grab = null;
  pages.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && !e.button && !wide()) grab = { x: e.clientX, left: pages.scrollLeft, from: page(), moved: false };
  });
  addEventListener('pointermove', (e) => {
    if (!grab) return;
    const dx = (e.clientX - grab.x) * screen.offsetWidth / screen.getBoundingClientRect().width;
    if (!grab.moved && Math.abs(dx) < 8) return;
    grab.moved = true;
    grab.dx = dx;
    pages.classList.add('dragging');
    pages.scrollLeft = grab.left - dx;
  });
  addEventListener('pointerup', () => {
    if (!grab) return;
    const g = grab;
    grab = null;
    if (!g.moved) return;
    const to = Math.max(0, Math.min(dots.length - 1, g.from + (g.dx < -50 ? 1 : g.dx > 50 ? -1 : 0)));
    goPage(to);
    setTimeout(() => pages.classList.remove('dragging'), calm ? 0 : 450);
    // The click that follows a drag must not open the app under the pointer.
    const stop = (e) => { e.stopPropagation(); e.preventDefault(); };
    addEventListener('click', stop, { capture: true, once: true });
    setTimeout(() => removeEventListener('click', stop, { capture: true }), 0);
  });
  pages.addEventListener('dragstart', (e) => e.preventDefault());

  // ---------- Clock and sky ----------
  const yerevan = { timeZone: 'Asia/Yerevan' };
  const tick = () => {
    const now = new Date();
    const time = `${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, '0')}`;
    document.querySelectorAll('[data-time]').forEach((e) => { e.textContent = time; });
    document.querySelector('[data-date]').textContent = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    document.querySelector('[data-day]').textContent = date(now);
    document.querySelector('[data-yerevan]').textContent = `Yerevan ${clock(now, yerevan).replace(' ', '\u00a0')}`;
    const h = +now.toLocaleTimeString('en-GB', { ...yerevan, hour: '2-digit' }).slice(0, 2);
    // ?sky=dawn|day|dusk|night previews a wallpaper.
    document.documentElement.dataset.sky = new URLSearchParams(location.search).get('sky')
      || (h < 5 || h >= 20 ? 'night' : h < 9 ? 'dawn' : h < 17 ? 'day' : 'dusk');
    setTimeout(tick, 60000 - (now % 60000) + 30);
  };
  tick();

  // ---------- Fit and tilt ----------
  // ?device=duo|ipad starts with another device, ?fold=0.4 freezes the Duo halfway, ?turn=0.5 the iPad.
  const query = new URLSearchParams(location.search);
  const drawFold = window.Fold(screen);
  const view = { device: 'iphone', open: 0, right: 0, center: 0, run: 0, portrait: false };
  const place = () => { phone.style.translate = view.device === 'iphone' ? '' : `${view.center - (view.device === 'duo' ? 237.75 * (1 - view.open) * view.z : 0)}px -24px`; };
  // Scale and position of a device in the window, and of the text beside it.
  const measure = () => {
    if (view.device === 'iphone') return { z: framed.matches ? Math.min(1, (innerHeight - 48) / 888, (innerWidth - 48) / 435) : 1, center: 0, half: 0, intro: '' };
    const [w, h, tall] = view.device === 'duo' ? [980, 830, 669] : view.portrait ? [890, 1400, 1238] : [1250, 996, 878];
    // The text stays only while the device keeps a readable size.
    const beside = 340 + 44, rail = 110, most = Math.min(1.1, innerHeight / h);
    const z1 = Math.min(most, (innerWidth - beside - rail - 40) / w), withIntro = innerWidth >= 1080 && z1 >= Math.min(0.78, most);
    const z = withIntro ? z1 : Math.min(most, (innerWidth - rail - 24) / w);
    const left = Math.max(withIntro ? 40 : 14, (innerWidth - rail - (withIntro ? beside : 0) - w * z) / 2);
    return { z, center: left + (withIntro ? beside : 0) + w * z / 2 - innerWidth / 2, half: tall / 2, intro: withIntro ? `left:${left}px;right:auto;width:340px` : 'display:none' };
  };
  const apply = ({ z, center, half }) => {
    Object.assign(view, { z, center });
    document.documentElement.style.setProperty('--z', z);
    place();
    $('action').style.cssText = `left:${innerWidth / 2 + center}px;top:${innerHeight / 2 - 24 + half * z + (view.device === 'duo' ? 34 : 22)}px`;
  };
  const fit = () => {
    if (view.busy) return;
    const m = measure();
    $('intro').style.cssText = m.intro;
    apply(m);
  };
  fit();
  addEventListener('resize', fit);
  const tilt = (x, y) => { phone.style.setProperty('--tx', x.toFixed(2)); phone.style.setProperty('--ty', y.toFixed(2)); };
  if (!calm && matchMedia('(hover: hover)').matches) {
    document.addEventListener('pointermove', (e) => {
      const flat = !framed.matches || view.device !== 'iphone' || phone.contains(e.target) || !sheet.hidden || !layer().hidden;
      tilt(flat ? 0 : (e.clientX / innerWidth - 0.5) * 2, flat ? 0 : (e.clientY / innerHeight - 0.5) * 2);
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', () => tilt(0, 0));
  }

  // ---------- Open and close ----------
  // Rect of an element in unscaled phone-screen points.
  const local = (el) => {
    const s = screen.getBoundingClientRect(), r = el.getBoundingClientRect(), k = s.width / screen.offsetWidth;
    return { x: (r.left - s.left) / k, y: (r.top - s.top) / k, w: r.width / k, h: r.height / k };
  };
  const state = { opener: null, art: null, layerOpener: null, closing: false };
  const layer = () => (search.hidden ? folder : search);
  const syncLayers = () => {
    const s = !sheet.hidden && !state.closing, f = !layer().hidden;
    scrim.classList.toggle('on', s || f);
    scrim.style.zIndex = s ? 4 : '';
    homeEl.inert = s || f || !lock.hidden;
    folder.inert = search.inert = s;
  };

  // The app grows out of its icon: a square window at the icon opens up to the whole sheet,
  // while a copy of the icon on top of it fades away.
  const zoomFrames = () => {
    const from = local(state.art), w = sheet.offsetWidth, h = sheet.offsetHeight, k = from.w / w;
    const square = `inset(0 0 ${Math.max(0, h - w)}px 0 round ${w * (state.art.matches('.icon--round') ? 0.5 : state.art.matches('.widget') ? 0.165 : 0.27)}px)`;
    const radius = getComputedStyle(sheet).borderRadius;
    return [
      { transform: `translate(${from.x - sheet.offsetLeft}px, ${from.y - sheet.offsetTop}px) scale(${k})`, clipPath: square },
      { transform: 'none', clipPath: `inset(0 0 0 0 round ${radius})` },
    ];
  };
  const makeGhost = () => {
    const g = document.createElement('div');
    g.className = 'sheet__ghost';
    g.style.width = `${state.art.offsetWidth}px`;
    g.style.transform = `scale(${sheet.offsetWidth / state.art.offsetWidth})`;
    const copy = state.art.cloneNode(true);
    copy.style.visibility = '';
    g.append(copy);
    sheet.append(g);
    return g;
  };

  const openSheet = (id, opener) => {
    const a = apps[id];
    if (state.art) state.art.style.visibility = '';
    history.replaceState(null, '', `#${id}`);
    sheet.getAnimations().forEach((x) => x.cancel());
    Object.assign(state, { opener, art: opener.querySelector('.icon, .widget'), closing: false });
    sheet.classList.toggle('browser', !!a.site);
    sheet.innerHTML = a.site ? siteHTML(a) : sheetHTML(a);
    // With two panes the app opens across from its icon.
    const at = local(opener);
    sheet.dataset.side = wide() && homeEl.contains(opener) && at.x + at.w / 2 > screen.offsetWidth / 2 ? 'left' : 'right';
    sheet.style.setProperty('--app', a.color);
    sheet.style.transform = '';
    sheet.hidden = false;
    tilt(0, 0);
    syncLayers();
    $('sheet-title').focus({ preventScroll: true });
    const months = sheet.querySelector('.months');
    if (months) months.scrollLeft = months.scrollWidth;
    if (calm) return;
    const ghost = makeGhost();
    const frames = zoomFrames();
    state.art.style.visibility = 'hidden';
    ghost.animate([{ opacity: 1 }, { opacity: 1, offset: 0.12 }, { opacity: 0, offset: 0.5 }, { opacity: 0 }], 520);
    sheet.animate(frames, { duration: 520, easing: 'cubic-bezier(.2, .9, .25, 1)' });
  };

  const closeSheet = () => {
    if (sheet.hidden || state.closing) return;
    state.closing = true;
    history.replaceState(null, '', location.pathname + location.search);
    syncLayers();
    const done = () => {
      if (!state.closing) return;
      sheet.hidden = true;
      sheet.innerHTML = '';
      sheet.style.transform = '';
      state.art.style.visibility = '';
      state.closing = false;
      syncLayers();
      state.opener.focus({ preventScroll: true });
    };
    if (calm) { done(); return; }
    const dragged = sheet.style.transform || 'none';
    sheet.style.transform = '';
    sheet.getAnimations().forEach((x) => x.cancel());
    sheet.querySelector('.sheet__ghost')?.remove();
    const ghost = makeGhost();
    const [icon, full] = zoomFrames();
    ghost.animate([{ opacity: 0 }, { opacity: 0, offset: 0.15 }, { opacity: 1, offset: 0.6 }, { opacity: 1 }], { duration: 380, fill: 'forwards' });
    sheet.animate([{ ...full, transform: dragged }, icon], { duration: 380, easing: 'cubic-bezier(.3, .8, .3, 1)', fill: 'forwards' })
      .finished.then(done, () => {});
  };

  const openFolder = (id, opener) => {
    state.layerOpener = opener;
    $('folder-name').textContent = apps[id].name;
    $('folder-box').innerHTML = apps[id].folder.map(tileHTML).join('');
    folder.hidden = false;
    tilt(0, 0);
    syncLayers();
    $('folder-name').focus({ preventScroll: true });
    if (calm) return;
    const i = local(opener.querySelector('.icon')), f = local(folder);
    folder.style.transformOrigin = `${i.x + i.w / 2 - f.x}px ${i.y + i.h / 2 - f.y}px`;
    folder.animate([{ transform: 'translateY(-58%) scale(.2)', opacity: 0 }, { transform: 'translateY(-58%)', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2, .9, .25, 1)' });
  };
  const closeFolder = () => {
    if (folder.hidden) return;
    const done = () => { folder.hidden = true; syncLayers(); state.layerOpener.focus({ preventScroll: true }); };
    if (calm) { done(); return; }
    scrim.classList.remove('on');
    folder.animate([{ opacity: 1 }, { transform: 'translateY(-58%) scale(.2)', opacity: 0 }], { duration: 240, easing: 'ease-in' }).finished.then(done);
  };

  // Everything that opens or links somewhere, in home screen order.
  const index = [...new Set(['about', ...home, ...window.SITE.projects, ...dock].flatMap((id) => apps[id].folder || [id]))].map((id) => {
    const a = apps[id];
    const rest = [a.meta, a.text, a.points, a.tags, a.jobs, a.reviews, a.compose].flat(3).filter(Boolean).join(' ').toLowerCase();
    return { id, name: `${a.name} ${a.label || ''}`.toLowerCase(), rest };
  });
  const find = () => {
    const words = $('search-field').value.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = index
      .filter((x) => words.every((w) => x.name.includes(w) || x.rest.includes(w)))
      .sort((a, b) => words.every((w) => b.name.includes(w)) - words.every((w) => a.name.includes(w)));
    $('search-list').innerHTML = hits.map(({ id }) => {
      const a = apps[id];
      const inner = `${iconHTML(a)}<span><b>${a.name}</b><small>${a.meta || a.url.replace(/^https:\/\/(www\.)?/, '')}</small></span>`;
      return a.url ? `<a class="found" href="${a.url}" target="_blank" rel="noopener">${inner}</a>` : `<button class="found" data-open="${id}">${inner}</button>`;
    }).join('') || '<p class="search__none">Nothing found</p>';
    $('search-list').scrollTop = 0;
  };
  const openSearch = () => {
    state.layerOpener = $('search-open');
    $('search-field').value = '';
    find();
    search.hidden = false;
    tilt(0, 0);
    syncLayers();
    $('search-field').focus({ preventScroll: true });
    if (!calm) search.animate([{ transform: 'translateY(-16px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'ease-out' });
  };
  const closeSearch = () => {
    search.hidden = true;
    syncLayers();
    state.layerOpener.focus({ preventScroll: true });
  };
  $('search-open').addEventListener('click', openSearch);
  $('search-field').addEventListener('input', find);
  $('search-field').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); $('search-list').querySelector('.found')?.click(); }
  });

  const back = () => {
    if (!sheet.hidden) closeSheet();
    else if (!search.hidden) closeSearch();
    else closeFolder();
  };

  screen.addEventListener('click', (e) => {
    const tile = e.target.closest('[data-open]');
    if (tile) return (apps[tile.dataset.open].folder ? openFolder : openSheet)(tile.dataset.open, tile);
    if (e.target === scrim && wide() && !sheet.hidden && layer().hidden) {
      // The other pane stays usable: a click on an icon there swaps the open app.
      const next = [...homeEl.querySelectorAll('.tile')].find((t) => { const r = t.getBoundingClientRect(); return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom; });
      if (next && next !== state.opener) {
        if (next.href) return next.click();
        if (!apps[next.dataset.open].folder) return openSheet(next.dataset.open, next);
      }
    }
    if (e.target === scrim || e.target === folder || e.target === search || e.target === $('search-list') || e.target.closest('.sheet__close')) return back();
    const copy = e.target.closest('[data-copy]');
    if (copy) {
      const mail = () => { location.href = `mailto:${copy.dataset.copy}`; };
      if (!navigator.clipboard) return mail();
      navigator.clipboard.writeText(copy.dataset.copy).then(() => {
        copy.textContent = 'Copied';
        setTimeout(() => { copy.textContent = 'Copy address'; }, 1600);
      }, mail);
    }
  });

  sheet.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    if (e.target.matches('[data-call]')) {
      const { mail, telegram } = apps.call.call;
      const slot = new Date(+data.get('slot'));
      const when = `${date(slot)}, ${clock(slot, { timeZoneName: 'short' })}`;
      const text = `Hi Andreas, can we have a call on ${when}? ${callNote(slot)}`.trim();
      if (e.submitter?.value === 'telegram') window.open(`https://t.me/${telegram}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      else location.href = `mailto:${mail}?subject=${encodeURIComponent(`Call on ${when}`)}&body=${encodeURIComponent(text)}`;
      return;
    }
    const text = $('mail-text').value.trim();
    location.href = `mailto:${e.target.dataset.mail}?subject=${encodeURIComponent(data.get('topic'))}${text ? `&body=${encodeURIComponent(text)}` : ''}`;
  });

  sheet.addEventListener('change', (e) => {
    const form = e.target.closest('[data-call]');
    if (!form) return;
    // Days are keyed by their first slot, so a sheet left open past midnight still works.
    if (e.target.name === 'day') form.querySelector('.slots').innerHTML = slotsHTML(callDays().find((d) => d.some((s) => s.toDateString() === new Date(+e.target.value).toDateString())) || [new Date(+e.target.value)]);
    form.querySelector('.mail__note').textContent = callNote(new Date(+new FormData(form).get('slot')));
  });

  // ---------- Vertical drag, shared by the sheet and the lock screen ----------
  // onMove(dy) while dragging, onEnd(dy, velocity in px/ms, moved) on release.
  const drag = (el, accepts, onMove, onEnd) => {
    let id = null, y0 = 0, dy = 0, moved = false, last = null, v = 0;
    el.addEventListener('pointerdown', (e) => {
      if (!e.isPrimary || e.button || !accepts(e)) return;
      id = e.pointerId; y0 = e.clientY; dy = 0; v = 0; moved = false; last = e;
    });
    el.addEventListener('pointermove', (e) => {
      if (e.pointerId !== id) return;
      const k = screen.getBoundingClientRect().width / screen.offsetWidth;
      dy = (e.clientY - y0) / k;
      if (!moved && Math.abs(dy) < 6) return;
      if (!moved) { moved = true; el.setPointerCapture(id); }
      v = (e.clientY - last.clientY) / k / Math.max(1, e.timeStamp - last.timeStamp);
      last = e;
      onMove(dy);
    });
    const end = (e) => {
      if (e.pointerId !== id) return;
      id = null;
      if (e.type === 'pointercancel') onEnd(0, 0, true);
      else onEnd(dy, e.timeStamp - last.timeStamp > 90 ? 0 : v, moved);
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  };

  drag(sheet, (e) => e.target.closest('.sheet__top') && !state.closing,
    (dy) => { sheet.style.transform = `translateY(${dy > 0 ? dy : -Math.sqrt(-dy) * 2}px)`; },
    (dy, v, moved) => {
      if (!moved) return;
      if (dy > sheet.offsetHeight * 0.25 || v > 0.5) return closeSheet();
      const from = sheet.style.transform;
      sheet.style.transform = '';
      if (!calm) sheet.animate([{ transform: from }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.22, 1, .36, 1)' });
    });

  // ---------- Lock screen ----------
  let locked = true;
  const timers = [];
  const unlock = (then) => {
    if (!locked) return;
    locked = false;
    timers.forEach(clearTimeout);
    const from = { transform: lock.style.transform || 'none', opacity: lock.style.opacity || 1 };
    const done = () => {
      lock.hidden = true;
      lock.getAnimations().forEach((a) => a.cancel());
      lock.style.transform = lock.style.opacity = '';
      syncLayers();
      if (typeof then === 'function') then();
    };
    document.body.classList.add('unlocked');
    if (calm) { done(); return; }
    lock.animate([from, { transform: 'translateY(-100%)', opacity: 0 }], { duration: 360, easing: 'cubic-bezier(.3, .7, .3, 1)', fill: 'forwards' }).finished.then(done);
  };
  const lockPhone = () => {
    if (locked) return;
    locked = true;
    if (!search.hidden) closeSearch();
    closeFolder();
    closeSheet();
    lock.hidden = false;
    document.body.classList.remove('unlocked');
    syncLayers();
    if (!calm) lock.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' });
  };
  $('side-key').addEventListener('click', () => (locked ? unlock() : lockPhone()));

  // Opens an item by id from its own icon, or from the folder that holds it.
  const openById = (id) => {
    const holder = homeEl.querySelector(`[data-open="${id}"]`) ? id : [...home, ...window.SITE.projects, ...dock].find((k) => k === id || apps[k].folder?.includes(id)) || id;
    const tile = homeEl.querySelector(`[data-open="${holder}"]`);
    if (!tile) return;
    if ($('projects').contains(tile)) goPage(1, false);
    (apps[id].folder ? openFolder : openSheet)(id, tile);
  };

  syncLayers();
  notifications.forEach((n, i) => timers.push(setTimeout(() => {
    $('notifications').insertAdjacentHTML('beforeend', `<button class="note" data-note="${n.app}">${iconHTML(apps[n.app])}<span><b>${n.title}</b><span>${n.text}</span></span></button>`);
  }, calm ? 0 : 500 + i * 1100)));

  let pressedNote = null;
  drag(lock, (e) => { pressedNote = e.target.closest('[data-note]')?.dataset.note; return locked; },
    (dy) => {
      const y = dy < 0 ? dy : Math.sqrt(dy) * 2;
      lock.style.transform = `translateY(${y}px)`;
      lock.style.opacity = 1 + Math.min(0, y) / lock.offsetHeight;
    },
    (dy, v, moved) => {
      if (!moved && pressedNote) return unlock(() => openById(pressedNote));
      if (!moved || dy < -lock.offsetHeight * 0.16 || v < -0.4) return unlock();
      const from = { transform: lock.style.transform, opacity: lock.style.opacity };
      lock.style.transform = lock.style.opacity = '';
      if (!calm) lock.animate([from, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.22, 1, .36, 1)' });
    });
  $('unlock').addEventListener('click', unlock);
  lock.addEventListener('wheel', (e) => { if (Math.abs(e.deltaY) > 20) unlock(); }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (locked) {
      const note = document.activeElement.closest?.('[data-note]')?.dataset.note;
      if (['Enter', ' ', 'ArrowUp', 'Escape'].includes(e.key) && !document.activeElement.closest?.('.intro, #side-key, #devices, #action')) {
        e.preventDefault();
        unlock(note && e.key !== 'Escape' ? () => openById(note) : undefined);
      }
    } else if (e.key === 'Escape') back();
    else if (homeEl.inert) return;
    else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') goPage(page() + (e.key === 'ArrowRight' ? 1 : -1));
    else if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); openSearch(); }
  });

  // ---------- Devices ----------
  const showFold = (e) => {
    view.open = e;
    drawFold(e);
    place();
  };
  const setWide = (on) => {
    phone.toggleAttribute('data-wide', on);
    phone.dataset.right = view.right;
    if (!on) goPage(view.right, false);
    markPage();
  };
  // The page in view stays where it is, the other one appears on the left.
  const fold = (to) => {
    cancelAnimationFrame(view.run);
    $('action').textContent = to ? 'Fold' : 'Unfold';
    if (to && !wide()) { view.right = page(); setWide(true); }
    if (!to && sheet.dataset.side === 'left') closeSheet();
    const from = view.open, time = calm ? 1 : 1250 * Math.abs(to - from), start = performance.now();
    const step = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / time));
      showFold(from + (to - from) * (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2));
      if (t < 1) view.run = requestAnimationFrame(step);
      else if (!to) setWide(false);
    };
    view.run = requestAnimationFrame(step);
    view.target = to;
  };
  const applyDevice = (name) => {
    cancelAnimationFrame(view.run);
    const right = wide() ? view.right : page();
    phone.style.transition = 'none';
    Object.assign(view, { device: name, open: 0, target: 0, center: 0, portrait: false, right });
    if (name === 'iphone') delete phone.dataset.device; else phone.dataset.device = name;
    screen.style.clipPath = '';
    phone.removeAttribute('data-portrait');
    $('slab').style.transform = '';
    setWide(false);
    if (name === 'duo') showFold(0);
    $('action').hidden = name === 'iphone';
    $('action').textContent = name === 'ipad' ? 'Rotate' : 'Unfold';
    $('devices').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.device === name));
    tilt(0, 0);
    fit();
    goPage(view.right, false);
    phone.offsetWidth;
    phone.style.transition = '';
  };
  // iPad: the body turns by a quarter, the picture stays upright and everything on it glides to its new place.
  const turnParts = () => [...homeEl.querySelectorAll('.page.now :is(.tile, .page__head > *), .dock, .pager'), ...lock.children, ...document.querySelectorAll('.status > span, .wall__ararat')];
  const middle = () => {
    const s = screen.getBoundingClientRect(), k = s.width / screen.offsetWidth;
    return turnParts().map((el) => {
      const r = el.getBoundingClientRect();
      return r.width ? [(r.left + r.width / 2 - s.left - s.width / 2) / k, (r.top + r.height / 2 - s.top - s.height / 2) / k] : null;
    });
  };
  const rotate = (freeze) => {
    if (view.busy) return;
    const now = page(), from = { z: view.z, center: view.center, half: view.portrait ? 619 : 439 }, hadIntro = $('intro').offsetWidth > 0;
    [...pages.children].forEach((p, i) => p.classList.toggle('now', i === now));
    const before = middle();
    view.busy = true;
    view.portrait = !view.portrait;
    phone.style.transition = 'none';
    phone.toggleAttribute('data-portrait', view.portrait);
    phone.toggleAttribute('data-turning', true);
    const to = measure(), after = middle(), intro = $('intro'), keep = to.intro !== 'display:none';
    if (hadIntro || keep) {
      const left = hadIntro ? intro.style.left : '';
      if (keep) intro.style.cssText = to.intro;
      const slide = keep && left ? { translate: `${parseFloat(left) - parseFloat(intro.style.left)}px 0` } : {};
      if (!calm) intro.animate(hadIntro && keep ? [slide, { translate: '0 0' }] : keep ? [{ opacity: 0 }, { opacity: 0, offset: 0.7 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0, offset: 0.25 }, { opacity: 0 }], { duration: 900, easing: hadIntro && keep ? 'cubic-bezier(.65, 0, .35, 1)' : 'linear' });
    }
    const glides = turnParts().map((el, i) => before[i] && after[i] && el.animate(
      [{ translate: `${before[i][0] - after[i][0]}px ${before[i][1] - after[i][1]}px` }, { translate: '0px 0px' }], { duration: 1000, fill: 'both' })).filter(Boolean);
    glides.forEach((g) => g.pause());
    const draw = (e) => {
      const deg = 90 * (view.portrait ? e : 1 - e), a = deg * Math.PI / 180, mix = (k) => from[k] + (to[k] - from[k]) * e;
      const dot = (x, y) => `${(screen.offsetWidth / 2 + x * Math.cos(a) - y * Math.sin(a)).toFixed(1)} ${(screen.offsetHeight / 2 + x * Math.sin(a) + y * Math.cos(a)).toFixed(1)}`;
      const w = 597, h = 417, r = 27, arc = (x, y) => `A${r} ${r} 0 0 1 ${dot(x, y)}`;
      $('slab').style.transform = `rotate(${deg}deg)`;
      screen.style.clipPath = `path("M${dot(r - w, -h)}L${dot(w - r, -h)}${arc(w, r - h)}L${dot(w, h - r)}${arc(w - r, h)}L${dot(r - w, h)}${arc(-w, h - r)}L${dot(-w, r - h)}${arc(r - w, -h)}Z")`;
      // The picture lags behind the body a little and then levels out.
      homeEl.style.rotate = `${(view.portrait ? 1 : -1) * 7 * Math.sin(Math.PI * e) * (1 - e)}deg`;
      // At 45 degrees the body is taller than the window, so it steps back for a moment.
      apply({ z: mix('z') * (1 - 0.19 * Math.sin(Math.PI * e)), center: mix('center'), half: mix('half') });
      glides.forEach((g) => { g.currentTime = e * 1000; });
    };
    const done = () => {
      glides.forEach((g) => g.cancel());
      homeEl.style.rotate = screen.style.clipPath = '';
      phone.removeAttribute('data-turning');
      goPage(now, false);
      view.busy = false;
      fit();
      phone.offsetWidth;
      phone.style.transition = '';
    };
    if (freeze !== undefined) return draw(freeze);
    const start = performance.now(), time = calm ? 1 : 900;
    const step = (at) => {
      const t = Math.min(1, Math.max(0, (at - start) / time));
      draw(t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
      if (t < 1) requestAnimationFrame(step); else done();
    };
    requestAnimationFrame(step);
  };
  const act = () => (view.device === 'ipad' ? rotate() : fold(view.target ? 0 : 1));
  const setDevice = async (name) => {
    if (name === view.device) return act();
    if (view.busy) return;
    view.busy = true;
    const layers = !sheet.hidden || !layer().hidden;
    if (!search.hidden) closeSearch();
    closeFolder();
    closeSheet();
    if (!calm) await phone.animate([{ opacity: 1 }, { opacity: 0 }], { duration: layers ? 400 : 180, easing: 'ease-in', fill: 'forwards' }).finished;
    view.busy = false;
    applyDevice(name);
    phone.getAnimations().forEach((a) => a.cancel());
    if (!calm) phone.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
  };
  $('devices').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setDevice(b.dataset.device); });
  $('action').addEventListener('click', () => act());
  framed.addEventListener('change', () => { if (!framed.matches) applyDevice('iphone'); });
  if (framed.matches && ['duo', 'ipad'].includes(query.get('device'))) applyDevice(query.get('device'));
  if (view.device === 'duo' && query.has('fold')) { setWide(true); showFold(+query.get('fold')); view.target = 1; $('action').textContent = 'Fold'; }
  if (view.device === 'ipad' && query.has('turn')) { if (+query.get('turn') === 1 || !+query.get('turn')) { if (+query.get('turn')) { view.portrait = true; phone.toggleAttribute('data-portrait', true); $('slab').style.transform = 'rotate(90deg)'; fit(); } } else rotate(+query.get('turn')); }

  // A link such as /#mimodays opens that app right away.
  const linked = location.hash.slice(1);
  if (Object.hasOwn(apps, linked) && !apps[linked].url) {
    locked = false;
    timers.forEach(clearTimeout);
    lock.hidden = true;
    document.body.classList.add('unlocked');
    syncLayers();
    openById(linked);
  }
})();
