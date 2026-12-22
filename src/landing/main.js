import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// static pieces (no motion lib needed)
document.querySelector('.wave').innerHTML = Array.from({length:28},(_,i)=>`<i style="animation-delay:${(i*137%900)/1000}s;animation-duration:${.6+(i*53%50)/100}s"></i>`).join('');
let sec = 0; setInterval(()=>{ sec++; document.querySelector('.tick').textContent = String(sec/60|0).padStart(2,'0')+':'+String(sec%60).padStart(2,'0'); },1000);
document.querySelectorAll('.feat .card').forEach(c=>{
  c.tabIndex=0; c.setAttribute('role','button'); c.setAttribute('aria-label',c.querySelector('h3').textContent+' 카드 뒤집기');
  const flip=()=>c.classList.toggle('flipped');
  c.addEventListener('click',flip); c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip();}});
});
addEventListener('scroll',()=>document.querySelector('.hd').classList.toggle('is-scrolled',scrollY>20),{passive:true});

// split titles: each <br>-separated line becomes a mask, text nodes become chars (keeps <em>, svg)
document.querySelectorAll('.split').forEach(el=>{
  el.innerHTML = el.innerHTML.split(/<br\s*\/?>/i).map(h=>`<span class="line">${h}</span>`).join('');
  const walk=n=>[...n.childNodes].forEach(c=>{
    if(c.nodeType===3){
      const f=document.createDocumentFragment();
      [...c.textContent].forEach(ch=>{const s=document.createElement('span');s.className='ch';s.textContent=ch===' '?' ':ch;f.appendChild(s)});
      c.replaceWith(f);
    } else if(c.nodeName==='EM'||(c.classList&&c.classList.contains('line'))) walk(c);
  });
  walk(el);
});
// statement paragraph: one span per word
document.querySelectorAll('.words').forEach(el=>{
  const wrap=n=>[...n.childNodes].forEach(c=>{
    if(c.nodeType===3){ const f=document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(w=>{ if(!w) return; if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(w));return;} const s=document.createElement('span'); s.className='w'; s.textContent=w; f.appendChild(s); }); c.replaceWith(f); }
    else if(c.nodeName==='B'){ c.classList.add('w'); }
  });
  wrap(el);
});

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce) {
  gsap.registerPlugin(ScrollTrigger);
  let lenis;
  {
    lenis = new Lenis({lerp:.09});
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t=>lenis.raf(t*1000)); gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=a.getAttribute('href'); if(t.length>1){e.preventDefault(); lenis.scrollTo(t,{offset:-60});}}));
  }
  const spring = 'back.out(2)';

  // hero depth layers: set before the intro tweens, or their from() renders drop the z
  gsap.set('.mom',{transformPerspective:1000});
  gsap.set('.mom .disc',{z:-60}); gsap.set('.mom .char',{z:10}); gsap.set('.say.s1',{z:90}); gsap.set('.say.s3',{z:110});
  // hero intro
  const load = gsap.timeline();
  load.from('.loader img',{scale:0,rotation:-20,duration:.7,ease:'back.out(2.2)'})
      .from('.loader b span',{yPercent:110,duration:.6,ease:'expo.out'},'-=.35')
      .to('.loader .lm',{y:-30,opacity:0,duration:.45,ease:'expo.in'},'+=.25')
      .to('.loader',{clipPath:'inset(0 0 100% 0)',duration:.9,ease:'expo.inOut'},'-=.15')
      .set('.loader',{display:'none'});
  const intro = gsap.timeline({defaults:{ease:'expo.out'},delay:load.duration()-1});
  intro.from('.hd',{y:-30,opacity:0,duration:1})
       .fromTo('.hero .eyebrow',{clipPath:'inset(0 100% 0 0)',x:-18},{clipPath:'inset(0 0% 0 0)',x:0,duration:1},'<.1')
       .from('.hero .title .ch',{yPercent:130,duration:1.2,stagger:.022},'<.1')
       .fromTo('.doodle path',{strokeDasharray:320,strokeDashoffset:320},{strokeDashoffset:0,duration:.8,ease:'power2.inOut'},'-=.3')
       .fromTo('.hero .fade',{y:40,opacity:0,filter:'blur(10px)'},{y:0,opacity:1,filter:'blur(0px)',duration:1.2,stagger:.12},'-=.9')
       .from('.mom .disc',{scale:.4,opacity:0,duration:1.1,ease:'elastic.out(1,.6)'},.2)
       .from('.mom .char',{y:80,scale:.8,opacity:0,duration:1,ease:spring},.35)
       .from('.say',{scale:0,opacity:0,duration:.6,ease:spring,stagger:.35},1);

  // hero: layered 3D scene (each layer at its own depth), whole scene tilts toward the mouse
  const hry = gsap.quickTo('.mom','rotationY',{duration:1.2,ease:'power3'}), hrx = gsap.quickTo('.mom','rotationX',{duration:1.2,ease:'power3'});
  const cx = gsap.quickTo('.hero .copy','x',{duration:1.2,ease:'power3'}), cy = gsap.quickTo('.hero .copy','y',{duration:1.2,ease:'power3'});
  document.querySelector('.hero').addEventListener('mousemove',e=>{const dx=e.clientX/innerWidth-.5, dy=e.clientY/innerHeight-.5; hry(dx*14); hrx(-dy*10); cx(-dx*10); cy(-dy*6);});
  document.querySelector('.hero').addEventListener('mouseleave',()=>{hry(0);hrx(0);cx(0);cy(0);});
  const mx = gsap.quickTo('.mom .char','x',{duration:.8,ease:'power3'}), my = gsap.quickTo('.mom .char','y',{duration:.8,ease:'power3'});
  addEventListener('mousemove',e=>{const dx=e.clientX/innerWidth-.5, dy=e.clientY/innerHeight-.5; mx(dx*24); my(dy*18);});
  gsap.to('.mom',{yPercent:18,scale:.92,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.hero .copy',{yPercent:-12,opacity:.2,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

  // marquee that speeds up / reverses with scroll velocity
  // quiet marquee; speeds up a little with scroll velocity
  const mq = gsap.to('.mq .track',{xPercent:-50,duration:40,ease:'none',repeat:-1});
  ScrollTrigger.create({onUpdate:s=>{const v=gsap.utils.clamp(-3,3,s.getVelocity()/400); gsap.to(mq,{timeScale:v||1,duration:.2,overwrite:true}); gsap.to(mq,{timeScale:s.direction,duration:1.2,delay:.25});}});

  // statement: words go from faint to full ink as the paragraph crosses the viewport (Apple-style)
  gsap.to('.statement .w',{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:'.statement p',start:'top 78%',end:'bottom 45%',scrub:true}});

  // the day: pinned, scrubbed story (morning -> evening -> night)
  const steps = gsap.utils.toArray('.step'), screens = gsap.utils.toArray('.screen'), bars = gsap.utils.toArray('.prog b'), todos = gsap.utils.toArray('.screen:first-child .todo');
  gsap.set(steps.slice(1),{opacity:0,y:40});
  const clock = {m:7*60+30}, setClock=()=>{const h=clock.m/60|0,m=clock.m%60|0; document.querySelector('.day .time').textContent=String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');};
  const tabs = document.querySelectorAll('.tabbar span'), when = document.querySelector('.when');
  const phase = i => { when.textContent = ['아침','저녁','밤'][i]; tabs.forEach((t,k)=>t.classList.toggle('on', k===[0,1,2][i])); };
  const day = gsap.timeline({scrollTrigger:{trigger:'.day',start:'top top',end:'+=320%',pin:true,scrub:.8}});
  day.from('.phone',{y:120,rotate:6,opacity:0,duration:1,ease:'power3.out'})
     .to(bars[0],{width:'100%',duration:3,ease:'none'},'<');
  todos.forEach((t,i)=>day.add(()=>t.classList.toggle('done', day.scrollTrigger.direction>0 ? true : false), .8+i*.55).from(t.querySelector('.box'),{scale:.6,duration:.3,ease:spring},.8+i*.55));
  // -> evening
  day.to('.day',{backgroundColor:'#e4eeff',duration:1},3)
     .to(clock,{m:19*60,duration:1,onUpdate:setClock},3)
     .add(()=>phase(day.scrollTrigger.direction>0?1:0),3.5)
     .to(steps[0],{opacity:0,y:-40,duration:.5},3).to(steps[1],{opacity:1,y:0,duration:.6},3.4)
     .to(screens[0],{xPercent:-30,opacity:0,duration:.6},3).fromTo(screens[1],{xPercent:40,opacity:0},{xPercent:0,opacity:1,duration:.7,ease:'power3.out'},3.2)
     .from('.fridge span',{scale:0,duration:.4,stagger:.08,ease:spring},3.7)
     .from('.rec',{y:60,opacity:0,duration:.6,stagger:.25,ease:spring},4.1)
     .to(bars[1],{width:'100%',duration:2.5,ease:'none'},3);
  // -> night
  day.to('.day',{backgroundColor:'#0e1d4a',color:'#fff',duration:1},5.6)
     .to(clock,{m:23*60+10,duration:1,onUpdate:setClock},5.6)
     .add(()=>phase(day.scrollTrigger.direction>0?2:1),6.1)
     .to('.clock',{color:'#9cc0ff',duration:1},5.6)
     .to(steps[1],{opacity:0,y:-40,duration:.5},5.6).to(steps[2],{opacity:1,y:0,duration:.6},6)
     .to(screens[1],{xPercent:-30,opacity:0,duration:.6},5.6).fromTo(screens[2],{xPercent:40,opacity:0},{xPercent:0,opacity:1,duration:.7,ease:'power3.out'},5.8)
     .from('.chat > *',{y:24,scale:.85,opacity:0,duration:.45,stagger:.45,ease:spring,transformOrigin:'0 100%'},6.2)
     .to(bars[2],{width:'100%',duration:2.6,ease:'none'},5.6)
     .to({}, {duration:.6});

  // phone tilts toward the mouse during the day scene
  gsap.set('.phone',{transformPerspective:1000});
  const pry = gsap.quickTo('.phone','rotationY',{duration:1,ease:'power3'}), prx = gsap.quickTo('.phone','rotationX',{duration:1,ease:'power3'});
  document.querySelector('.day').addEventListener('mousemove',e=>{pry((e.clientX/innerWidth-.5)*30); prx(-(e.clientY/innerHeight-.5)*20);});
  document.querySelector('.day').addEventListener('mouseleave',()=>{pry(0);prx(0);});

  // header turns dark over the night scene and the voice panel
  const hd = document.querySelector('.hd'), dayEl = document.querySelector('.day'), panel = document.querySelector('.panel');
  const lum = el => { const [r,g,b] = getComputedStyle(el).backgroundColor.match(/\d+/g).map(Number); return .3*r+.59*g+.11*b; };
  gsap.ticker.add(() => { const under = document.elementsFromPoint(innerWidth/2, 70); hd.classList.toggle('is-dark', under.includes(panel) || (under.includes(dayEl) && lum(dayEl) < 110)); });

  // big outlined word slides with scroll
  gsap.fromTo('.word div',{xPercent:5,rotationX:70,transformPerspective:900,transformOrigin:'50% 100%'},{xPercent:-45,rotationX:-25,ease:'none',scrollTrigger:{trigger:'.word',start:'top bottom',end:'bottom top',scrub:true}});

  // feature deck: pile -> fan on scroll, whole deck follows mouse, hovered card pops toward viewer
  gsap.matchMedia().add('(min-width: 861px)', () => {
    const feat = document.querySelector('.feat'), stage = feat.querySelector('.stage'), cards = gsap.utils.toArray('.feat .card');
    feat.classList.add('is-3d');
    const mid = (cards.length - 1) / 2, gap = () => Math.min(215, (innerWidth - 360) / cards.length);
    gsap.set(cards, { transformPerspective: 1100, rotation: (i) => gsap.utils.random(-10, 10), x: (i) => gsap.utils.random(-14, 14), y: (i) => 40 - i * 3, z: (i) => i * 2 });
    const tl = gsap.timeline({ scrollTrigger: { trigger: feat, start: 'top top', end: '+=140%', pin: true, scrub: .9, invalidateOnRefresh: true } });
    // fromTo (not from): invalidateOnRefresh would re-record a from() end state as the hidden one
    tl.fromTo(cards, { y: 500, rotationX: 70, opacity: 0 }, { y: (i) => 40 - i * 3, rotationX: 0, opacity: 1, duration: .8, stagger: .06, ease: 'power3.out' })
      .fromTo('.feat .sec-h > *', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .1 }, 0)
      .to(cards, { x: (i) => (i - mid) * gap(), y: (i) => Math.pow(i - mid, 2) * 10, rotation: (i) => (i - mid) * 5, rotationY: (i) => (i - mid) * -6, z: 0, duration: 1, ease: 'power2.inOut' }, '+=.1')
      .to({}, { duration: .3 });

    const rx = gsap.quickTo(stage, 'rotationX', { duration: 1, ease: 'power3' }), ry = gsap.quickTo(stage, 'rotationY', { duration: 1, ease: 'power3' });
    const onMove = (e) => { const r = feat.getBoundingClientRect(); rx(-((e.clientY - r.top) / r.height - .5) * 10); ry(((e.clientX - r.left) / r.width - .5) * 16); };
    feat.addEventListener('mousemove', onMove);

    const cleanups = cards.map((card) => {
      const tilt = card.querySelector('.tilt'), front = card.querySelector('.front');
      const move = (e) => {
        const r = card.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        gsap.to(tilt, { rotationX: -(py - .5) * 22, rotationY: (px - .5) * 26, z: 90, y: -24, duration: .5, ease: 'power3.out', overwrite: 'auto' });
        front.style.setProperty('--gx', px * 100 + '%'); front.style.setProperty('--gy', py * 100 + '%');
      };
      const enter = () => { gsap.set(card, { zIndex: 10 }); gsap.to(cards.filter((c) => c !== card), { filter: 'saturate(.35) brightness(1.04)', duration: .4 }); };
      const leave = () => { gsap.to(tilt, { rotationX: 0, rotationY: 0, z: 0, y: 0, duration: 1.1, ease: 'elastic.out(1,.45)', overwrite: 'auto' }); gsap.set(card, { zIndex: '' }); gsap.to(cards, { filter: 'saturate(1) brightness(1)', duration: .4 }); };
      card.addEventListener('mousemove', move); card.addEventListener('mouseenter', enter); card.addEventListener('mouseleave', leave);
      return () => { card.removeEventListener('mousemove', move); card.removeEventListener('mouseenter', enter); card.removeEventListener('mouseleave', leave); };
    });
    return () => { feat.classList.remove('is-3d'); feat.removeEventListener('mousemove', onMove); cleanups.forEach((f) => f()); };
  });
  gsap.matchMedia().add('(max-width: 860px)', () => {
    gsap.from('.feat .card', { y: 80, rotationX: 40, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '.feat .deck', start: 'top 80%' } });
  });

  // voice panel rises over the page
  gsap.fromTo('.panel',{rotationX:32,y:140,scale:.94,transformPerspective:1600,transformOrigin:'50% 0%'},{rotationX:0,y:0,scale:1,ease:'none',scrollTrigger:{trigger:'.panel',start:'top bottom',end:'top 25%',scrub:true}});
  gsap.fromTo('.panel > div:not(.glow) > *',{y:64,opacity:0,filter:'blur(10px)'},{y:0,opacity:1,filter:'blur(0px)',duration:1.3,stagger:.1,ease:'expo.out',scrollTrigger:{trigger:'.panel',start:'top 55%'}});
  // panel: glow follows the mouse, call card tilts with depth layers
  const panel3 = document.querySelector('.panel');
  gsap.set('.panel .glow',{left:0,top:0,right:'auto',xPercent:-50,yPercent:-50});
  gsap.set('.call',{transformPerspective:900,transformStyle:'preserve-3d'}); gsap.set('.avatar',{z:70}); gsap.set('.wave',{z:40}); gsap.set('.quote',{z:20});
  const gx = gsap.quickTo('.panel .glow','x',{duration:1.4,ease:'power3'}), gy = gsap.quickTo('.panel .glow','y',{duration:1.4,ease:'power3'});
  const kry = gsap.quickTo('.call','rotationY',{duration:1,ease:'power3'}), krx = gsap.quickTo('.call','rotationX',{duration:1,ease:'power3'});
  gx(panel3.offsetWidth*.8); gy(120);
  panel3.addEventListener('mousemove',e=>{const r=panel3.getBoundingClientRect(); gx(e.clientX-r.left); gy(e.clientY-r.top); kry(((e.clientX-r.left)/r.width-.5)*26); krx(-((e.clientY-r.top)/r.height-.5)*20);});
  panel3.addEventListener('mouseleave',()=>{kry(0);krx(0);});

  // outro
  const out = gsap.timeline({scrollTrigger:{trigger:'.outro',start:'top 65%'}});
  out.from('.o-mom',{y:60,scale:.5,opacity:0,duration:1,ease:'elastic.out(1,.6)'})
     .from('.o-ic img',{scale:0,duration:.7,stagger:.08,ease:spring},'<.3')
     .from('.outro .ch',{yPercent:130,duration:1.2,stagger:.035,ease:'expo.out'},'<.2')
     .fromTo('.outro .fade:not(img), .notice',{y:40,opacity:0,filter:'blur(10px)'},{y:0,opacity:1,filter:'blur(0px)',duration:1.2,stagger:.12,ease:'expo.out'},'-=.8');
  // icons orbit the mascot on a tilted 3D ring; mouse tilts the ring and steers the spin
  const ics = gsap.utils.toArray('.o-ic'), orb = {tilt:.32, speed:.35, a:0};
  let orbOn = false; ScrollTrigger.create({trigger:'.outro',start:'top bottom',end:'bottom top',onToggle:s=>orbOn=s.isActive});
  gsap.ticker.add((t,dt)=>{ if(!orbOn) return; orb.a += orb.speed*dt/1000; const R = Math.min(280, innerWidth*.42);
    ics.forEach((el,i)=>{ const a = orb.a + i*Math.PI*2/ics.length, z = Math.sin(a); gsap.set(el,{x:Math.cos(a)*R, y:z*R*orb.tilt, scale:.62+.38*(z+1)/2, zIndex:z>0?10:1, opacity:.45+.55*(z+1)/2}); }); });
  document.querySelector('.outro').addEventListener('mousemove',e=>{const dx=e.clientX/innerWidth-.5, dy=e.clientY/innerHeight-.5; gsap.to(orb,{tilt:.32+dy*.5, speed:.35+dx*1.6, duration:.8, overwrite:true});});
  gsap.from('.ring2',{scale:.6,ease:'none',scrollTrigger:{trigger:'.outro',start:'top bottom',end:'bottom bottom',scrub:true}});

  // custom cursor: dot + lagging ring; grows on links, turns into a "flip" badge over cards
  if (matchMedia('(pointer:fine)').matches) {
    const dot = document.querySelector('.cur'), ring = document.querySelector('.cur-ring');
    const dx = gsap.quickTo(dot,'x',{duration:.1}), dy = gsap.quickTo(dot,'y',{duration:.1}), rx = gsap.quickTo(ring,'x',{duration:.45,ease:'power3'}), ry = gsap.quickTo(ring,'y',{duration:.45,ease:'power3'});
    addEventListener('mousemove',e=>{document.body.classList.add('has-cur'); dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);});
    document.addEventListener('mouseleave',()=>document.body.classList.remove('has-cur'));
    addEventListener('mouseover',e=>{const t=e.target; ring.classList.toggle('is-card',!!t.closest('.feat .card')); ring.classList.toggle('is-link',!t.closest('.feat .card') && !!t.closest('a,button,.btn'));});
  }

  // magnetic buttons
  document.querySelectorAll('.magnet').forEach(b=>{
    const x=gsap.quickTo(b,'x',{duration:.5,ease:'elastic.out(1,.4)'}), y=gsap.quickTo(b,'y',{duration:.5,ease:'elastic.out(1,.4)'});
    b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect(); x((e.clientX-r.left-r.width/2)*.35); y((e.clientY-r.top-r.height/2)*.35);});
    b.addEventListener('mouseenter',e=>{const r=b.getBoundingClientRect(); b.style.setProperty('--mx',e.clientX-r.left+'px'); b.style.setProperty('--my',e.clientY-r.top+'px');});
    b.addEventListener('mouseleave',()=>{x(0);y(0);});
  });

}
