// ============================================================================
// 美术精灵与地形贴图加载模块 (Sprites, Manifest Pre-Registration & Hit-Flash Cache)
// ============================================================================

// 1. Load Nailong PNG Spritesheet
//    - Auto-detects true transparent sheets (checks 4 corners alpha === 0)
//      -> skips pixel-loop white removal & dynamically computes 8x6 (or 8x9) frame slicing
//    - Remains 100% compatible with legacy 1536x1872 (8x9) white-background sheet
let FRAME_W = 96, FRAME_H = 104;
let NAILONG_COLS = 8, NAILONG_ROWS = 6;
let spriteSheet = null, spriteReady = false;
const rawImg = new Image();
rawImg.src = './nailong.png?v=4.7.0';
rawImg.onload = () => {
  const w = rawImg.naturalWidth || rawImg.width;
  const h = rawImg.naturalHeight || rawImg.height;
  try {
    const off = document.createElement('canvas');
    off.width = w; off.height = h;
    const octx = off.getContext('2d', { willReadFrequently: true });
    octx.drawImage(rawImg, 0, 0);

    // Sample the 4 corners to detect whether the sheet already has alpha transparency
    const cTL = octx.getImageData(0, 0, 1, 1).data;
    const cTR = octx.getImageData(Math.max(0, w - 1), 0, 1, 1).data;
    const cBL = octx.getImageData(0, Math.max(0, h - 1), 1, 1).data;
    const cBR = octx.getImageData(Math.max(0, w - 1), Math.max(0, h - 1), 1, 1).data;
    const isAlreadyTransparent = (cTL[3] === 0 && cTR[3] === 0 && cBL[3] === 0 && cBR[3] === 0);

    const rows = h > 1000 ? 9 : 6;
    NAILONG_COLS = 8;
    NAILONG_ROWS = rows;
    FRAME_W = Math.round(w / 8);
    FRAME_H = Math.round(h / rows);

    if (isAlreadyTransparent) {
      // Transparent sheet (v4.7.0 8x6 layout, 768x624 -> 96x104): zero pixel-loop cost!
      spriteSheet = rawImg;
    } else {
      // Legacy non-transparent sheet (8x9 layout): keep white-background removal
      if (cTL[3] > 200 && cTL[0] > 240 && cTL[1] > 240 && cTL[2] > 240) {
        const imgData = octx.getImageData(0, 0, w, h);
        const d = imgData.data;
        for (let i = 0; i < d.length; i += 4) {
          const r = d[i], g = d[i + 1], b = d[i + 2];
          if (r > 244 && g > 244 && b > 244) d[i + 3] = 0;
          else if (r > 230 && g > 230 && b > 230) {
            d[i + 3] = Math.round(d[i + 3] * Math.max(0, (246 - (r + g + b) / 3) / 16));
          }
        }
        octx.putImageData(imgData, 0, 0);
      }
      spriteSheet = off;
    }
  } catch (e) {
    const rows = h > 1000 ? 9 : 6;
    NAILONG_COLS = 8;
    NAILONG_ROWS = rows;
    FRAME_W = Math.round(w / 8);
    FRAME_H = Math.round(h / rows);
    spriteSheet = rawImg;
  }
  spriteReady = true;
};
rawImg.onerror = () => { spriteReady = false; };

// 2. Boss, Elite & Pre-Registered Extended Transparent PNG Sprites + White Hit-Flash Cache
const enemySprites = {};

function buildWhiteFlashCanvas(im) {
  try {
    const fc = document.createElement('canvas');
    fc.width = im.naturalWidth || im.width;
    fc.height = im.naturalHeight || im.height;
    const fctx = fc.getContext('2d');
    fctx.drawImage(im, 0, 0);
    fctx.globalCompositeOperation = 'source-in';
    fctx.fillStyle = '#ffffff';
    fctx.fillRect(0, 0, fc.width, fc.height);
    return fc;
  } catch (e) {
    return null;
  }
}

function registerEnemySpriteSlot(key) {
  if (!enemySprites[key]) {
    enemySprites[key] = { img: null, flash: null, ready: false };
  }
  return enemySprites[key];
}

function loadEnemySprite(key, url) {
  const entry = registerEnemySpriteSlot(key);
  const im = new Image();
  im.onload = () => {
    entry.img = im;
    entry.flash = buildWhiteFlashCanvas(im);
    entry.ready = true;
  };
  im.onerror = () => {
    entry.img = null;
    entry.flash = null;
    entry.ready = false;
  };
  im.src = url;
}

// Core base sprites (always present in root)
loadEnemySprite('world_boss', './boss_world.png');
loadEnemySprite('trib_boss', './boss_trib.png');
loadEnemySprite('elite', './mob_elite.png');

// Extended 9 sprite definitions (pre-registered with fallback; loaded only when listed in sprites_manifest.json -> 0 404 console errors)
const EXTENDED_SPRITE_FILES = {
  boss_trib_ape: './boss_trib_ape.png',
  boss_trib_phoenix: './boss_trib_phoenix.png',
  boss_trib_dragon: './boss_trib_dragon.png',
  boss_trib_ancestor: './boss_trib_ancestor.png',
  boss_trib_heaven: './boss_trib_heaven.png',
  boss_world_toad: './boss_world_toad.png',
  boss_world_spider: './boss_world_spider.png',
  boss_world_sword: './boss_world_sword.png',
  trib_pillar: './trib_pillar.png'
};

for (const key of Object.keys(EXTENDED_SPRITE_FILES)) {
  registerEnemySpriteSlot(key);
}

(function loadExtendedSpritesFromManifest() {
  if (typeof fetch !== 'function') return;
  const manifestUrl = './sprites_manifest.json?v=4.7.0';
  fetch(manifestUrl, { cache: 'no-cache' })
    .then((res) => (res && res.ok ? res.json() : null))
    .then((data) => {
      const list = Array.isArray(data) ? data : (data && Array.isArray(data.extendedSprites) ? data.extendedSprites : []);
      for (const item of list) {
        const cleanKey = String(item || '').replace(/^\.\//, '').replace(/\.png$/i, '');
        if (EXTENDED_SPRITE_FILES[cleanKey]) {
          loadEnemySprite(cleanKey, EXTENDED_SPRITE_FILES[cleanKey]);
        }
      }
    })
    .catch(() => {
      // Fallback silently to base sprites when offline/file:// protocol
    });
})();

// Helper for renderer: resolve Boss / Pillar sprite with automatic fallback
function resolveEnemySprite(e) {
  if (!e) return null;
  if (e.isPillar) {
    const p = enemySprites.trib_pillar;
    return (p && p.ready && p.img) ? p : null;
  }
  if (e.kind === 'trib_boss') {
    const archKey = e.archetype ? `boss_trib_${e.archetype}` : '';
    const sp = archKey && enemySprites[archKey];
    if (sp && sp.ready && sp.img) return sp;
    return enemySprites.trib_boss || null;
  }
  if (e.kind === 'world_boss') {
    let wbKey = '';
    if (e.name === '幽冥蟾王') wbKey = 'boss_world_toad';
    else if (e.name === '玄阴蛛后') wbKey = 'boss_world_spider';
    else if (e.name === '裂空剑魔') wbKey = 'boss_world_sword';
    const sp = wbKey && enemySprites[wbKey];
    if (sp && sp.ready && sp.img) return sp;
    return enemySprites.world_boss || null;
  }
  return enemySprites[e.kind] || null;
}

// 3. Load High-Detail Q-Xianxia Transparent PNG Terrain Sprites
const terrainSprites = {};
function loadTerrainSprite(key, url) {
  const entry = { img: null, ready: false };
  terrainSprites[key] = entry;
  const im = new Image();
  im.onload = () => { entry.img = im; entry.ready = true; };
  im.onerror = () => { entry.ready = false; };
  im.src = url;
}
loadTerrainSprite('rock', './terrain_rock.png');
loadTerrainSprite('pine', './terrain_pine.png');
loadTerrainSprite('stele', './terrain_stele.png');
loadTerrainSprite('shrine', './terrain_shrine.png');
loadTerrainSprite('portal', './terrain_portal.png');
