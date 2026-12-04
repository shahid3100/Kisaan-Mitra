// ---------- Hash router: shows the screen whose id matches the URL hash ----------
const screens = document.querySelectorAll('[data-screen]');

function show() {
  const id = location.hash.slice(1) || 'login'; // the app always starts on the login screen
  let found = false;
  screens.forEach((s) => {
    const on = s.id === id;
    s.classList.toggle('show', on);
    if (on) { found = true; s.querySelector('.content')?.scrollTo(0, 0); }
  });
  if (!found) document.getElementById('login').classList.add('show');
}
window.addEventListener('hashchange', show);
show();

// ---------- Login: submit goes to Home (prototype: no real check) ----------
document.getElementById('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  e.target.reset();
  location.hash = '#home';
});

// ---------- Helper: make a row of chips behave like a single-choice filter ----------
function chipGroup(root, onPick) {
  const chips = root.querySelectorAll('.chip');
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.toggle('active', c === chip));
      onPick(chip);
    });
  });
}

// ---------- Government Schemes: filter chips ----------
const schemeItems = document.querySelectorAll('#schemes .item[data-tags]');
chipGroup(document.querySelector('#schemes .chips'), (chip) => {
  const f = chip.dataset.filter;
  schemeItems.forEach((it) => it.classList.toggle('hide', !it.dataset.tags.split(' ').includes(f)));
});

// ---------- PM-KISAN: Overview shows everything, other tabs show one section ----------
const pmSections = document.querySelectorAll('#pm-kisan [data-sec]');
chipGroup(document.getElementById('pm-tabs'), (chip) => {
  const t = chip.dataset.tab;
  pmSections.forEach((s) => {
    const key = s.dataset.sec;
    s.classList.toggle('hide', t !== 'overview' && key !== t);
  });
});

// ---------- Crop Doctor ----------
const CROPS = {
  jowar: { name: 'Jowar', items: [
    { name: 'Grain mold', kind: 'Disease', symptom: 'Pink or black fungal growth on grains in humid weather.', fix: 'Use resistant varieties and spray the recommended fungicide at flowering.' },
    { name: 'Shoot fly', kind: 'Pest', symptom: 'Dead heart in seedlings within 3 to 4 weeks of sowing.', fix: 'Sow early and treat seed before sowing.' }
  ] },
  cotton: { name: 'Cotton', items: [
    { name: 'Pink bollworm', kind: 'Pest', symptom: 'Rosette flowers and damaged bolls.', fix: 'Use pheromone traps and remove crop residue after harvest.' },
    { name: 'Leaf curl virus', kind: 'Disease', symptom: 'Upward curling leaves with thickened veins.', fix: 'Control whitefly and remove infected plants early.' }
  ] },
  sugarcane: { name: 'Sugarcane', items: [
    { name: 'Red rot', kind: 'Disease', symptom: 'Red patches inside the stalk with a sour smell.', fix: 'Plant disease-free setts and destroy infected clumps.' },
    { name: 'Early shoot borer', kind: 'Pest', symptom: 'Dead heart in young shoots.', fix: 'Earth up the crop and mulch with trash.' }
  ] }
};

function renderProblems(key) {
  const crop = CROPS[key];
  document.getElementById('crop-name').textContent = crop.name;
  document.getElementById('problems').innerHTML = crop.items.map((p) => `
    <article class="problem">
      <div class="row-top"><b class="name">${p.name}</b><span class="tag ${p.kind.toLowerCase()}">${p.kind}</span></div>
      <p><b>Look for:</b> ${p.symptom}</p>
      <p><b>What to do:</b> ${p.fix}</p>
    </article>`).join('');
}
chipGroup(document.getElementById('crop-chips'), (chip) => renderProblems(chip.dataset.crop));
renderProblems('jowar');

// ---------- Market Prices (sample data) ----------
const PRICES = [
  { name: 'Jowar', cat: 'cereal', group: 'Cereal', price: '₹3,150', change: '▲ 2.1%', up: true },
  { name: 'Tur (Pigeon pea)', cat: 'pulse', group: 'Pulse', price: '₹7,500', change: '▲ 1.4%', up: true },
  { name: 'Cotton', cat: 'cash', group: 'Cash crop', price: '₹7,200', change: '▼ 0.8%', up: false },
  { name: 'Soybean', cat: 'cash', group: 'Cash crop', price: '₹4,600', change: '▲ 0.5%', up: true },
  { name: 'Onion', cat: 'veg', group: 'Vegetable', price: '₹1,800', change: '▼ 3.2%', up: false },
  { name: 'Tomato', cat: 'veg', group: 'Vegetable', price: '₹2,200', change: '▲ 4.0%', up: true },
  { name: 'Wheat', cat: 'cereal', group: 'Cereal', price: '₹2,650', change: '▲ 0.3%', up: true },
  { name: 'Gram (Chana)', cat: 'pulse', group: 'Pulse', price: '₹5,800', change: '▼ 1.1%', up: false }
];
const LEAF = '<svg class="ic" width="22" height="22"><use href="#i-leaf"/></svg>';

function renderPrices(cat) {
  document.getElementById('prices').innerHTML = PRICES
    .filter((r) => cat === 'all' || r.cat === cat)
    .map((r) => `
      <div class="mrow">
        <span class="badge round">${LEAF}</span>
        <span class="item-text"><b>${r.name}</b><small>${r.group}</small></span>
        <span class="mprice"><b>${r.price}</b><span class="${r.up ? 'up' : 'down'}">${r.change}</span></span>
      </div>`).join('');
}
chipGroup(document.getElementById('market-chips'), (chip) => renderPrices(chip.dataset.cat));
renderPrices('all');

// ---------- Irrigation Guide: accordion ----------
document.querySelectorAll('#methods .acc-head').forEach((head) => {
  head.addEventListener('click', () => {
    const acc = head.parentElement;
    const open = !acc.classList.contains('open');
    acc.classList.toggle('open', open);
    head.setAttribute('aria-expanded', String(open));
  });
});
