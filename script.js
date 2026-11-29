const STARTER_VAULT = [
  {
    id: 'v1', cat: 'vinyl', title: 'Favourite Worst Nightmare', sub: 'Arctic Monkeys • 2007',
    badge: 'LP • Vinyl', val: 32, loc: 'Platenkast woonkamer (Audio-Technica)',
    img: 'https://coverartarchive.org/release-group/89821240-9657-331d-84a0-a2b13a5a8528/front-500.jpg',
    note: 'Opzetten voor Brianstorm & Fluorescent Adolescent.'
  },
  {
    id: 'v2', cat: 'vinyl', title: 'Enter the Wu-Tang (36 Chambers)', sub: 'Wu-Tang Clan • 1993',
    badge: 'LP • Classic', val: 35, loc: 'Platenkast woonkamer',
    img: 'https://coverartarchive.org/release-group/0605371e-34b3-3397-a32c-204684166451/front-500.jpg',
    note: 'Klassieker op de Sony STR-DH190.'
  },
  {
    id: 'v3', cat: 'vinyl', title: 'Rubber Factory', sub: 'The Black Keys • 2004',
    badge: 'LP • Blues Rock', val: 30, loc: 'Platenkast woonkamer',
    img: 'https://coverartarchive.org/release-group/07b25f13-77d0-3f73-84c5-71d292252641/front-500.jpg',
    note: 'Rauwe gitaarsound op vinyl.'
  },
  {
    id: 'v4', cat: 'vinyl', title: 'Nonagon Infinity', sub: 'King Gizzard & The Lizard Wizard • 2016',
    badge: 'LP • Psychedelic', val: 34, loc: 'Platenkast woonkamer',
    img: 'https://coverartarchive.org/release-group/36b5f574-4195-4651-9713-6233a6700729/front-500.jpg',
    note: 'Oneindige loop van psych-rock.'
  },
  {
    id: 't1', cat: 'tcg', title: 'Rayquaza Gold Star', sub: 'EX Deoxys #107',
    badge: 'PSA 10 GEM MINT', val: 0, loc: 'Curver-box archiefkast',
    img: 'https://images.pokemontcg.io/ex8/107_hires.png',
    note: 'Kroonjuweel van de collectie.'
  },
  {
    id: 't2', cat: 'tcg', title: 'Torchic Gold Star', sub: 'EX Team Rocket Returns #108',
    badge: 'PSA 10 GEM MINT', val: 0, loc: 'Curver-box archiefkast',
    img: 'https://images.pokemontcg.io/ex7/108_hires.png',
    note: 'Top-tier Gold Star slab.'
  },
  {
    id: 't3', cat: 'tcg', title: '1st Edition Shining Charizard', sub: 'Neo Destiny #107',
    badge: 'PSA 10 GEM MINT', val: 0, loc: 'Curver-box archiefkast',
    img: 'https://images.pokemontcg.io/neo4/107_hires.png',
    note: '1st Edition Neo Destiny.'
  },
  {
    id: 't4', cat: 'tcg', title: 'Shining Mew', sub: 'Shining Legends #40',
    badge: 'PSA 10 GEM MINT', val: 0, loc: 'Curver-box archiefkast',
    img: 'https://images.pokemontcg.io/sm35/40_hires.png',
    note: 'Holo texture komt prachtig uit in PSA 10.'
  },
  {
    id: 't5', cat: 'tcg', title: 'Cyber End Dragon (Ultimate Rare)', sub: 'Yu-Gi-Oh! CRV-EN036',
    badge: 'PSA 6 • Ultimate', val: 0, loc: 'Curver-box archiefkast',
    img: '',
    note: 'Klassieke GX Ultimate Rare.'
  },
  {
    id: 'r1', cat: 'retro', title: 'Pokémon SoulSilver (CIB + Pokéwalker)', sub: 'Nintendo DS • Compleet in doos',
    badge: 'CIB • Collector', val: 240, loc: 'Retro vitrine',
    img: '',
    note: 'Inclusief werkende Pokéwalker en big box.'
  },
  {
    id: 'r2', cat: 'retro', title: 'Pokémon Silver (CIB)', sub: 'Game Boy Color • Compleet in doos',
    badge: 'CIB • GBC', val: 190, loc: 'Retro vitrine',
    img: '',
    note: 'Voor de paarse transparante Game Boy Color.'
  },
  {
    id: 'r3', cat: 'retro', title: '1991 Gottlieb Car Hop', sub: 'Arcade Flipperkast',
    badge: 'Arcade • 1991', val: 0, loc: 'Speelkamer',
    img: '',
    note: 'Altijd klaar voor een potje.'
  },
  {
    id: 'r4', cat: 'retro', title: 'Eleco Sinbad Adventure', sub: 'Japanse Pachislo Slot Machine',
    badge: 'Pachislo • Token', val: 0, loc: 'Speelkamer',
    img: '',
    note: 'Originele Japanse skill-stop kast.'
  }
];

const STORAGE_KEY = 'de-wolf-vault-v1';
let ITEMS = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') || [...STARTER_VAULT];
let ACTIVE_CAT = 'all';
let SEARCH_QUERY = '';

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ITEMS));
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2400);
}

function catIcon(cat) {
  if (cat === 'vinyl') return '💿';
  if (cat === 'tcg') return '✨';
  return '🕹️';
}

function getFilteredItems() {
  return ITEMS.filter(item => {
    const matchCat = ACTIVE_CAT === 'all' || item.cat === ACTIVE_CAT;
    const hay = `${item.title} ${item.sub} ${item.badge} ${item.loc} ${item.note}`.toLowerCase();
    const matchSearch = !SEARCH_QUERY || hay.includes(SEARCH_QUERY);
    return matchCat && matchSearch;
  });
}

function renderVault() {
  const list = getFilteredItems();
  const totalVal = list.reduce((sum, it) => sum + (Number(it.val) || 0), 0);
  document.getElementById('totalCount').textContent = list.length;
  document.getElementById('totalValue').textContent = totalVal > 0 ? `€${totalVal.toLocaleString('nl-BE')}` : '—';

  const grid = document.getElementById('vaultGrid');
  grid.innerHTML = list.map(item => `
    <article class="kiosk-card ${item.cat}" data-id="${item.id}">
      <div class="art-box">
        ${item.img
          ? `<img src="${item.img}" alt="${item.title}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='block'">
             <div class="art-fallback" style="display:none">${catIcon(item.cat)}</div>`
          : `<div class="art-fallback">${catIcon(item.cat)}</div>`
        }
        ${item.badge ? `<span class="badge-top">${item.badge}</span>` : ''}
        ${Number(item.val) > 0 ? `<span class="badge-val">€${item.val}</span>` : ''}
      </div>
      <div class="card-body">
        <div class="card-title">${item.title}</div>
        <div class="card-sub">${item.sub || ''}</div>
        <div class="card-loc">📍 ${item.loc || 'Collectie'}</div>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.kiosk-card').forEach(card => {
    card.onclick = () => openDetailModal(card.dataset.id);
  });
}

document.querySelectorAll('.pill').forEach(btn => {
  btn.onclick = () => {
    ACTIVE_CAT = btn.dataset.cat;
    document.querySelectorAll('.pill').forEach(b => b.classList.toggle('active', b === btn));
    document.getElementById('spotlightBox').style.display = 'none';
    renderVault();
  };
});

document.getElementById('searchInput').oninput = (e) => {
  SEARCH_QUERY = e.target.value.trim().toLowerCase();
  renderVault();
};

document.getElementById('btnRandomPick').onclick = () => {
  const pool = getFilteredItems();
  if (!pool.length) return;
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  const pick = pool[buf[0] % pool.length];

  const box = document.getElementById('spotlightBox');
  box.style.display = 'flex';
  box.innerHTML = `
    <div style="width:86px;height:86px;border-radius:14px;overflow:hidden;background:#182030;display:flex;align-items:center;justify-content:center;font-size:36px;flex-shrink:0">
      ${pick.img ? `<img src="${pick.img}" style="width:100%;height:100%;object-fit:cover">` : catIcon(pick.cat)}
    </div>
    <div style="flex:1;min-width:190px">
      <div class="eyebrow">✨ VANAVOND AAN DE BEURT</div>
      <div style="font-size:18px;font-weight:900;margin:2px 0">${pick.title}</div>
      <div class="muted" style="font-size:13px">${pick.sub} • 📍 ${pick.loc}</div>
    </div>
    <button class="btn-gold" onclick="openDetailModal('${pick.id}')">Bekijken</button>
  `;
};

window.openDetailModal = function(id) {
  const item = ITEMS.find(x => x.id === id);
  if (!item) return;

  const visualHtml = item.cat === 'vinyl'
    ? `<div class="vinyl-stage">
         <div class="sleeve-cover">${item.img ? `<img src="${item.img}">` : '💿'}</div>
         <div class="vinyl-disc"></div>
       </div>`
    : `<div class="sleeve-cover" style="margin:6px auto 18px;width:190px;height:190px">
         ${item.img ? `<img src="${item.img}">` : catIcon(item.cat)}
       </div>`;

  document.getElementById('detailContent').innerHTML = `
    <div class="modal-head">
      <span class="eyebrow">${item.badge || item.cat.toUpperCase()}</span>
      <button class="icon-close" onclick="document.getElementById('detailModal').style.display='none'">✕</button>
    </div>
    ${visualHtml}
    <h2 style="text-align:center">${item.title}</h2>
    <div class="muted" style="text-align:center;font-size:13px;margin-top:4px">${item.sub || ''}</div>
    <div class="detail-meta">
      <div>📍 <b>Opslaglocatie:</b> ${item.loc || 'Niet opgegeven'}</div>
      <div>💶 <b>Waarde:</b> ${Number(item.val) > 0 ? '€' + item.val : 'Nog niet ingevuld'}</div>
      ${item.note ? `<div>📝 <b>Notitie:</b> ${item.note}</div>` : ''}
    </div>
    <div style="display:flex;justify-content:space-between;gap:8px;margin-top:14px">
      <button style="color:#f87171;border-color:rgba(248,113,113,.35)" onclick="deleteItem('${item.id}')">🗑️ Verwijderen</button>
      <button class="btn-gold" onclick="document.getElementById('detailModal').style.display='none'">Sluiten</button>
    </div>
  `;
  document.getElementById('detailModal').style.display = 'flex';
};

window.deleteItem = function(id) {
  ITEMS = ITEMS.filter(x => x.id !== id);
  saveItems();
  document.getElementById('detailModal').style.display = 'none';
  renderVault();
  showToast('Item verwijderd uit de Vault');
};

document.getElementById('btnOpenAdd').onclick = () => document.getElementById('addModal').style.display = 'flex';
document.getElementById('btnOpenTools').onclick = () => document.getElementById('toolsModal').style.display = 'flex';
document.querySelectorAll('[data-close]').forEach(b => {
  b.onclick = () => document.getElementById(b.dataset.close).style.display = 'none';
});

document.getElementById('btnAutoCover').onclick = async () => {
  const title = document.getElementById('inpTitle').value.trim();
  const sub = document.getElementById('inpSub').value.trim();
  if (!title) return showToast('Vul eerst een titel in');
  showToast('Zoeken naar albumhoes...');
  try {
    const q = encodeURIComponent(`${title} ${sub}`);
    const res = await fetch(`https://musicbrainz.org/ws/2/release-group/?query=${q}&fmt=json&limit=1`);
    const data = await res.json();
    const rg = data['release-groups']?.[0];
    if (rg && rg.id) {
      const coverUrl = `https://coverartarchive.org/release-group/${rg.id}/front-500.jpg`;
      document.getElementById('inpImg').value = coverUrl;
      showToast('Hoes gevonden en ingevuld!');
    } else {
      showToast('Geen hoes gevonden — voeg eventueel zelf een link toe');
    }
  } catch (e) {
    showToast('Geen verbinding met Cover Art Archive');
  }
};

document.getElementById('btnSaveItem').onclick = () => {
  const title = document.getElementById('inpTitle').value.trim();
  if (!title) return showToast('Geef een titel op');
  ITEMS.unshift({
    id: 'it_' + Date.now(),
    cat: document.getElementById('inpCat').value,
    title,
    sub: document.getElementById('inpSub').value.trim(),
    badge: document.getElementById('inpBadge').value.trim(),
    val: parseFloat(document.getElementById('inpVal').value) || 0,
    loc: document.getElementById('inpLoc').value.trim() || 'Collectie',
    img: document.getElementById('inpImg').value.trim(),
    note: document.getElementById('inpNote').value.trim()
  });
  saveItems();
  renderVault();
  document.getElementById('addModal').style.display = 'none';
  ['inpTitle', 'inpSub', 'inpBadge', 'inpVal', 'inpLoc', 'inpImg', 'inpNote'].forEach(id => document.getElementById(id).value = '');
  showToast('Toegevoegd aan De Wolf Vault!');
};

document.getElementById('discogsFile').onchange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const lines = ev.target.result.split(/\r?\n/).filter(Boolean);
    if (lines.length < 2) return;
    const headers = lines[0].split(',').map(h => h.replace(/"/g, '').trim().toLowerCase());
    const idxArtist = headers.findIndex(h => h.includes('artist'));
    const idxTitle = headers.findIndex(h => h.includes('title'));
    const idxFormat = headers.findIndex(h => h.includes('format'));
    const idxYear = headers.findIndex(h => h.includes('released'));

    let added = 0;
    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g)?.map(c => c.replace(/^"|"$/g, '')) || lines[i].split(',');
      const title = cols[idxTitle] || '';
      const artist = cols[idxArtist] || '';
      if (!title) continue;
      ITEMS.unshift({
        id: 'dg_' + Date.now() + '_' + i,
        cat: 'vinyl',
        title,
        sub: `${artist}${cols[idxYear] ? ' • ' + cols[idxYear] : ''}`,
        badge: cols[idxFormat] || 'Vinyl',
        val: 0,
        loc: 'Platenkast (Discogs)',
        img: '',
        note: 'Geïmporteerd vanuit Discogs'
      });
      added++;
    }
    saveItems();
    renderVault();
    document.getElementById('toolsModal').style.display = 'none';
    showToast(`${added} platen uit Discogs geïmporteerd!`);
  };
  reader.readAsText(file);
};

document.getElementById('btnExportJson').onclick = () => {
  const blob = new Blob([JSON.stringify(ITEMS, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'de-wolf-vault-backup.json';
  a.click();
};

document.getElementById('importJsonFile').onchange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const parsed = JSON.parse(ev.target.result);
      if (Array.isArray(parsed)) {
        ITEMS = parsed;
        saveItems();
        renderVault();
        document.getElementById('toolsModal').style.display = 'none';
        showToast('Backup succesvol hersteld!');
      }
    } catch (err) {
      showToast('Ongeldig backup-bestand');
    }
  };
  reader.readAsText(file);
};

renderVault();
