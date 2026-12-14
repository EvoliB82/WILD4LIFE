/* ===== WILD4LIFE script (vanilla JS) ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Photos come from Wikimedia Commons (Special:FilePath). If a file is missing, the green gradient stays. */
const img = f => `https://commons.wikimedia.org/wiki/Special:FilePath/${f}?width=1600`;

/* ---- DATA: single source for the species section AND presentation mode ---- */
const SPECIES = [
 { id:'kiwi', name:'Kiwi', place:'New Zealand', sci:'Genus Apteryx (five species)', photo:'Apteryx_mantelli.jpg',
   habitat:'Native forests, scrub and grasslands of New Zealand.',
   threats:'Introduced predators such as stoats, cats and dogs, plus habitat destruction.',
   solutions:'Predator-free areas, population monitoring, and protection of eggs and young birds.',
   fact:'The kiwi is a flightless bird, and it has nostrils at the tip of its long bill to sniff out food.' },
 { id:'ants', name:'Ants', place:'Biodiversity', sci:'Family Formicidae, over 14,000 described species', photo:'Meat_eater_ant_feeding_on_honey02.jpg',
   habitat:'Almost every land habitat, from forests to meadows to cities. Absent only from Antarctica and a few islands.',
   threats:'Pesticides, pollution and habitat destruction. Not every ant species is endangered, but local populations can decline.',
   solutions:'Protect habitats, reduce harmful chemicals and promote sustainable agriculture.',
   fact:'Ants aerate soil, disperse seeds and recycle organic matter. Healthy soil depends on them.' },
 { id:'koalas', name:'Koalas', place:'Australia', sci:'Phascolarctos cinereus', photo:'Koala_climbing_tree.jpg',
   habitat:'Eucalyptus forests and woodlands of eastern Australia.',
   threats:'Deforestation, urbanisation, bushfires and road collisions.',
   solutions:'Replant eucalyptus trees, restore forests, create wildlife corridors and rescue injured animals.',
   fact:'Koalas eat mostly eucalyptus leaves and sleep for much of the day. Without trees, they have nowhere to live.' },
 { id:'mantises', name:'Praying mantises', place:'Biodiversity', sci:'Order Mantodea', photo:'Mantis_religiosa.jpg',
   habitat:'Meadows, gardens, scrub and forests, mostly in warm regions.',
   threats:'Pesticides and habitat destruction. Not every mantis species is endangered.',
   solutions:'Protect meadows, plant native flowers and encourage sustainable farming.',
   fact:'Mantises are natural predators of insects, and they can turn their heads far enough to look behind them.' }
];
const ACTIONS = [
 ['Habitat restoration','We bring degraded land back to life by removing invasive plants and replanting native species.'],
 ['Wildlife monitoring','Cameras, surveys and careful counts show whether populations are recovering.'],
 ['Anti-predator protection','Predator-proof fences and trapping give kiwi chicks a chance, as in sanctuaries like Zealandia.'],
 ['Reforestation','Planting eucalyptus and linking forest patches with corridors helps koalas move safely.'],
 ['Public awareness','School talks, guided visits and social media help people care about small animals too.'],
 ['Sustainable agriculture','We work with farmers to use fewer pesticides, so ants and mantises keep helping crops.']
];

/* image helper: if the photo fails, remove it and keep the gradient */
const pic = s => `<figure class="ph"><img src="${img(s.photo)}" alt="${s.name}" loading="lazy" onerror="this.remove()"><figcaption>Photo: Wikimedia Commons</figcaption></figure>`;

/* ---- LOADER + NAV ---- */
addEventListener('load', () => setTimeout(() => $('#loader').classList.add('done'), 1400));
$$('[data-img]').forEach(el => el.style.backgroundImage = `linear-gradient(135deg,#1f4a32,#0c2218), url(${img(el.dataset.img)})`);
// The CSS gradient is the fallback: set the photo underneath via the first layer being painted last
$$('[data-img]').forEach(el => el.style.backgroundImage = `url(${img(el.dataset.img)}), linear-gradient(135deg,#1f4a32,#0c2218)`);
addEventListener('scroll', () => $('#nav').classList.toggle('solid', scrollY > 60));
const burger = $('#burger'), menu = $('#menu');
const setMenu = o => { menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); };
burger.onclick = () => setMenu(!menu.classList.contains('open'));
$$('#menu a').forEach(a => a.onclick = () => setMenu(false));

/* ---- SCROLL REVEAL (used only on the mission and map text) ---- */
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: .15 });
$$('.rv').forEach(el => io.observe(el));

/* ---- SPECIES: previews, selector and detail panel ---- */
function showSpecies(i) {
  const s = SPECIES[i];
  $$('#tabs button').forEach((b, j) => b.setAttribute('aria-selected', i === j));
  $('#panel').innerHTML = `<div class="sp">${pic(s)}<dl>
    <div><dt>${s.name} · ${s.place}</dt><dd><i>${s.sci}</i></dd></div>
    <div><dt>Natural habitat</dt><dd>${s.habitat}</dd></div>
    <div><dt>Main threats</dt><dd>${s.threats}</dd></div>
    <div><dt>Our protection strategy</dt><dd>${s.solutions}</dd></div>
    <p class="fact">${s.fact}</p></dl></div>`;
}
SPECIES.forEach((s, i) => {
  const t = document.createElement('button');
  t.textContent = s.name; t.setAttribute('role', 'tab'); t.onclick = () => showSpecies(i);
  $('#tabs').append(t);
  const p = document.createElement('button');
  p.innerHTML = `${s.name}<small>${s.place}</small>`;
  p.onclick = () => { showSpecies(i); $('#species').scrollIntoView(); };
  $('#previews').append(p);
});
showSpecies(0);

/* ---- MAP: marker info ---- */
$$('.pin').forEach(p => {
  const show = () => $('#mapInfo').textContent = p.dataset.t;
  p.onclick = show; p.onkeydown = e => (e.key === 'Enter' || e.key === ' ') && show();
});

/* ---- ACTIONS: tabbed list ---- */
function showAction(i) {
  $$('#actList button').forEach((b, j) => b.setAttribute('aria-selected', i === j));
  $('#actBody').innerHTML = `<h3>${ACTIONS[i][0]}</h3><p>${ACTIONS[i][1]}</p>`;
}
ACTIONS.forEach((a, i) => {
  const li = document.createElement('li'), b = document.createElement('button');
  b.textContent = a[0]; b.onclick = () => showAction(i); li.append(b); $('#actList').append(li);
});
showAction(0);

/* ---- PRESENTATION MODE: 6 slides, arrow keys ---- */
const slides = [
  `<div class="slide solo"><div><p class="sci">WILD4LIFE</p><h2>Four species. One planet.</h2><p style="margin:auto;font-size:1.6rem">We protect biodiversity, restore habitats and prevent extinction. Inspired by Zealandia, Wellington.</p></div></div>`,
  ...SPECIES.map(s => `<div class="slide">${pic(s)}<div><h2>${s.name}</h2><p class="sci">${s.place} · ${s.sci}</p><ul style="padding:0">
    <li><b>Threat:</b> ${s.threats.split('.')[0]}.</li><li><b>Our solution:</b> ${s.solutions}</li><li><b>Did you know?</b> ${s.fact}</li></ul></div></div>`),
  `<div class="slide solo"><div><h2>Join the movement</h2><p class="big" style="margin:1rem auto">Four species. One planet. One future.</p></div></div>`
];
$('#slides').innerHTML = slides.join('');
let cur = 0;
const goTo = n => {
  cur = Math.max(0, Math.min(slides.length - 1, n));
  $$('.slide').forEach((s, i) => s.classList.toggle('on', i === cur));
  $('#pcount').textContent = `${cur + 1} / ${slides.length}`;
};
const openPres = () => { $('#pres').hidden = false; document.body.style.overflow = 'hidden'; goTo(0); document.documentElement.requestFullscreen?.().catch(() => {}); };
const closePres = () => { $('#pres').hidden = true; document.body.style.overflow = ''; document.fullscreenElement && document.exitFullscreen(); };
$('#presBtn').onclick = () => { setMenu(false); openPres(); };
$('#pexit').onclick = closePres;
addEventListener('keydown', e => {
  if ($('#pres').hidden) return;
  if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); goTo(cur + 1); }
  if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); goTo(cur - 1); }
  if (e.key === 'Escape') closePres();
});
