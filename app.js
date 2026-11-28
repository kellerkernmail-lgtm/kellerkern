document.getElementById('emblemBox').innerHTML =
  '<svg class="emblem" viewBox="0 0 120 120">' +
  '<polygon points="60,4 110,32 110,88 60,116 10,88 10,32" fill="#120e0b" stroke="#D98A4E" stroke-width="6"/>' +
  '<text x="60" y="72" text-anchor="middle" fill="#FAD1A5" font-size="35" font-weight="900">KK</text></svg>';

const socs = [
  ['yt', 'https://youtube.com', 'YT'],
  ['ig', 'https://instagram.com', 'IG'],
  ['tt', 'https://tiktok.com', 'TT'],
  ['fb', 'https://facebook.com', 'FB']
];
document.getElementById('socBox').innerHTML = socs.map(s =>
  `<a class="soc ${s.at(0)}" href="${s.at(1)}" target="_blank" rel="noopener" style="color:#fff;font-weight:900;font-size:13px">${s.at(2)}</a>`
).join('');

let cur = 'de', activeCat = 0;
const menu = document.getElementById('langMenu');
Object.keys(LANGS).forEach(k => {
  const b = document.createElement('button');
  b.className = 'lang-opt' + (k === cur ? ' act' : '');
  b.textContent = LANGS[k].f;
  b.onclick = () => { setLang(k); menu.classList.remove('open'); };
  menu.appendChild(b);
});

function toggleLang() { menu.classList.toggle('open'); }
function setLang(k) {
  cur = k;
  const L = LANGS[k];
  document.documentElement.lang = k;
  document.documentElement.dir = L.dir;
  document.getElementById('curLang').textContent = L.f;
  document.getElementById('btnStudio').textContent = L.studio;
  document.getElementById('subTxt').textContent = L.sub;
  document.getElementById('qInput').placeholder = L.ph;
  document.getElementById('btnFind').textContent = L.find;
  document.getElementById('btnClose').textContent = L.close;
  document.getElementById('mFilter').placeholder = L.fph;
  document.getElementById('affNote').textContent = L.aff;
  document.getElementById('lnkImp').textContent = L.imp;
  document.getElementById('lnkDsg').textContent = L.dsg;
  renderCats();
}

function renderCats() {
  const L = LANGS[cur], g = document.getElementById('catGrid');
  g.innerHTML = '';
  L.cats.forEach((c, i) => {
    const d = document.createElement('div');
    d.className = 'cat';
    d.onclick = () => openCat(i);
    d.innerHTML = `<div class="cat-top"><span class="cat-ico">${c.at(0)}</span><span class="cat-cnt">${L.top}</span></div>` +
                  `<div class="cat-t">${c.at(1)}</div><div class="cat-d">${c.at(2)}</div>`;
    g.appendChild(d);
  });
}

function openCat(i) {
  activeCat = i;
  const L = LANGS[cur], c = L.cats.at(i);
  document.getElementById('mTitle').textContent = `${c.at(0)} ${c.at(1)}`;
  document.getElementById('mFilterWrap').style.display = 'block';
  document.getElementById('mFilter').value = '';
  renderItems(DATA.at(i));
  document.getElementById('modal').className = 'modal open';
}

function filterCat() {
  const q = document.getElementById('mFilter').value.toLowerCase();
  renderItems(DATA.at(activeCat).filter(x => x.at(0).toLowerCase().includes(q) || x.at(1).toLowerCase().includes(q)));
}

function renderItems(list) {
  const L = LANGS[cur], b = document.getElementById('mBody');
  b.className = 'm-body';
  b.innerHTML = list.map(x =>
    `<div class="item"><div><div class="item-n">${x.at(0)}</div><div class="item-s">${x.at(1)}</div></div>` +
    `<a class="open-a" href="${x.at(2)}" target="_blank" rel="noopener">${L.open}</a></div>`
  ).join('');
}

function runFinder() {
  const q = document.getElementById('qInput').value.trim();
  if (!q) return;
  const L = LANGS[cur], b = document.getElementById('mBody');
  document.getElementById('mTitle').textContent = `${L.find}: ${q}`;
  document.getElementById('mFilterWrap').style.display = 'none';
  b.className = 'm-body single';
  const hits = DATA.flat().filter(x => x.at(0).toLowerCase().includes(q.toLowerCase()) || x.at(1).toLowerCase().includes(q.toLowerCase())).slice(0, 6);
  b.innerHTML = `<div class="item"><div><div class="item-n">🌐 ${q}</div><div class="item-s">${L.direct}</div></div>` +
    `<a class="open-a" href="https://google.com{encodeURIComponent(q)}" target="_blank" rel="noopener">${L.open}</a></div>` +
    hits.map(x => `<div class="item"><div><div class="item-n">${x.at(0)}</div><div class="item-s">${x.at(1)}</div></div><a class="open-a" href="${x.at(2)}" target="_blank" rel="noopener">${L.open}</a></div>`).join('');
  document.getElementById('modal').className = 'modal open';
}

function openStudio() {
  const L = LANGS[cur], b = document.getElementById('mBody');
  document.getElementById('mTitle').textContent = L.studio;
  document.getElementById('mFilterWrap').style.display = 'none';
  b.className = 'm-body single';
  b.innerHTML = `<div class="item"><div><div class="item-n">KELLERKERN STUDIO</div><div class="item-s">Offizielle Videos & Shorts</div></div><a class="open-a" href="https://youtube.com" target="_blank" rel="noopener">YouTube ${L.open}</a></div>`;
  document.getElementById('modal').className = 'modal open';
}

function openLegal(t) {
  const L = LANGS[cur], b = document.getElementById('mBody');
  document.getElementById('mTitle').textContent = t === 'imp' ? L.imp : L.dsg;
  document.getElementById('mFilterWrap').style.display = 'none';
  b.className = 'm-body single';
  b.innerHTML = t === 'imp'
    ? '<div class="item"><div class="item-n">Impressum</div><div class="item-s">KELLERKERN · Kellerkern.mail@gmail.com</div></div>'
    : '<div class="item"><div class="item-n">Datenschutz</div><div class="item-s">Keine Tracking-Cookies.</div></div>';
  document.getElementById('modal').className = 'modal open';
}

function closeModal() { document.getElementById('modal').className = 'modal'; }
renderCats();
