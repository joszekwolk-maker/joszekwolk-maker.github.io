// Shared by every page: menu, forms, packages, gallery.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const cfg = window.SITE || {};

  // Mobile menu
  const menu = $('.menu'), nav = $('.top nav');
  if (menu && nav) {
    const set = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
    menu.addEventListener('click', () => set(!nav.classList.contains('open')));
    nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); menu.focus(); } });
  }

  $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  // Contact details from config.js
  const direct = $('.direct');
  if (direct) {
    const add = (href, text) => { const a = document.createElement('a'); a.href = href; a.textContent = text; direct.append(a); };
    if (cfg.phone) add('tel:' + cfg.phone.replace(/[^\d+]/g, ''), cfg.phone);
    if (cfg.email) add('mailto:' + cfg.email, cfg.email);
  }

  // Choosing a package starts the message for the visitor, unless they already wrote their own
  const care = $('#care'), msg = $('#c-msg');
  let filled = '', picked = '';
  const fill = () => {
    if (!picked || (msg.value && msg.value !== filled)) return;
    msg.value = filled = `I'm interested in: ${picked}${care.checked ? ' with upkeep' : ''}.`;
  };
  $$('[data-pick]').forEach(b => b.addEventListener('click', () => { picked = b.dataset.pick; fill(); }));
  if (care) care.addEventListener('change', fill);

  // Before and after: drag anywhere on the picture, or use the arrow keys
  const ba = $('.ba');
  if (ba) {
    const range = $('input', ba);
    let id = 0;
    const put = v => { v = Math.min(100, Math.max(0, v)); range.value = v; ba.style.setProperty('--x', v + '%'); };
    const stop = () => { cancelAnimationFrame(id); id = -1; };
    const at = e => { const b = ba.getBoundingClientRect(); put((e.clientX - b.left) / b.width * 100); };
    range.addEventListener('input', () => { stop(); put(+range.value); });
    ba.addEventListener('pointerdown', e => { if (e.button) return; stop(); ba.setPointerCapture(e.pointerId); ba.classList.add('held'); at(e); });
    ba.addEventListener('pointermove', e => { if (ba.classList.contains('held')) at(e); });
    for (const t of ['pointerup', 'pointercancel']) ba.addEventListener(t, () => ba.classList.remove('held'));
    // First time it comes into view, the new site wipes across the old one
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      put(94);
      const io = new IntersectionObserver(l => {
        if (!l.some(e => e.isIntersecting)) return;
        io.disconnect(); if (id < 0) return;
        let t0;
        const go = t => { t0 ??= t; const k = Math.min(1, (t - t0) / 2000); put(94 - 46 * (k < .5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2)); if (k < 1) id = requestAnimationFrame(go); };
        id = requestAnimationFrame(go);
      }, { threshold: .55 });
      io.observe(ba);
    }
  }

  // Forms
  const problem = el => {
    const v = el.value.trim();
    if (el.required && !v) return el.dataset.need || 'Please fill this in.';
    if (v && el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'That email address looks incomplete.';
    if (v && el.type === 'tel' && !/^1?\d{10}$/.test(v.replace(/\D/g, ''))) return 'Please enter a 10-digit phone number.';
    return '';
  };
  $$('form').forEach(form => {
    form.noValidate = true;
    const fields = $$('input,select,textarea', form), done = $('.done', form);
    const check = el => {
      const msg = problem(el), err = document.getElementById(el.id + '-err');
      if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
      if (err) err.textContent = msg;
      return !msg;
    };
    fields.forEach(el => el.addEventListener('input', () => { if (el.hasAttribute('aria-invalid')) check(el); }));

    // A link such as quote.html?service=Plumbing picks the service
    const want = new URLSearchParams(location.search).get('service'), sel = $('select[name=service]', form);
    if (want && sel) { const o = [...sel.options].find(o => o.value === want); if (o) sel.value = want; }

    form.addEventListener('submit', async e => {
      e.preventDefault();
      done.textContent = '';
      const bad = fields.filter(el => !check(el));
      if (bad.length) { bad[0].focus(); return; }
      const data = Object.fromEntries(new FormData(form));
      if (form.dataset.mode === 'demo') {
        done.textContent = `Thanks, ${data.name}. This is a demo, so nothing was sent. On a real site, this request would go to the owner.`;
        form.reset(); return;
      }
      if (cfg.formEndpoint) {
        const btn = $('button', form); btn.disabled = true;
        try {
          const r = await fetch(cfg.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
          if (!r.ok) throw new Error(r.status);
          done.textContent = `Thanks, ${data.name}. Your message was sent.`; form.reset();
        } catch { done.textContent = 'Your message did not go through. Please try again' + (cfg.email ? `, or write to ${cfg.email}.` : '.'); }
        btn.disabled = false;
      } else if (cfg.email) {
        const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join('\n');
        location.href = `mailto:${cfg.email}?subject=${encodeURIComponent('Website for ' + (data.business || data.name))}&body=${encodeURIComponent(body)}`;
        done.textContent = `Your email app should open with the message ready to send. If it doesn't, write to ${cfg.email}.`;
      } else {
        done.textContent = 'This form is not connected yet, so nothing was sent.';
      }
    });
  });

  // Gallery: filter buttons and larger view
  const shots = $$('.shot');
  $$('[data-filter]').forEach(b => b.addEventListener('click', () => {
    $$('[data-filter]').forEach(x => x.setAttribute('aria-pressed', x === b));
    shots.forEach(s => { s.hidden = b.dataset.filter !== 'All' && s.dataset.kind !== b.dataset.filter; });
  }));
  const box = $('dialog');
  if (box) {
    let at = 0;
    const seen = () => shots.filter(s => !s.hidden);
    const show = i => {
      const list = seen(); at = (i + list.length) % list.length;
      const pic = $("svg", list[at]).cloneNode(true); pic.classList.add("drawn", "alive");
      $(".big", box).replaceChildren(pic); $('p', box).textContent = $('strong', list[at]).textContent;
    };
    shots.forEach(s => s.addEventListener('click', () => { show(seen().indexOf(s)); box.showModal(); }));
    $('[data-go=prev]', box).addEventListener('click', () => show(at - 1));
    $('[data-go=next]', box).addEventListener('click', () => show(at + 1));
    $('[data-go=close]', box).addEventListener('click', () => box.close());
    box.addEventListener('click', e => { if (e.target === box) box.close(); });
    box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
  }

  // "Open now" label, always in Georgia time. Hours: Mon-Fri 8-5, Sat 9-1.
  const open = $('[data-open]');
  if (open) {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
    const h = +p.hour, on = p.weekday === 'Sat' ? h >= 9 && h < 13 : p.weekday !== 'Sun' && h >= 8 && h < 17;
    open.textContent = on ? 'Open now' : 'Closed right now';
  }
})();
