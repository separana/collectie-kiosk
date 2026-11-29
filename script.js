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
    id: 't1', cat: 'pokemon', title: 'Rayquaza Gold Star', sub: 'EX Deoxys', cardNum: '107',
    badge: 'PSA 10 GEM MINT', val: 0, loc: 'Curver-box archiefkast',
    img: '', note: 'Kroonjuweel van de collectie (Graded PSA 10).', livePrice: false
  },
  {
    id: 't2', cat: 'pokemon', title: 'Torchic Gold Star', sub: 'EX Team Rocket Returns', cardNum: '108',
    badge: 'PSA 10 GEM MINT', val: 0, loc: 'Curver-box archiefkast',
    img: '', note: 'Top-tier Gold Star slab (Graded PSA 10).', livePrice: false
  },
  {
    id: 't3', cat: 'pokemon', title: 'Shining Charizard', sub: 'Neo Destiny', cardNum: '107',
    badge: '1st Ed • PSA 10', val: 0, loc: 'Curver-box archiefkast',
    img: '', note: '1st Edition Neo Destiny PSA 10.', livePrice: false
  },
  {
    id: 't4', cat: 'pokemon', title: 'Shining Mew', sub: 'Shining Legends', cardNum: '40',
    badge: 'PSA 10 GEM MINT', val: 0, loc: 'Curver-box archiefkast',
    img: '', note: 'Holo texture komt prachtig uit in PSA 10.', livePrice: false
  },
  {
    id: 't5', cat: 'yugioh', title: 'Cyber End Dragon', sub: 'Cybernetic Revolution', cardNum: 'CRV-EN036',
    badge: 'PSA 6 • Ultimate Rare', val: 0, loc: 'Curver-box archiefkast',
    img: '', note: 'Klassieke GX Ultimate Rare.', livePrice: false
  },
  {
    id: 't6', cat: 'mtg', title: 'Valgavoth, Harrower of Souls', sub: 'Duskmourn: House of Horror Commander',
    badge: 'Commander • Foil', val: 0, loc: 'Endless Punishment Deck',
    img: '', note: 'Commander van Endless Punishment.', livePrice: true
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

const STORAGE_KEY = 'de-wolf-vault-v4';
const TOKEN_KEY = 'de-wolf-discogs-token';
const TCG_CATS = ['pokemon', 'yugioh', 'mtg', 'tcg'];

let ITEMS = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') || [...STARTER_VAULT];
let ACTIVE_CAT = 'all';
let ACTIVE_SUBCAT = 'all';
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
  if (cat === 'pokemon') return '⚡';
  if (cat === 'yugioh') return '🐉';
  if (cat === 'mtg') return '🧙‍♂️';
  if (cat === 'tcg') return '✨';
  return '🕹️';
}

function detectTcgType(title, sub, badge, rawCat = '') {
  const hay = `${rawCat} ${title} ${sub} ${badge}`.toLowerCase();
  if (/yu-gi-oh|yugioh|cyber end|blue-eyes|dark magician|exodia|crv-|lob-|mrd-|sdk-|sdy-|bpt-|ct0/i.test(hay)) return 'yugioh';
  if (/magic|mtg|commander|planeswalker|valgavoth|elvish|duskmourn|ixalan|modern horizons|secret lair|sol ring|mana crypt/i.test(hay)) return 'mtg';
  return 'pokemon';
}

function normalizeStr(s) {
  return (s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

// ==========================================
// GESPECIALISEERDE AFBEELDING & PRIJS ZOEKERS
// ==========================================
async function fetchItemArtAndPrice(item, forcePrice = false) {
  let updated = false;

  // 1. VINYL (iTunes met artiest-verificatie + Discogs)
  if (item.cat === 'vinyl') {
    if (!item.img) {
      try {
        const artistRaw = (item.sub || '').split('•')[0].trim();
        const term = encodeURIComponent(`${artistRaw} ${item.title}`);
        const res = await fetch(`https://itunes.apple.com/search?term=${term}&entity=album&limit=5`);
        const data = await res.json();
        const results = data.results || [];
        const normArtist = normalizeStr(artistRaw);
        const match = results.find(r => normArtist && normalizeStr(r.artistName).includes(normArtist)) || results[0];
        if (match?.artworkUrl100) {
          item.img = match.artworkUrl100.replace('100x100bb', '600x600bb');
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
    return updated;
  }

  // Bepaal sub-soort voor oudere 'tcg' items
  const tcgGame = item.cat === 'tcg' ? detectTcgType(item.title, item.sub, item.badge) : item.cat;

  // Haal eventueel kaartnummer uit titel of sub (bv. "#107" of "107/107" of "CRV-EN036")
  const numMatch = `${item.title} ${item.sub} ${item.cardNum || ''}`.match(/(?:#|\b)(\d{1,3})(?:\/\d{1,3})?\b/);
  const extractedNum = (item.cardNum || (numMatch ? numMatch[1] : '')).replace(/^0+/, '');

  const cleanTitle = item.title
    .replace(/\(.*?\)/g, '')
    .replace(/#\d+(\/\d+)?/g, '')
    .replace(/\b\d+\/\d+\b/g, '')
    .replace(/1st edition|shadowless|unlimited|holo|reverse holo|ultimate rare|secret rare|ultra rare|full art|alt art|promo/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  // 2. POKÉMON (Strikte naam + set + kaartnummer matching op TCGdex + PokemonTCG.io)
  if (tcgGame === 'pokemon') {
    const pokeQuery = cleanTitle.replace(/gold star/i, '☆').trim();
    const setTarget = normalizeStr((item.sub || '').replace(/^ex\s+/i, ''));

    try {
      // Gebruik eq: voor exacte kaartnaam zodat "Rayquaza ☆" niet matcht met "Rayquaza V"
      let res = await fetch(`https://api.tcgdex.net/v2/en/cards?name=eq:${encodeURIComponent(pokeQuery)}`);
      let list = await res.json();
      if (!Array.isArray(list) || list.length === 0) {
        res = await fetch(`https://api.tcgdex.net/v2/en/cards?name=${encodeURIComponent(pokeQuery)}`);
        list = await res.json();
      }

      if (Array.isArray(list) && list.length > 0) {
        // Filter eerst op exacte naam zonder V/GX/EX/VMAX toevoegingen als die niet in onze titel staan
        const exactNameMatches = list.filter(c => normalizeStr(c.name) === normalizeStr(pokeQuery));
        const pool = exactNameMatches.length > 0 ? exactNameMatches : list;
        const candidates = pool.filter(c => c.image);

        let bestCard = null;
        let bestScore = -1;

        for (const cand of candidates.slice(0, 12)) {
          const dRes = await fetch(`https://api.tcgdex.net/v2/en/cards/${cand.id}`);
          const dData = await dRes.json();
          let score = 0;

          const apiSet = normalizeStr((dData.set?.name || '').replace(/^ex\s+/i, ''));
          const apiNum = String(dData.localId || '').replace(/^0+/, '');

          if (setTarget && apiSet && (apiSet.includes(setTarget) || setTarget.includes(apiSet))) score += 10;
          if (extractedNum && apiNum && extractedNum === apiNum) score += 8;
          if (normalizeStr(dData.name) === normalizeStr(pokeQuery)) score += 5;

          if (score > bestScore) {
            bestScore = score;
            bestCard = dData;
          }
          if (score >= 18) break;
        }

        if (bestCard) {
          if (!item.img && bestCard.image) {
            item.img = `${bestCard.image}/high.webp`;
            updated = true;
          }
          const cmPrice = bestCard.pricing?.cardmarket?.trend || bestCard.pricing?.cardmarket?.avg;
          if (cmPrice && cmPrice > 0 && (forcePrice || item.livePrice)) {
            item.val = Math.round(cmPrice * 100) / 100;
            updated = true;
          }
        }
      }
    } catch (e) {}

    // Fallback naar PokemonTCG.io (inclusief setnaam & nummer)
    if (!item.img) {
      try {
        const parts = [`name:"${pokeQuery}"`];
        if (item.sub) parts.push(`set.name:"${item.sub.trim()}"`);
        if (extractedNum) parts.push(`number:${extractedNum}`);
        const pRes = await fetch(`https://api.pokemontcg.io/v2/cards?q=${encodeURIComponent(parts.join(' '))}&pageSize=1`);
        const pData = await pRes.json();
        const pCard = pData.data?.[0];
        if (pCard?.images?.large || pCard?.images?.small) {
          item.img = pCard.images.large || pCard.images.small;
          updated = true;
        }
      } catch (e) {}
    }
  }

  // 3. YU-GI-OH! (YGOPRODeck: eerst op setcode zoals CRV-EN036, daarna exacte kaartnaam)
  if (tcgGame === 'yugioh') {
    try {
      let card = null;
      const setCodeMatch = `${item.title} ${item.sub} ${item.cardNum || ''}`.match(/\b([A-Z0-9]{3,4}-[A-Z]{2}\d{3})\b/i);

      if (setCodeMatch) {
        const scRes = await fetch(`https://db.ygoprodeck.com/api/v7/cardsetsinfo.php?setcode=${encodeURIComponent(setCodeMatch[1].toUpperCase())}`);
        const scData = await scRes.json();
        if (scData && scData.id) {
          const idRes = await fetch(`https://db.ygoprodeck.com/api/v7/cardinfo.php?id=${scData.id}`);
          const idData = await idRes.json();
          card = idData.data?.[0];
        }
      }

      if (!card) {
        let yRes = await fetch(`https://db.ygoprodeck.com/api/v7/cardinfo.php?name=${encodeURIComponent(cleanTitle)}`);
        let yData = await yRes.json();
        if (!yData.data) {
          yRes = await fetch(`https://db.ygoprodeck.com/api/v7/cardinfo.php?fname=${encodeURIComponent(cleanTitle)}`);
          yData = await yRes.json();
        }
        card = yData.data?.[0];
      }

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
  }

  // 4. MAGIC: THE GATHERING (Scryfall exacte + fuzzy zoekopdracht)
  if (tcgGame === 'mtg') {
    try {
      let sRes = await fetch(`https://api.scryfall.com/cards/named?exact=${encodeURIComponent(cleanTitle)}`);
      let card = await sRes.json();
      if (!card || card.object !== 'card') {
        sRes = await fetch(`https://api.scryfall.com/cards/named?fuzzy=${encodeURIComponent(cleanTitle)}`);
        card = await sRes.json();
      }
      if (card && card.object === 'card') {
        const imgUrl = card.image_uris?.normal || card.card_faces?.[0]?.image_uris?.normal;
        if (!item.img && imgUrl) {
          item.img = imgUrl;
          updated = true;
        }
        const eur = parseFloat(card.prices?.eur_foil || card.prices?.eur || 0);
        if (eur > 0 && (forcePrice || item.livePrice)) {
          item.val = eur;
          updated = true;
        }
      }
    } catch (e) {}
  }

  return updated;
}

async function syncAllVisibleItems(forceRefreshAll = false) {
  showToast('Alle afbeeldingen & live prijzen opnieuw ophalen...');
  let count = 0;
  for (const item of ITEMS) {
    // Wis bij geforceerde sync de oude gecachte foutieve afbeeldingen zodat ze fris opgehaald worden
    if (forceRefreshAll) item.img = '';
    const changed = await fetchItemArtAndPrice(item, forceRefreshAll);
    if (changed) count++;
  }
  saveItems();
  renderVault();
  showToast(`Klaar! ${count} items bijgewerkt.`);
}

// ==========================================
// RENDER KIOSK
// ==========================================
function getFilteredItems() {
  return ITEMS.filter(item => {
    const isItemTcg = TCG_CATS.includes(item.cat);
    let matchCat = false;

    if (ACTIVE_CAT === 'all') {
      matchCat = true;
    } else if (ACTIVE_CAT === 'tcg') {
      if (!isItemTcg) matchCat = false;
      else if (ACTIVE_SUBCAT === 'all') matchCat = true;
      else {
        const effectiveType = item.cat === 'tcg' ? detectTcgType(item.title, item.sub, item.badge) : item.cat;
        matchCat = effectiveType === ACTIVE_SUBCAT;
      }
    } else {
      matchCat = item.cat === ACTIVE_CAT;
    }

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
  grid.innerHTML = list.map(item => {
    const isTcg = TCG_CATS.includes(item.cat);
    return `
      <article class="kiosk-card ${isTcg ? 'tcg' : item.cat}" data-id="${item.id}">
        <div class="art-box ${isTcg ? 'tcg-contain' : ''}">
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
    `;
  }).join('');

  grid.querySelectorAll('.kiosk-card').forEach(card => {
    card.onclick = () => openDetailModal(card.dataset.id);
  });
}

document.querySelectorAll('.pill').forEach(btn => {
  btn.onclick = () => {
    ACTIVE_CAT = btn.dataset.cat;
    document.querySelectorAll('.pill').forEach(b => b.classList.toggle('active', b === btn));
    document.getElementById('tcgSubBar').style.display = ACTIVE_CAT === 'tcg' ? 'flex' : 'none';
    document.getElementById('spotlightBox').style.display = 'none';
    renderVault();
  };
});

document.querySelectorAll('.sub-pill').forEach(btn => {
  btn.onclick = () => {
    ACTIVE_SUBCAT = btn.dataset.subcat;
    document.querySelectorAll('.sub-pill').forEach(b => b.classList.toggle('active', b === btn));
    renderVault();
  };
});

document.getElementById('searchInput').oninput = (e) => {
  SEARCH_QUERY = e.target.value.trim().toLowerCase();
  renderVault();
};

// Live Sync ververst nu altijd alle afbeeldingen opnieuw
document.getElementById('btnSyncLive').onclick = () => syncAllVisibleItems(true);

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
      ${pick.img ? `<img src="${pick.img}" style="width:100%;height:100%;object-fit:contain">` : catIcon(pick.cat)}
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

  const isTcg = TCG_CATS.includes(item.cat);
  const visualHtml = item.cat === 'vinyl'
    ? `<div class="vinyl-stage">
         <div class="sleeve-cover">${item.img ? `<img src="${item.img}">` : '💿'}</div>
         <div class="vinyl-disc"></div>
       </div>`
    : `<div class="sleeve-cover" style="margin:6px auto 18px;width:200px;height:220px;background:#0b0f17">
         ${item.img ? `<img src="${item.img}" style="object-fit:${isTcg ? 'contain' : 'cover'}">` : catIcon(item.cat)}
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
        <span>🏷️ <b>Type:</b></span>
        <select id="editCatSel" style="padding:5px 8px" onchange="changeItemCat('${item.id}', this.value)">
          <option value="vinyl" ${item.cat === 'vinyl' ? 'selected' : ''}>💿 Vinyl</option>
          <option value="pokemon" ${item.cat === 'pokemon' ? 'selected' : ''}>⚡ Pokémon</option>
          <option value="yugioh" ${item.cat === 'yugioh' ? 'selected' : ''}>🐉 Yu-Gi-Oh!</option>
          <option value="mtg" ${item.cat === 'mtg' ? 'selected' : ''}>🧙‍♂️ Magic (MTG)</option>
          <option value="retro" ${item.cat === 'retro' ? 'selected' : ''}>🕹️ Retro</option>
        </select>
      </div>
      <div style="display:flex;align-items:center;gap:8px">
        <span>💶 <b>Waarde (€):</b></span>
        <input id="editValInp" type="number" step="0.01" value="${item.val || 0}" style="width:110px;padding:5px 8px">
        <button class="btn-glass" style="padding:5px 10px" onclick="updateItemPrice('${item.id}')">Opslaan</button>
      </div>
      ${item.note ? `<div>📝 <b>Notitie:</b> ${item.note}</div>` : ''}
    </div>
    <div style="display:flex;justify-content:space-between;gap:8px;margin-top:14px;flex-wrap:wrap">
      <button style="color:#f87171;border-color:rgba(248,113,113,.35)" onclick="deleteItem('${item.id}')">🗑️ Verwijderen</button>
      <button class="btn-glass" onclick="refreshSingleItem('${item.id}')">🔄 Zoek nieuw beeld/prijs</button>
      <button class="btn-gold" onclick="document.getElementById('detailModal').style.display='none'">Sluiten</button>
    </div>
  `;
  document.getElementById('detailModal').style.display = 'flex';
};

window.changeItemCat = async function(id, newCat) {
  const item = ITEMS.find(x => x.id === id);
  if (!item) return;
  item.cat = newCat;
  item.img = '';
  await fetchItemArtAndPrice(item, false);
  saveItems();
  renderVault();
  openDetailModal(id);
  showToast('Categorie & afbeelding bijgewerkt!');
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
  item.img = '';
  showToast('Nieuw beeld & prijs ophalen...');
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
    badge: document.getElementById('inpBadge').value.trim(),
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
          : (row.setName || row.set || 'TCG Collectr');
        const rawCat = row.categoryName || row.category || row.game || '';
        const grade = row.grade || row.condition || (isVinyl ? 'Vinyl' : 'Raw');
        const price = parseFloat(String(row.marketPrice || row.price || row.value || 0).replace(/[^0-9.,]/g, '').replace(',', '.')) || 0;
        const img = row.imageUrl || row.image || row.basic_information?.cover_image || '';
        const cardNum = row.cardNumber || row.number || '';
        const cat = isVinyl ? 'vinyl' : detectTcgType(name, sub, String(grade), rawCat);

        ITEMS.unshift({
          id: 'json_' + Date.now() + '_' + idx,
          cat,
          title: name,
          sub,
          cardNum: String(cardNum),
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
          const iCat = headers.findIndex(h => h === 'category' || h.includes('category'));
          const iName = headers.findIndex(h => h.includes('product name') || h === 'name');
          const iSet = headers.findIndex(h => h === 'set' || h.includes('set name'));
          const iNum = headers.findIndex(h => h.includes('card number') || h === 'number');
          const iGrade = headers.findIndex(h => h.includes('grade') || h.includes('condition'));
          const iVal = headers.findIndex(h => h.includes('market') || h.includes('price') || h.includes('value'));

          const title = cols[iName] || '';
          if (!title) continue;
          const rawCat = iCat >= 0 ? (cols[iCat] || '') : '';
          const set = cols[iSet] || 'Collectr';
          const cardNum = iNum >= 0 ? (cols[iNum] || '') : '';
          const badge = cols[iGrade] || 'TCG';
          const val = parseFloat((cols[iVal] || '0').replace(/[^0-9.,]/g, '').replace(',', '.')) || 0;
          const cat = detectTcgType(title, set, badge, rawCat);

          ITEMS.unshift({
            id: 'col_' + Date.now() + '_' + i,
            cat,
            title,
            sub: set,
            cardNum,
            badge,
            val,
            loc: 'Curver-box / Collectr',
            img: '',
            note: 'Geïmporteerd uit Collectr CSV',
            livePrice: !/psa|bgs|cgc/i.test(badge)
          });
          added++;
        } else {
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
    if (added === 0) return showToast('0 items herkend. Controleer het bestand.');

    saveItems();
    renderVault();
    document.getElementById('toolsModal').style.display = 'none';
    showToast(`${added} items geïmporteerd! Afbeeldingen worden opgehaald...`);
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
if (ITEMS.some(it => !it.img && ['vinyl', 'pokemon', 'yugioh', 'mtg', 'tcg'].includes(it.cat))) {
  syncAllVisibleItems(false);
}
