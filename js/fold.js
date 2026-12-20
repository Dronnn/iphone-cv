// iPhone Duo: draws the device at any point between folded (0) and open (1).
// The picture on the screen never moves. The cover panel turns around the hinge in front of it,
// so each frame only changes what is visible (a clip), how blurred it is and where the bezels are.
(() => {
  const W = 475.5, H = 669;            // one half of the inner display, pt
  const BEZEL = 10, RIM = 3, THICK = 9; // black border, metal edge, half thickness
  const EYE = 3600, BLEED = 130;       // camera distance, content kept beyond the screen edge
  const FREE = 56, SPINE = 8;          // corner radii: free side and hinge side of the cover
  const PEAK = 26, RADII = [1.5, 4, 10, 20];

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (v) => { const t = clamp(v); return t * t * (3 - 2 * t); };

  // Rounded rectangle as points, radii: hinge side, free side.
  const rounded = (x0, y0, x1, y1, rh, rf) => {
    const arc = (cx, cy, r, a) => Array.from({ length: 9 }, (_, i) => {
      const t = (a + i * 11.25) * Math.PI / 180;
      return [cx + r * Math.cos(t), cy + r * Math.sin(t)];
    });
    return [...arc(x1 - rf, y0 + rf, rf, 270), ...arc(x1 - rf, y1 - rf, rf, 0), ...arc(x0 + rh, y1 - rh, rh, 90), ...arc(x0 + rh, y0 + rh, rh, 180)];
  };
  const path = (pts) => `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;

  window.Fold = (screen) => {
    const part = (side) => {
      const el = document.createElement('div');
      el.className = `fold-blur fold-blur--${side}`;
      el.innerHTML = RADII.map((r) => `<i style="-webkit-backdrop-filter:blur(${r}px);backdrop-filter:blur(${r}px)"></i>`).join('');
      screen.append(el);
      return el;
    };
    const blur = { left: part('left'), right: part('right') };
    screen.insertAdjacentHTML('afterend', `<svg class="fold" aria-hidden="true">
      <defs>
        <clipPath id="fold-under"><path clip-rule="evenodd"/></clipPath>
        <clipPath id="fold-side"><path clip-rule="evenodd"/></clipPath>
        <linearGradient id="fold-l" x1="1" x2="0"><stop stop-opacity=".35"/><stop offset="1"/></linearGradient>
        <linearGradient id="fold-r" x1="0" x2="1"><stop stop-opacity="0"/><stop offset="1"/></linearGradient>
        <linearGradient id="fold-c" x1="0" x2="1"><stop stop-opacity="0"/><stop offset=".5" stop-opacity=".13"/><stop offset="1" stop-opacity="0"/></linearGradient>
      </defs>
      <g clip-path="url(#fold-under)"><path class="fold__dim"/><path class="fold__rim" fill-rule="evenodd"/><path class="fold__bezel" fill-rule="evenodd"/></g>
      <g><path class="fold__dim"/><path class="fold__rim" fill-rule="evenodd"/><path class="fold__bezel" fill-rule="evenodd"/><path class="fold__edge" clip-path="url(#fold-side)"/></g>
      <rect class="fold__crease" x="${W - 14}" width="28" height="${H}" fill="url(#fold-c)"/></svg>`);
    const svg = screen.nextElementSibling;
    const [under, side] = svg.querySelectorAll('clipPath path'), crease = svg.querySelector('.fold__crease');
    const [base, cover] = svg.querySelectorAll('g'), around = 'M-900-900H2800V2400H-900Z';
    const set = (g, dim, opacity, ring) => {
      const [d, rim, bezel] = g.children;
      d.setAttribute('d', ring.screen);
      d.setAttribute('fill', dim);
      d.setAttribute('opacity', opacity.toFixed(3));
      rim.setAttribute('d', ring.body + ring.inner);
      bezel.setAttribute('d', ring.inner + ring.screen);
    };
    const faces = (project, x0, hinge) => {
      const ring = (grow, r) => path(rounded(x0 - (hinge ? grow : 0), -grow, W + grow, H + grow, hinge ? r + grow / 2 : 0, FREE + grow).map(project));
      return { screen: ring(0, SPINE), inner: ring(BEZEL, SPINE), body: ring(BEZEL + RIM, SPINE) };
    };
    const soften = (el, amount) => {
      el.hidden = amount < 0.02;
      [...el.children].forEach((layer, i) => {
        const at = Math.cbrt(RADII[i] / (PEAK * Math.max(amount, 0.001)));
        layer.hidden = at > 1.2;
        layer.style.setProperty('--from', `${(at * 72).toFixed(1)}%`);
        layer.style.setProperty('--to', `${(at * 118).toFixed(1)}%`);
      });
    };

    return (e) => {
      const turn = Math.PI * e, deg = 180 * e, sin = Math.sin(turn), cos = Math.cos(turn);
      const eye = W / 2 * (1 - e);
      const view = (x, y, z) => {
        const k = EYE / (EYE - z);
        return [W + eye + (x - eye) * k, H / 2 + (y - H / 2) * k];
      };
      const outside = EYE * cos - eye * sin > THICK; // which face of the cover looks at us
      const lift = outside ? THICK : 0;
      const at = (h) => ([u, y]) => view(u * cos - h * sin, y, u * sin + h * cos);
      const onCover = at(lift);
      const right = faces(([x, y]) => view(x, y, 0), 0, false);
      const turned = faces(onCover, 0, outside);

      screen.style.clipPath = `path("${right.screen}${outside ? turned.screen : path(rounded(0, 0, W, H, 0, FREE).map(onCover).reverse())}")`;
      under.setAttribute('d', around + (outside ? turned.body : ''));
      set(base, '#000', 0.6 * (1 - smooth(deg / 105)), right);
      set(cover, outside ? 'url(#fold-r)' : 'url(#fold-l)', outside ? 0.35 * sin : 0.8 * (1 - smooth((deg - 85) / 92)), turned);
      // The side of the panel: its outline repeated through the thickness, behind the face we see.
      side.setAttribute('d', around + turned.body);
      cover.children[3].setAttribute('d', sin < 0.01 ? '' : [0, 2, 4, 6, 8, THICK].map((h) => faces(at(h), 0, outside).body).join(''));
      crease.setAttribute('opacity', smooth((deg - 120) / 60).toFixed(2));
      soften(blur.right, deg < 112 ? Math.sin(Math.PI * deg / 112) : 0);
      soften(blur.left, deg > 80 ? sin ** 0.8 : 0);
      screen.style.setProperty('--wall', (0.5 + 0.5 * clamp(e / 0.6)).toFixed(3));
      screen.style.setProperty('--shift', `${(-W / 2 * smooth((e - 0.3) / 0.7)).toFixed(1)}px`);
    };
  };
})();
