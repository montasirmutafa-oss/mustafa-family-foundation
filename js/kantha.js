/* Kantha quilting.
   In a nakshi kantha, rows of running stitch echo outward from each motif until
   they fill the cloth. This does the same: it measures the distance from every
   point to the nearest motif or text block, then sews along lines of equal distance.

   Markup: <div data-cloth> containing <canvas>, [data-seed] SVGs and [data-flat] blocks. */
(() => {
  const CELL = 3;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const state = new WeakMap();

  const rgb = (s) => s.match(/[\d.]+/g).slice(0, 3).map(Number);
  function readColour(el, name) {
    const probe = document.createElement('i');
    probe.style.color = `var(${name})`;
    el.append(probe);
    const c = getComputedStyle(probe).color;
    probe.remove();
    return c;
  }

  // Exact Euclidean distance transform (Felzenszwalb and Huttenlocher), one axis.
  function edt1d(f, n, v, z, out) {
    let k = 0;
    v[0] = 0; z[0] = -1e20; z[1] = 1e20;
    for (let q = 1; q < n; q++) {
      let s;
      do {
        const r = v[k];
        s = (f[q] + q * q - f[r] - r * r) / (2 * q - 2 * r);
      } while (s <= z[k] && --k > -1);
      k++;
      v[k] = q; z[k] = s; z[k + 1] = 1e20;
    }
    k = 0;
    for (let q = 0; q < n; q++) {
      while (z[k + 1] < q) k++;
      out[q] = (q - v[k]) ** 2 + f[v[k]];
    }
  }

  function distance(alpha, W, H) {
    const g = new Float64Array(W * H);
    for (let i = 0; i < g.length; i++) g[i] = alpha[i * 4 + 3] > 90 ? 0 : 1e9;
    const n = Math.max(W, H);
    const f = new Float64Array(n), o = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1);
    for (let x = 0; x < W; x++) {
      for (let y = 0; y < H; y++) f[y] = g[y * W + x];
      edt1d(f, H, v, z, o);
      for (let y = 0; y < H; y++) g[y * W + x] = o[y];
    }
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) f[x] = g[y * W + x];
      edt1d(f, W, v, z, o);
      for (let x = 0; x < W; x++) g[y * W + x] = Math.sqrt(o[x]) * CELL;
    }
    return g;
  }

  // Marching squares, joined into continuous lines so stitches run evenly.
  function contours(g, W, H, gap) {
    const levels = new Map();
    const link = (lv, a, b) => {
      let m = levels.get(lv);
      if (!m) levels.set(lv, (m = new Map()));
      for (const [p, q] of [[a, b], [b, a]]) {
        const e = m.get(p.id);
        if (e) e.to.push(q.id); else m.set(p.id, { x: p.x, y: p.y, to: [q.id] });
      }
    };
    for (let y = 0; y < H - 1; y++) for (let x = 0; x < W - 1; x++) {
      const i = y * W + x, a = g[i], b = g[i + 1], c = g[i + W + 1], d = g[i + W];
      const lo = Math.min(a, b, c, d), hi = Math.max(a, b, c, d);
      // The small offset keeps a row from landing exactly on grid points, which would break it.
      for (let k = Math.max(1, Math.ceil((lo - 0.37) / gap)); k * gap + 0.37 < hi; k++) {
        const L = k * gap + 0.37, pts = [];
        const cross = (p, q) => (p < L) !== (q < L);
        if (cross(a, b)) pts.push({ id: i * 2, x: x + (L - a) / (b - a), y });
        if (cross(b, c)) pts.push({ id: (i + 1) * 2 + 1, x: x + 1, y: y + (L - b) / (c - b) });
        if (cross(d, c)) pts.push({ id: (i + W) * 2, x: x + (L - d) / (c - d), y: y + 1 });
        if (cross(a, d)) pts.push({ id: i * 2 + 1, x, y: y + (L - a) / (d - a) });
        for (let j = 0; j + 1 < pts.length; j += 2) link(k, pts[j], pts[j + 1]);
      }
    }
    const lines = [];
    for (const [k, m] of levels) {
      const seen = new Set();
      const walk = (start) => {
        const pts = [];
        let id = start;
        while (id !== undefined && !seen.has(id)) {
          seen.add(id);
          const n = m.get(id);
          pts.push([n.x * CELL, n.y * CELL]);
          id = n.to.find((t) => !seen.has(t));
        }
        if (pts.length > 3) lines.push({ k, pts });
      };
      for (const [id, n] of m) if (n.to.length === 1 && !seen.has(id)) walk(id);
      for (const id of m.keys()) if (!seen.has(id)) walk(id);
    }
    return lines;
  }

  function stitches(lines, len, space) {
    const out = [];
    for (const { k, pts } of lines) {
      let need = (k % 2) * (len + space) * 0.5, down = false, sx = 0, sy = 0, run = 0;
      for (let i = 1; i < pts.length; i++) {
        let [x0, y0] = pts[i - 1];
        const [x1, y1] = pts[i];
        let seg = Math.hypot(x1 - x0, y1 - y0);
        while (seg >= need && seg > 0) {
          const t = need / seg;
          x0 += (x1 - x0) * t; y0 += (y1 - y0) * t;
          seg -= need; run += need;
          if (down) { out.push([sx, sy, x0, y0, k, k * 40 + (run % 900) * 0.16]); need = space; }
          else { sx = x0; sy = y0; need = len; }
          down = !down;
        }
        need -= seg; run += seg;
      }
    }
    return out.sort((a, b) => a[5] - b[5]);
  }

  /* Works out the quilting for a cloth: el sets the size, look the colours, and
     seeds, flats and words what the rows flow around. */
  function quilt(el, look, { seeds, flats, words = [], gap, len, space }) {
    const box = el.getBoundingClientRect();
    const w = Math.round(box.width), h = Math.round(box.height);
    if (!w || !h) return null;
    const W = Math.ceil(w / CELL) + 1, H = Math.ceil(h / CELL) + 1;

    // Silhouettes of everything the quilting should flow around.
    const mask = new OffscreenCanvas(W, H), mc = mask.getContext('2d', { willReadFrequently: true });
    seeds.forEach((seed) => {
      if (seed.tagName !== 'IMG') return;
      const r = seed.getBoundingClientRect();
      mc.drawImage(seed, (r.left - box.left) / CELL, (r.top - box.top) / CELL, r.width / CELL, r.height / CELL);
    });
    seeds.forEach((svg) => svg.querySelectorAll('path').forEach((p) => {
      const m = p.getScreenCTM();
      mc.setTransform(m.a / CELL, m.b / CELL, m.c / CELL, m.d / CELL, (m.e - box.left) / CELL, (m.f - box.top) / CELL);
      const path = new Path2D(p.getAttribute('d'));
      mc.lineWidth = 4;
      if (!p.classList.contains('l')) mc.fill(path);
      mc.stroke(path);
    }));
    mc.setTransform(1, 0, 0, 1, 0, 0);
    words.forEach((word) => {
      if (!word.firstChild) return;
      const range = document.createRange(); range.selectNodeContents(word);
      const r = range.getBoundingClientRect(), s = getComputedStyle(word), size = parseFloat(s.fontSize) / CELL;
      mc.font = `${s.fontWeight} ${size}px ${s.fontFamily}`;
      const m = mc.measureText(word.textContent);
      const y = (r.top + r.height / 2 - box.top) / CELL + (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2;
      mc.lineWidth = 2; mc.lineJoin = 'round';
      mc.fillText(word.textContent, (r.left - box.left) / CELL, y);
      mc.strokeText(word.textContent, (r.left - box.left) / CELL, y);
    });
    flats.forEach((b) => {
      const r = b.getBoundingClientRect(), pad = +b.dataset.flat || 6;
      mc.beginPath();
      mc.roundRect((r.left - box.left - pad) / CELL, (r.top - box.top - pad) / CELL,
        (r.width + pad * 2) / CELL, (r.height + pad * 2) / CELL, 14 / CELL);
      mc.fill();
    });
    const g = distance(mc.getImageData(0, 0, W, H).data, W, H);

    // Cloth, puffed between the rows and lit from the top left.
    const base = rgb(readColour(look, '--cloth'));
    const img = new ImageData(W, H);
    const lift = (i) => Math.abs(Math.sin((Math.PI * g[i]) / gap));
    const depth = (base[0] + base[1] + base[2]) / 3 < 80 ? 13 : 11;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x;
      const r = i + (x < W - 1 ? 1 : 0), d = i + (y < H - 1 ? W : 0);
      const l = (lift(r) - lift(i) + lift(d) - lift(i)) * depth + ((x * 7 + y * 13) % 5) * 0.5;
      img.data[i * 4] = base[0] + l; img.data[i * 4 + 1] = base[1] + l; img.data[i * 4 + 2] = base[2] + l;
      img.data[i * 4 + 3] = 255;
    }
    const cloth = new OffscreenCanvas(W, H);
    cloth.getContext('2d').putImageData(img, 0, 0);

    return {
      cloth, w, h, W, H, base, frame: 0,
      list: stitches(contours(g, W, H, gap), len, space),
      thread: readColour(look, '--thread'), accent: readColour(look, '--thread-2'),
      shade: base[0] + base[1] + base[2] < 420 ? 'rgba(0,0,0,.45)' : 'rgba(60,30,0,.22)',
    };
  }

  function prepare(el) {
    const canvas = el.querySelector(':scope > canvas');
    const all = (q) => [...el.querySelectorAll(q)], small = el.offsetWidth < 620;
    const s = quilt(el, el, {
      seeds: all('[data-seed]').filter((x) => {
        if (x.tagName !== 'IMG' || x.naturalWidth) return true;
        x.addEventListener('load', () => refresh(el, 0), { once: true });
        return false;
      }),
      flats: all('[data-flat]'), words: all('[data-word]'),
      gap: small ? 9 : 11, len: small ? 5 : 6.5, space: small ? 4.5 : 5.5,
    });
    if (!s) return null;
    const { w, h } = s;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = w * dpr; canvas.height = h * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.imageSmoothingQuality = 'high';
    ctx.lineCap = 'round';
    s.ctx = ctx;
    state.set(el, s);
    return s;
  }

  function draw(s, from, to) {
    const { ctx, list } = s;
    const pass = (style, dy, width, test) => {
      ctx.strokeStyle = style; ctx.lineWidth = width; ctx.beginPath();
      for (let i = from; i < to; i++) {
        const t = list[i];
        if (test && !test(t[4])) continue;
        ctx.moveTo(t[0], t[1] + dy); ctx.lineTo(t[2], t[3] + dy);
      }
      ctx.stroke();
    };
    pass(s.shade, 1, 1.6);
    pass(s.thread, 0, 1.35, (k) => k % 4 !== 1);
    pass(s.accent, 0, 1.35, (k) => k % 4 === 1);
  }

  function sew(el, ms) {
    const s = state.get(el) || prepare(el);
    if (!s) return;
    cancelAnimationFrame(s.frame);
    s.ctx.drawImage(s.cloth, 0, 0, s.W * CELL, s.H * CELL);
    if (!ms || still.matches) return draw(s, 0, s.list.length);
    const t0 = performance.now();
    let done = 0;
    const step = (now) => {
      const t = Math.min(1, Math.max(0, now - t0) / ms);
      const to = Math.round(s.list.length * (t * t * (3 - 2 * t)));
      if (to > done) draw(s, done, to);
      done = Math.max(done, to);
      if (t < 1) s.frame = requestAnimationFrame(step);
    };
    s.frame = requestAnimationFrame(step);
  }

  const supported = window.OffscreenCanvas && CanvasRenderingContext2D.prototype.roundRect;
  const sizes = new WeakMap();
  let near, view, resize;

  // Measure the cloth again after its contents change, then sew it.
  function refresh(el, ms) {
    if (!supported) return;
    const old = state.get(el);
    if (old) cancelAnimationFrame(old.frame);
    state.delete(el);
    sew(el, ms);
  }

  function begin(root) {
    if (!supported) return;
    near?.disconnect(); view?.disconnect(); resize?.disconnect();
    near = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      near.unobserve(e.target);
      sew(e.target, e.target.dataset.cloth === 'intro' ? 2600 : 0);
      resize.observe(e.target);
    }), { rootMargin: '400px' });
    // data-cloth="scene" is sewn as you reach it.
    view = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      view.unobserve(e.target);
      sew(e.target, 1500);
      resize.observe(e.target);
    }), { threshold: 0.3 });
    resize = new ResizeObserver((es) => es.forEach(({ target }) => {
      const key = `${target.offsetWidth}x${target.offsetHeight}`;
      if (!sizes.has(target)) return sizes.set(target, key);
      if (sizes.get(target) === key) return;
      sizes.set(target, key);
      refresh(target, 0);
    }));
    root.querySelectorAll('[data-cloth]').forEach((c) => {
      (c.dataset.cloth === 'scene' && !still.matches ? view : near).observe(c);
      // Pointing at or tabbing to a linked patch sews it again.
      if (c.matches('a')) {
        c.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && sew(c, 700));
        c.addEventListener('focus', () => c.matches(':focus-visible') && sew(c, 700));
      }
    });
  }

  window.Kantha = {
    refresh, quilt, supported,
    // Text sets the shape of the quilting, so wait for the fonts, but not for long.
    start: (root) => Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]).then(() => begin(root)),
  };
  if (!document.documentElement.dataset.hosted) window.Kantha.start(document);
})();
