const STARTER_VAULT = [
  {
    id: 'v1', cat: 'vinyl', title: 'Favourite Worst Nightmare', sub: 'Arctic Monkeys',
    badge: 'LP • 2007', val: 32, loc: 'Platenkast woonkamer (Audio-Technica)',
    img: '', note: 'Opzetten voor Brianstorm & Fluorescent Adolescent.', livePrice: true
  },
  {
    id: 'v2', cat: 'vinyl', title: 'Enter the Wu-Tang (36 Chambers)', sub: 'Wu-Tang Clan',
    badge: 'LP • 1993', val: 35, loc: 'Platenkast woonkamer',
    img: '', note: 'Klassieker op de Sony STR-DH190.', livePrice: true
  },
  {
    id: 'v3', cat: 'vinyl', title: 'Rubber Factory', sub: 'The Black Keys',
    badge: 'LP • 2004', val: 30, loc: 'Platenkast woonkamer',
    img: '', note: 'Rauwe gitaarsound op vinyl.', livePrice: true
  },
  {
    id: 'v4', cat: 'vinyl', title: 'Nonagon Infinity', sub: 'King Gizzard & The Lizard Wizard',
    badge: 'LP • 2016', val: 34, loc: 'Platenkast woonkamer',
    img: '', note: 'Oneindige loop van psych-rock.', livePrice: true
  },
  {
    id: 't1', cat: 'tcg', title: 'Rayquaza Gold Star', sub: 'EX Deoxys',
    badge: 'PSA 10 GEM MINT', val: 0, loc: 'Curver-box archiefkast',
    img: '', note: 'Kroonjuweel van de collectie (Graded PSA 10).', livePrice: false
  },
  {
    id: 't2', cat: 'tcg', title: 'Torchic Gold Star', sub: 'EX Team Rocket Returns',
    badge: 'PSA 10 GEM MINT', val: 0, loc: 'Curver-box archiefkast',
    img: '', note: 'Top-tier Gold Star slab (Graded PSA 10).', livePrice: false
  },
  {
    id: 't3', cat: 'tcg', title: 'Shining Charizard', sub: 'Neo Destiny',
    badge: '1st Ed • PSA 10', val: 0, loc: 'Curver-box archiefkast',
    img: '', note: '1st Edition Neo Destiny PSA 10.', livePrice: false
  },
  {
    id: 't4', cat: 'tcg', title: 'Shining Mew', sub: 'Shining Legends',
    badge: 'PSA 10 GEM MINT', val: 0, loc: 'Curver-box archiefkast',
    img: '', note: 'Holo texture komt prachtig uit in PSA 10.', livePrice: false
  },
  {
    id: 't5', cat: 'tcg', title: 'Cyber End Dragon', sub: 'Cybernetic Revolution (Ultimate Rare)',
    badge: 'PSA 6 • Yu-Gi-Oh!', val: 0, loc: 'Curver-box archiefkast',
    img: '', note: 'Klassieke GX Ultimate Rare.', livePrice: false
  },
  {
    id: 'r1', cat: 'retro', title: 'Pokémon SoulSilver (CIB + Pokéwalker)', sub: 'Nintendo DS',
    badge: 'CIB • Collector', val: 240, loc: 'Retro vitrine',
    img: '', note: 'Inclusief werkende Pokéwalker en big box.', livePrice: false
  },
  {
    id: 'r2', cat: 'retro', title: 'Pokémon Silver (CIB)', sub: 'Game Boy Color',
    badge: 'CIB • GBC', val: 190, loc: 'Retro vitrine',
    img: '', note: 'Voor de paarse transparante Game Boy Color.', livePrice: false
  },
  {
    id: 'r3', cat: 'retro', title: '1991 Gottlieb Car Hop', sub: 'Arcade Flipperkast',
    badge: 'Arcade • 1991', val: 0, loc: 'Speelkamer',
    img: '', note: 'Altijd klaar voor een potje.', livePrice: false
  },
  {
    id: 'r4', cat: 'retro', title: 'Eleco Sinbad Adventure', sub: 'Japanse Pachislo Slot Machine',
    badge: 'Pachislo • Token', val: 0, loc: 'Speelkamer',
    img: '', note: 'Originele Japanse skill-stop kast.', livePrice: false
  }
];

const STORAGE_KEY = 'de-wolf-vault-v2';
const TOKEN_KEY = 'de-wolf-discogs-token';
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
  setTimeout(() => t.classList.remove('show'), 2600);
}

function catIcon(cat) {
  if (cat === 'vinyl') return '💿';
  if (cat === 'tcg') return '✨';
  return '🕹️';
}

// ==========================================
// LIVE AFBEELDINGEN & PRIJZEN OPHALEN
// ==========================================
async function fetchItemArtAndPrice(item, forcePrice = false) {
  let updated = false;

  // 1. VINYL: iTunes API (600x600 hoes) + optionele Discogs API prijs (via release_id of zoekopdracht)
  if (item.cat === 'vinyl') {
    if (!item.img) {
      try {
        const cleanSub = (item.sub || '').split('•')[0].trim();
        const term = encodeURIComponent(`${cleanSub} ${item.title}`);
        const res = await fetch(`https://itunes.apple.com/search?term=${term}&entity=album&limit=1`);
        const data = await res.json();
        const art = data.results?.[0]?.artworkUrl100;
        if (art) {
          item.img = art.replace('100x100bb', '600x600bb');
          updated = true;
        }
      } catch (e) {}
    }

    const token = localStorage.getItem(TOKEN_KEY);
    if (token && (forcePrice || item.livePrice)) {
      try {
        let relId = item.discogsReleaseId;
        if (!relId) {
          const cleanSub = (item.sub || '').split('•')[0].trim();
          const q = encodeURIComponent(`${cleanSub} - ${item.title}`);
          const sRes = await fetch(`https://api.discogs.com/database/search?q=${q}&type=release&format=vinyl&per_page=1&token=${token}`);
          const sData = await sRes.json();
          relId = sData.results?.[0]?.id;
        }
        if (relId) {
          const rRes = await fetch(`https://api.discogs.com/releases/${relId}?curr_abbr=EUR&token=${token}`);
          const rData = await rRes.json();
          if (rData.lowest_price) {
            item.val = Math.round(rData.lowest_price * 100) / 100;
            updated = true;
          }
          if (!item.img && rData.images?.[0]?.uri) {
            item.img = rData.images[0].uri;
            updated = true;
          }
        }
      } catch (e) {}
    }
  }

  // 2. TCG: Pokémon (TCGdex + PokemonTCG.io fallback) & Yu-Gi-Oh! (YGOPRODeck)
  if (item.cat === 'tcg') {
    const isYugioh = /yu-gi-oh|cyber|dragon|crv-|lob-|mrd-/i.test(`${item.title} ${item.sub} ${item.badge}`);
    const cleanTitle = item.title.replace(/\(.*?\)/g, '').trim();

    if (isYugioh) {
      try {
        const yRes = await fetch(`https://db.ygoprodeck.com/api/v7/cardinfo.php?fname=${encodeURIComponent(cleanTitle)}`);
        const yData = await yRes.json();
        const card = yData.data?.[0];
        if (card) {
          if (!item.img && card.card_images?.[0]?.image_url) {
            item.img = card.card_images[0].image_url;
            updated = true;
          }
          const cm = parseFloat(card.card_prices?.[0]?.cardmarket_price || 0);
          if (cm > 0 && (forcePrice || item.livePrice)) {
            item.val = cm;
            updated = true;
          }
        }
      } catch (e) {}
    } else {
      // Pokémon: vervang 'Gold Star' door het officiële '☆' symbool voor exacte matches
      const pokeQuery = cleanTitle.replace(/gold star/i, '☆').trim();
      try {
        const res = await fetch(`https://api.tcgdex.net/v2/en/cards?name=${encodeURIComponent(pokeQuery)}`);
        const list = await res.json();
        if (Array.isArray(list) && list.length > 0) {
          const subLow = (item.sub || '').toLowerCase();
          const match = list.find(c => c.image && subLow && c.id.toLowerCase().includes(subLow.slice(0, 4)))
                     || list.find(c => c.image)
                     || list[0];
          if (match.id) {
            const dRes = await fetch(`https://api.tcgdex.net/v2/en/cards/${match.id}`);
            const dData = await dRes.json();
            if (!item.img && dData.image) {
              item.img = `${dData.image}/high.webp`;
              updated = true;
            }
            const cmPrice = dData.pricing?.cardmarket?.trend || dData.pricing?.cardmarket?.avg;
            if (cmPrice && cmPrice > 0 && (forcePrice || item.livePrice)) {
              item.val = Math.round(cmPrice * 100) / 100;
              updated = true;
            }
          }
        }
      } catch (e) {}

      // Fallback naar PokemonTCG.io API als TCGdex nog geen afbeelding vond
      if (!item.img) {
        try {
          const pRes = await fetch(`https://api.pokemontcg.io/v2/cards?q=name:"${encodeURIComponent(pokeQuery)}"&pageSize=1`);
          const pData = await pRes.json();
          const pCard = pData.data?.[0];
          if (pCard?.images?.large || pCard?.images?.small) {
            item.img = pCard.images.large || pCard.images.small;
            updated = true;
          }
        } catch (e) {}
      }
    }
  }

  return updated;
}

async function syncAllVisibleItems(forcePrice = false) {
  showToast('Bezig met ophalen van hoezen & live prijzen...');
  let count = 0;
  for (const item of ITEMS) {
    const changed = await fetchItemArtAndPrice(item, forcePrice);
    if (changed) count++;
  }
  saveItems();
  renderVault();
  showToast(count > 0 ? `Klaar! ${count} items bijgewerkt.` : 'Alles is up-to-date!');
}

// ==========================================
// RENDER KIOSK
// ==========================================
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
  const totalVal = list.reduce((sum, it) => sum + ((Number(it.val) || 0) * (Number(it.qty) || 1)), 0);
  document.getElementById('totalCount').textContent = list.length;
  document.getElementById('totalValue').textContent = totalVal > 0 ? `€${totalVal.toLocaleString('nl-BE', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}` : '—';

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

document.getElementById('btnSyncLive').onclick = () => syncAllVisibleItems(false);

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
      <div style="display:flex;align-items:center;gap:8px">
        <span>💶 <b>Waarde (€):</b></span>
        <input id="editValInp" type="number" step="0.01" value="${item.val || 0}" style="width:110px;padding:5px 8px">
        <button class="btn-glass" style="padding:5px 10px" onclick="updateItemPrice('${item.id}')">Opslaan</button>
      </div>
      ${item.note ? `<div>📝 <b>Notitie:</b> ${item.note}</div>` : ''}
    </div>
    <div style="display:flex;justify-content:space-between;gap:8px;margin-top:14px;flex-wrap:wrap">
      <button style="color:#f87171;border-color:rgba(248,113,113,.35)" onclick="deleteItem('${item.id}')">🗑️ Verwijderen</button>
      <button class="btn-glass" onclick="refreshSingleItem('${item.id}')">🔄 Zoek hoes/prijs</button>
      <button class="btn-gold" onclick="document.getElementById('detailModal').style.display='none'">Sluiten</button>
    </div>
  `;
  document.getElementById('detailModal').style.display = 'flex';
};

window.updateItemPrice = function(id) {
  const item = ITEMS.find(x => x.id === id);
  if (!item) return;
  item.val = parseFloat(document.getElementById('editValInp').value) || 0;
  saveItems();
  renderVault();
  showToast('Waarde bijgewerkt!');
};

window.refreshSingleItem = async function(id) {
  const item = ITEMS.find(x => x.id === id);
  if (!item) return;
  showToast('Ophalen...');
  await fetchItemArtAndPrice(item, true);
  saveItems();
  renderVault();
  openDetailModal(id);
  showToast('Bijgewerkt!');
};

window.deleteItem = function(id) {
  ITEMS = ITEMS.filter(x => x.id !== id);
  saveItems();
  document.getElementById('detailModal').style.display = 'none';
  renderVault();
  showToast('Item verwijderd uit de Vault');
};

document.getElementById('btnOpenAdd').onclick = () => document.getElementById('addModal').style.display = 'flex';
document.getElementById('btnOpenTools').onclick = () => {
  document.getElementById('inpDiscogsToken').value = localStorage.getItem(TOKEN_KEY) || '';
  document.getElementById('toolsModal').style.display = 'flex';
};
document.querySelectorAll('[data-close]').forEach(b => {
  b.onclick = () => document.getElementById(b.dataset.close).style.display = 'none';
});

document.getElementById('btnAutoCover').onclick = async () => {
  const temp = {
    cat: document.getElementById('inpCat').value,
    title: document.getElementById('inpTitle').value.trim(),
    sub: document.getElementById('inpSub').value.trim(),
    val: 0, img: '', livePrice: true
  };
  if (!temp.title) return showToast('Vul eerst een titel in');
  showToast('Zoeken naar afbeelding & prijs...');
  await fetchItemArtAndPrice(temp, true);
  if (temp.img) document.getElementById('inpImg').value = temp.img;
  if (temp.val > 0) document.getElementById('inpVal').value = temp.val;
  showToast(temp.img || temp.val ? 'Gegevens gevonden!' : 'Niets gevonden — vul handmatig in');
};

document.getElementById('btnSaveItem').onclick = async () => {
  const title = document.getElementById('inpTitle').value.trim();
  if (!title) return showToast('Geef een titel op');
  const badge = document.getElementById('inpBadge').value.trim();
  const isGraded = /psa|bgs|cgc|ace/i.test(badge);
  const newItem = {
    id: 'it_' + Date.now(),
    cat: document.getElementById('inpCat').value,
    title,
    sub: document.getElementById('inpSub').value.trim(),
    badge,
    val: parseFloat(document.getElementById('inpVal').value) || 0,
    loc: document.getElementById('inpLoc').value.trim() || 'Collectie',
    img: document.getElementById('inpImg').value.trim(),
    note: document.getElementById('inpNote').value.trim(),
    livePrice: !isGraded
  };
  if (!newItem.img) await fetchItemArtAndPrice(newItem, newItem.val === 0);
  ITEMS.unshift(newItem);
  saveItems();
  renderVault();
  document.getElementById('addModal').style.display = 'none';
  ['inpTitle', 'inpSub', 'inpBadge', 'inpVal', 'inpLoc', 'inpImg', 'inpNote'].forEach(id => document.getElementById(id).value = '');
  showToast('Toegevoegd aan De Wolf Vault!');
};

// ==========================================
// SLIMME JSON & CSV IMPORT (COLLECTR + DISCOGS + BACKUP)
// ==========================================
function parseCsvLine(line, sep = ',') {
  const out = [];
  let cur = '', inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQ && line[i + 1] === '"') { cur += '"'; i++; }
      else inQ = !inQ;
    } else if (ch === sep && !inQ) {
      out.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur.trim());
  return out;
}

document.getElementById('smartImportFile').onchange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  try {
    const rawText = await file.text();
    const text = rawText.replace(/^\uFEFF/, '').trim();
    if (!text) {
      e.target.value = '';
      return showToast('Het gekozen bestand is leeg.');
    }

    let added = 0;

    // 1. JSON Import (Collectr JSON, Discogs JSON of eigen Vault Backup)
    if (text.startsWith('[') || text.startsWith('{')) {
      let raw = JSON.parse(text);
      if (!Array.isArray(raw)) {
        raw = raw.items || raw.cards || raw.releases || raw.collection || raw.data || [];
      }
      raw.forEach((row, idx) => {
        if (row.cat && row.title && row.id) {
          ITEMS.unshift({ ...row, id: 'imp_' + Date.now() + '_' + idx });
          added++;
          return;
        }
        const name = row.productName || row.cardName || row.name || row.title || row.basic_information?.title;
        if (!name) return;
        const isVinyl = !!(row.basic_information || row.artists || row.artist);
        const sub = isVinyl
          ? (row.basic_information?.artists?.map(a => a.name).join(', ') || row.artist || '')
          : (row.setName || row.set || row.categoryName || 'TCG Collectr');
        const grade = row.grade || row.condition || (isVinyl ? 'Vinyl' : 'Raw');
        const price = parseFloat(String(row.marketPrice || row.price || row.value || 0).replace(/[^0-9.,]/g, '').replace(',', '.')) || 0;
        const img = row.imageUrl || row.image || row.basic_information?.cover_image || '';

        ITEMS.unshift({
          id: 'json_' + Date.now() + '_' + idx,
          cat: isVinyl ? 'vinyl' : 'tcg',
          title: name,
          sub,
          badge: String(grade),
          val: price,
          loc: isVinyl ? 'Platenkast (Discogs)' : 'Collectr Portfolio',
          img,
          note: 'Geïmporteerd via JSON',
          livePrice: !/psa|bgs|cgc/i.test(String(grade))
        });
        added++;
      });
    } else {
      // 2. CSV Import (Discogs CSV of Collectr CSV — ondersteunt , en ;)
      const lines = text.split(/\r?\n/).filter(l => l.trim().length > 0);
      if (lines.length < 2) {
        e.target.value = '';
        return showToast('Geen rijen gevonden in dit CSV-bestand.');
      }

      const sep = (lines[0].split(';').length > lines[0].split(',').length) ? ';' : ',';
      const headers = parseCsvLine(lines[0], sep).map(h => h.toLowerCase());

      const isDiscogs = headers.includes('artist') && headers.includes('title');
      const isCollectr = !isDiscogs && headers.some(h => h.includes('product name') || h.includes('set') || h.includes('grade'));

      for (let i = 1; i < lines.length; i++) {
        const cols = parseCsvLine(lines[i], sep);

        if (isCollectr) {
          const iName = headers.findIndex(h => h.includes('product name') || h === 'name');
          const iSet = headers.findIndex(h => h === 'set' || h.includes('set name'));
          const iGrade = headers.findIndex(h => h.includes('grade') || h.includes('condition'));
          const iVal = headers.findIndex(h => h.includes('market') || h.includes('price') || h.includes('value'));
          const title = cols[iName] || '';
          if (!title) continue;
          const badge = cols[iGrade] || 'TCG';
          const val = parseFloat((cols[iVal] || '0').replace(/[^0-9.,]/g, '').replace(',', '.')) || 0;

          ITEMS.unshift({
            id: 'col_' + Date.now() + '_' + i,
            cat: 'tcg',
            title,
            sub: cols[iSet] || 'Collectr',
            badge,
            val,
            loc: 'Curver-box / Collectr',
            img: '',
            note: 'Geïmporteerd uit Collectr CSV',
            livePrice: !/psa|bgs|cgc/i.test(badge)
          });
          added++;
        } else {
          // Discogs CSV
          const iArtist = headers.findIndex(h => h === 'artist' || h.includes('artist'));
          const iTitle = headers.findIndex(h => h === 'title' || h.includes('title'));
          const iFormat = headers.findIndex(h => h === 'format' || h.includes('format'));
          const iYear = headers.findIndex(h => h === 'released' || h.includes('year'));
          const iRelId = headers.findIndex(h => h === 'release_id');
          const iFolder = headers.findIndex(h => h.includes('folder'));

          const title = cols[iTitle] || '';
          if (!title) continue;
          const artist = cols[iArtist] || 'Onbekende artiest';
          const year = cols[iYear] && cols[iYear] !== '0' ? ` • ${cols[iYear]}` : '';
          const folder = (iFolder >= 0 && cols[iFolder] && cols[iFolder] !== 'Uncategorized') ? ` (${cols[iFolder]})` : '';

          ITEMS.unshift({
            id: 'dg_' + Date.now() + '_' + i,
            cat: 'vinyl',
            title,
            sub: `${artist}${year}`,
            badge: cols[iFormat] || 'Vinyl',
            val: 0,
            loc: `Platenkast${folder}`,
            img: '',
            discogsReleaseId: iRelId >= 0 ? cols[iRelId] : '',
            note: 'Geïmporteerd uit Discogs',
            livePrice: true
          });
          added++;
        }
      }
    }

    e.target.value = '';
    if (added === 0) {
      return showToast('0 items herkend. Controleer het bestand.');
    }

    saveItems();
    renderVault();
    document.getElementById('toolsModal').style.display = 'none';
    showToast(`${added} items geïmporteerd! Hoezen worden opgehaald...`);
    syncAllVisibleItems(false);
  } catch (err) {
    e.target.value = '';
    showToast('Fout bij lezen bestand: ' + err.message);
  }
};

document.getElementById('btnSaveToken').onclick = () => {
  const tok = document.getElementById('inpDiscogsToken').value.trim();
  if (tok) localStorage.setItem(TOKEN_KEY, tok);
  else localStorage.removeItem(TOKEN_KEY);
  document.getElementById('toolsModal').style.display = 'none';
  syncAllVisibleItems(true);
};

document.getElementById('btnExportJson').onclick = () => {
  const blob = new Blob([JSON.stringify(ITEMS, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'de-wolf-vault-backup.json';
  a.click();
};

document.getElementById('btnResetStarter').onclick = () => {
  ITEMS = [...STARTER_VAULT];
  saveItems();
  renderVault();
  syncAllVisibleItems(false);
  document.getElementById('toolsModal').style.display = 'none';
};

// Init
renderVault();
if (ITEMS.some(it => !it.img && (it.cat === 'vinyl' || it.cat === 'tcg'))) {
  syncAllVisibleItems(false);
}
