/* Harshita Portfolio - edit projects, skills and tools here */
const WHATSAPP = '919811591462';
const PROJECTS = [
  { t: 'TERRA: 3D Earth Website', k: 'Interactive 3D Website', g: 'web', img: 'terra', tint: '#CFE0FF', link: 'https://hrshii-1603.github.io/terra-beyond-our-world/', cta: 'Visit Website', d: 'A scroll-driven 3D journey from Earth to the Moon, the Sun and all eight planets, then back inside our own world. Turn the globe, change the seasons and fly to any planet.' },
  { t: 'Tom & Jerry Fan Website', k: 'Interactive Web Design', g: 'web', img: 'tom', tint: '#FFE7B5', fit: 'contain', link: 'https://hrshii-1603.github.io/tom-jerry-website/', cta: 'Visit Website', d: 'A playful, responsive fan tribute to the classic cat-and-mouse duo, with a hidden cheese hunt, flip-card character files, trivia, a quiz and a Team Tom vs Team Jerry poll.' },
  { t: 'Infly Entertainment Music Website', k: 'Responsive Web Design', g: 'web', img: 'infly', tint: '#DCCFFF', link: 'https://inflyentertainment.netlify.app/', cta: 'Visit Website', d: 'A responsive website for Infly Entertainment, a music promotion agency for Punjabi, Folk, Hindi and Haryanvi artists, in a bold, modern layout.' },
  { t: 'Xntrova Digital Marketing Website', k: 'Landing Page', g: 'web', img: 'xntrova', tint: '#C9EDE2', link: 'https://www.behance.net/gallery/256709553/Digital-Marketing-Website', cta: 'View on Behance', d: 'A clean, conversion-focused landing page for Xntrova, a digital marketing agency, presenting its SEO, ads, social media and web services with clear calls to action.' },
  { t: 'Luxury Salon Website', k: 'Web Design', g: 'web', img: 'salon', tint: '#FBD3E2', link: 'https://www.behance.net/gallery/243302317/Luxury-Salon-Website', cta: 'View on Behance', d: 'A responsive luxury salon website designed to deliver an elegant and smooth user experience.' },
  { t: 'Social Media Creatives', k: 'Social Media Design', g: 'print', img: 'social', tint: '#DCCFFF', link: 'https://drive.google.com/drive/folders/1JwyglOQYpRVt4IYpF2zgFNRfxNWkHfoL', cta: 'View Samples', d: 'A selection of social media posts for food, solar, wellness, jewellery and fashion brands, along with festive greetings. Each one is designed to stop the scroll and stay true to the brand.' }
];
const phone = (c, label = '') => `<div class="phone ${c}"><div class="ph"></div><div class="l"></div><div class="l b"></div><button class="cta" type="button">${label}</button></div>`;
const heart = '<svg viewBox="0 0 24 24"><path d="M12 21C3 15 1.500 10.500 3 7c1.800-4 7-4 9 0 2-4 7.200-4 9 0 1.500 3.500 0 8-9 14z"/></svg>';
// name, description, little live demo, where the named pointer rests (% of the canvas)
const SKILLS = [
  ['UI Design', 'Creating visually stunning and functional user interfaces', phone('', 'Button'), 62, 62],
  ['UX Research & Testing', 'Understanding user needs through interviews, surveys and usability testing', '<div class="notes"><div>interviews</div><div>surveys</div><div>usability tests</div><div>user needs</div><div>patterns</div><div>insights</div></div>', 70, 60],
  ['Wireframing', 'Sketching low and high fidelity layouts to shape structure and flow', `<div class="flow">${phone('wire')}</div>`, 60, 40],
  ['Prototyping', 'Bringing ideas to life with clickable, interactive prototypes', `<div class="flow" id="proto">${phone('', 'Tap me')}<div class="arrow"></div><div class="phone" style="opacity:.35"><div class="ph" style="background:var(--mint);display:grid;place-items:center;font:600 1.7rem var(--hand)">yay!</div><div class="l"></div><div class="l b"></div><button class="cta" type="button" style="background:var(--ink)">Back</button></div></div>`, 34, 66],
  ['Interaction Design', 'Designing micro-interactions and motion that make interfaces feel natural', `<div class="toys"><button class="tog" type="button" aria-pressed="false" aria-label="Toggle"></button><button class="like" type="button" aria-pressed="false" aria-label="Like">${heart}</button><input type="range" id="size" min="30" max="90" value="48" aria-label="Shape size"><div class="dot"></div></div>`, 66, 66],
  ['Information Architecture', 'Organizing content and navigation so users find what they need', '<div class="map"><b>Home</b><div class="v"></div><div class="kids"><b>Work</b><b>About</b><b>Skills</b><b>Contact</b></div></div>', 56, 62],
  ['Design Systems', 'Building scalable and consistent components, styles and guidelines', '<div class="sys"><div class="sw"><i style="background:#6A4BC4"></i><i style="background:#F4A6C6"></i><i style="background:#FFD27A"></i><i style="background:#A9E3D3"></i><i style="background:#3B3350"></i></div><div class="t">Aa <span>Work Sans</span><em>Caveat</em></div><div class="row"><span class="btn">Primary</span><span class="btn butter">Secondary</span></div></div>', 72, 66],
  ['AI-Assisted Design', 'Using AI tools like Stitch and Lovable to explore ideas and turn designs into working prototypes faster', '<div class="ai"><div class="p">Idea in, working prototype out.</div><div class="g"><i></i><i></i><i></i></div></div>', 64, 60],
  ['Graphic Design', 'Crafting posters, magazine covers and emailers with strong visual storytelling', '<div class="poster"><b>pixels<br>+ print</b><small>Harshita</small></div>', 62, 54]
];
const TOOLS = ['Figma', 'FigJam', 'Framer', 'Canva', 'Google Stitch', 'Lovable', 'Claude', 'Figma Make', 'Notion'];
const NEEDS = ['UI Design', 'Website', 'Landing Page', 'Prototype', 'Magazine cover', 'Poster', 'Emailer'];

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const src = p => `images/${p.img}.webp`;
const press = (list, b) => list.forEach(x => x.setAttribute('aria-pressed', x === b));

/* Headline: letters slide out to the left as the hero scrolls away */
(() => {
  if (calm) return;
  const L = [];
  [...$('#headline').children].forEach(w => { const t = w.textContent; w.textContent = ''; for (const c of t) { const i = document.createElement('i'); i.textContent = c; w.append(i); L.push(i); } });
  let q = 0;
  const go = () => {
    q = 0;
    const p = Math.min(1, Math.max(0, scrollY / (innerHeight * .32)));
    L.forEach((l, i) => {
      const k = Math.min(1, Math.max(0, (p - .5 * i / (L.length - 1)) / .5));
      l.style.transform = k ? `translateX(${-Math.pow(k, .7) * innerWidth * 1.05}px)` : '';
      l.style.opacity = Math.max(0, 1 - k * 1.35);
      l.style.filter = k ? `blur(${k * 6}px)` : '';
    });
  };
  addEventListener('scroll', () => { q = q || requestAnimationFrame(go); }, { passive: true });
  go();
})();

/* Progress bar, active link, menu */
const links = $$('#links a'), parts = links.map(a => $(a.getAttribute('href')));
const track = () => {
  $('#progress').style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
  let on = 0; parts.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .45) on = i; });
  if ($('#contact').getBoundingClientRect().top < innerHeight * .45) on = -1;
  links.forEach((a, i) => a.classList.toggle('on', i === on));
};
addEventListener('scroll', track, { passive: true }); track();
const menu = open => { $('#links').classList.toggle('open', open); $('#burger').setAttribute('aria-expanded', open); $('#burger').setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); };
$('#burger').onclick = () => menu(!$('#links').classList.contains('open'));
links.forEach(a => a.addEventListener('click', () => menu(false)));

/* Draggable stickers */
$$('.sticker').forEach(s => {
  let x = 0, y = 0;
  s.addEventListener('pointerdown', e => {
    const ox = e.clientX - x, oy = e.clientY - y; s.setPointerCapture(e.pointerId);
    s.onpointermove = m => { x = m.clientX - ox; y = m.clientY - oy; s.style.setProperty('--dx', x + 'px'); s.style.setProperty('--dy', y + 'px'); };
    s.onpointerup = s.onpointercancel = () => { s.onpointermove = null; };
  });
});

/* Projects */
$('#pola').innerHTML = [[4, 'Web Design', -7], [1, 'Interactive', 4], [5, 'Social Media', -3]].map(([p, label, r], i) => `<button type="button" data-open="${p}" style="--i:${i};--r:${r}deg" aria-label="Open ${PROJECTS[p].t}"><img src="${src(PROJECTS[p])}" alt=""><span>${label}</span></button>`).join('');
let shown = [];
const draw = f => {
  shown = PROJECTS.map((_, i) => i).filter(i => f === 'all' || PROJECTS[i].g === f);
  $('#cases').innerHTML = shown.map((i, n) => { const p = PROJECTS[i]; return `<article class="case" style="--n:${n};--tint:${p.tint}"><div class="case-txt"><span class="num">project 0${i + 1}</span><h3>${p.t}</h3><p>${p.d}</p><a class="btn" href="${p.link}" target="_blank" rel="noopener">View Project</a></div><button class="case-img" type="button" data-open="${i}" ${p.fit ? 'data-fit="contain"' : ''} aria-label="Open ${p.t}"><img src="${src(p)}" alt="${p.t} preview" loading="lazy"><span class="kind">${p.k}</span></button></article>`; }).join('');
};
draw('all');
$$('#filter button').forEach((b, _, all) => b.onclick = () => { press(all, b); draw(b.dataset.f); });

/* Project window */
const view = $('#view'); let cur = 0;
const show = i => {
  cur = (i + PROJECTS.length) % PROJECTS.length; const p = PROJECTS[cur];
  $('#vImg').src = src(p); $('#vImg').alt = p.t + ' preview'; $('#vNum').textContent = `project 0${cur + 1} · ${p.k}`;
  $('#vTitle').textContent = p.t; $('#vText').textContent = p.d; $('#vLink').href = p.link; $('#vLink').textContent = p.cta;
};
document.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) { show(+b.dataset.open); view.showModal(); } });
$('#vPrev').onclick = () => show(cur - 1); $('#vNext').onclick = () => show(cur + 1); $('#vClose').onclick = () => view.close();
view.addEventListener('click', e => { if (e.target === view) view.close(); });
view.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });

/* Skills canvas */
$('#skillList').innerHTML = SKILLS.map((s, i) => `<button type="button" role="tab" id="tab${i}" aria-controls="canvas">${s[0].replace('&', '&amp;')}</button>`).join('');
const tabs = $$('#skillList button');
let auto = !calm;
const skill = i => {
  const [name, text, demo, x, y] = SKILLS[i];
  tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; });
  $('#canvas').setAttribute('aria-labelledby', 'tab' + i); $('#canvasName').textContent = name; $('#skillText').textContent = text; $('#stage').innerHTML = `<div class="d">${demo}</div>`;
  const c = $('#canvas'); $('#ghost').style.transform = `translate(${c.clientWidth * x / 100}px,${c.clientHeight * y / 100}px)`;
};
tabs.forEach((t, i) => {
  t.onclick = () => { auto = false; skill(i); };
  t.onkeydown = e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); auto = false; const n = (i + d + tabs.length) % tabs.length; skill(n); tabs[n].focus(); } };
});
$('#stage').addEventListener('click', e => {
  auto = false;
  const b = e.target.closest('button'); if (!b) return;
  if (b.hasAttribute('aria-pressed')) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
  const pr = b.closest('#proto'); if (pr) { const [a, , z] = pr.children, first = b.closest('.phone') === a; a.style.opacity = first ? .35 : 1; z.style.opacity = first ? 1 : .35; }
});
$('#stage').addEventListener('input', e => { auto = false; if (e.target.id === 'size') $('.dot').style.setProperty('--s', e.target.value + 'px'); });
skill(0);
/* Until someone touches it, the canvas shows one skill after another */
let seen = false, turn = 0;
new IntersectionObserver(e => { seen = e[0].isIntersecting; }, { threshold: .4 }).observe($('#canvas'));
setInterval(() => { if (auto && seen && !document.hidden && !$('.lab').matches(':hover,:focus-within')) skill(turn = (turn + 1) % SKILLS.length); }, 3600);

$('#marquee').innerHTML = `<div>${[0, 1, 2, 3].map(n => TOOLS.map(t => `<span${n ? ' aria-hidden="true"' : ''}>${t}</span>`).join('')).join('')}</div>`;

/* Project brief to WhatsApp */
$('#picks').innerHTML = NEEDS.map((n, i) => `<button type="button" id="need${i}" aria-pressed="false">${n}</button>`).join('');
const message = () => {
  const n = $$('#picks [aria-pressed=true]').map(b => b.textContent), who = $('#who').value.trim(), idea = $('#idea').value.trim();
  return `Hi Harshita!${who ? ` I'm ${who}.` : ''}${n.length ? ` I need: ${n.join(', ')}.` : ' I have a project in mind.'}${idea ? `\n${idea}` : ''}`;
};
const preview = () => { $('#preview').textContent = message(); };
$('#picks').onclick = e => { const b = e.target.closest('button'); if (b) { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); $('#err').textContent = ''; preview(); } };
$('#brief').addEventListener('input', preview);
$('#brief').addEventListener('submit', e => {
  e.preventDefault();
  if (!$('#picks [aria-pressed=true]') && !$('#idea').value.trim()) { $('#err').textContent = 'Pick what you need or write a line about the project.'; return; }
  open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message())}`, '_blank', 'noopener');
});
preview();

/* Reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
$$('.reveal').forEach(e => io.observe(e));

/* 3D cursor: turns once as the page scrolls, then parks above the element in `stop-before`.
   Frames are images/cursor/00.webp, 01.webp ... Set size, bottom and gap on <scroll-spin> in index.html. */
(function () {
  if (customElements.get('scroll-spin')) return;
  customElements.define('scroll-spin', class extends HTMLElement {
    connectedCallback() {
      const g = n => this.getAttribute(n);
      if (!this.cv) this.build({ w: +g('width'), h: +g('height'), f: Array.from({ length: +g('frames') }, (_, i) => g('src') + String(i).padStart(2, '0') + '.webp') });
    }
    build({ w, h, f }) {
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, N = f.length, imgs = [];
      this.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);z-index:40;pointer-events:none;line-height:0;bottom:' + (this.getAttribute('bottom') || '14vh');
      const cv = this.cv = document.createElement('canvas'), cx = cv.getContext('2d');
      cv.style.cssText = `height:${this.getAttribute('size') || '50vh'};width:auto;max-width:94vw;aspect-ratio:${w} / ${h};filter:drop-shadow(0 26px 34px rgba(59,51,80,.34))`;
      this.appendChild(cv);
      let cur = -1, queued = false;
      const paint = i => {
        let im = imgs[i];
        for (let d = 1; !im && d < N; d++) im = imgs[(i + d) % N] || imgs[(i - d + N) % N];
        if (!im) return;
        cx.clearRect(0, 0, cv.width, cv.height); cx.drawImage(im, 0, 0, cv.width, cv.height);
      };
      const update = () => {
        queued = false;
        const r = cv.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2), W = Math.round(r.width * k), H = Math.round(r.height * k);
        if (W && (cv.width !== W || cv.height !== H)) { cv.width = W; cv.height = H; cur = -1; }
        const t = document.querySelector(this.getAttribute('stop-before'));
        if (!t) return;
        const y = scrollY, stop = Math.max(1, t.getBoundingClientRect().top + y - (+this.getAttribute('gap') || 20) - innerHeight + (parseFloat(getComputedStyle(this).bottom) || 0));
        this.style.transform = `translateX(-50%) translateY(${-Math.max(0, y - stop)}px)`;
        const i = calm ? 0 : Math.floor(Math.min(1, Math.max(0, y / stop)) * N) % N;
        if (i !== cur) { cur = i; paint(i); }
      };
      this.go = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
      const one = i => new Promise(ok => { const m = new Image(); m.onload = () => { imgs[i] = m; ok(); }; m.onerror = ok; m.src = f[i]; });
      one(0).then(() => { cur = -1; this.go(); return Promise.all(f.map((_, i) => i && one(i))); }).then(() => { cur = -1; this.go(); });
      addEventListener('scroll', this.go, { passive: true }); addEventListener('resize', this.go);
      update();
      this.animate([{ opacity: 0, scale: .8 }, { opacity: 1, scale: 1 }], { duration: calm ? 0 : 700, easing: 'cubic-bezier(.2,.9,.3,1)' });
    }
    disconnectedCallback() { removeEventListener('scroll', this.go); removeEventListener('resize', this.go); }
  });
})();
