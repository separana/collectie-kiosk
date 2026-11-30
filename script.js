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

const STORAGE_KEY = 'de-wolf-vault-v5';
const TOKEN_KEY = 'de-wolf-discogs-token';
const TCG_CATS = ['pokemon', 'yugioh', 'mtg', 'tcg'];
const SYNCABLE_CATS = ['vinyl', 'pokemon', 'yugioh', 'mtg', 'tcg', 'retro'];

let ITEMS = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') || [...STARTER_VAULT];
let ACTIVE_CAT = 'all';
let ACTIVE_SUBCAT = 'all';
let ACTIVE_CONSOLE = 'all';
let SEARCH_QUERY = '';

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function fetchWithTimeout(url, options = {}, timeoutMs = 3200) {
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

// Normaliseert consolenaam zodat "PS1", "Playstation 1" en "PSX" netjes groeperen
function normalizeConsoleName(rawSub) {
  const s = (rawSub || '').trim();
  if (!s) return 'Overig Retro';
  const low = s.toLowerCase();
  if (/\b(ps1|psx|playstation 1|playstation)\b/.test(low)) return 'PlayStation 1';
  if (/\b(ps2|playstation 2)\b/.test(low)) return 'PlayStation 2';
  if (/\b(ps3|playstation 3)\b/.test(low)) return 'PlayStation 3';
  if (/\b(ps4|playstation 4)\b/.test(low)) return 'PlayStation 4';
  if (/\b(psp|playstation portable)\b/.test(low)) return 'PSP';
  if (/\b(gbc|game boy color)\b/.test(low)) return 'Game Boy Color';
  if (/\b(gba|game boy advance)\b/.test(low)) return 'Game Boy Advance';
  if (/\b(gb|game boy)\b/.test(low)) return 'Game Boy';
  if (/\b(nds|nintendo ds|ds)\b/.test(low)) return 'Nintendo DS';
  if (/\b(3ds|nintendo 3ds)\b/.test(low)) return 'Nintendo 3DS';
  if (/\b(snes|super nintendo)\b/.test(low)) return 'SNES';
  if (/\b(nes|nintendo entertainment)\b/.test(low)) return 'NES';
  if (/\b(n64|nintendo 64)\b/.test(low)) return 'Nintendo 64';
  if (/\b(gamecube|ngc)\b/.test(low)) return 'GameCube';
  if (/\b(wii u)\b/.test(low)) return 'Wii U';
  if (/\b(wii)\b/.test(low)) return 'Wii';
  if (/\b(switch)\b/.test(low)) return 'Nintendo Switch';
  if (/\b(mega drive|genesis)\b/.test(low)) return 'Sega Mega Drive';
  return s;
}

function expandRetroPlatformForSearch(rawSub) {
  const norm = normalizeConsoleName(rawSub);
  return norm === 'Overig Retro' ? '' : norm;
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
// RETRO COVER & CONSOLE AFBEELDING ZOEKER (Wikipedia + Wikimedia Commons)
// ==========================================
async function searchRetroImages(titleRaw, subRaw) {
  const cleanTitle = (titleRaw || '')
    .replace(/\(.*?(cib|box|pokéwalker|pokewalker|sealed|pal|ntsc|compleet|loose|los|fat|slim|console).*?\)/gi, '')
    .replace(/\b(cib|sealed|pal|ntsc|loose)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
  const platform = expandRetroPlatformForSearch(subRaw).replace(/arcade|flipperkast|slot machine/gi, '').trim();

  const queries = [
    `${cleanTitle} ${platform} cover`,
    `${cleanTitle} ${platform} video game`,
    `${cleanTitle} ${platform}`,
    cleanTitle
  ].filter(Boolean);

  const foundUrls = [];

  for (const q of queries) {
    try {
      // 1. Wikipedia pageimages
      const wUrl = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q)}&gsrlimit=5&prop=pageimages&piprop=thumbnail&pithumbsize=600&format=json&origin=*`;
      const wRes = await fetchWithTimeout(wUrl, {}, 3000);
      const wData = await wRes.json();
      const pages = Object.values(wData?.query?.pages || {}).sort((a, b) => (a.index || 99) - (b.index || 99));

      for (const p of pages) {
        const src = p.thumbnail?.source;
        if (src && !/\.svg|flag_of|question_book|ambox|padlock|edit-clear/i.test(src) && !foundUrls.includes(src)) {
          foundUrls.push(src);
        }
      }

      // 2. Wikimedia Commons bestandszoekopdracht (vindt vaak box-art & consolefoto's die niet op de hoofdpagina staan)
      if (foundUrls.length < 2) {
        const cUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(`${cleanTitle} ${platform}`)}&gsrnamespace=6&gsrlimit=5&prop=imageinfo&iiprop=url&iiurlwidth=600&format=json&origin=*`;
        const cRes = await fetchWithTimeout(cUrl, {}, 3000);
        const cData = await cRes.json();
        const cPages = Object.values(cData?.query?.pages || {});
        for (const cp of cPages) {
          const thumb = cp.imageinfo?.[0]?.thumburl || cp.imageinfo?.[0]?.url;
          if (thumb && /\.(jpg|jpeg|png|webp)/i.test(thumb) && !foundUrls.includes(thumb)) {
            foundUrls.push(thumb);
          }
        }
      }

      if (foundUrls.length >= 4) break;
    } catch (e) {}
  }

  return foundUrls;
}

// ==========================================
// GESPECIALISEERDE AFBEELDING & PRIJS ZOEKERS
// ==========================================
async function fetchItemArtAndPrice(item, forceUpdate = false) {
  let updated = false;
  const shouldUpdatePrice = forceUpdate || (!Number(item.val) && item.livePrice !== false);

  // 1. VINYL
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

    return updated;
  }

  // 1B. RETRO GAMES & CONSOLES
  if (item.cat === 'retro') {
    if (!item.img || forceUpdate) {
      const urls = await searchRetroImages(item.title, item.sub);
      if (urls[0]) {
        item.img = urls[0];
        updated = true;
      }
    }
    return updated;
  }

  const tcgGame = item.cat === 'tcg' ? detectTcgType(item.title, item.sub, item.badge) : item.cat;
  const cleanTitle = getCleanCardTitle(item.title);
  const { rawNum, cleanNum } = extractCardNumbers(item);
  const isFoilOrSpecial = /foil|holo|reverse|etched/i.test(`${item.title} ${item.badge}`);

  // 2. POKÉMON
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

  // 3. YU-GI-OH!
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

  // 4. MAGIC: THE GATHERING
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

  return updated;
}

async function syncMissingItems(onlyMissing = true) {
  const targets = ITEMS.filter(it =>
    SYNCABLE_CATS.includes(it.cat) &&
    (!onlyMissing || !it.img || (!Number(it.val) && it.livePrice !== false))
  );

  if (targets.length === 0) {
    return showToast('Alle afbeeldingen en prijzen zijn al ingeladen!');
  }

  let done = 0;
  let found = 0;
  const batchSize = 4;

  for (let i = 0; i < targets.length; i += batchSize) {
    const batch = targets.slice(i, i + batchSize);
    const results = await Promise.all(batch.map(it => fetchItemArtAndPrice(it, false)));
    done += batch.length;
    found += results.filter(Boolean).length;

    saveItems();
    renderVault();
    showToast(`Bezig: ${done} / ${targets.length} gecontroleerd (${found} gevonden)...`);
    await sleep(150);
  }

  showToast(`Klaar! ${found} extra afbeeldingen/prijzen toegevoegd.`);
}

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
      const urls = await searchRetroImages(item.title, item.sub);
      options = urls.map((u, idx) => ({
        label: `Afbeelding ${idx + 1}`,
        sub: item.sub || 'Retro',
        cardNum: '',
        img: u,
        price: 0
      }));
    }
  } catch (e) {}

  if (!options.length) {
    pickerBox.innerHTML = `<div class="muted" style="font-size:12px;padding:8px 0">Geen andere afbeeldingen gevonden.</div>`;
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
  saveItems();
  renderVault();
  openDetailModal(id);
  showToast('Juiste versie geselecteerd!');
};

// ==========================================
// DYNAMISCHE RETRO CONSOLE SUB-BALK
// ==========================================
function renderRetroSubBar() {
  const bar = document.getElementById('retroSubBar');
  if (ACTIVE_CAT !== 'retro') {
    bar.style.display = 'none';
    return;
  }

  const retroItems = ITEMS.filter(it => it.cat === 'retro');
  const consoles = [...new Set(retroItems.map(it => normalizeConsoleName(it.sub)))].sort();

  bar.style.display = 'flex';
  bar.innerHTML = `
    <button class="sub-pill ${ACTIVE_CONSOLE === 'all' ? 'active' : ''}" data-console="all">Alle Consoles (${retroItems.length})</button>
    ${consoles.map(c => {
      const cnt = retroItems.filter(it => normalizeConsoleName(it.sub) === c).length;
      return `<button class="sub-pill ${ACTIVE_CONSOLE === c ? 'active' : ''}" data-console="${c.replace(/"/g, '&quot;')}">🎮 ${c} (${cnt})</button>`;
    }).join('')}
  `;

  bar.querySelectorAll('.sub-pill').forEach(btn => {
    btn.onclick = () => {
      ACTIVE_CONSOLE = btn.dataset.console;
      renderRetroSubBar();
      renderVault();
    };
  });
}

window.selectRetroConsole = function(consoleName) {
  ACTIVE_CAT = 'retro';
  ACTIVE_CONSOLE = consoleName;
  document.querySelectorAll('.pill').forEach(b => b.classList.toggle('active', b.dataset.cat === 'retro'));
  document.getElementById('tcgSubBar').style.display = 'none';
  document.getElementById('btnRandomPick').textContent = '🎲 Console Pick of the Day';
  renderRetroSubBar();
  renderVault();
  showToast(`Gefilterd op ${consoleName}`);
};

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
    } else if (ACTIVE_CAT === 'retro') {
      if (item.cat !== 'retro') matchCat = false;
      else if (ACTIVE_CONSOLE === 'all') matchCat = true;
      else matchCat = normalizeConsoleName(item.sub) === ACTIVE_CONSOLE;
    } else {
      matchCat = item.cat === ACTIVE_CAT;
    }

    const hay = `${item.title} ${item.sub} ${item.badge} ${item.loc} ${item.note} ${item.cardNum || ''}`.toLowerCase();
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
    const isContain = isTcg || item.cat === 'retro';
    return `
      <article class="kiosk-card ${isTcg ? 'tcg' : item.cat}" data-id="${item.id}">
        <div class="art-box ${isContain ? 'tcg-contain' : ''}">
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
          <div class="card-sub">${item.sub || ''}${item.cardNum ? ` • #${item.cardNum}` : ''}</div>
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
    ACTIVE_CONSOLE = 'all';
    document.querySelectorAll('.pill').forEach(b => b.classList.toggle('active', b === btn));
    document.getElementById('tcgSubBar').style.display = ACTIVE_CAT === 'tcg' ? 'flex' : 'none';
    renderRetroSubBar();
    document.getElementById('btnRandomPick').textContent = ACTIVE_CAT === 'retro' ? '🎲 Console Pick of the Day' : '🎲 Kies voor vanavond';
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

document.getElementById('btnSyncLive').onclick = () => syncMissingItems(true);

document.getElementById('btnRandomPick').onclick = () => {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  const box = document.getElementById('spotlightBox');

  // Speciale Console Pick of the Day in de Retro tab
  if (ACTIVE_CAT === 'retro') {
    const retroItems = ITEMS.filter(it => it.cat === 'retro');
    if (!retroItems.length) return;
    const consoles = [...new Set(retroItems.map(it => normalizeConsoleName(it.sub)))];
    const pickedConsole = consoles[buf[0] % consoles.length];
    const gamesOnConsole = retroItems.filter(it => normalizeConsoleName(it.sub) === pickedConsole);

    crypto.getRandomValues(buf);
    const suggestedGame = gamesOnConsole[buf[0] % gamesOnConsole.length];

    box.style.display = 'flex';
    box.innerHTML = `
      <div style="width:86px;height:86px;border-radius:14px;overflow:hidden;background:#182030;display:flex;align-items:center;justify-content:center;font-size:36px;flex-shrink:0">
        ${suggestedGame?.img ? `<img src="${suggestedGame.img}" style="width:100%;height:100%;object-fit:contain">` : '🕹️'}
      </div>
      <div style="flex:1;min-width:190px">
        <div class="eyebrow">🎮 CONSOLE PICK OF THE DAY</div>
        <div style="font-size:19px;font-weight:900;margin:2px 0">${pickedConsole}</div>
        <div class="muted" style="font-size:13px">${gamesOnConsole.length} ${gamesOnConsole.length === 1 ? 'item' : 'items'} in je collectie • Tip: <b>${suggestedGame.title}</b></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn-glass" onclick="openDetailModal('${suggestedGame.id}')">🎯 Open ${suggestedGame.title}</button>
        <button class="btn-gold" onclick="selectRetroConsole('${pickedConsole.replace(/'/g, "\\'")}')">📂 Toon alle (${gamesOnConsole.length})</button>
      </div>
    `;
    return;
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

  const isContain = TCG_CATS.includes(item.cat) || item.cat === 'retro';
  const visualHtml = item.cat === 'vinyl'
    ? `<div class="vinyl-stage">
         <div class="sleeve-cover">${item.img ? `<img src="${item.img}">` : '💿'}</div>
         <div class="vinyl-disc"></div>
       </div>`
    : `<div class="sleeve-cover" style="margin:6px auto 18px;width:200px;height:220px;background:#0b0f17">
         ${item.img ? `<img src="${item.img}" style="object-fit:${isContain ? 'contain' : 'cover'}">` : catIcon(item.cat)}
       </div>`;

  document.getElementById('detailContent').innerHTML = `
    <div class="modal-head">
      <span class="eyebrow">${item.badge || item.cat.toUpperCase()}</span>
      <button class="icon-close" onclick="document.getElementById('detailModal').style.display='none'">✕</button>
    </div>
    ${visualHtml}
    <h2 style="text-align:center">${item.title}</h2>
    <div class="muted" style="text-align:center;font-size:13px;margin-top:4px">${item.sub || ''}${item.cardNum ? ` • #${item.cardNum}` : ''}</div>

    <div style="text-align:center;margin-top:10px">
      <button class="btn-glass" style="font-size:12px;padding:6px 12px" onclick="openVersionPicker('${item.id}')">🎨 Kies andere hoes / versie</button>
    </div>
    <div id="versionPickerBox" style="display:none;margin-top:10px;padding:10px;background:rgba(255,255,255,.03);border-radius:12px;border:1px solid var(--border)"></div>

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
      <button class="btn-glass" onclick="refreshSingleItem('${item.id}')">🔄 Herlaad prijs &amp; beeld</button>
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
  await fetchItemArtAndPrice(item, true);
  saveItems();
  renderRetroSubBar();
  renderVault();
  openDetailModal(id);
  showToast('Categorie & versie bijgewerkt!');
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
  renderRetroSubBar();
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
  renderRetroSubBar();
  renderVault();
  document.getElementById('addModal').style.display = 'none';
  ['inpTitle', 'inpSub', 'inpBadge', 'inpVal', 'inpLoc', 'inpImg', 'inpNote'].forEach(id => document.getElementById(id).value = '');
  showToast('Toegevoegd aan De Wolf Vault!');
};

// ==========================================
// SLIMME JSON & CSV IMPORT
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
          livePrice: price === 0 && !/psa|bgs|cgc/i.test(String(grade))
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
            livePrice: val === 0 && !/psa|bgs|cgc/i.test(badge)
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
    renderRetroSubBar();
    renderVault();
    document.getElementById('toolsModal').style.display = 'none';
    showToast(`${added} items geïmporteerd! Afbeeldingen worden opgehaald...`);
    syncMissingItems(true);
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
  syncMissingItems(true);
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
  renderRetroSubBar();
  renderVault();
  syncMissingItems(true);
  document.getElementById('toolsModal').style.display = 'none';
};

// Init
renderVault();
if (ITEMS.some(it => !it.img && SYNCABLE_CATS.includes(it.cat))) {
  syncMissingItems(true);
}
