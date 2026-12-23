// Scroll-driven 3D on the main page. Skipped when the visitor prefers less motion.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const show = $('.show'), lid = $('.lid'), cell = $('.cell'), wide = $('.lid img'), tall = $('.cell img');
  const parts = $('.parts'), stack = $('.stack'), sheets = $$('.sheet').slice(1), steps = $$('.pin li');

  // Each value chases its target, which is what makes the movement smooth
  const now = { part: 0, show: 0 }, goal = { ...now };
  const read = () => {
    const h = innerHeight, p = parts.getBoundingClientRect(), s = show.getBoundingClientRect();
    goal.part = clamp(-p.top / (p.height - h));
    goal.show = clamp((h - s.top) / (h * .55 + s.height));
  };
  let active = -2, was = {};
  const draw = () => {
    const { part: p, show: s } = now;
    if (p !== was.part) {
      const t = ease(.02, .2, p) * (1 - ease(.86, .99, p));
      stack.style.transform = `translateY(${t * 5}em) rotateX(${t * 52}deg) rotateZ(${t * -34}deg) scale(${1 - t * .16})`;
      sheets.forEach((el, i) => { el.style.transform = `translateZ(${t * (3 + (3 - i) * 4.5)}em)`; });
      const on = clamp(Math.floor((p - .1) / .19), 0, 3), mark = t > .3 ? on : -1;
      if (mark !== active) { active = mark; stack.classList.toggle('apart', mark >= 0); sheets.forEach((el, i) => el.classList.toggle('on', i === mark)); steps.forEach((el, i) => el.classList.toggle('on', i === on)); }
    }
    // The lid opens, the phone rises beside it, then both screens scroll through the demo
    if (s !== was.show) {
      const o = ease(.08, .46, s), c = ease(.26, .58, s), r = ease(.52, 1, s);
      lid.style.transform = `rotateX(${(1 - o) * -74}deg)`;
      lid.style.setProperty('--dim', ((1 - ease(.5, 1, o)) * .85).toFixed(3));
      cell.style.transform = `translateY(${(1 - c) * 46}%)`;
      cell.style.opacity = ease(0, .45, c);
      wide.style.transform = `translateY(${r * -36}%)`;
      tall.style.transform = `translateY(${r * -46}%)`;
    }
    was = { ...now };
  };
  let id = 0, last = 0;
  const tick = t => {
    const f = 1 - Math.exp(-Math.min(50, Math.max(0, t - last)) / 110); last = t;
    let moving = false;
    for (const k in now) { const gap = goal[k] - now[k]; if (Math.abs(gap) > .0003) { now[k] += gap * f; moving = true; } else now[k] = goal[k]; }
    draw();
    id = moving ? requestAnimationFrame(tick) : 0;
  };
  const wake = () => { read(); if (!id) { last = performance.now(); id = requestAnimationFrame(tick); } };
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', () => { was = {}; wake(); });
  read(); Object.assign(now, goal); draw();
})();
