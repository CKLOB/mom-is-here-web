const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// phone chrome: status bar, dynamic island, home indicator
const STATUS = `<div class="ph-status"><b>9:41</b><span>
<svg width="17" height="11" viewBox="0 0 17 11"><rect y="7" width="3" height="4" rx="1"/><rect x="4.5" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.5" width="3" height="8.5" rx="1"/><rect x="13.5" width="3" height="11" rx="1"/></svg>
<svg width="15" height="11" viewBox="0 0 15 11"><path d="M7.5 2.2c2.2 0 4.2.9 5.7 2.3l1.1-1.1A9.6 9.6 0 0 0 7.5.6 9.6 9.6 0 0 0 .7 3.4l1.1 1.1a8 8 0 0 1 5.7-2.3Zm0 3.2c1.3 0 2.5.5 3.4 1.3l1.1-1.1a6.4 6.4 0 0 0-9 0l1.1 1.1c.9-.8 2.1-1.3 3.4-1.3Zm0 3.2c.5 0 .9.2 1.2.5L7.5 10.3 6.3 9.1c.3-.3.7-.5 1.2-.5Z"/></svg>
<svg width="25" height="12" viewBox="0 0 25 12"><rect x=".5" y=".5" width="21" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="18" height="8" rx="2"/><path d="M23 4v4c.8-.3 1.3-1.1 1.3-2S23.8 4.3 23 4Z" opacity=".4"/></svg>
</span></div><i class="ph-island"></i>`;
$$('.screen').forEach((s) => {
  s.insertAdjacentHTML('afterbegin', STATUS);
  s.insertAdjacentHTML('beforeend', '<i class="ph-home"></i>');
});
$('.wave').innerHTML = Array.from({ length: 24 }, (_, i) => `<i style="animation-delay:${((i * 137) % 900) / 1000}s;animation-duration:${0.5 + ((i * 53) % 50) / 100}s"></i>`).join('');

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
// hero plays on load; everything else when scrolled into view
const heroPhone = $('.phone.intro');
requestAnimationFrame(() => {
  document.body.classList.add('loaded');
  $$('.hero .rv, .hero .mask').forEach((el) => el.classList.add('in'));
  setTimeout(() => heroPhone.classList.add('settled'), reduce ? 0 : 2100);
});
$$('.rv, .mask').forEach((el) => el.closest('.hero') || io.observe(el));

// the page dims to night while the voice section is centered
new IntersectionObserver((es) => es.forEach((e) => document.body.classList.toggle('night', e.isIntersecting)), {
  rootMargin: '-45% 0px -45% 0px',
}).observe($('#voice'));

// scroll-linked motion: hero copy lifts away, phones drift inside their panels
const heroCopy = $('.hero .wrap');
const panels = $$('.panel');
let ticking = false;
const frame = () => {
  ticking = false;
  const vh = innerHeight;
  const h = Math.min(scrollY / vh, 1);
  heroCopy.style.opacity = String(Math.max(1 - h * 1.5, 0));
  heroCopy.style.transform = `translateY(${-h * 70}px) scale(${1 - h * 0.06})`;
  heroPhone.style.setProperty('--hy', `${-h * 90}px`);
  heroPhone.style.setProperty('--hs', String(1 + h * 0.08));
  for (const el of panels) {
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) continue;
    const p = (r.top + r.height / 2 - vh / 2) / vh;
    $('.phone', el).style.setProperty('--py', `${p * 80}px`);
  }
};
if (!reduce) {
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  frame();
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

// little stories inside the phones, played once when they come into view
const scenes = {
  async today(el) {
    const items = $$('.todo li', el);
    const bar = $('.bar', el);
    const cnt = $('.cnt', el);
    let done = items.filter((li) => li.classList.contains('done')).length;
    await wait(700);
    for (const li of items.filter((li) => !li.classList.contains('done'))) {
      li.classList.add('done');
      done++;
      bar.style.setProperty('--p', `${(done / items.length) * 100}%`);
      cnt.textContent = `${done}/${items.length}`;
      await wait(650);
    }
    await wait(250);
    $('.toast', el).classList.add('show');
  },
  async cook(el) {
    el.classList.add('play');
    await wait(2200);
    const add = $('.add', el);
    add.classList.add('ok');
    add.textContent = '담았어요';
  },
  async chat(el) {
    const typing = $('.typing', el);
    await wait(500);
    for (const m of $$('.msg', el)) {
      if (m.classList.contains('ai')) {
        m.before(typing);
        typing.classList.add('on');
        await wait(900);
        typing.classList.remove('on');
      }
      m.classList.add('on');
      await wait(700);
    }
  },
  voice(el) {
    el.classList.add('play');
    const tick = $('.tick', el);
    let sec = 0;
    setInterval(() => {
      sec++;
      tick.textContent = `${String((sec / 60) | 0).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
    }, 1000);
  },
};
const so = new IntersectionObserver(
  (es) => es.forEach((e) => { if (e.isIntersecting) { so.unobserve(e.target); scenes[e.target.dataset.scene](e.target); } }),
  { threshold: 0.5 },
);
$$('[data-scene]').forEach((el) => so.observe(el));
