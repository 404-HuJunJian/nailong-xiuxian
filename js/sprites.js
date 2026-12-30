// ============================================================================
// 美术精灵与地形贴图加载模块 (Sprites & Offscreen Hit-Flash Cache)
// ============================================================================

// 1. Load REAL Nailong PNG Spritesheet (1536x1872 = 8x9, 192x208)
const FRAME_W = 192, FRAME_H = 208;
let spriteSheet = null, spriteReady = false;
const rawImg = new Image();
rawImg.src = './nailong.png';
rawImg.onload = () => {
  const off = document.createElement('canvas');
  off.width = rawImg.width; off.height = rawImg.height;
  const octx = off.getContext('2d');
  octx.drawImage(rawImg, 0, 0);
  try {
    const tl = octx.getImageData(0, 0, 1, 1).data;
    if (tl[3] > 200 && tl[0] > 240 && tl[1] > 240 && tl[2] > 240) {
      const imgData = octx.getImageData(0, 0, off.width, off.height);
      const d = imgData.data;
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i], g = d[i + 1], b = d[i + 2];
        if (r > 244 && g > 244 && b > 244) d[i + 3] = 0;
        else if (r > 230 && g > 230 && b > 230) d[i + 3] = Math.round(d[i + 3] * Math.max(0, (246 - (r + g + b) / 3) / 16));
      }
      octx.putImageData(imgData, 0, 0);
    }
    spriteSheet = off;
  } catch (e) { spriteSheet = rawImg; }
  spriteReady = true;
};

// Load Boss & Elite Transparent PNG Sprites + pre-cached white flash layer
const enemySprites = {};
function loadEnemySprite(key, url) {
  const entry = { img: null, flash: null, ready: false };
  enemySprites[key] = entry;
  const im = new Image();
  im.src = url;
  im.onload = () => {
    entry.img = im;
    try {
      const fc = document.createElement('canvas');
      fc.width = im.width; fc.height = im.height;
      const fctx = fc.getContext('2d');
      fctx.drawImage(im, 0, 0);
      fctx.globalCompositeOperation = 'source-in';
      fctx.fillStyle = '#ffffff';
      fctx.fillRect(0, 0, fc.width, fc.height);
      entry.flash = fc;
    } catch (e) { entry.flash = null; }
    entry.ready = true;
  };
}
loadEnemySprite('world_boss', './boss_world.png');
loadEnemySprite('trib_boss', './boss_trib.png');
loadEnemySprite('elite', './mob_elite.png');

// Load High-Detail Q-Xianxia Transparent PNG Terrain Sprites
const terrainSprites = {};
function loadTerrainSprite(key, url) {
  const entry = { img: null, ready: false };
  terrainSprites[key] = entry;
  const im = new Image();
  im.src = url;
  im.onload = () => { entry.img = im; entry.ready = true; };
}
loadTerrainSprite('rock', './terrain_rock.png');
loadTerrainSprite('pine', './terrain_pine.png');
loadTerrainSprite('stele', './terrain_stele.png');
loadTerrainSprite('shrine', './terrain_shrine.png');
loadTerrainSprite('portal', './terrain_portal.png');

