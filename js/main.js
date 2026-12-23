/* Menu, copy buttons and forms. Page text comes from data attributes so that
   the same script serves the English and Bangla pages. */
window.startPage = (query) => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const text = JSON.parse($('#ui-text').textContent);
  const params = new URLSearchParams(query);

  /* Menu on small screens */
  const menu = $('.menu'), nav = $('.nav');
  const toggle = (open) => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    menu.textContent = open ? text.close : text.menu;
  };
  menu.addEventListener('click', () => toggle(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => e.target.closest('a') && toggle(false));
  $('.head').addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { toggle(false); menu.focus(); }
  });

  /* The language link keeps your place on the page */
  $('.lang').addEventListener('click', (e) => {
    e.currentTarget.href = e.currentTarget.href.split(/[?#]/)[0] + location.search + location.hash;
  });

  /* Add a stitch for each anniversary since the page was built */
  const years = $('.years');
  if (years) {
    const now = new Date();
    const past = now.getMonth() > 8 || (now.getMonth() === 8 && now.getDate() >= 22);
    const want = now.getFullYear() - 2023 - (past ? 0 : 1);
    for (let n = $$('.since', years).length; n < want; n++) {
      years.append(Object.assign(document.createElement('li'), { className: 'since' }));
    }
  }

  /* The gold thread under the header shows how far through the page you are */
  const thread = $('.thread');
  let queued = false;
  const pull = () => {
    queued = false;
    const room = document.documentElement.scrollHeight - innerHeight;
    thread.style.setProperty('--read', room > 0 ? Math.min(1, scrollY / room) : 0);
  };
  window.stopThread?.();
  const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(pull); } };
  addEventListener('scroll', onScroll, { passive: true });
  window.stopThread = () => removeEventListener('scroll', onScroll);
  pull();

  /* Buttons that open one panel of a set and close the others */
  $$('.needs, .words').forEach((set) => {
    const buttons = $$('button[aria-controls]', set);
    buttons.forEach((b) => b.addEventListener('click', () => {
      buttons.forEach((o) => {
        const on = o === b, panel = $(`#${o.getAttribute('aria-controls')}`);
        o.setAttribute('aria-expanded', on);
        panel.toggleAttribute('data-closed', !on);
        if (on && panel.matches('[data-cloth]')) window.Kantha.refresh(panel, 900);
      });
      // Closing a panel above can carry the open one off the top of the screen.
      if (b.getBoundingClientRect().top < 90) b.scrollIntoView({ block: 'start' });
    }));
  });

  /* Your name, sewn into the cloth */
  const yours = $('#your-name');
  if (yours) {
    const word = $('[data-word]'), cloth = word.closest('[data-cloth]');
    let wait;
    const fit = () => {
      word.style.fontSize = '';
      const room = word.parentElement.clientWidth, size = parseFloat(getComputedStyle(word).fontSize);
      if (word.offsetWidth > room) word.style.fontSize = `${Math.floor((size * room) / word.offsetWidth)}px`;
    };
    yours.addEventListener('input', () => {
      word.textContent = yours.value.trim() || word.dataset.default;
      fit();
      clearTimeout(wait);
      wait = setTimeout(() => window.Kantha.refresh(cloth, 1400), 180);
    });
    document.fonts.ready.then(fit);
  }

  /* Copy buttons */
  async function copy(value) {
    try { await navigator.clipboard.writeText(value); return true; } catch { /* try the older way */ }
    const was = document.activeElement;
    const box = Object.assign(document.createElement('textarea'), { value, readOnly: true });
    box.style.cssText = 'position:fixed;top:0;opacity:0';
    document.body.append(box);
    box.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { /* reported by the caller */ }
    box.remove();
    was?.focus?.({ preventScroll: true });
    return ok;
  }
  const say = (btn, ok) => {
    btn.dataset.label ??= btn.textContent;
    btn.textContent = ok ? text.copied : text.copyFailed;
    clearTimeout(btn.timer);
    btn.timer = setTimeout(() => (btn.textContent = btn.dataset.label), 2500);
  };
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    const ok = await copy(b.dataset.copy);
    say(b, ok);
    const number = b.parentElement.querySelector('.number');
    if (!ok && number) { getSelection().selectAllChildren(number); b.textContent = text.selected; }
  }));

  /* Forms */
  const valid = (f) => {
    const v = f.type === 'checkbox' ? f.checked : f.value.trim();
    if (f.required && !v) return false;
    if (v && f.dataset.kind === 'amount') return /^[\d০-৯][\d০-৯,.\s]*$/.test(v);
    if (v && f.type === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    return true;
  };
  const mark = (f) => {
    const ok = valid(f), err = $(`#${f.id}-err`);
    if (ok) f.removeAttribute('aria-invalid'); else f.setAttribute('aria-invalid', 'true');
    if (err) err.textContent = ok ? '' : err.dataset.msg;
    return ok;
  };

  $$('form[data-form]').forEach((form) => {
    const fields = $$('input:not([type=hidden]), select, textarea', form);
    const button = $('[type=submit]', form), box = $('.result', form);
    const saveKey = `draft-${form.id}`;

    // Links such as contact.html?subject=Volunteer choose an option in advance.
    params.forEach((value, name) => {
      const f = form.elements[name];
      if (f?.tagName === 'SELECT' && [...f.options].some((o) => o.value === value)) f.value = value;
      if (f?.tagName === 'INPUT' && name === 'honour') f.value = value.slice(0, 80);
    });

    // Keep a long application if the page is reloaded. Cleared when the tab closes.
    {
      try {
        const saved = JSON.parse(sessionStorage.getItem(saveKey) || '{}');
        fields.forEach((f) => { if (f.type !== 'checkbox' && saved[f.name] && !params.has(f.name)) f.value = saved[f.name]; });
      } catch { /* storage can be blocked; the form still works */ }
      form.addEventListener('input', () => {
        try { sessionStorage.setItem(saveKey, JSON.stringify(Object.fromEntries(new FormData(form)))); } catch { /* as above */ }
      });
    }

    fields.forEach((f) => f.addEventListener('input', () => f.hasAttribute('aria-invalid') && mark(f)));

    const show = (html, bad) => {
      box.innerHTML = html;
      box.classList.toggle('bad', !!bad);
      box.hidden = false;
      box.focus();
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const wrong = fields.filter((f) => !mark(f));
      // Either of these two will do, but one is needed.
      const either = (form.dataset.either || '').split(' ').filter(Boolean).map((id) => $(`#${id}`));
      if (either.length && either.every((f) => !f.value.trim())) {
        const err = $(`#${either[0].id}-err`);
        either[0].setAttribute('aria-invalid', 'true');
        err.textContent = err.dataset.msg;
        wrong.push(either[0]);
        wrong.sort((a, b) => fields.indexOf(a) - fields.indexOf(b));
      }
      if (wrong.length) return wrong[0].focus();

      const body = fields
        .filter((f) => f.type !== 'checkbox' && f.value.trim())
        .map((f) => {
          const value = f.tagName === 'SELECT' ? f.selectedOptions[0].text : f.value.trim();
          return `${f.dataset.label}: ${value}`;
        }).join('\n\n');
      const subject = form.dataset.subject;
      const endpoint = document.body.dataset.endpoint, email = document.body.dataset.email;

      if (endpoint) {
        const label = button.textContent;
        button.disabled = true; button.textContent = text.sending;
        try {
          const data = { ...Object.fromEntries(new FormData(form)), _subject: subject };
          const r = await fetch(endpoint, {
            method: 'POST', body: JSON.stringify(data),
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          });
          if (!r.ok) throw new Error(r.status);
          form.reset();
          try { sessionStorage.removeItem(saveKey); } catch { /* storage blocked */ }
          show(`<p><strong>${text.sent}</strong></p>`);
          return;
        } catch {
          show(`<p>${text.sendFailed}</p>`, true);
        } finally {
          button.disabled = false; button.textContent = label;
        }
      } else {
        show(`<p><strong>${text.ready}</strong></p>`);
      }

      // The message stays on the page, so it can be copied if no app opens.
      const area = Object.assign(document.createElement('textarea'), { readOnly: true, value: body });
      area.setAttribute('aria-label', text.yourMessage);
      const row = Object.assign(document.createElement('div'), { className: 'actions' });
      const add = (tag, props, onClick) => {
        const el = Object.assign(document.createElement(tag), { className: 'btn', ...props });
        el.addEventListener('click', onClick);
        row.append(el);
      };
      const tip = Object.assign(document.createElement('p'), { className: 'hint' });
      if (!endpoint) {
        const { phone } = document.body.dataset;
        if (body.length < 700) add('a', { href: `sms:${phone}?body=${encodeURIComponent(body)}`, textContent: text.bySms }, () => { tip.textContent = text.noApp; });
        const link = (b) => `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(b)}`;
        // Desktop systems cut off long links, so there a long message is copied for pasting.
        const long = link(body).length > (matchMedia('(pointer: coarse)').matches ? 12000 : 1900);
        add('a', { href: link(long ? '' : body), textContent: text.byEmail }, () => {
          tip.textContent = text.noApp;
          if (long) copy(body).then((ok) => { if (ok) tip.textContent = text.pasteIt; });
        });
      }
      add('button', { type: 'button', textContent: text.copyMessage }, async (ev) => {
        const btn = ev.currentTarget, ok = await copy(body);
        if (!ok) area.select();
        say(btn, ok);
      });
      box.append(area, row, tip);
    });
  });
};
if (!document.documentElement.dataset.hosted) window.startPage(location.search);
