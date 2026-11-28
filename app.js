document.addEventListener('keydown',function(e){if(e.key==='F12'||(e.ctrlKey&&e.shiftKey&&['I','J','C'].includes(e.key.toUpperCase()))||(e.ctrlKey&&['U','S'].includes(e.key.toUpperCase())))e.preventDefault()});

document.getElementById('emblemBox').innerHTML='<svg class="emblem" viewBox="0 0 120 120"><defs><linearGradient id="cg1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FFF2DF"/><stop offset="40%" stop-color="#FAD1A5"/><stop offset="75%" stop-color="#D98A4E"/><stop offset="100%" stop-color="#7D3B14"/></linearGradient></defs><polygon points="60,4 110,32 110,88 60,116 10,88 10,32" fill="#120e0b" stroke="url(#cg1)" stroke-width="5.5"/><polygon points="60,13 101,37 101,83 60,107 19,83 19,37" fill="none" stroke="url(#cg1)" stroke-width="1.6" opacity=".75"/><text x="60" y="72" text-anchor="middle" fill="url(#cg1)" font-size="35" font-weight="900" font-family="system-ui,sans-serif">KK</text></svg>';

document.getElementById('socBox').innerHTML='<a class="soc yt" href="https://youtube.com" target="_blank" rel="noopener noreferrer"><svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg></a><a class="soc ig" href="https://instagram.com" target="_blank" rel="noopener noreferrer"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="#fff" stroke="none"/></svg></a><a class="soc tt" href="https://tiktok.com" target="_blank" rel="noopener noreferrer"><svg width="21" height="21" viewBox="0 0 24 24" fill="#fff"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.5c.3 0 .6 0 .8.1V9.7a5.7 5.7 0 1 0 5.1 5.6V9a7.4 7.4 0 0 0 4.3 1.4V7.3c-1.3 0-2.5-.6-3.4-1.5z"/></svg></a><a class="soc fb" href="https://facebook.com" target="_blank" rel="noopener noreferrer"><svg width="21" height="21" viewBox="0 0 24 24" fill="#fff"><path d="M15.1 4.7H17V1.4A25 25 0 0 0 14.2 1c-2.8 0-4.7 1.7-4.7 4.8v2.7H6.4v3.6h3.1V23h3.8V12.1h3l.5-3.6h-3.5V6.1c0-1 .3-1.4 1.8-1.4z"/></svg></a>';

let cur='de',activeCat=0;
const menu=document.getElementById('langMenu');
Object.keys(LANGS).forEach(function(k){
  const b=document.createElement('button');
  b.className='lang-opt'+(k===cur?' act':'');
  b.textContent=LANGS[k].f;
  b.onclick=function(){setLang(k);menu.classList.remove('open')};
  menu.appendChild(b);
});

function toggleLang(){menu.classList.toggle('open')}
function setLang(k){
  cur=k;const L=LANGS[k];
  document.documentElement.lang=k;document.documentElement.dir=L.dir;
  document.getElementById('curLang').textContent=L.f;
  document.getElementById('btnStudio').textContent=L.studio;
  document.getElementById('subTxt').textContent=L.sub;
  document.getElementById('qInput').placeholder=L.ph;
  document.getElementById('btnFind').textContent=L.find;
  document.getElementById('btnClose').textContent=L.close;
  document.getElementById('mFilter').placeholder=L.fph;
  document.getElementById('affNote').textContent=L.aff;
  document.getElementById('lnkImp').textContent=L.imp;
  document.getElementById('lnkDsg').textContent=L.dsg;
  document.querySelectorAll('.lang-opt').forEach(function(el){el.classList.toggle('act',el.textContent===L.f)});
  renderCats();
}

function renderCats(){
  const L=LANGS[cur],g=document.getElementById('catGrid');g.innerHTML='';
  L.cats.forEach(function(c,i){
    const d=document.createElement('div');d.className='cat';
    d.onclick=function(){openCat(i)};
    d.innerHTML='<div class="cat-top"><span class="cat-ico">'+c.at(0)+'</span><span class="cat-cnt">'+L.top+'</span></div><div class="cat-t">'+c.at(1)+'</div><div class="cat-d">'+c.at(2)+'</div>';
    g.appendChild(d);
  });
}

function openCat(i){
  activeCat=i;const L=LANGS[cur],c=L.cats.at(i);
  document.getElementById('mTitle').textContent=c.at(0)+' '+c.at(1);
  document.getElementById('mFilterWrap').style.display='block';
  document.getElementById('mFilter').value='';
  renderItems(DATA.at(i));
  document.getElementById('modal').className='modal open';
}

function filterCat(){
  const q=document.getElementById('mFilter').value.toLowerCase();
  renderItems(DATA.at(activeCat).filter(function(x){return x.at(0).toLowerCase().includes(q)||x.at(1).toLowerCase().includes(q)}));
}

function renderItems(list){
  const L=LANGS[cur],b=document.getElementById('mBody');b.className='m-body';b.innerHTML='';
  list.forEach(function(x){
    b.innerHTML+='<div class="item"><div><div class="item-n">'+x.at(0)+'</div><div class="item-s">'+x.at(1)+'</div></div><a class="open-a" href="'+x.at(2)+'" target="_blank" rel="noopener noreferrer">'+L.open+'</a></div>';
  });
}

function runFinder(){
  const q=document.getElementById('qInput').value.trim();if(!q)return;
  const L=LANGS[cur],b=document.getElementById('mBody');
  document.getElementById('mTitle').textContent=L.find+': '+q;
  document.getElementById('mFilterWrap').style.display='none';
  b.className='m-body single';
  const enc=encodeURIComponent(q);
  const hits=DATA.flat().filter(function(x){return x.at(0).toLowerCase().includes(q.toLowerCase())||x.at(1).toLowerCase().includes(q.toLowerCase())}).slice(0,6);
  let html='<div class="item"><div><div class="item-n">🌐 '+q+'</div><div class="item-s">'+L.direct+'</div></div><a class="open-a" href="https://google.com+'" target="_blank" rel="noopener noreferrer">'+L.open+'</a></div>';
  hits.forEach(function(x){
    html+='<div class="item"><div><div class="item-n">'+x.at(0)+'</div><div class="item-s">'+x.at(1)+'</div></div><a class="open-a" href="'+x.at(2)+'" target="_blank" rel="noopener noreferrer">'+L.open+'</a></div>';
  });
  b.innerHTML=html;
  document.getElementById('modal').className='modal open';
}

function openStudio(){
  const L=LANGS[cur],b=document.getElementById('mBody');
  document.getElementById('mTitle').textContent=L.studio;
  document.getElementById('mFilterWrap').style.display='none';
  b.className='m-body single';
  b.innerHTML='<div class="item"><div><div class="item-n">KELLERKERN STUDIO — Official Trailer &amp; Videos</div><div class="item-s">Hier erscheinen deine offiziellen KellerKern-Videos, Shorts &amp; Vorstellungen.</div></div><a class="open-a" href="https://youtube.com" target="_blank" rel="noopener noreferrer">YouTube Channel '+L.open+'</a></div>';
  document.getElementById('modal').className='modal open';
}

function openLegal(t){
  const L=LANGS[cur],b=document.getElementById('mBody');
  document.getElementById('mTitle').textContent=t==='imp'?L.imp:L.dsg;
  document.getElementById('mFilterWrap').style.display='none';
  b.className='m-body single';
  b.innerHTML=t==='imp'
    ?'<div class="item"><div class="item-n">Impressum — KELLERKERN</div><div class="item-s">Verantwortlich für den Inhalt nach § 5 DDG:<br>KELLERKERN · E-Mail: Kellerkern.mail@gmail.com<br>Hinweis: Diese Plattform enthält ausgewählte Partner- &amp; Affiliate-Links.</div></div>'
    :'<div class="item"><div class="item-n">Datenschutzerklärung — KELLERKERN</div><div class="item-s">Diese Seite speichert keine Tracking-Cookies und verarbeitet keine personenbezogenen Daten ohne Ihre aktive Weiterleitung zu externen Partnern.</div></div>';
  document.getElementById('modal').className='modal open';
}

function closeModal(){document.getElementById('modal').className='modal'}
renderCats();
