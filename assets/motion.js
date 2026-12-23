// Scroll and pointer animation for the main page. Skipped when the visitor prefers less motion.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  document.documentElement.classList.add('anim');

  // Content rises into place once, the first time it is on screen
  const seen = new IntersectionObserver(list => list.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.r,.steps li').forEach(el => seen.observe(el));

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const rig = $('.rig'), hero = $('.hero'), screen = $('.lid iframe'), screenBox = $('.lid .view');
  const parts = $('.parts'), stack = $('.stack'), sheets = $$('.sheet').slice(1), steps = $$('.pin li');
  const demos = $('.demos'), panels = $$('.demos a');

  // Each value chases its target, which is what makes the movement smooth
  const now = { hero: 0, part: 0, demo: 0, x: 0, y: 0 }, goal = { ...now };
  const read = () => {
    const h = innerHeight, p = parts.getBoundingClientRect(), d = demos.getBoundingClientRect();
    goal.hero = clamp(scrollY / hero.offsetHeight);
    goal.part = clamp(-p.top / (p.height - h));
    goal.demo = clamp((h - d.top) / (h * .85));
  };
  let active = -2;
  const draw = () => {
    const { hero: a, part: p, demo: d, x, y } = now;
    if (a < 1) {
      rig.style.transform = `rotateX(${-17 + a * 11 - y * 5}deg) rotateY(${-14 + a * 20 + x * 9}deg) scale(${1 + a * .06})`;
      screen.style.translate = `0 ${-ease(.12, .95, a) * screenBox.clientHeight * .9}px`;
    }
    const t = ease(.02, .2, p) * (1 - ease(.86, .99, p));
    stack.style.transform = `translateY(${t * 5}em) rotateX(${t * 52}deg) rotateZ(${t * -34}deg) scale(${1 - t * .16})`;
    sheets.forEach((s, i) => { s.style.transform = `translateZ(${t * (3 + (3 - i) * 4.5)}em)`; });
    const on = clamp(Math.floor((p - .1) / .19), 0, 3);
    const mark = t > .3 ? on : -1;
    if (mark !== active) { active = mark; stack.classList.toggle('apart', mark >= 0); sheets.forEach((s, i) => s.classList.toggle('on', i === mark)); steps.forEach((s, i) => s.classList.toggle('on', i === on)); }
    const wide = innerWidth > 760, k = 1 - ease(0, 1, d);
    panels.forEach((el, i) => { el.style.transform = wide ? `translate3d(0,${k * 70}px,${-k * 160}px) rotateY(${(1 - i) * (12 + k * 38)}deg)` : `rotateX(${k * 14}deg)`; });
  };
  let id = 0, last = 0;
  const tick = t => {
    const f = 1 - Math.exp(-Math.min(50, t - last) / 130); last = t;
    let moving = false;
    for (const k in now) { const gap = goal[k] - now[k]; if (Math.abs(gap) > .0004) { now[k] += gap * f; moving = true; } else now[k] = goal[k]; }
    draw();
    id = moving ? requestAnimationFrame(tick) : 0;
  };
  const wake = () => { read(); if (!id) { last = performance.now(); id = requestAnimationFrame(tick); } };
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', wake);
  read(); Object.assign(now, goal); draw();

  // A mouse can turn the laptop and tip the price cards
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    hero.addEventListener('pointermove', e => { goal.x = e.clientX / innerWidth * 2 - 1; goal.y = e.clientY / innerHeight * 2 - 1; wake(); });
    hero.addEventListener('pointerleave', () => { goal.x = goal.y = 0; wake(); });
    $$('.card').forEach(c => {
      c.addEventListener('pointermove', e => { const b = c.getBoundingClientRect(); c.style.setProperty('--ry', ((e.clientX - b.left) / b.width - .5) * 9 + 'deg'); c.style.setProperty('--rx', ((e.clientY - b.top) / b.height - .5) * -7 + 'deg'); });
      c.addEventListener('pointerleave', () => { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); });
    });
  }
})();
