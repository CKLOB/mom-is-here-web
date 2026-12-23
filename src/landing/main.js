const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// phone chrome: status bar, dynamic island, home indicator around the real app screens
const STATUS = `<div class="ph-status"><b>9:41</b><span>
<svg width="17" height="11" viewBox="0 0 17 11"><rect y="7" width="3" height="4" rx="1"/><rect x="4.5" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.5" width="3" height="8.5" rx="1"/><rect x="13.5" width="3" height="11" rx="1"/></svg>
<svg width="15" height="11" viewBox="0 0 15 11"><path d="M7.5 2.2c2.2 0 4.2.9 5.7 2.3l1.1-1.1A9.6 9.6 0 0 0 7.5.6 9.6 9.6 0 0 0 .7 3.4l1.1 1.1a8 8 0 0 1 5.7-2.3Zm0 3.2c1.3 0 2.5.5 3.4 1.3l1.1-1.1a6.4 6.4 0 0 0-9 0l1.1 1.1c.9-.8 2.1-1.3 3.4-1.3Zm0 3.2c.5 0 .9.2 1.2.5L7.5 10.3 6.3 9.1c.3-.3.7-.5 1.2-.5Z"/></svg>
<svg width="25" height="12" viewBox="0 0 25 12"><rect x=".5" y=".5" width="21" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="18" height="8" rx="2"/><path d="M23 4v4c.8-.3 1.3-1.1 1.3-2S23.8 4.3 23 4Z" opacity=".4"/></svg>
</span></div><i class="ph-island"></i><i class="ph-home"></i>`;
$$('.screen').forEach((sc) => sc.insertAdjacentHTML('beforeend', STATUS));

// headlines: one masked line per <br>
$$('.mask').forEach((el) => {
  el.innerHTML = el.innerHTML.split(/<br\s*\/?>/i).map((l, i) => `<span class="ln" style="--i:${i}"><span>${l.trim()}</span></span>`).join('');
});

// header
const hd = $('.hd');
const onScroll = () => hd.classList.toggle('on', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// fade-up reveals
const io = new IntersectionObserver(
  (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
  { threshold: 0.15, rootMargin: '0px 0px -6% 0px' },
);
// hero copy plays on load; everything else when scrolled into view
requestAnimationFrame(() => {
  document.body.classList.add('loaded');
  $$('.hero .rv, .hero .mask').forEach((el) => el.classList.add('in'));
});
$$('.rv, .mask').forEach((el) => el.closest('.hero') || io.observe(el));

// the page dims to night while the voice section is centered
new IntersectionObserver((es) => es.forEach((e) => document.body.classList.toggle('night', e.isIntersecting)), {
  rootMargin: '-45% 0px -45% 0px',
}).observe($('#voice'));

// scroll-scrubbed timelines, like scrubbing a video. Each scene's played position eases toward
// its scroll position every frame, so motion glides between wheel ticks instead of jumping.
const clamp = (v) => Math.min(Math.max(v, 0), 1);
const smooth = (x) => x * x * (3 - 2 * x);
// app screens slide by as a filmstrip, dwelling on each one
const film = (el, p) => {
  const n = $$('.screen img', el).length - 1;
  const x = clamp(p) * n;
  el.style.setProperty('--s', (Math.floor(x) + smooth(x % 1)).toFixed(4));
};
$$('.screen').forEach((sc) => $$('img', sc).forEach((img, i) => img.style.setProperty('--i', i)));

const scenes = [];
// hero: 0–.4 phone zooms in with mascot and notifications, .45–1 screens slide by
const hero = $('.hero');
const pin = $('.pin');
const stage = $('.stage');
const heroCopy = $('.hero .wrap');
scenes.push({
  target: () => clamp(scrollY / (hero.offsetHeight - innerHeight)),
  apply: (v) => {
    const z = clamp(v / 0.4);
    pin.style.setProperty('--t', z.toFixed(4));
    pin.style.setProperty('--hy', `${-(stage.offsetTop - 150)}px`);
    film(pin, (v - 0.45) / 0.5);
    heroCopy.style.opacity = String(Math.max(1 - z * 2.5, 0));
    heroCopy.style.transform = `translateY(${-z * 80}px)`;
  },
});
// feature sections: pinned on desktop; 0–.3 phone rises and zooms in, .35–.9 screens slide by
const panels = $$('.panel');
$$('.feat').forEach((sec) => scenes.push({
  target: () => {
    const r = sec.getBoundingClientRect();
    return clamp((innerHeight * 0.5 - r.top) / (r.height - innerHeight * 0.5));
  },
  apply: (v) => {
    sec.style.setProperty('--z', smooth(clamp(v / 0.3)).toFixed(4));
    film(sec, (v - 0.35) / 0.55);
  },
}));

let running = false;
const tick = () => {
  running = false;
  for (const s of scenes) {
    const t = s.target();
    if (t === s.cur) continue;
    s.cur += (t - s.cur) * 0.08;
    if (Math.abs(t - s.cur) < 0.0004) s.cur = t;
    else running = true;
    s.apply(s.cur);
  }
  if (running) requestAnimationFrame(tick);
};
const kick = () => { if (!running) { running = true; requestAnimationFrame(tick); } };

if (!reduce) {
  scenes.forEach((s) => { s.cur = s.target(); s.apply(s.cur); });
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', kick);
  // phones lean toward the cursor
  if (matchMedia('(hover: hover)').matches) {
    panels.forEach((el) => {
      const ph = $('.phone', el);
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        ph.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 14}deg`);
        ph.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - 0.5) * 10}deg`);
      });
      el.addEventListener('mouseleave', () => { ph.style.setProperty('--rx', '0deg'); ph.style.setProperty('--ry', '0deg'); });
    });
  }
}
