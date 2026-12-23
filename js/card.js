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

  // Opens showing the gift that began the foundation.
  f.names.value = bangla ? 'দিদারুল ও রোকশান' : 'Didarul and Rokshan';
  f.from.value = bangla ? 'মোনতাসির' : 'Montasir';
  f.names.maxLength = 60; f.from.maxLength = 40;
  f.years.value = 23; f.years.min = 1; f.years.max = 99;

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

  const fit = (el) => {
    el.style.fontSize = '';
    const room = card.clientWidth * 0.7, wide = el.scrollWidth;
    const range = document.createRange();
    range.selectNodeContents(el);
    const need = Math.max(range.getBoundingClientRect().width, wide > room ? wide : 0);
    if (need > room) el.style.fontSize = `${(parseFloat(getComputedStyle(el).fontSize) * room) / need}px`;
  };

  let timer;
  const update = (e) => {
    const years = Math.min(99, Math.max(1, Math.round(+f.years.value) || 1));
    const names = f.names.value.trim(), from = f.from.value.trim();
    svg.innerHTML = flower(years);
    part('names').textContent = names || '\u00a0';
    part('years').textContent = years === 1 ? card.dataset.year : card.dataset.years.replace('{n}', () => digits(years));
    part('from').textContent = from ? card.dataset.from.replace('{x}', () => from) : '';
    card.className = `card cloth c-${f.cloth.value}`;
    ['names', 'years', 'from'].forEach((n) => fit(part(n)));
    give.href = `get-involved.html${names ? `?honour=${encodeURIComponent(names)}` : ''}#donate`;
    note.textContent = '';
    if (!e) return;
    clearTimeout(timer);
    timer = setTimeout(() => window.Kantha?.refresh(card, e.target.name === 'cloth' ? 900 : 0), 180);
  };
  form.addEventListener('input', update);
  form.addEventListener('submit', (e) => e.preventDefault());
  update();
  document.fonts.ready.then(() => ['names', 'years', 'from'].forEach((n) => fit(part(n))));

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
      if (!p.textContent.trim()) return;
      const s = getComputedStyle(p), b = p.getBoundingClientRect();
      ctx.fillStyle = s.color;
      ctx.font = `${s.fontWeight} ${parseFloat(s.fontSize) * k}px ${s.fontFamily}`;
      ctx.fillText(p.textContent, size / 2, (b.top + b.height / 2 - box.top) * k);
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
    save.disabled = true;
    try { await put(await picture(), 'anniversary-card.png'); note.textContent = note.dataset.saved; }
    catch { note.textContent = note.dataset.failed; }
    finally { save.disabled = false; }
  });
  if (document.documentElement.dataset.hosted) {
    const downloads = await window.claude?.use?.('downloads').catch(() => null);
    if (!downloads) return;
    put = (data, filename) => downloads.save({ filename, data });
  }
  save.hidden = false;
};
if (!document.documentElement.dataset.hosted) window.startCard();
