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
  const say = text => { if (!msg.value || msg.value === filled) msg.value = filled = text; };
  const fill = () => { if (picked) say(`I'm interested in: ${picked}${care.checked ? ' with upkeep' : ''}.`); };
  $$('[data-pick]').forEach(b => b.addEventListener('click', () => { picked = b.dataset.pick; fill(); }));
  $$('[data-say]').forEach(b => b.addEventListener('click', () => { picked = ''; say(b.dataset.say); }));
  if (care) care.addEventListener('change', fill);

  // Call and text links, from config.js
  const digits = (cfg.phone || '').replace(/\D/g, ''), tel = '+' + (digits.length === 10 ? '1' : '') + digits;
  if (digits) {
    $$('[data-tel]').forEach(a => { a.href = 'tel:' + tel; });
    $$('[data-sms]').forEach(a => { a.href = `sms:${tel}?&body=${encodeURIComponent("Hi Joshua, I'd like to talk about a website.")}`; if (matchMedia('(pointer: coarse)').matches) a.hidden = false; });
  }
  $$('[data-phone]').forEach(el => { el.textContent = cfg.phone; });
  $$('[data-email]').forEach(el => { el.textContent = cfg.email; });

  // "Save my contact" makes a contact card on the visitor's device from config.js
  const save = $('#save');
  if (save && digits) {
    save.hidden = false;
    save.addEventListener('click', () => {
      const card = ['BEGIN:VCARD', 'VERSION:3.0', 'N:Wolkiewicz;Joshua;;;', 'FN:Joshua Wolkiewicz', 'TITLE:Websites for small businesses', 'TEL;TYPE=CELL:' + tel, cfg.email && 'EMAIL:' + cfg.email, 'END:VCARD', ''].filter((x, i, l) => x || i === l.length - 1).join('\r\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([card], { type: 'text/vcard' })); a.download = 'Joshua Wolkiewicz.vcf';
      a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    });
  }

  // The bar on phones appears after the opening section and steps aside at the contact form
  const bar = $('.bar');
  if (bar && digits) {
    bar.hidden = false;
    const away = new Set();
    const io = new IntersectionObserver(l => { l.forEach(e => away[e.isIntersecting ? 'add' : 'delete'](e.target)); bar.classList.toggle('up', !away.size); });
    [$('.hero'), $('.contact'), $('footer')].forEach(el => { away.add(el); io.observe(el); });
  }

  // Kinds of business
  const kinds = $$('[data-kind]').filter(b => b.closest('.pick'));
  const turn = (b, move) => kinds.forEach(x => {
    const on = x === b, panel = $('#k-' + x.dataset.kind);
    x.setAttribute('aria-pressed', on); panel.hidden = !on; panel.classList.toggle('turn', on && move);
  });
  kinds.forEach(b => b.addEventListener('click', () => turn(b, true)));
  if (kinds.length) turn(kinds[0], false);

  // Six questions about the visitor's current site
  const card = $('.card');
  if (card) {
    const asks = $$('li', card), out = $('.score', card), send = $('#sendscore');
    const tally = () => {
      const on = asks.map(li => $('[aria-pressed=true]', li)), left = on.filter(b => !b).length;
      if (left) { out.textContent = `${left} to go.`; send.hidden = true; return; }
      const miss = on.filter(b => b.dataset.v === '0').map(b => b.dataset.fix), n = asks.length - miss.length;
      const b = document.createElement('b'); b.textContent = `${n} out of ${asks.length}. `;
      out.replaceChildren(b, n === 6 ? 'Your site covers the basics. You may not need a new one.' : n > 3 ? 'A few fixes would help.' : 'A new site would likely serve you better.');
      send.hidden = n === 6;
      send.dataset.text = `I checked my site: ${n} out of ${asks.length}. It needs: ${miss.join(', ')}.`;
    };
    asks.forEach(li => $$('button', li).forEach(b => b.addEventListener('click', () => { $$('button', li).forEach(x => x.setAttribute('aria-pressed', x === b)); tally(); })));
    send.addEventListener('click', () => { picked = ''; say(send.dataset.text); });
    $('#nosite').addEventListener('click', () => { picked = ''; say("I don't have a website yet."); $('#contact').scrollIntoView(); });
  }

  // Share: the phone's own share menu, or copy the link
  const share = $('#share');
  if (share) share.addEventListener('click', async () => {
    const url = $('link[rel=canonical]').href;
    try {
      if (navigator.share) { await navigator.share({ title: document.title, url }); return; }
      await navigator.clipboard.writeText(url); share.textContent = 'Link copied';
      setTimeout(() => { share.textContent = 'Share this site'; }, 2500);
    } catch (e) { if (e.name !== 'AbortError') prompt('Copy this link:', url); }
  });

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
