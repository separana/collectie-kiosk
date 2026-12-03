// Basisprofielen voor jouw consoles + Wikipedia-paginatitels voor automatische echte hardwarefoto's
const CONSOLE_PROFILES = [
  {
    name: 'Steam Library',
    type: 'steam',
    loc: 'PC / Steam Deck',
    badge: 'PC & Steam Deck • Digitaal',
    wikiPage: 'Steam (service)',
    libretroDir: '',
    rawgPlatform: 4
  },
  {
    name: 'PlayStation 1',
    type: 'physical',
    loc: 'Retro opstelling',
    badge: 'Fysieke Console',
    wikiPage: 'PlayStation (console)',
    libretroDir: 'Sony - PlayStation',
    rawgPlatform: 27
  },
  {
    name: 'PlayStation 3',
    type: 'physical',
    loc: 'Woonkamer / Speelkamer',
    badge: 'PS3 Fat • Console',
    wikiPage: 'PlayStation 3',
    libretroDir: 'Sony - PlayStation 3',
    rawgPlatform: 16
  },
  {
    name: 'PlayStation 4',
    type: 'physical',
    loc: 'Woonkamer / Speelkamer',
    badge: 'Fysieke Console',
    wikiPage: 'PlayStation 4',
    libretroDir: '',
    rawgPlatform: 18
  },
  {
    name: 'Game Boy Color',
    type: 'physical',
    loc: 'Retro vitrine (Transparant Paars)',
    badge: 'Handheld • GBC',
    wikiPage: 'Game Boy Color',
    libretroDir: 'Nintendo - Game Boy Color',
    rawgPlatform: 43
  },
  {
    name: 'Game Boy Advance',
    type: 'physical',
    loc: 'Retro vitrine',
    badge: 'Handheld • GBA',
    wikiPage: 'Game Boy Advance',
    libretroDir: 'Nintendo - Game Boy Advance',
    rawgPlatform: 24
  },
  {
    name: 'Nintendo DS',
    type: 'physical',
    loc: 'Retro vitrine',
    badge: 'Handheld • NDS',
    wikiPage: 'Nintendo DS',
    libretroDir: 'Nintendo - Nintendo DS',
    rawgPlatform: 9
  },
  {
    name: 'Arcade & Pachislo',
    type: 'physical',
    loc: 'Speelkamer',
    badge: 'Flipperkast & Pachislo',
    wikiPage: 'Pinball',
    libretroDir: 'MAME',
    rawgPlatform: ''
  },
  {
    name: 'Steam Deck – Nintendo 64',
    type: 'steamdeck',
    loc: 'Steam Deck (Emulation)',
    badge: 'Emulator • N64',
    wikiPage: 'Nintendo 64',
    libretroDir: 'Nintendo - Nintendo 64',
    rawgPlatform: 83
  },
  {
    name: 'Steam Deck – PlayStation 2',
    type: 'steamdeck',
    loc: 'Steam Deck (Emulation)',
    badge: 'Emulator • PS2',
    wikiPage: 'PlayStation 2',
    libretroDir: 'Sony - PlayStation 2',
    rawgPlatform: 15
  }
];

const EXTRA_CONSOLE_META = {
  'Steam Deck – SNES': { type: 'steamdeck', wikiPage: 'Super Nintendo Entertainment System', libretroDir: 'Nintendo - Super Nintendo Entertainment System', rawgPlatform: 79 },
  'Steam Deck – NES': { type: 'steamdeck', wikiPage: 'Nintendo Entertainment System', libretroDir: 'Nintendo - Nintendo Entertainment System', rawgPlatform: 49 },
  'Steam Deck – PSP': { type: 'steamdeck', wikiPage: 'PlayStation Portable', libretroDir: 'Sony - PlayStation Portable', rawgPlatform: 17 },
  'Steam Deck – GameCube': { type: 'steamdeck', wikiPage: 'GameCube', libretroDir: 'Nintendo - GameCube', rawgPlatform: 105 },
  'Steam Deck – Nintendo 3DS': { type: 'steamdeck', wikiPage: 'Nintendo 3DS', libretroDir: 'Nintendo - Nintendo 3DS', rawgPlatform: 8 },
  'Steam Deck – Wii': { type: 'steamdeck', wikiPage: 'Wii', libretroDir: 'Nintendo - Wii', rawgPlatform: 11 },
  'Steam Deck – Sega Mega Drive': { type: 'steamdeck', wikiPage: 'Sega Genesis', libretroDir: 'Sega - Mega Drive - Genesis', rawgPlatform: 167 },
  'Steam Deck – Dreamcast': { type: 'steamdeck', wikiPage: 'Dreamcast', libretroDir: 'Sega - Dreamcast', rawgPlatform: 106 },
  'Steam Deck – Game Boy': { type: 'steamdeck', wikiPage: 'Game Boy', libretroDir: 'Nintendo - Game Boy', rawgPlatform: 26 },
  'Steam Deck – Game Boy Color': { type: 'steamdeck', wikiPage: 'Game Boy Color', libretroDir: 'Nintendo - Game Boy Color', rawgPlatform: 43 },
  'Steam Deck – Game Boy Advance': { type: 'steamdeck', wikiPage: 'Game Boy Advance', libretroDir: 'Nintendo - Game Boy Advance', rawgPlatform: 24 },
  'Steam Deck – Nintendo DS': { type: 'steamdeck', wikiPage: 'Nintendo DS', libretroDir: 'Nintendo - Nintendo DS', rawgPlatform: 9 },
  'Steam Deck – PlayStation 1': { type: 'steamdeck', wikiPage: 'PlayStation (console)', libretroDir: 'Sony - PlayStation', rawgPlatform: 27 }
};

const STARTER_VAULT = [
  {
    id: 'v1', cat: 'vinyl', title: 'Favourite Worst Nightmare', sub: 'Arctic Monkeys',
    badge: 'LP • 2007', val: 32, loc: 'Platenkast woonkamer (Audio-Technica)',
    img: '', note: 'Opzetten voor Brianstorm & Fluorescent Adolescent.', livePrice: false
  },
  {
    id: 'v2', cat: 'vinyl', title: 'Enter the Wu-Tang (36 Chambers)', sub: 'Wu-Tang Clan',
    badge: 'LP • 1993', val: 35, loc: 'Platenkast woonkamer',
    img: '', note: 'Klassieker op de Sony STR-DH190.', livePrice: false
  },
  {
    id: 'v3', cat: 'vinyl', title: 'Rubber Factory', sub: 'The Black Keys',
    badge: 'LP • 2004', val: 30, loc: 'Platenkast woonkamer',
    img: '', note: 'Rauwe gitaarsound op vinyl.', livePrice: false
  },
  {
    id: 'v4', cat: 'vinyl', title: 'Nonagon Infinity', sub: 'King Gizzard & The Lizard Wizard',
    badge: 'LP • 2016', val: 34, loc: 'Platenkast woonkamer',
    img: '', note: 'Oneindige loop van psych-rock.', livePrice: false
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
    id: 't4', cat: 'pokemon', title: 'Shining Mew', sub: 'Shining Legends', cardNum: '040',
    badge: 'PSA 10 GEM MINT', val: 0, loc: 'Curver-box archiefkast',
    img: '', note: 'Holo texture komt prachtig uit in PSA 10.', livePrice: false
  },
  {
    id: 't5', cat: 'yugioh', title: 'Cyber End Dragon', sub: 'Cybernetic Revolution', cardNum: 'CRV-EN036',
    badge: 'PSA 6 • Ultimate Rare', val: 0, loc: 'Curver-box archiefkast',
    img: '', note: 'Klassieke GX Ultimate Rare.', livePrice: false
  },
  {
    id: 't6', cat: 'mtg', title: 'Valgavoth, Harrower of Souls', sub: 'Duskmourn: House of Horror Commander', cardNum: '1',
    badge: 'Commander • Foil', val: 0, loc: 'Endless Punishment Deck',
    img: '', note: 'Commander van Endless Punishment.', livePrice: true
  },
  {
    id: 'r1', cat: 'retro', title: 'Pokémon SoulSilver', sub: 'Nintendo DS',
    badge: 'CIB + Pokéwalker', status: 'cib', val: 240, loc: 'Retro vitrine',
    img: '', note: 'Inclusief werkende Pokéwalker en big box.', livePrice: false
  },
  {
    id: 'r2', cat: 'retro', title: 'Pokémon Silver', sub: 'Game Boy Color',
    badge: 'CIB • GBC', status: 'cib', val: 190, loc: 'Retro vitrine',
    img: '', note: 'Voor de paarse transparante Game Boy Color.', livePrice: false
  },
  {
    id: 'r3', cat: 'retro', title: '1991 Gottlieb Car Hop', sub: 'Arcade & Pachislo',
    badge: 'Flipperkast • 1991', status: 'cib', val: 0, loc: 'Speelkamer',
    img: '', note: 'Altijd klaar voor een potje.', livePrice: false
  },
  {
    id: 'r4', cat: 'retro', title: 'Eleco Sinbad Adventure', sub: 'Arcade & Pachislo',
    badge: 'Pachislo • Token', status: 'cib', val: 0, loc: 'Speelkamer',
    img: '', note: 'Originele Japanse skill-stop kast.', livePrice: false
  }
];

const STORAGE_KEY = 'de-wolf-vault-v5';
const CUSTOM_CONSOLES_KEY = 'de-wolf-custom-consoles-v1';
const CONSOLE_ART_CACHE_KEY = 'de-wolf-console-art-v1';
const SORT_PREF_KEY = 'the-vault-sort-v1';
const TOKEN_KEY = 'de-wolf-discogs-token';
const RAWG_KEY = 'de-wolf-rawg-key';
const STEAM_WORKER_KEY = 'de-wolf-steam-worker-url';
const DEFAULT_STEAM_WORKER = 'https://steam-proxy.dewolfnike.workers.dev';
const TCG_CATS = ['pokemon', 'yugioh', 'mtg', 'tcg'];
const SYNCABLE_CATS = ['vinyl', 'pokemon', 'yugioh', 'mtg', 'tcg', 'retro'];

let ITEMS = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') || [...STARTER_VAULT];
let CUSTOM_CONSOLES = JSON.parse(localStorage.getItem(CUSTOM_CONSOLES_KEY) || '[]');
let CONSOLE_ART_CACHE = JSON.parse(localStorage.getItem(CONSOLE_ART_CACHE_KEY) || '{}');
let ACTIVE_CAT = 'all';
let ACTIVE_SUBCAT = 'all';
let ACTIVE_RETRO_FILTER = 'all';
let SELECTED_CONSOLE = null;
let SEARCH_QUERY = '';
let SORT_MODE = localStorage.getItem(SORT_PREF_KEY) || 'newest';

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function fetchWithTimeout(url, options = {}, timeoutMs = 4000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(id);
    return res;
  } catch (e) {
    clearTimeout(id);
    throw e;
  }
}

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ITEMS));
}

function saveCustomConsoles() {
  localStorage.setItem(CUSTOM_CONSOLES_KEY, JSON.stringify(CUSTOM_CONSOLES));
}

function saveConsoleArtCache() {
  localStorage.setItem(CONSOLE_ART_CACHE_KEY, JSON.stringify(CONSOLE_ART_CACHE));
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2900);
}

function catIcon(cat) {
  if (cat === 'vinyl') return '💿';
  if (cat === 'pokemon') return '⚡';
  if (cat === 'yugioh') return '🐉';
  if (cat === 'mtg') return '🧙‍♂️';
  if (cat === 'tcg') return '✨';
  if (cat === 'console') return '🎮';
  return '🕹️';
}

function catGroupLabel(cat) {
  if (cat === 'vinyl') return '💿 Vinyl Collectie';
  if (cat === 'pokemon') return '⚡ TCG – Pokémon';
  if (cat === 'yugioh') return '🐉 TCG – Yu-Gi-Oh!';
  if (cat === 'mtg') return '🧙‍♂️ TCG – Magic: The Gathering';
  if (cat === 'tcg') return '✨ TCG Collectie';
  return '🕹️ Retro & Arcade';
}

function statusBadgeText(status) {
  if (status === 'backlog') return '📋 Backlog';
  if (status === 'playing') return '🎮 Bezig';
  if (status === 'completed') return '🏆 Uitgespeeld';
  if (status === 'cib') return '💎 CIB';
  return '';
}

function formatPlaytime(hours) {
  const h = Number(hours) || 0;
  if (h <= 0) return '0 u';
  return `${h.toLocaleString('nl-BE', { maximumFractionDigits: 1 })} u`;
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

// Controleert Steam Library, PS4/PS3/PS2 en Steam Deck prefixen
function normalizeConsoleName(rawSub, loc = '', badge = '') {
  const s = (rawSub || '').trim();
  const low = `${s} ${loc} ${badge}`.toLowerCase();

  if (/^steam library$/i.test(s) || /\bsteam\s*library\b/.test(low)) return 'Steam Library';

  const isSteamDeck = /steam deck|emulator|emulation/i.test(low) || s.toLowerCase().startsWith('steam deck');

  if (/arcade|flipperkast|pachislo|gottlieb|sinbad/i.test(low)) return 'Arcade & Pachislo';

  let base = s.replace(/^steam deck\s*[-–:]\s*/i, '').trim();
  const bLow = base.toLowerCase();

  if (/\b(ps4|playstation\s*4)\b/.test(bLow)) base = 'PlayStation 4';
  else if (/\b(ps3|playstation\s*3)\b/.test(bLow)) base = 'PlayStation 3';
  else if (/\b(ps2|playstation\s*2)\b/.test(bLow)) base = 'PlayStation 2';
  else if (/\b(ps1|psx|playstation\s*1)\b/.test(bLow) || /^playstation$/i.test(base)) base = 'PlayStation 1';
  else if (/\b(psp|playstation portable)\b/.test(bLow)) base = 'PSP';
  else if (/\b(gbc|game boy color)\b/.test(bLow)) base = 'Game Boy Color';
  else if (/\b(gba|game boy advance)\b/.test(bLow)) base = 'Game Boy Advance';
  else if (/\b(gb|game boy)\b/.test(bLow)) base = 'Game Boy';
  else if (/\b(nds|nintendo ds|ds)\b/.test(bLow)) base = 'Nintendo DS';
  else if (/\b(3ds|nintendo 3ds)\b/.test(bLow)) base = 'Nintendo 3DS';
  else if (/\b(snes|super nintendo)\b/.test(bLow)) base = 'SNES';
  else if (/\b(nes|nintendo entertainment)\b/.test(bLow)) base = 'NES';
  else if (/\b(n64|nintendo 64)\b/.test(bLow)) base = 'Nintendo 64';
  else if (/\b(gamecube|ngc)\b/.test(bLow)) base = 'GameCube';
  else if (/\b(wii u)\b/.test(bLow)) base = 'Wii U';
  else if (/\b(wii)\b/.test(bLow)) base = 'Wii';
  else if (/\b(switch)\b/.test(bLow)) base = 'Nintendo Switch';
  else if (/\b(mega drive|genesis)\b/.test(bLow)) base = 'Sega Mega Drive';
  else if (/\b(dreamcast)\b/.test(bLow)) base = 'Dreamcast';
  else if (!base) base = 'Overig Retro';

  if (isSteamDeck) return `Steam Deck – ${base}`;
  return base;
}

function migratePlaystationItems() {
  let changed = false;
  for (const it of ITEMS) {
    if (it.cat !== 'retro') continue;
    if (it.steamAppId && it.sub !== 'Steam Library') {
      it.sub = 'Steam Library';
      changed = true;
      continue;
    }
    const hint = `${it.rawSub || ''} ${it.sub || ''} ${it.note || ''} ${it.badge || ''} ${it.loc || ''}`;
    if (/\b(ps2|playstation\s*2)\b/i.test(hint) && !/playStation\s*2/i.test(it.sub || '')) {
      it.sub = normalizeConsoleName('PlayStation 2', it.loc, it.badge);
      changed = true;
    } else if (/\b(ps3|playstation\s*3)\b/i.test(hint) && !/playStation\s*3/i.test(it.sub || '')) {
      it.sub = normalizeConsoleName('PlayStation 3', it.loc, it.badge);
      changed = true;
    } else if (/\b(ps4|playstation\s*4)\b/i.test(hint) && !/playStation\s*4/i.test(it.sub || '')) {
      it.sub = normalizeConsoleName('PlayStation 4', it.loc, it.badge);
      changed = true;
    } else {
      const normalized = normalizeConsoleName(it.sub, it.loc, it.badge);
      if (normalized !== it.sub) {
        it.sub = normalized;
        changed = true;
      }
    }
  }
  if (changed) saveItems();
}

function getAllConsoles() {
  const map = new Map();

  for (const c of CONSOLE_PROFILES) {
    map.set(c.name, {
      ...c,
      img: CONSOLE_ART_CACHE[c.name] || c.img || ''
    });
  }

  for (const c of CUSTOM_CONSOLES) {
    const existing = map.get(c.name) || {};
    map.set(c.name, {
      ...existing,
      name: c.name,
      type: c.name === 'Steam Library'
        ? 'steam'
        : (c.name.toLowerCase().startsWith('steam deck') ? 'steamdeck' : (c.type || existing.type || 'physical')),
      loc: c.loc || existing.loc || 'Collectie',
      badge: c.badge || existing.badge || 'Console',
      img: c.img || CONSOLE_ART_CACHE[c.name] || existing.img || '',
      wikiPage: c.wikiPage || existing.wikiPage || c.name.replace(/^Steam Deck\s*–\s*/i, ''),
      libretroDir: c.libretroDir || existing.libretroDir || '',
      rawgPlatform: c.rawgPlatform || existing.rawgPlatform || ''
    });
  }

  for (const it of ITEMS) {
    if (it.cat !== 'retro') continue;
    const cName = normalizeConsoleName(it.sub, it.loc, it.badge);
    if (!map.has(cName)) {
      const extra = EXTRA_CONSOLE_META[cName] || {};
      const isSteam = cName === 'Steam Library';
      const isDeck = cName.toLowerCase().startsWith('steam deck');
      map.set(cName, {
        name: cName,
        type: extra.type || (isSteam ? 'steam' : (isDeck ? 'steamdeck' : 'physical')),
        loc: isSteam ? 'PC / Steam Deck' : (isDeck ? 'Steam Deck (Emulation)' : (it.loc || 'Retro collectie')),
        badge: isSteam ? 'PC & Steam Deck • Digitaal' : (isDeck ? 'Emulator • Steam Deck' : 'Console'),
        img: CONSOLE_ART_CACHE[cName] || extra.img || '',
        wikiPage: extra.wikiPage || cName.replace(/^Steam Deck\s*–\s*/i, ''),
        libretroDir: extra.libretroDir || '',
        rawgPlatform: extra.rawgPlatform || ''
      });
    }
  }

  return Array.from(map.values());
}

function getConsoleMeta(consoleName) {
  const all = getAllConsoles();
  return all.find(c => c.name === consoleName) || {
    name: consoleName,
    type: consoleName === 'Steam Library' ? 'steam' : (consoleName.toLowerCase().startsWith('steam deck') ? 'steamdeck' : 'physical'),
    libretroDir: '',
    rawgPlatform: ''
  };
}

function populateAddConsoleDropdown(preselect = '') {
  const sel = document.getElementById('inpConsoleSelect');
  if (!sel) return;
  const consoles = getAllConsoles();
  sel.innerHTML = consoles.map(c => `<option value="${c.name}" ${c.name === preselect ? 'selected' : ''}>${c.name}</option>`).join('');
}

// ==========================================
// STEAM LIBRARY SYNC (VIA CLOUDFLARE WORKER)
// ==========================================
async function syncSteamLibrary(silent = false) {
  const workerUrl = (localStorage.getItem(STEAM_WORKER_KEY) || DEFAULT_STEAM_WORKER).replace(/\/+$/, '');
  if (!silent) showToast('Steam bibliotheek synchroniseren...');

  try {
    const res = await fetchWithTimeout(workerUrl, {}, 8000);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const games = Array.isArray(data.games) ? data.games : [];

    if (games.length === 0) {
      if (!silent) showToast('0 Steam games ontvangen — check je Steam privacy (Gamedetails = Openbaar).');
      return;
    }

    let added = 0;
    let updated = 0;

    for (const g of games) {
      const appId = String(g.appid);
      const hours = Number(g.playtimeHours) || 0;
      const badgeTxt = hours > 0 ? `💻 Steam • ${formatPlaytime(hours)}` : '💻 Steam • 0 u';
      const coverUrl = g.cover || `https://cdn.akamai.steamstatic.com/steam/apps/${appId}/header.jpg`;

      const existing = ITEMS.find(it =>
        String(it.steamAppId || '') === appId ||
        (it.cat === 'retro' && it.sub === 'Steam Library' && normalizeStr(it.title) === normalizeStr(g.name))
      );

      if (existing) {
        existing.steamAppId = appId;
        existing.playtimeHours = hours;
        existing.badge = badgeTxt;
        if (!existing.img) existing.img = coverUrl;
        if (hours > 0 && (!existing.status || existing.status === 'backlog')) {
          existing.status = 'playing';
        }
        existing.artChecked = true;
        updated++;
      } else {
        ITEMS.unshift({
          id: `steam_${appId}`,
          steamAppId: appId,
          cat: 'retro',
          title: g.name,
          sub: 'Steam Library',
          rawSub: 'Steam Library',
          badge: badgeTxt,
          playtimeHours: hours,
          status: hours > 0 ? 'playing' : 'backlog',
          val: 0,
          loc: 'PC / Steam Deck',
          img: coverUrl,
          note: hours > 0 ? `Gespeeld op Steam: ${formatPlaytime(hours)}` : 'Nog niet opgestart op Steam (Backlog).',
          livePrice: false,
          artChecked: true
        });
        added++;
      }
    }

    saveItems();
    renderVault();
    if (!silent) {
      showToast(`💻 Steam klaar! ${added} nieuw, ${updated} bijgewerkt (${games.length} totaal).`);
    }
  } catch (err) {
    if (!silent) {
      showToast(`Steam sync mislukt (${err.message}). Controleer je Worker URL.`);
    }
  }
}

// ==========================================
// EENMALIGE HARDWARE-FOTO OPHALER VOOR CONSOLES
// ==========================================
async function ensureConsoleImages() {
  const consoles = getAllConsoles();
  const missing = consoles.filter(c => !c.img && !CONSOLE_ART_CACHE[c.name]);
  if (!missing.length) return;

  let changed = false;
  for (const c of missing) {
    const queryTitle = c.wikiPage || c.name.replace(/^Steam Deck\s*–\s*/i, '').trim();
    try {
      const exactUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(queryTitle)}&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=500&format=json&origin=*`;
      const res = await fetchWithTimeout(exactUrl, {}, 3000);
      const data = await res.json();
      const pages = Object.values(data?.query?.pages || {});
      let thumb = pages.find(p => p.thumbnail?.source)?.thumbnail?.source || '';

      if (!thumb) {
        const sUrl = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(`${queryTitle} video game console`)}&gsrlimit=3&prop=pageimages&piprop=thumbnail&pithumbsize=500&format=json&origin=*`;
        const sRes = await fetchWithTimeout(sUrl, {}, 3000);
        const sData = await sRes.json();
        const sPages = Object.values(sData?.query?.pages || {}).sort((a, b) => (a.index || 99) - (b.index || 99));
        thumb = sPages.find(p => p.thumbnail?.source && !/\.svg/i.test(p.thumbnail.source))?.thumbnail?.source || '';
      }

      if (thumb) {
        CONSOLE_ART_CACHE[c.name] = thumb;
        changed = true;
      }
    } catch (e) {}
  }

  if (changed) {
    saveConsoleArtCache();
    renderVault();
  }
}

function cleanVinylMeta(artistRaw, titleRaw) {
  const artist = (artistRaw || '')
    .split('•')[0]
    .replace(/\(\d+\)/g, '')
    .replace(/\*+$/g, '')
    .trim();
  const title = (titleRaw || '')
    .replace(/\(.*?(remaster|deluxe|anniversary|edition|reissue|vinyl|lp|180g|limited).*?\)/gi, '')
    .replace(/\[.*?\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return { artist, title };
}

function cleanSetName(setStr) {
  return (setStr || '')
    .replace(/^(scarlet & violet|sword & shield|sun & moon|xy|black & white|heartgold & soulsilver|diamond & pearl)\s*[-:]\s*/i, '')
    .replace(/^ex\s+/i, '')
    .trim();
}

function extractCardNumbers(item) {
  const rawSource = `${item.cardNum || ''} ${item.title || ''} ${item.sub || ''}`;
  const m = rawSource.match(/(?:#|\b)(\d{1,4})(?:\/\d{1,4})?\b/);
  const rawNum = item.cardNum ? String(item.cardNum).split('/')[0].trim() : (m ? m[1] : '');
  const cleanNum = rawNum.replace(/^0+/, '');
  return { rawNum, cleanNum };
}

function getCleanCardTitle(title) {
  return (title || '')
    .replace(/\(.*?\)/g, '')
    .replace(/#\d+(\/\d+)?/g, '')
    .replace(/\b\d+\/\d+\b/g, '')
    .replace(/\b(1st edition|shadowless|unlimited|reverse holo|holo foil|non-foil|foil|etched|ultimate rare|ghost rare|starlight rare|quarter century secret rare|secret rare|ultra rare|super rare|rare|common)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// ==========================================
// RETRO COVER ZOEKER (RAWG + Libretro Boxarts + Wikipedia Fallback)
// ==========================================
function checkImageLoads(url) {
  return new Promise(resolve => {
    const img = new Image();
    const timer = setTimeout(() => resolve(false), 2400);
    img.onload = () => { clearTimeout(timer); resolve(true); };
    img.onerror = () => { clearTimeout(timer); resolve(false); };
    img.src = url;
  });
}

async function searchRetroCovers(titleRaw, subRaw, loc = '', badge = '') {
  const cleanTitle = (titleRaw || '')
    .replace(/\(.*?(cib|box|pokéwalker|pokewalker|sealed|pal|ntsc|compleet|loose|los|fat|slim|console).*?\)/gi, '')
    .replace(/\b(cib|sealed|pal|ntsc|loose)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  const consoleName = normalizeConsoleName(subRaw, loc, badge);
  const meta = getConsoleMeta(consoleName);
  const results = [];

  const rawgKey = localStorage.getItem(RAWG_KEY);
  if (rawgKey) {
    try {
      const platParam = meta.rawgPlatform ? `&platforms=${meta.rawgPlatform}` : '';
      const rUrl = `https://api.rawg.io/api/games?key=${encodeURIComponent(rawgKey)}&search=${encodeURIComponent(cleanTitle)}${platParam}&page_size=5`;
      const rRes = await fetchWithTimeout(rUrl, {}, 2800);
      const rData = await rRes.json();
      for (const g of (rData.results || [])) {
        if (g.background_image && !results.some(x => x.img === g.background_image)) {
          results.push({ label: `${g.name} (${g.released?.slice(0, 4) || 'RAWG'})`, img: g.background_image });
        }
      }
    } catch (e) {}
  }

  if (meta.libretroDir) {
    const libName = cleanTitle
      .replace(/é/g, 'e')
      .replace(/:/g, ' -')
      .replace(/[&\/\\*?<>|"]/g, '_')
      .replace(/\s+/g, ' ')
      .trim();

    const regions = ['(Europe)', '(USA)', '(World)', '(Japan)'];
    for (const reg of regions) {
      const candidateUrl = `https://thumbnails.libretro.com/${encodeURIComponent(meta.libretroDir)}/Named_Boxarts/${encodeURIComponent(`${libName} ${reg}.png`)}`;
      const ok = await checkImageLoads(candidateUrl);
      if (ok && !results.some(x => x.img === candidateUrl)) {
        results.push({ label: `Libretro Boxart ${reg}`, img: candidateUrl });
        if (results.length >= 2) break;
      }
    }
  }

  if (results.length === 0) {
    try {
      const basePlat = consoleName.replace(/^Steam Deck\s*–\s*/i, '').replace(/Arcade & Pachislo/i, '').trim();
      const wUrl = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(`${cleanTitle} ${basePlat}`)}&gsrlimit=4&prop=pageimages&piprop=thumbnail&pithumbsize=600&format=json&origin=*`;
      const wRes = await fetchWithTimeout(wUrl, {}, 2800);
      const wData = await wRes.json();
      const pages = Object.values(wData?.query?.pages || {}).sort((a, b) => (a.index || 99) - (b.index || 99));
      for (const p of pages) {
        const src = p.thumbnail?.source;
        if (src && !/\.svg|flag_of|question_book|ambox|padlock|edit-clear/i.test(src) && !results.some(x => x.img === src)) {
          results.push({ label: p.title, img: src });
        }
      }
    } catch (e) {}
  }

  return results;
}

// ==========================================
// GESPECIALISEERDE AFBEELDING & PRIJS ZOEKERS
// ==========================================
async function fetchItemArtAndPrice(item, forceUpdate = false) {
  let updated = false;
  const shouldUpdatePrice = forceUpdate || (!Number(item.val) && item.livePrice !== false);

  if (item.cat === 'vinyl') {
    const { artist, title } = cleanVinylMeta(item.sub, item.title);
    const token = localStorage.getItem(TOKEN_KEY);

    if (token) {
      try {
        let relId = item.discogsReleaseId;
        if (!relId) {
          const q = encodeURIComponent(`${artist} - ${title}`);
          const sRes = await fetchWithTimeout(`https://api.discogs.com/database/search?q=${q}&type=release&format=vinyl&per_page=1&token=${token}`);
          const sData = await sRes.json();
          relId = sData.results?.[0]?.id;
          if (relId) item.discogsReleaseId = String(relId);
        }
        if (relId) {
          const rRes = await fetchWithTimeout(`https://api.discogs.com/releases/${relId}?curr_abbr=EUR&token=${token}`);
          const rData = await rRes.json();
          if (rData.lowest_price && shouldUpdatePrice) {
            item.val = Math.round(rData.lowest_price * 100) / 100;
            updated = true;
          }
          if ((!item.img || forceUpdate) && rData.images?.[0]?.uri) {
            item.img = rData.images[0].uri;
            updated = true;
          }
        }
      } catch (e) {}
    }

    if (!item.img || forceUpdate) {
      try {
        const term = encodeURIComponent(`${artist} ${title}`.trim());
        const res = await fetchWithTimeout(`https://itunes.apple.com/search?term=${term}&entity=album&limit=8`);
        const data = await res.json();
        const results = data.results || [];
        const normArtist = normalizeStr(artist);
        const normTitle = normalizeStr(title);
        const match = results.find(r => normArtist && normalizeStr(r.artistName).includes(normArtist) && normalizeStr(r.collectionName).includes(normTitle))
                   || results.find(r => normArtist && normalizeStr(r.artistName).includes(normArtist))
                   || results.find(r => normTitle && normalizeStr(r.collectionName).includes(normTitle))
                   || results[0];
        if (match?.artworkUrl100) {
          item.img = match.artworkUrl100.replace('100x100bb', '600x600bb');
          updated = true;
        }
      } catch (e) {}
    }

    if (!item.img || forceUpdate) {
      try {
        const q = encodeURIComponent(artist ? `artist:"${artist}" album:"${title}"` : title);
        const dRes = await fetchWithTimeout(`https://api.deezer.com/search/album?q=${q}&limit=5`);
        const dData = await dRes.json();
        const hit = dData.data?.[0];
        if (hit?.cover_big || hit?.cover_medium) {
          item.img = hit.cover_big || hit.cover_medium;
          updated = true;
        }
      } catch (e) {}
    }

    if (!item.img || forceUpdate) {
      try {
        const mbQ = encodeURIComponent(`release:"${title}"${artist ? ` AND artist:"${artist}"` : ''}`);
        const mbRes = await fetchWithTimeout(`https://musicbrainz.org/ws/2/release-group/?query=${mbQ}&fmt=json&limit=3`);
        const mbData = await mbRes.json();
        for (const rg of (mbData['release-groups'] || [])) {
          if (!rg.id) continue;
          const caaUrl = `https://coverartarchive.org/release-group/${rg.id}/front-500.jpg`;
          const headCheck = await fetchWithTimeout(caaUrl, { method: 'HEAD' }, 2000);
          if (headCheck.ok) {
            item.img = caaUrl;
            updated = true;
            break;
          }
        }
      } catch (e) {}
    }

    item.artChecked = true;
    return updated;
  }

  if (item.cat === 'retro') {
    if (item.steamAppId) {
      if (!item.img || forceUpdate) {
        item.img = `https://cdn.akamai.steamstatic.com/steam/apps/${item.steamAppId}/header.jpg`;
        updated = true;
      }
      item.artChecked = true;
      return updated;
    }
    if (!item.img || forceUpdate) {
      const hits = await searchRetroCovers(item.title, item.sub, item.loc, item.badge);
      if (hits[0]?.img) {
        item.img = hits[0].img;
        updated = true;
      }
    }
    item.artChecked = true;
    return updated;
  }

  const tcgGame = item.cat === 'tcg' ? detectTcgType(item.title, item.sub, item.badge) : item.cat;
  const cleanTitle = getCleanCardTitle(item.title);
  const { rawNum, cleanNum } = extractCardNumbers(item);
  const isFoilOrSpecial = /foil|holo|reverse|etched/i.test(`${item.title} ${item.badge}`);

  if (tcgGame === 'pokemon') {
    const pokeQuery = cleanTitle.replace(/gold star/i, '☆').trim();
    const setTarget = normalizeStr(cleanSetName(item.sub));

    try {
      let res = await fetchWithTimeout(`https://api.tcgdex.net/v2/en/cards?name=eq:${encodeURIComponent(pokeQuery)}`);
      let list = await res.json();
      if (!Array.isArray(list) || list.length === 0) {
        res = await fetchWithTimeout(`https://api.tcgdex.net/v2/en/cards?name=${encodeURIComponent(pokeQuery)}`);
        list = await res.json();
      }

      if (Array.isArray(list) && list.length > 0) {
        const exactNameMatches = list.filter(c => normalizeStr(c.name) === normalizeStr(pokeQuery));
        const pool = (exactNameMatches.length > 0 ? exactNameMatches : list).filter(c => c.image);

        let bestCard = null;
        let bestScore = -1;

        for (const cand of pool.slice(0, 18)) {
          const dRes = await fetchWithTimeout(`https://api.tcgdex.net/v2/en/cards/${cand.id}`);
          const dData = await dRes.json();
          let score = 0;

          const apiSet = normalizeStr(cleanSetName(dData.set?.name || ''));
          const apiNumRaw = String(dData.localId || '').trim();
          const apiNumClean = apiNumRaw.replace(/^0+/, '');

          if (setTarget && apiSet && (apiSet === setTarget || apiSet.includes(setTarget) || setTarget.includes(apiSet))) score += 15;
          if (rawNum && (apiNumRaw === rawNum || (cleanNum && apiNumClean === cleanNum))) score += 12;
          if (normalizeStr(dData.name) === normalizeStr(pokeQuery)) score += 5;

          if (score > bestScore) {
            bestScore = score;
            bestCard = dData;
          }
          if (score >= 27) break;
        }

        if (bestCard) {
          if ((!item.img || forceUpdate) && bestCard.image) {
            item.img = `${bestCard.image}/high.webp`;
            updated = true;
          }
          if (shouldUpdatePrice && bestCard.pricing?.cardmarket) {
            const cm = bestCard.pricing.cardmarket;
            const cmPrice = isFoilOrSpecial ? (cm['trend-holo'] || cm.trend || cm.avg) : (cm.trend || cm.avg);
            if (cmPrice && cmPrice > 0) {
              item.val = Math.round(cmPrice * 100) / 100;
              updated = true;
            }
          }
        }
      }
    } catch (e) {}

    if (!item.img || forceUpdate) {
      try {
        const parts = [`name:"${pokeQuery}"`];
        const cleanedSet = cleanSetName(item.sub);
        if (cleanedSet) parts.push(`set.name:"${cleanedSet}"`);
        if (cleanNum) parts.push(`number:${cleanNum}`);
        const pRes = await fetchWithTimeout(`https://api.pokemontcg.io/v2/cards?q=${encodeURIComponent(parts.join(' '))}&pageSize=1`);
        const pData = await pRes.json();
        const pCard = pData.data?.[0];
        if (pCard?.images?.large || pCard?.images?.small) {
          item.img = pCard.images.large || pCard.images.small;
          updated = true;
        }
      } catch (e) {}
    }
  }

  if (tcgGame === 'yugioh') {
    try {
      let card = null;
      const setCodeMatch = `${item.title} ${item.sub} ${item.cardNum || ''}`.match(/\b([A-Z0-9]{3,4}-[A-Z]{2}\d{3})\b/i);
      const targetSetCode = setCodeMatch ? setCodeMatch[1].toUpperCase() : '';

      if (targetSetCode) {
        const scRes = await fetchWithTimeout(`https://db.ygoprodeck.com/api/v7/cardsetsinfo.php?setcode=${encodeURIComponent(targetSetCode)}`);
        const scData = await scRes.json();
        if (scData && scData.id) {
          const idRes = await fetchWithTimeout(`https://db.ygoprodeck.com/api/v7/cardinfo.php?id=${scData.id}`);
          const idData = await idRes.json();
          card = idData.data?.[0];
        }
      }

      if (!card) {
        let yRes = await fetchWithTimeout(`https://db.ygoprodeck.com/api/v7/cardinfo.php?name=${encodeURIComponent(cleanTitle)}`);
        let yData = await yRes.json();
        if (!yData.data) {
          yRes = await fetchWithTimeout(`https://db.ygoprodeck.com/api/v7/cardinfo.php?fname=${encodeURIComponent(cleanTitle)}`);
          yData = await yRes.json();
        }
        card = yData.data?.[0];
      }

      if (card) {
        if ((!item.img || forceUpdate) && card.card_images?.[0]?.image_url) {
          item.img = card.card_images[0].image_url;
          updated = true;
        }
        if (shouldUpdatePrice) {
          const setTarget = normalizeStr(item.sub);
          const matchingSet = (card.card_sets || []).find(s =>
            (targetSetCode && s.set_code?.toUpperCase() === targetSetCode) ||
            (setTarget && normalizeStr(s.set_name).includes(setTarget))
          );
          const setPrice = parseFloat(matchingSet?.set_price || 0);
          const cmPrice = parseFloat(card.card_prices?.[0]?.cardmarket_price || 0);
          const finalPrice = setPrice > 0 ? setPrice : cmPrice;
          if (finalPrice > 0) {
            item.val = finalPrice;
            updated = true;
          }
        }
      }
    } catch (e) {}
  }

  if (tcgGame === 'mtg') {
    try {
      const sRes = await fetchWithTimeout(`https://api.scryfall.com/cards/search?q=${encodeURIComponent(`!"${cleanTitle}"`)}&unique=prints`);
      const sData = await sRes.json();
      let card = null;

      if (Array.isArray(sData.data) && sData.data.length > 0) {
        const setTarget = normalizeStr(item.sub);
        let bestScore = -1;
        for (const cand of sData.data) {
          let score = 0;
          const apiSetName = normalizeStr(cand.set_name);
          const apiSetCode = normalizeStr(cand.set);
          const apiCn = String(cand.collector_number || '').replace(/^0+/, '');

          if (setTarget && (apiSetName === setTarget || apiSetName.includes(setTarget) || setTarget.includes(apiSetName) || apiSetCode === setTarget)) score += 15;
          if (cleanNum && apiCn === cleanNum) score += 12;
          if (score > bestScore) {
            bestScore = score;
            card = cand;
          }
        }
      } else {
        const fRes = await fetchWithTimeout(`https://api.scryfall.com/cards/named?fuzzy=${encodeURIComponent(cleanTitle)}`);
        const fCard = await fRes.json();
        if (fCard?.object === 'card') card = fCard;
      }

      if (card) {
        const imgUrl = card.image_uris?.normal || card.card_faces?.[0]?.image_uris?.normal;
        if ((!item.img || forceUpdate) && imgUrl) {
          item.img = imgUrl;
          updated = true;
        }
        if (shouldUpdatePrice) {
          const eur = isFoilOrSpecial
            ? parseFloat(card.prices?.eur_foil || card.prices?.eur || 0)
            : parseFloat(card.prices?.eur || card.prices?.eur_foil || 0);
          if (eur > 0) {
            item.val = eur;
            updated = true;
          }
        }
      }
    } catch (e) {}
  }

  item.artChecked = true;
  return updated;
}

async function syncMissingItems(onlyUnchecked = true) {
  await ensureConsoleImages();

  const targets = ITEMS.filter(it => {
    if (!SYNCABLE_CATS.includes(it.cat)) return false;
    if (onlyUnchecked) {
      return !it.img && !it.artChecked;
    }
    return !it.img || (!Number(it.val) && it.livePrice !== false);
  });

  if (targets.length === 0) {
    if (!onlyUnchecked) showToast('Alle afbeeldingen en prijzen zijn gecontroleerd!');
    return;
  }

  let done = 0;
  let found = 0;
  const batchSize = 5;

  for (let i = 0; i < targets.length; i += batchSize) {
    const batch = targets.slice(i, i + batchSize);
    const results = await Promise.all(batch.map(it => fetchItemArtAndPrice(it, false)));
    done += batch.length;
    found += results.filter(Boolean).length;

    saveItems();
    renderVault();
    showToast(`Covers zoeken: ${done} / ${targets.length} (${found} gevonden)...`);
    await sleep(120);
  }

  showToast(`Klaar! ${found} nieuwe afbeeldingen/prijzen opgeslagen.`);
}

// ==========================================
// CONSOLE BEWERK MODAL
// ==========================================
window.openConsoleEditor = function(event, consoleName) {
  event.stopPropagation();
  const c = getConsoleMeta(consoleName);
  const googleQuery = encodeURIComponent(`${c.name.replace(/^Steam Deck\s*–\s*/i, '')} console transparent png`);

  document.getElementById('detailContent').innerHTML = `
    <div class="modal-head">
      <span class="eyebrow">CONSOLE INSTELLINGEN</span>
      <button class="icon-close" onclick="document.getElementById('detailModal').style.display='none'">✕</button>
    </div>
    <div class="sleeve-cover" style="margin:6px auto 16px;width:200px;height:180px;background:#0b0f17">
      ${c.img ? `<img src="${c.img}" style="object-fit:contain;padding:12px">` : '🎮'}
    </div>
    <h2 style="text-align:center">${c.name}</h2>

    <div style="text-align:center;margin-top:10px">
      <a href="https://www.google.com/search?tbm=isch&q=${googleQuery}" target="_blank" rel="noopener" class="btn-glass" style="font-size:12px;padding:6px 12px;text-decoration:none">🔍 Zoek consolefoto op Google</a>
    </div>

    <div class="detail-meta">
      <label>🖼️ Console Afbeelding URL
        <input id="editConImg" type="url" value="${(c.img || '').replace(/"/g, '&quot;')}" placeholder="Plak directe .jpg/.png link">
      </label>
      <label>🏷️ Subtitel / Badge
        <input id="editConBadge" type="text" value="${(c.badge || '').replace(/"/g, '&quot;')}">
      </label>
      <label>📍 Opslaglocatie
        <input id="editConLoc" type="text" value="${(c.loc || '').replace(/"/g, '&quot;')}">
      </label>
    </div>

    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px">
      <button class="btn-glass" onclick="document.getElementById('detailModal').style.display='none'">Annuleren</button>
      <button class="btn-gold" onclick="saveConsoleEdit('${c.name.replace(/'/g, "\\'")}')">Opslaan</button>
    </div>
  `;
  document.getElementById('detailModal').style.display = 'flex';
};

window.saveConsoleEdit = function(consoleName) {
  const img = document.getElementById('editConImg').value.trim();
  const badge = document.getElementById('editConBadge').value.trim();
  const loc = document.getElementById('editConLoc').value.trim();

  if (img) CONSOLE_ART_CACHE[consoleName] = img;
  saveConsoleArtCache();

  const idx = CUSTOM_CONSOLES.findIndex(x => x.name === consoleName);
  const updatedObj = { name: consoleName, img, badge, loc };
  if (idx >= 0) CUSTOM_CONSOLES[idx] = { ...CUSTOM_CONSOLES[idx], ...updatedObj };
  else CUSTOM_CONSOLES.push(updatedObj);

  saveCustomConsoles();
  document.getElementById('detailModal').style.display = 'none';
  renderVault();
  showToast(`Console "${consoleName}" bijgewerkt!`);
};

// ==========================================
// DRUK / VERSIE KIEZER
// ==========================================
window.openVersionPicker = async function(id) {
  const item = ITEMS.find(x => x.id === id);
  if (!item) return;

  const pickerBox = document.getElementById('versionPickerBox');
  pickerBox.style.display = 'block';
  pickerBox.innerHTML = `<div class="muted" style="font-size:12px;padding:8px 0">Alle beschikbare versies &amp; afbeeldingen laden...</div>`;

  const tcgGame = item.cat === 'tcg' ? detectTcgType(item.title, item.sub, item.badge) : item.cat;
  const cleanTitle = getCleanCardTitle(item.title);
  let options = [];

  try {
    if (tcgGame === 'mtg') {
      const res = await fetch(`https://api.scryfall.com/cards/search?q=${encodeURIComponent(`!"${cleanTitle}"`)}&unique=prints`);
      const data = await res.json();
      options = (data.data || []).slice(0, 24).map(c => ({
        label: `${c.set_name} (#${c.collector_number})`,
        sub: c.set_name,
        cardNum: c.collector_number,
        img: c.image_uris?.normal || c.card_faces?.[0]?.image_uris?.normal || '',
        price: parseFloat(c.prices?.eur || c.prices?.eur_foil || 0)
      }));
    } else if (tcgGame === 'pokemon') {
      const pokeQuery = cleanTitle.replace(/gold star/i, '☆').trim();
      const res = await fetch(`https://api.tcgdex.net/v2/en/cards?name=${encodeURIComponent(pokeQuery)}`);
      const list = await res.json();
      const withImg = (Array.isArray(list) ? list : []).filter(c => c.image).slice(0, 16);
      for (const c of withImg) {
        const dRes = await fetch(`https://api.tcgdex.net/v2/en/cards/${c.id}`);
        const d = await dRes.json();
        options.push({
          label: `${d.set?.name || 'Set'} (#${d.localId || '?'})`,
          sub: d.set?.name || item.sub,
          cardNum: d.localId || '',
          img: d.image ? `${d.image}/high.webp` : '',
          price: Math.round((d.pricing?.cardmarket?.trend || 0) * 100) / 100
        });
      }
    } else if (tcgGame === 'yugioh') {
      const res = await fetch(`https://db.ygoprodeck.com/api/v7/cardinfo.php?fname=${encodeURIComponent(cleanTitle)}`);
      const data = await res.json();
      const card = data.data?.[0];
      if (card) {
        const imgs = card.card_images || [];
        const sets = card.card_sets || [];
        options = sets.slice(0, 20).map((s, idx) => ({
          label: `${s.set_name} (${s.set_code} • ${s.set_rarity})`,
          sub: s.set_name,
          cardNum: s.set_code,
          img: (imgs[idx % imgs.length] || imgs[0])?.image_url || '',
          price: parseFloat(s.set_price || 0)
        }));
      }
    } else if (item.cat === 'vinyl') {
      const { artist, title } = cleanVinylMeta(item.sub, item.title);
      const [itRes, dzRes] = await Promise.all([
        fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(`${artist} ${title}`)}&entity=album&limit=8`).then(r => r.json()).catch(() => ({ results: [] })),
        fetch(`https://api.deezer.com/search/album?q=${encodeURIComponent(`${artist} ${title}`)}&limit=6`).then(r => r.json()).catch(() => ({ data: [] }))
      ]);
      const itOpts = (itRes.results || []).map(r => ({
        label: `${r.collectionName} — ${r.artistName}`,
        sub: r.artistName,
        cardNum: '',
        img: r.artworkUrl100 ? r.artworkUrl100.replace('100x100bb', '600x600bb') : '',
        price: 0
      }));
      const dzOpts = (dzRes.data || []).map(r => ({
        label: `${r.title} — ${r.artist?.name || artist}`,
        sub: r.artist?.name || artist,
        cardNum: '',
        img: r.cover_big || r.cover_medium || '',
        price: 0
      }));
      options = [...itOpts, ...dzOpts];
    } else if (item.cat === 'retro') {
      if (item.steamAppId) {
        options.push({
          label: 'Steam Official Header',
          sub: item.sub || 'Steam Library',
          cardNum: '',
          img: `https://cdn.akamai.steamstatic.com/steam/apps/${item.steamAppId}/header.jpg`,
          price: 0
        });
      }
      const hits = await searchRetroCovers(item.title, item.sub, item.loc, item.badge);
      options = [
        ...options,
        ...hits.map(h => ({
          label: h.label,
          sub: item.sub || 'Retro',
          cardNum: '',
          img: h.img,
          price: 0
        }))
      ];
    }
  } catch (e) {}

  if (!options.length) {
    pickerBox.innerHTML = `<div class="muted" style="font-size:12px;padding:8px 0">Geen automatische matches gevonden. Gebruik hieronder "🔍 Zoek op Google" of plak een eigen afbeeldings-URL.</div>`;
    return;
  }

  window._versionOptions = options;
  pickerBox.innerHTML = `
    <div class="muted" style="font-size:11px;margin-bottom:8px">Tik op de juiste versie om toe te passen:</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-height:240px;overflow-y:auto">
      ${options.map((opt, idx) => `
        <div onclick="applyVersionOption('${id}', ${idx})" style="background:#0b0f17;border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:6px;cursor:pointer;text-align:center">
          ${opt.img ? `<img src="${opt.img}" style="width:100%;height:88px;object-fit:contain;border-radius:6px">` : '<div style="height:88px;display:flex;align-items:center;justify-content:center">🕹️</div>'}
          <div style="font-size:10px;font-weight:700;margin-top:4px;line-height:1.2">${opt.label}</div>
          ${opt.price > 0 ? `<div style="font-size:10px;color:var(--gold);margin-top:2px">€${opt.price}</div>` : ''}
        </div>
      `).join('')}
    </div>
  `;
};

window.applyVersionOption = function(id, optIdx) {
  const item = ITEMS.find(x => x.id === id);
  const opt = window._versionOptions?.[optIdx];
  if (!item || !opt) return;
  if (opt.img) item.img = opt.img;
  if (opt.sub) item.sub = opt.sub;
  if (opt.cardNum) item.cardNum = opt.cardNum;
  if (opt.price > 0) item.val = opt.price;
  item.artChecked = true;
  saveItems();
  renderVault();
  openDetailModal(id);
  showToast('Juiste versie geselecteerd!');
};

// ==========================================
// WAARDE VERDELING PER PIJLER (Vinyl / TCG / Retro)
// ==========================================
document.getElementById('statsBox').onclick = () => {
  const bar = document.getElementById('breakdownBar');
  if (bar.style.display !== 'none') {
    bar.style.display = 'none';
    return;
  }
  const sumCat = fn => ITEMS.filter(fn).reduce((s, it) => s + ((Number(it.val) || 0) * (Number(it.qty) || 1)), 0);
  const vVal = sumCat(it => it.cat === 'vinyl');
  const tVal = sumCat(it => TCG_CATS.includes(it.cat));
  const rVal = sumCat(it => it.cat === 'retro');
  const tot = vVal + tVal + rVal;

  bar.style.display = 'flex';
  bar.innerHTML = `
    <div style="display:flex;gap:14px;flex-wrap:wrap">
      <span>💿 Vinyl: <b>€${vVal.toLocaleString('nl-BE')}</b></span>
      <span>✨ TCG: <b>€${tVal.toLocaleString('nl-BE')}</b></span>
      <span>🕹️ Retro &amp; Games: <b>€${rVal.toLocaleString('nl-BE')}</b></span>
    </div>
    <button class="btn-glass" style="padding:4px 10px;font-size:11px" onclick="navigator.clipboard?.writeText('€${tot.toFixed(2)}');showToast('Totaalwaarde gekopieerd voor Holdings!')">📋 Kopieer totaal (€${tot.toLocaleString('nl-BE')})</button>
  `;
};

// ==========================================
// SORTEER- EN GROEPEERLOGICA (VOLLEDIGE COLLECTIE)
// ==========================================
function gradeScore(item) {
  const b = `${item.badge || ''} ${item.status || ''}`.toLowerCase();
  if (/psa\s*10|bgs\s*10|cgc\s*10/.test(b)) return 100;
  if (/psa\s*9\.5|bgs\s*9\.5|cgc\s*9\.5/.test(b)) return 95;
  if (/psa\s*9|bgs\s*9|cgc\s*9/.test(b)) return 90;
  if (/psa\s*8|bgs\s*8|cgc\s*8/.test(b)) return 80;
  if (/psa\s*7|bgs\s*7/.test(b)) return 70;
  if (/psa\s*6|bgs\s*6/.test(b)) return 60;
  if (/psa|bgs|cgc|ace/.test(b)) return 55;
  if (/cib|sealed/.test(b)) return 50;
  if (/1st ed|first edition|starlight|ghost|ultimate|gold star|shining/.test(b)) return 40;
  if (/foil|holo/.test(b)) return 25;
  if (/lp|vinyl/.test(b)) return 20;
  if (/rom/.test(b)) return 5;
  return 10;
}

function statusScore(item) {
  if (item.status === 'playing') return 1;
  if (item.status === 'backlog') return 2;
  if (item.status === 'cib') return 3;
  if (item.status === 'completed') return 4;
  return 5;
}

function sortItemsList(list) {
  const arr = [...list];
  if (SORT_MODE === 'newest') return arr;

  if (SORT_MODE === 'top10') {
    return arr
      .filter(it => (Number(it.val) || 0) > 0)
      .sort((a, b) => (Number(b.val) || 0) - (Number(a.val) || 0))
      .slice(0, 10);
  }

  if (SORT_MODE === 'playtime_desc') {
    return arr.sort((a, b) => (Number(b.playtimeHours) || 0) - (Number(a.playtimeHours) || 0) || (a.title || '').localeCompare(b.title || '', 'nl'));
  }

  if (SORT_MODE === 'val_desc') {
    return arr.sort((a, b) => (Number(b.val) || 0) - (Number(a.val) || 0) || a.title.localeCompare(b.title, 'nl'));
  }

  if (SORT_MODE === 'val_asc') {
    return arr.sort((a, b) => (Number(a.val) || 0) - (Number(b.val) || 0) || a.title.localeCompare(b.title, 'nl'));
  }

  if (SORT_MODE === 'grade_desc') {
    return arr.sort((a, b) => gradeScore(b) - gradeScore(a) || (Number(b.val) || 0) - (Number(a.val) || 0));
  }

  if (SORT_MODE === 'status') {
    return arr.sort((a, b) => statusScore(a) - statusScore(b) || a.title.localeCompare(b.title, 'nl'));
  }

  if (SORT_MODE === 'title_asc') {
    return arr.sort((a, b) => (a.title || '').localeCompare(b.title || '', 'nl'));
  }

  if (SORT_MODE === 'title_desc') {
    return arr.sort((a, b) => (b.title || '').localeCompare(a.title || '', 'nl'));
  }

  if (SORT_MODE === 'group_sub') {
    return arr.sort((a, b) => {
      const gA = ACTIVE_CAT === 'all' ? `${catGroupLabel(a.cat)} • ${a.sub || 'Overig'}` : (a.sub || 'Overig');
      const gB = ACTIVE_CAT === 'all' ? `${catGroupLabel(b.cat)} • ${b.sub || 'Overig'}` : (b.sub || 'Overig');
      return gA.localeCompare(gB, 'nl') || (a.title || '').localeCompare(b.title || '', 'nl');
    });
  }

  if (SORT_MODE === 'group_loc') {
    return arr.sort((a, b) => (a.loc || 'Overig').localeCompare(b.loc || 'Overig', 'nl') || (a.title || '').localeCompare(b.title || '', 'nl'));
  }

  return arr;
}

// ==========================================
// CONSOLE NAVIGATIE & RENDER KIOSK
// ==========================================
window.openConsoleView = function(consoleName) {
  ACTIVE_CAT = 'retro';
  SELECTED_CONSOLE = consoleName;
  document.querySelectorAll('.pill').forEach(b => b.classList.toggle('active', b.dataset.cat === 'retro'));
  document.getElementById('tcgSubBar').style.display = 'none';
  document.getElementById('retroSubBar').style.display = 'flex';
  document.getElementById('btnRandomPick').textContent = '🎲 Kies game op deze console';
  renderVault();
};

window.backToAllConsoles = function() {
  SELECTED_CONSOLE = null;
  document.getElementById('btnRandomPick').textContent = '🎲 Console Pick of the Day';
  renderVault();
};

function syncAddModalFields(preselectConsole = '') {
  const cat = document.getElementById('inpCat').value;
  const isRetroGame = cat === 'retro';
  document.getElementById('subTextWrap').style.display = isRetroGame ? 'none' : 'flex';
  document.getElementById('subConsoleWrap').style.display = isRetroGame ? 'flex' : 'none';
  if (isRetroGame) {
    populateAddConsoleDropdown(preselectConsole || SELECTED_CONSOLE || 'PlayStation 1');
  }
}

document.getElementById('inpCat').onchange = () => syncAddModalFields();

window.quickAddGameForConsole = function(consoleName) {
  document.getElementById('inpCat').value = 'retro';
  syncAddModalFields(consoleName);
  document.getElementById('inpLoc').value = consoleName.toLowerCase().startsWith('steam deck') ? 'Steam Deck (Emulation)' : getConsoleMeta(consoleName).loc;
  document.getElementById('addModal').style.display = 'flex';
};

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
    } else if (ACTIVE_CAT === 'retro') {
      if (item.cat !== 'retro') matchCat = false;
      else {
        const cName = normalizeConsoleName(item.sub, item.loc, item.badge);
        if (SELECTED_CONSOLE && cName !== SELECTED_CONSOLE) matchCat = false;
        else if (ACTIVE_RETRO_FILTER === 'physical') matchCat = !cName.toLowerCase().startsWith('steam deck') && cName !== 'Steam Library';
        else if (ACTIVE_RETRO_FILTER === 'steam') matchCat = cName === 'Steam Library';
        else if (ACTIVE_RETRO_FILTER === 'steamdeck') matchCat = cName.toLowerCase().startsWith('steam deck');
        else if (ACTIVE_RETRO_FILTER === 'backlog') matchCat = item.status === 'backlog';
        else matchCat = true;
      }
    } else {
      matchCat = item.cat === ACTIVE_CAT;
    }

    const hay = `${item.title} ${item.sub} ${item.badge} ${item.loc} ${item.note} ${item.cardNum || ''}`.toLowerCase();
    const matchSearch = !SEARCH_QUERY || hay.includes(SEARCH_QUERY);
    return matchCat && matchSearch;
  });
}

function renderVault() {
  const grid = document.getElementById('vaultGrid');
  const breadcrumb = document.getElementById('retroBreadcrumb');

  // RETRO TAB -> STAP 1: TOON ALLE CONSOLES & STEAM LIBRARY ALS KAARTEN
  if (ACTIVE_CAT === 'retro' && !SELECTED_CONSOLE && !SEARCH_QUERY && SORT_MODE !== 'top10' && SORT_MODE !== 'playtime_desc') {
    breadcrumb.style.display = 'none';
    let allConsoles = getAllConsoles().filter(c => {
      if (ACTIVE_RETRO_FILTER === 'physical') return c.type !== 'steamdeck' && c.type !== 'steam';
      if (ACTIVE_RETRO_FILTER === 'steam') return c.type === 'steam';
      if (ACTIVE_RETRO_FILTER === 'steamdeck') return c.type === 'steamdeck';
      if (ACTIVE_RETRO_FILTER === 'backlog') {
        return ITEMS.some(it => it.cat === 'retro' && normalizeConsoleName(it.sub, it.loc, it.badge) === c.name && it.status === 'backlog');
      }
      return true;
    });

    const retroItems = ITEMS.filter(it => it.cat === 'retro');
    const gameCountFor = name => retroItems.filter(it => normalizeConsoleName(it.sub, it.loc, it.badge) === name).length;
    const valFor = name => retroItems.filter(it => normalizeConsoleName(it.sub, it.loc, it.badge) === name).reduce((s, it) => s + (Number(it.val) || 0), 0);

    if (SORT_MODE === 'title_asc') allConsoles.sort((a, b) => a.name.localeCompare(b.name, 'nl'));
    else if (SORT_MODE === 'title_desc') allConsoles.sort((a, b) => b.name.localeCompare(a.name, 'nl'));
    else if (SORT_MODE === 'val_desc') allConsoles.sort((a, b) => valFor(b.name) - valFor(a.name));
    else if (SORT_MODE === 'group_loc') allConsoles.sort((a, b) => (a.loc || '').localeCompare(b.loc || '', 'nl'));
    else allConsoles.sort((a, b) => gameCountFor(b.name) - gameCountFor(a.name));

    const retroVal = retroItems.reduce((s, it) => s + (Number(it.val) || 0), 0);
    document.getElementById('totalCount').textContent = `${allConsoles.length} platformen`;
    document.getElementById('totalValue').textContent = retroVal > 0 ? `€${retroVal.toLocaleString('nl-BE')}` : '—';

    grid.innerHTML = allConsoles.map(c => {
      const count = gameCountFor(c.name);
      const cVal = valFor(c.name);
      const safeName = c.name.replace(/'/g, "\\'");
      const typeLabel = c.type === 'steam'
        ? '💻 Steam'
        : (c.type === 'steamdeck' ? '🎮 Steam Deck' : '🕹️ Hardware');
      const totalHours = c.type === 'steam'
        ? Math.round(retroItems.filter(it => it.sub === 'Steam Library').reduce((s, it) => s + (Number(it.playtimeHours) || 0), 0))
        : 0;

      return `
        <article class="kiosk-card console-hub" onclick="openConsoleView('${safeName}')">
          <div class="art-box console-contain">
            ${c.img
              ? `<img src="${c.img}" alt="${c.name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='block'">
                 <div class="art-fallback" style="display:none">🎮</div>`
              : `<div class="art-fallback">${c.type === 'steam' ? '💻' : '🎮'}</div>`
            }
            <span class="badge-top">${typeLabel}</span>
            <button class="console-edit-btn" title="Bewerk console-afbeelding & info" onclick="openConsoleEditor(event, '${safeName}')">✏️</button>
            <span class="badge-val">${count} ${count === 1 ? 'item' : 'games'}</span>
          </div>
          <div class="card-body">
            <div class="card-title">${c.name}</div>
            <div class="card-sub">${c.badge || (c.type === 'steamdeck' ? 'Emulator' : 'Fysieke console')}</div>
            <div class="card-loc">📍 ${c.loc}${totalHours > 0 ? ` • ⏱️ ${totalHours} u` : ''}${cVal > 0 ? ` • €${cVal}` : ''}</div>
          </div>
        </article>
      `;
    }).join('');
    return;
  }

  // RETRO TAB -> STAP 2: TOON BREADCRUMB BOVEN DE GAMES VAN DE GEKOZEN CONSOLE
  if (ACTIVE_CAT === 'retro' && SELECTED_CONSOLE) {
    const isSteamView = SELECTED_CONSOLE === 'Steam Library';
    const steamGames = isSteamView ? ITEMS.filter(it => it.cat === 'retro' && it.sub === 'Steam Library') : [];
    const totalSteamHours = isSteamView
      ? Math.round(steamGames.reduce((s, it) => s + (Number(it.playtimeHours) || 0), 0) * 10) / 10
      : 0;

    breadcrumb.style.display = 'flex';
    breadcrumb.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <button class="btn-glass" style="padding:6px 12px" onclick="backToAllConsoles()">← Alle Platformen</button>
        <span style="font-weight:800;font-size:14px">${isSteamView ? '💻' : '🎮'} ${SELECTED_CONSOLE}</span>
        ${isSteamView && totalSteamHours > 0 ? `<span class="muted" style="font-size:12px">• ⏱️ ${totalSteamHours.toLocaleString('nl-BE')} u totaal gespeeld</span>` : ''}
      </div>
      ${isSteamView
        ? `<button class="btn-gold" style="padding:6px 12px;font-size:12px" onclick="syncSteamLibrary(false)">💻 Ververs Steam</button>`
        : `<button class="btn-gold" style="padding:6px 12px;font-size:12px" onclick="quickAddGameForConsole('${SELECTED_CONSOLE.replace(/'/g, "\\'")}')">+ Game toevoegen</button>`
      }
    `;
  } else {
    breadcrumb.style.display = 'none';
  }

  const filtered = getFilteredItems();
  const list = sortItemsList(filtered);
  const totalVal = list.reduce((sum, it) => sum + ((Number(it.val) || 0) * (Number(it.qty) || 1)), 0);
  document.getElementById('totalCount').textContent = list.length;
  document.getElementById('totalValue').textContent = totalVal > 0 ? `€${totalVal.toLocaleString('nl-BE', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}` : '—';

  if (list.length === 0) {
    grid.innerHTML = `<div class="muted" style="grid-column:1/-1;text-align:center;padding:40px 16px">Nog geen items in deze selectie. Klik op <b>💻 Steam Sync</b>, <b>+ Nieuw</b> of importeer een bestand via ⚙️.</div>`;
    return;
  }

  const useGroups = SORT_MODE === 'group_sub' || SORT_MODE === 'group_loc';
  let lastGroup = null;
  const htmlParts = [];

  list.forEach((item, idx) => {
    if (useGroups) {
      const grp = SORT_MODE === 'group_loc'
        ? (item.loc || 'Overige locatie')
        : (ACTIVE_CAT === 'all' ? `${catGroupLabel(item.cat)} — ${item.sub || 'Overig'}` : (item.sub || 'Overig'));

      if (grp !== lastGroup) {
        const grpCount = list.filter(x => {
          const g = SORT_MODE === 'group_loc'
            ? (x.loc || 'Overige locatie')
            : (ACTIVE_CAT === 'all' ? `${catGroupLabel(x.cat)} — ${x.sub || 'Overig'}` : (x.sub || 'Overig'));
          return g === grp;
        }).length;
        htmlParts.push(`<div class="group-header"><span>${grp}</span><span class="cnt">${grpCount} ${grpCount === 1 ? 'item' : 'items'}</span></div>`);
        lastGroup = grp;
      }
    }

    const isTcg = TCG_CATS.includes(item.cat);
    const isSteamGame = Boolean(item.steamAppId) || item.sub === 'Steam Library';
    const isContain = isTcg || (item.cat === 'retro' && !isSteamGame);
    const stText = statusBadgeText(item.status);
    htmlParts.push(`
      <article class="kiosk-card ${isTcg ? 'tcg' : item.cat}" data-id="${item.id}">
        <div class="art-box ${isContain ? 'tcg-contain' : ''}">
          ${item.img
            ? `<img src="${item.img}" alt="${item.title}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='block'">
               <div class="art-fallback" style="display:none">${isSteamGame ? '💻' : catIcon(item.cat)}</div>`
            : `<div class="art-fallback">${isSteamGame ? '💻' : catIcon(item.cat)}</div>`
          }
          ${item.badge ? `<span class="badge-top">${item.badge}</span>` : ''}
          ${stText ? `<span class="badge-status">${stText}</span>` : ''}
          ${SORT_MODE === 'top10' ? `<span class="badge-rank">👑 #${idx + 1}</span>` : ''}
          ${Number(item.val) > 0 ? `<span class="badge-val">€${item.val}</span>` : ''}
        </div>
        <div class="card-body">
          <div class="card-title">${item.title}</div>
          <div class="card-sub">${item.sub || ''}${item.cardNum ? ` • #${item.cardNum}` : ''}</div>
          <div class="card-loc">📍 ${item.loc || 'Collectie'}</div>
        </div>
      </article>
    `);
  });

  grid.innerHTML = htmlParts.join('');
  grid.querySelectorAll('.kiosk-card').forEach(card => {
    card.onclick = () => openDetailModal(card.dataset.id);
  });
}

document.querySelectorAll('.pill').forEach(btn => {
  btn.onclick = () => {
    ACTIVE_CAT = btn.dataset.cat;
    SELECTED_CONSOLE = null;
    document.querySelectorAll('.pill').forEach(b => b.classList.toggle('active', b === btn));
    document.getElementById('tcgSubBar').style.display = ACTIVE_CAT === 'tcg' ? 'flex' : 'none';
    document.getElementById('retroSubBar').style.display = ACTIVE_CAT === 'retro' ? 'flex' : 'none';
    document.getElementById('btnRandomPick').textContent = ACTIVE_CAT === 'retro' ? '🎲 Console Pick of the Day' : '🎲 Kies voor vanavond';
    document.getElementById('spotlightBox').style.display = 'none';
    renderVault();
  };
});

document.querySelectorAll('#tcgSubBar .sub-pill').forEach(btn => {
  btn.onclick = () => {
    ACTIVE_SUBCAT = btn.dataset.subcat;
    document.querySelectorAll('#tcgSubBar .sub-pill').forEach(b => b.classList.toggle('active', b === btn));
    renderVault();
  };
});

document.querySelectorAll('#retroSubBar .sub-pill').forEach(btn => {
  btn.onclick = () => {
    ACTIVE_RETRO_FILTER = btn.dataset.retrofilter;
    document.querySelectorAll('#retroSubBar .sub-pill').forEach(b => b.classList.toggle('active', b === btn));
    renderVault();
  };
});

document.getElementById('searchInput').oninput = (e) => {
  SEARCH_QUERY = e.target.value.trim().toLowerCase();
  renderVault();
};

const sortSel = document.getElementById('sortSelect');
sortSel.value = SORT_MODE;
sortSel.onchange = (e) => {
  SORT_MODE = e.target.value;
  localStorage.setItem(SORT_PREF_KEY, SORT_MODE);
  renderVault();
};

document.getElementById('btnSyncSteam').onclick = () => syncSteamLibrary(false);
document.getElementById('btnSyncLive').onclick = () => syncMissingItems(false);

document.getElementById('btnRandomPick').onclick = () => {
  const buf = new Uint32Array(2);
  crypto.getRandomValues(buf);
  const box = document.getElementById('spotlightBox');

  if (ACTIVE_CAT === 'retro' && !SELECTED_CONSOLE) {
    const consoles = getAllConsoles();
    if (!consoles.length) return;
    const pickedConsole = consoles[buf[0] % consoles.length];
    const gamesOnConsole = ITEMS.filter(it => it.cat === 'retro' && normalizeConsoleName(it.sub, it.loc, it.badge) === pickedConsole.name);
    const suggestedGame = gamesOnConsole.length > 0 ? gamesOnConsole[buf[1] % gamesOnConsole.length] : null;

    box.style.display = 'flex';
    box.innerHTML = `
      <div style="width:86px;height:86px;border-radius:14px;overflow:hidden;background:#182030;display:flex;align-items:center;justify-content:center;font-size:36px;flex-shrink:0">
        ${pickedConsole.img ? `<img src="${pickedConsole.img}" style="width:100%;height:100%;object-fit:contain;padding:6px">` : '🎮'}
      </div>
      <div style="flex:1;min-width:190px">
        <div class="eyebrow">🎮 PLATFORM PICK OF THE DAY</div>
        <div style="font-size:19px;font-weight:900;margin:2px 0">${pickedConsole.name}</div>
        <div class="muted" style="font-size:13px">
          ${gamesOnConsole.length} ${gamesOnConsole.length === 1 ? 'game' : 'games'} beschikbaar
          ${suggestedGame ? ` • Tip: <b>${suggestedGame.title}</b>` : ''}
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        ${suggestedGame ? `<button class="btn-glass" onclick="openDetailModal('${suggestedGame.id}')">🎯 Open ${suggestedGame.title}</button>` : ''}
        <button class="btn-gold" onclick="openConsoleView('${pickedConsole.name.replace(/'/g, "\\'")}')">📂 Bekijk games (${gamesOnConsole.length})</button>
      </div>
    `;
    return;
  }

  if (ACTIVE_CAT === 'all') {
    const vinyls = ITEMS.filter(it => it.cat === 'vinyl');
    const retros = ITEMS.filter(it => it.cat === 'retro');
    if (vinyls.length && retros.length) {
      const vPick = vinyls[buf[0] % vinyls.length];
      const rPick = retros[buf[1] % retros.length];
      box.style.display = 'flex';
      box.innerHTML = `
        <div style="width:86px;height:86px;border-radius:14px;overflow:hidden;background:#182030;display:flex;align-items:center;justify-content:center;font-size:34px;flex-shrink:0">
          ${vPick.img ? `<img src="${vPick.img}" style="width:100%;height:100%;object-fit:cover">` : '💿'}
        </div>
        <div style="flex:1;min-width:200px">
          <div class="eyebrow">✨ AVOND-COMBINATIE</div>
          <div style="font-size:16px;font-weight:900;margin:2px 0">💿 ${vPick.title} <span class="muted">(${vPick.sub})</span></div>
          <div style="font-size:14px;font-weight:700;color:var(--gold)">🕹️ ${rPick.title} <span class="muted">op ${rPick.sub}</span></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn-glass" onclick="openDetailModal('${vPick.id}')">Plaat</button>
          <button class="btn-gold" onclick="openDetailModal('${rPick.id}')">Game</button>
        </div>
      `;
      return;
    }
  }

  const pool = getFilteredItems();
  if (!pool.length) return;
  const pick = pool[buf[0] % pool.length];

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

  const isSteamGame = Boolean(item.steamAppId) || item.sub === 'Steam Library';
  const isContain = TCG_CATS.includes(item.cat) || (item.cat === 'retro' && !isSteamGame);
  const googleQuery = encodeURIComponent(`${item.title} ${item.sub || ''} ${item.cat === 'retro' ? 'box art' : 'cover'}`);
  const visualHtml = item.cat === 'vinyl'
    ? `<div class="vinyl-stage">
         <div class="sleeve-cover">${item.img ? `<img src="${item.img}">` : '💿'}</div>
         <div class="vinyl-disc"></div>
       </div>`
    : `<div class="sleeve-cover" style="margin:6px auto 18px;width:${isSteamGame ? '280px' : '200px'};height:${isSteamGame ? '140px' : '220px'};background:#0b0f17">
         ${item.img ? `<img src="${item.img}" style="object-fit:${isContain ? 'contain' : 'cover'}">` : catIcon(item.cat)}
       </div>`;

  const consoles = getAllConsoles();
  const subEditorHtml = item.cat === 'retro'
    ? `<select id="editSubInp" style="flex:1;padding:5px 8px">${consoles.map(c => `<option value="${c.name}" ${c.name === item.sub ? 'selected' : ''}>${c.name}</option>`).join('')}</select>`
    : `<input id="editSubInp" type="text" value="${(item.sub || '').replace(/"/g, '&quot;')}" style="flex:1;padding:5px 8px">`;

  document.getElementById('detailContent').innerHTML = `
    <div class="modal-head">
      <span class="eyebrow">${item.badge || item.cat.toUpperCase()}</span>
      <button class="icon-close" onclick="document.getElementById('detailModal').style.display='none'">✕</button>
    </div>
    ${visualHtml}
    <h2 style="text-align:center">${item.title}</h2>
    <div class="muted" style="text-align:center;font-size:13px;margin-top:4px">${item.sub || ''}${item.cardNum ? ` • #${item.cardNum}` : ''}${typeof item.playtimeHours === 'number' ? ` • ⏱️ ${formatPlaytime(item.playtimeHours)}` : ''}</div>

    <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:10px">
      <button class="btn-glass" style="font-size:12px;padding:6px 12px" onclick="openVersionPicker('${item.id}')">🎨 Kies andere hoes / versie</button>
      ${item.steamAppId ? `<a href="https://store.steampowered.com/app/${item.steamAppId}" target="_blank" rel="noopener" class="btn-glass" style="font-size:12px;padding:6px 12px;text-decoration:none">💻 Open op Steam</a>` : ''}
      <a href="https://www.google.com/search?tbm=isch&q=${googleQuery}" target="_blank" rel="noopener" class="btn-glass" style="font-size:12px;padding:6px 12px;text-decoration:none">🔍 Zoek cover op Google</a>
    </div>
    <div id="versionPickerBox" style="display:none;margin-top:10px;padding:10px;background:rgba(255,255,255,.03);border-radius:12px;border:1px solid var(--border)"></div>

    <div class="detail-meta">
      <div style="display:flex;align-items:center;gap:8px">
        <span>${item.cat === 'retro' ? '🎮 <b>Platform:</b>' : '📀 <b>Set / Artiest:</b>'}</span>
        ${subEditorHtml}
      </div>
      <div style="display:flex;align-items:center;gap:8px">
        <span>📍 <b>Locatie:</b></span>
        <input id="editLocInp" type="text" value="${(item.loc || '').replace(/"/g, '&quot;')}" style="flex:1;padding:5px 8px">
      </div>
      <div style="display:flex;align-items:center;gap:8px">
        <span>🖼️ <b>Afbeelding URL:</b></span>
        <input id="editImgInp" type="url" value="${(item.img || '').replace(/"/g, '&quot;')}" placeholder="Plak directe .jpg/.png link" style="flex:1;padding:5px 8px">
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <span>🏷️ <b>Type:</b></span>
        <select id="editCatSel" style="padding:5px 8px" onchange="changeItemCat('${item.id}', this.value)">
          <option value="vinyl" ${item.cat === 'vinyl' ? 'selected' : ''}>💿 Vinyl</option>
          <option value="pokemon" ${item.cat === 'pokemon' ? 'selected' : ''}>⚡ Pokémon</option>
          <option value="yugioh" ${item.cat === 'yugioh' ? 'selected' : ''}>🐉 Yu-Gi-Oh!</option>
          <option value="mtg" ${item.cat === 'mtg' ? 'selected' : ''}>🧙‍♂️ Magic (MTG)</option>
          <option value="retro" ${item.cat === 'retro' ? 'selected' : ''}>🕹️ Game / Retro</option>
        </select>
        <span>🎯 <b>Status:</b></span>
        <select id="editStatusSel" style="padding:5px 8px">
          <option value="" ${!item.status ? 'selected' : ''}>— Geen —</option>
          <option value="backlog" ${item.status === 'backlog' ? 'selected' : ''}>📋 Backlog</option>
          <option value="playing" ${item.status === 'playing' ? 'selected' : ''}>🎮 Bezig</option>
          <option value="completed" ${item.status === 'completed' ? 'selected' : ''}>🏆 Uitgespeeld</option>
          <option value="cib" ${item.status === 'cib' ? 'selected' : ''}>💎 CIB</option>
        </select>
      </div>
      <div style="display:flex;align-items:center;gap:8px">
        <span>💶 <b>Waarde (€):</b></span>
        <input id="editValInp" type="number" step="0.01" value="${item.val || 0}" style="width:110px;padding:5px 8px">
        <button class="btn-gold" style="padding:6px 12px" onclick="saveDetailEdits('${item.id}')">Wijzigingen opslaan</button>
      </div>
      ${item.note ? `<div>📝 <b>Notitie:</b> ${item.note}</div>` : ''}
    </div>
    <div style="display:flex;justify-content:space-between;gap:8px;margin-top:14px;flex-wrap:wrap">
      <button style="color:#f87171;border-color:rgba(248,113,113,.35)" onclick="deleteItem('${item.id}')">🗑️ Verwijderen</button>
      <button class="btn-glass" onclick="refreshSingleItem('${item.id}')">🔄 Herlaad prijs &amp; beeld</button>
      <button class="btn-glass" onclick="document.getElementById('detailModal').style.display='none'">Sluiten</button>
    </div>
  `;
  document.getElementById('detailModal').style.display = 'flex';
};

window.saveDetailEdits = function(id) {
  const item = ITEMS.find(x => x.id === id);
  if (!item) return;
  const subVal = document.getElementById('editSubInp').value.trim();
  item.sub = item.cat === 'retro' ? normalizeConsoleName(subVal, item.loc, item.badge) : subVal;
  item.val = parseFloat(document.getElementById('editValInp').value) || 0;
  item.loc = document.getElementById('editLocInp').value.trim() || 'Collectie';
  item.img = document.getElementById('editImgInp').value.trim();
  item.status = document.getElementById('editStatusSel').value;
  item.artChecked = true;
  saveItems();
  renderVault();
  openDetailModal(id);
  showToast('Wijzigingen opgeslagen!');
};

window.changeItemCat = async function(id, newCat) {
  const item = ITEMS.find(x => x.id === id);
  if (!item) return;
  item.cat = newCat;
  item.img = '';
  await fetchItemArtAndPrice(item, true);
  saveItems();
  renderVault();
  openDetailModal(id);
  showToast('Categorie & versie bijgewerkt!');
};

window.refreshSingleItem = async function(id) {
  const item = ITEMS.find(x => x.id === id);
  if (!item) return;
  item.img = '';
  showToast('Juiste versie & prijs ophalen...');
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
  showToast('Item verwijderd uit The Vault');
};

document.getElementById('btnOpenAdd').onclick = () => {
  if (ACTIVE_CAT === 'retro') {
    document.getElementById('inpCat').value = 'retro';
  }
  syncAddModalFields(SELECTED_CONSOLE || '');
  document.getElementById('addModal').style.display = 'flex';
};

document.getElementById('btnOpenTools').onclick = () => {
  document.getElementById('inpSteamWorkerUrl').value = localStorage.getItem(STEAM_WORKER_KEY) || DEFAULT_STEAM_WORKER;
  document.getElementById('inpDiscogsToken').value = localStorage.getItem(TOKEN_KEY) || '';
  document.getElementById('inpRawgKey').value = localStorage.getItem(RAWG_KEY) || '';
  document.getElementById('toolsModal').style.display = 'flex';
};
document.querySelectorAll('[data-close]').forEach(b => {
  b.onclick = () => document.getElementById(b.dataset.close).style.display = 'none';
});

document.getElementById('btnModalSteamSync').onclick = async () => {
  const url = document.getElementById('inpSteamWorkerUrl').value.trim();
  if (url) localStorage.setItem(STEAM_WORKER_KEY, url);
  else localStorage.removeItem(STEAM_WORKER_KEY);
  document.getElementById('toolsModal').style.display = 'none';
  await syncSteamLibrary(false);
};

document.getElementById('btnAutoCover').onclick = async () => {
  const cat = document.getElementById('inpCat').value;
  const subVal = cat === 'retro'
    ? document.getElementById('inpConsoleSelect').value
    : document.getElementById('inpSub').value.trim();
  const temp = {
    cat: cat === 'console' ? 'retro' : cat,
    title: document.getElementById('inpTitle').value.trim(),
    sub: subVal,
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
  const cat = document.getElementById('inpCat').value;
  const title = document.getElementById('inpTitle').value.trim();
  if (!title) return showToast('Geef een titel op');

  if (cat === 'console') {
    const newConsole = {
      name: title,
      type: title.toLowerCase().startsWith('steam deck') ? 'steamdeck' : 'physical',
      loc: document.getElementById('inpLoc').value.trim() || 'Collectie',
      badge: document.getElementById('inpBadge').value.trim() || 'Console',
      img: document.getElementById('inpImg').value.trim(),
      wikiPage: title.replace(/^Steam Deck\s*–\s*/i, '')
    };
    CUSTOM_CONSOLES.push(newConsole);
    saveCustomConsoles();
    await ensureConsoleImages();
    renderVault();
    document.getElementById('addModal').style.display = 'none';
    ['inpTitle', 'inpSub', 'inpBadge', 'inpVal', 'inpLoc', 'inpImg', 'inpNote'].forEach(id => document.getElementById(id).value = '');
    return showToast(`Console "${title}" toegevoegd!`);
  }

  const badge = document.getElementById('inpBadge').value.trim();
  const isGraded = /psa|bgs|cgc|ace/i.test(badge);
  const rawSub = cat === 'retro'
    ? document.getElementById('inpConsoleSelect').value
    : document.getElementById('inpSub').value.trim();
  const locInput = document.getElementById('inpLoc').value.trim();
  const sub = cat === 'retro' ? normalizeConsoleName(rawSub, locInput, badge) : rawSub;

  const newItem = {
    id: 'it_' + Date.now(),
    cat,
    title,
    sub,
    rawSub,
    badge,
    status: document.getElementById('inpStatus').value,
    val: parseFloat(document.getElementById('inpVal').value) || 0,
    loc: locInput || (cat === 'retro' ? getConsoleMeta(sub).loc : 'Collectie'),
    img: document.getElementById('inpImg').value.trim(),
    note: document.getElementById('inpNote').value.trim(),
    livePrice: !isGraded,
    artChecked: false
  };
  if (!newItem.img) await fetchItemArtAndPrice(newItem, newItem.val === 0);
  else newItem.artChecked = true;
  ITEMS.unshift(newItem);
  saveItems();
  renderVault();
  document.getElementById('addModal').style.display = 'none';
  ['inpTitle', 'inpSub', 'inpBadge', 'inpVal', 'inpLoc', 'inpImg', 'inpNote'].forEach(id => document.getElementById(id).value = '');
  showToast('Toegevoegd aan The Vault!');
};

// ==========================================
// SLIMME JSON & CSV IMPORT (INCL. CONSOLE BACKUP)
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

function isDuplicateItem(cat, title, sub, cardNum = '') {
  const key = `${cat}|${normalizeStr(title)}|${normalizeStr(sub)}|${normalizeStr(cardNum)}`;
  return ITEMS.some(it => `${it.cat}|${normalizeStr(it.title)}|${normalizeStr(it.sub)}|${normalizeStr(it.cardNum || '')}` === key);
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
    let skipped = 0;

    if (text.startsWith('[') || text.startsWith('{')) {
      let parsed = JSON.parse(text);
      if (parsed && !Array.isArray(parsed) && Array.isArray(parsed.customConsoles)) {
        CUSTOM_CONSOLES = parsed.customConsoles;
        saveCustomConsoles();
        if (parsed.consoleArtCache) {
          CONSOLE_ART_CACHE = { ...CONSOLE_ART_CACHE, ...parsed.consoleArtCache };
          saveConsoleArtCache();
        }
      }

      let raw = Array.isArray(parsed) ? parsed : (parsed.items || parsed.cards || parsed.releases || parsed.collection || parsed.data || []);

      raw.forEach((row, idx) => {
        if (row.cat && row.title) {
          const sub = row.cat === 'retro' ? normalizeConsoleName(row.sub, row.loc, row.badge) : (row.sub || '');
          if (isDuplicateItem(row.cat, row.title, sub, row.cardNum || '')) {
            skipped++;
            return;
          }
          ITEMS.unshift({
            ...row,
            rawSub: row.sub || '',
            sub,
            id: row.id || ('imp_' + Date.now() + '_' + idx),
            artChecked: Boolean(row.img)
          });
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
        const cardNum = String(row.cardNumber || row.number || '');
        const cat = isVinyl ? 'vinyl' : detectTcgType(name, sub, String(grade), rawCat);

        if (isDuplicateItem(cat, name, sub, cardNum)) {
          skipped++;
          return;
        }

        ITEMS.unshift({
          id: 'json_' + Date.now() + '_' + idx,
          cat,
          title: name,
          sub,
          cardNum,
          badge: String(grade),
          val: price,
          loc: isVinyl ? 'Platenkast (Discogs)' : 'Collectr Portfolio',
          img,
          note: 'Geïmporteerd via JSON',
          livePrice: price === 0 && !/psa|bgs|cgc/i.test(String(grade)),
          artChecked: Boolean(img)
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

          if (isDuplicateItem(cat, title, set, cardNum)) {
            skipped++;
            continue;
          }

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
            livePrice: val === 0 && !/psa|bgs|cgc/i.test(badge),
            artChecked: false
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
          const sub = `${artist}${year}`;

          if (isDuplicateItem('vinyl', title, sub)) {
            skipped++;
            continue;
          }

          ITEMS.unshift({
            id: 'dg_' + Date.now() + '_' + i,
            cat: 'vinyl',
            title,
            sub,
            badge: cols[iFormat] || 'Vinyl',
            val: 0,
            loc: `Platenkast${folder}`,
            img: '',
            discogsReleaseId: iRelId >= 0 ? cols[iRelId] : '',
            note: 'Geïmporteerd uit Discogs',
            livePrice: true,
            artChecked: false
          });
          added++;
        }
      }
    }

    e.target.value = '';
    saveItems();
    renderVault();
    document.getElementById('toolsModal').style.display = 'none';

    if (added === 0 && skipped > 0) {
      return showToast(`Alle ${skipped} items stonden al in The Vault!`);
    }
    if (added === 0) {
      return showToast('0 items herkend. Controleer het bestand.');
    }

    showToast(`${added} nieuw toegevoegd${skipped ? ` (${skipped} dubbelen overgeslagen)` : ''}! Covers laden...`);
    syncMissingItems(true);
  } catch (err) {
    e.target.value = '';
    showToast('Fout bij lezen bestand: ' + err.message);
  }
};

document.getElementById('btnSaveKeys').onclick = () => {
  const steamUrl = document.getElementById('inpSteamWorkerUrl').value.trim();
  const tok = document.getElementById('inpDiscogsToken').value.trim();
  const rawg = document.getElementById('inpRawgKey').value.trim();
  if (steamUrl) localStorage.setItem(STEAM_WORKER_KEY, steamUrl);
  else localStorage.removeItem(STEAM_WORKER_KEY);
  if (tok) localStorage.setItem(TOKEN_KEY, tok);
  else localStorage.removeItem(TOKEN_KEY);
  if (rawg) localStorage.setItem(RAWG_KEY, rawg);
  else localStorage.removeItem(RAWG_KEY);
  document.getElementById('toolsModal').style.display = 'none';
  syncMissingItems(false);
};

document.getElementById('btnExportJson').onclick = () => {
  const payload = {
    version: 14,
    app: 'The Vault',
    exportedAt: new Date().toISOString(),
    items: ITEMS,
    customConsoles: CUSTOM_CONSOLES,
    consoleArtCache: CONSOLE_ART_CACHE
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'the-vault-backup.json';
  a.click();
};

document.getElementById('btnResetStarter').onclick = () => {
  ITEMS = [...STARTER_VAULT];
  CUSTOM_CONSOLES = [];
  saveItems();
  saveCustomConsoles();
  renderVault();
  syncMissingItems(true);
  document.getElementById('toolsModal').style.display = 'none';
};

// Init
migratePlaystationItems();
renderVault();
ensureConsoleImages();
if (ITEMS.some(it => !it.img && !it.artChecked && SYNCABLE_CATS.includes(it.cat))) {
  syncMissingItems(true);
}
