/* Anniversary card: redraws as you type, and saves as a picture. */
window.startCard = async () => {
  const form = document.getElementById('card-form');
  if (!form) return;
  const card = document.querySelector('.card'), svg = card.querySelector('svg');
  const give = document.getElementById('card-give'), save = document.getElementById('card-save');
  const note = document.getElementById('card-note');
  const f = form.elements, bangla = document.documentElement.lang === 'bn';
  const part = (n) => card.querySelector(`.card-${n}`);
  const digits = (n) => (bangla ? String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]) : String(n));

  // Shown until the visitor adds their own: the anniversary that began the foundation.
  const sample = bangla ? { names: 'দিদারুল ও রোকশান', from: 'মোনতাসির' } : { names: 'Didarul and Rokshan', from: 'Montasir' };
  f.names.maxLength = 70; f.from.maxLength = 40; f.years.maxLength = 3;

  const readYears = () => {
    const s = f.years.value.trim().replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d));
    return /^\d+$/.test(s) && +s >= 1 && +s <= 100 ? +s : null;
  };
  const flag = (input, bad) => {
    const err = document.getElementById(`${input.id}-err`);
    err.textContent = bad ? err.dataset.msg : '';
    if (bad) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
  };

  const petals = (count, base, tip, width, fill, thread, turn = 0) => {
    const mid = (base + tip) / 2, x = 60;
    const d = `M${x} ${60 - base}C${x - width} ${60 - mid} ${x - width * 0.8} ${60 - tip + 6} ${x} ${60 - tip}C${x + width * 0.8} ${60 - tip + 6} ${x + width} ${60 - mid} ${x} ${60 - base}Z`;
    return Array.from({ length: count }, (_, i) => `<g transform="rotate(${((i + turn) * 360) / count} 60 60)"><path class="p f-${fill}" d="${d}"/><path class="s t-${thread}" d="${d}"/></g>`).join('');
  };
  const flower = (n) => {
    const disc = 'M60 43A17 17 0 1 1 59.9 43Z';
    // Past 36 years a single ring is too crowded, so the petals share two.
    const outer = n > 36 ? Math.ceil(n * 0.58) : n, inner = n - outer;
    const w = (k, r) => Math.min(9, (Math.PI * r * 1.15) / k);
    return petals(outer, 28, 57, w(outer, 44), 'red', 'gold')
      + (inner ? petals(inner, 20, 44, w(inner, 34), 'red', 'gold', 0.5) : '')
      + petals(12, 14, inner ? 31 : 41, inner ? 5 : 7, 'white', 'red')
      + `<path class="p f-gold" d="${disc}"/><path class="s t-red" d="${disc}"/>`;
  };

  // The words of an element, grouped into the lines they are shown on.
  const lines = (el) => {
    const node = el.firstChild, out = [];
    if (!node) return out;
    for (const m of node.data.matchAll(/\S+/g)) {
      const r = document.createRange();
      r.setStart(node, m.index); r.setEnd(node, m.index + m[0].length);
      const b = r.getBoundingClientRect(), last = out.at(-1);
      if (last && Math.abs(last.mid - (b.top + b.height / 2)) < b.height / 2) { last.text += ` ${m[0]}`; last.right = b.right; }
      else out.push({ text: m[0], mid: b.top + b.height / 2, left: b.left, right: b.right });
    }
    return out;
  };
  // Names may take two lines; everything else stays on one.
  const fit = (el, most) => {
    el.style.fontSize = '';
    const room = card.clientWidth * 0.76;
    for (let i = 0; i < 25; i++) {
      const now = lines(el);
      if (now.length <= most && now.every((l) => l.right - l.left <= room)) return;
      el.style.fontSize = `${parseFloat(getComputedStyle(el).fontSize) * 0.93}px`;
    }
  };
  const fitAll = () => { fit(part('names'), 2); fit(part('years'), 1); fit(part('from'), 1); };

  let timer, canSave = !document.documentElement.dataset.hosted;
  const update = (e) => {
    const example = !f.names.value.trim() && !f.years.value.trim() && !f.from.value.trim();
    const years = example ? 23 : readYears();
    const names = example ? sample.names : f.names.value.trim();
    const from = example ? sample.from : f.from.value.trim();
    if (e?.target === f.years) flag(f.years, f.years.value.trim() && years === null);
    if (e?.target === f.names && names) flag(f.names, false);
    svg.innerHTML = flower(years ?? 23);
    part('names').textContent = names || '\u00a0';
    part('years').textContent = years === null ? '\u00a0' : years === 1 ? card.dataset.year : card.dataset.years.replace('{n}', () => digits(years));
    part('from').textContent = from ? card.dataset.from.replace('{x}', () => from) : '';
    card.className = `card cloth c-${f.cloth.value}`;
    fitAll();
    give.href = `get-involved.html${names && !example ? `?honour=${encodeURIComponent(names)}` : ''}#donate`;
    note.textContent = example ? note.dataset.example : canSave ? '' : note.dataset.shot;
    if (!e) return;
    clearTimeout(timer);
    timer = setTimeout(() => window.Kantha?.refresh(card, e.target.name === 'cloth' ? 900 : 0), 180);
  };
  form.addEventListener('input', update);
  form.addEventListener('submit', (e) => e.preventDefault());
  update();
  document.fonts.ready.then(fitAll);

  async function picture() {
    const size = 1600, out = Object.assign(document.createElement('canvas'), { width: size, height: size });
    const ctx = out.getContext('2d'), box = card.getBoundingClientRect(), k = size / box.width;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(card.querySelector('canvas'), 0, 0, size, size);

    const copy = svg.cloneNode(true), from = [...svg.querySelectorAll('path')];
    copy.querySelectorAll('path').forEach((p, i) => {
      const s = getComputedStyle(from[i]);
      for (const a of ['fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin']) p.setAttribute(a, s.getPropertyValue(a));
    });
    copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    const r = svg.getBoundingClientRect();
    copy.setAttribute('width', r.width * k); copy.setAttribute('height', r.height * k);
    const img = new Image();
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`;
    await img.decode();
    ctx.drawImage(img, (r.left - box.left) * k, (r.top - box.top) * k, r.width * k, r.height * k);

    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    card.querySelectorAll('p').forEach((p) => {
      const s = getComputedStyle(p);
      ctx.fillStyle = s.color;
      ctx.font = `${s.fontWeight} ${parseFloat(s.fontSize) * k}px ${s.fontFamily}`;
      lines(p).forEach((l) => ctx.fillText(l.text, ((l.left + l.right) / 2 - box.left) * k, (l.mid - box.top) * k));
    });
    return new Promise((done) => out.toBlob(done, 'image/png'));
  }

  // On claude.ai a page saves files through the host; elsewhere an ordinary download works.
  let put = (blob, name) => {
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: name });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  };
  save.addEventListener('click', async () => {
    const noNames = !f.names.value.trim(), noYears = readYears() === null;
    flag(f.names, noNames); flag(f.years, noYears);
    if (noNames || noYears) return (noNames ? f.names : f.years).focus();
    save.disabled = true;
    try { await put(await picture(), 'anniversary-card.png'); note.textContent = note.dataset.saved; }
    catch { note.textContent = note.dataset.failed; }
    finally { save.disabled = false; }
  });
  if (document.documentElement.dataset.hosted) {
    const downloads = await window.claude?.use?.('downloads').catch(() => null);
    if (!downloads) return;
    canSave = true;
    put = (data, filename) => downloads.save({ filename, data });
  }
  save.hidden = false;
};
if (!document.documentElement.dataset.hosted) window.startCard();
