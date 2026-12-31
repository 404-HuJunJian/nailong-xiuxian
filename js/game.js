// ============================================================================
// 游戏主控制器：状态管理、肉鸽抽卡、战斗物理、天劫试炼与主循环 (Core Game Engine)
// ============================================================================

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const gameShell = document.getElementById('gameShell');
const stageWrap = document.getElementById('stageWrap');

const realmBadge = document.getElementById('realmBadge');
const verBadge = document.getElementById('verBadge');
const startVerBadge = document.getElementById('startVerBadge');
if (typeof GAME_VERSION === 'string') {
  if (verBadge) verBadge.textContent = GAME_VERSION;
  if (startVerBadge) startVerBadge.textContent = GAME_VERSION;
  document.title = `奶蛙修仙传 ${GAME_VERSION} · 双道孔合道`;
}
const diffBadge = document.getElementById('diffBadge');
const sceneBadge = document.getElementById('sceneBadge');
const startSectPicker = document.getElementById('startSectPicker');
const overSectPicker = document.getElementById('overSectPicker');
const startDiffPicker = document.getElementById('startDiffPicker');
const overDiffPicker = document.getElementById('overDiffPicker');
const timeText = document.getElementById('timeText');
const killText = document.getElementById('killText');
const lvText = document.getElementById('lvText');
const tribText = document.getElementById('tribText');
const hpFill = document.getElementById('hpFill');
const hpText = document.getElementById('hpText');
const xpFill = document.getElementById('xpFill');
const xpText = document.getElementById('xpText');
const bondBar = document.getElementById('bondBar');
const rootBar = document.getElementById('rootBar');
let sigStatusPillEl = null;
const btnDashRing = document.getElementById('btnDashRing');
const btnDashCd = document.getElementById('btnDashCd');
const btnDashCharges = document.getElementById('btnDashCharges');
const realmStageBanner = document.getElementById('realmStageBanner');
const realmStageText = document.getElementById('realmStageText');
const realmEdgeGlow = document.getElementById('realmEdgeGlow');
const realmBreakBanner = document.getElementById('realmBreakBanner');
const rbbTitle = document.getElementById('rbbTitle');
const rbbSub = document.getElementById('rbbSub');
const lolSkillDock = document.getElementById('lolSkillDock');
const statsHudPanel = document.getElementById('statsHudPanel');
const btnToggleStats = document.getElementById('btnToggleStats');
const stEls = {
  dmg: document.getElementById('stDmg'),
  crit: document.getElementById('stCrit'),
  cdr: document.getElementById('stCdr'),
  spd: document.getElementById('stSpd'),
  hpRegen: document.getElementById('stHpRegen'),
  dr: document.getElementById('stDr'),
  pickupXp: document.getElementById('stPickupXp'),
  luck: document.getElementById('stLuck')
};
if (btnToggleStats && statsHudPanel) {
  btnToggleStats.addEventListener('click', (e) => {
    e.stopPropagation();
    const collapsed = statsHudPanel.classList.toggle('collapsed');
    btnToggleStats.textContent = collapsed ? '▸' : '▾';
    if (!collapsed) updateStatsHudPanel(true);
  });
}
const bossBarWrap = document.getElementById('bossBarWrap');
const bossName = document.getElementById('bossName');
const tribFlawlessPill = document.getElementById('tribFlawlessPill');
const bossFill = document.getElementById('bossFill');
const bossHpNum = document.getElementById('bossHpNum');
const bossShieldRow = document.getElementById('bossShieldRow');
const bossShieldTxt = document.getElementById('bossShieldTxt');
const bossShieldFill = document.getElementById('bossShieldFill');
const bannerToast = document.getElementById('bannerToast');

const startOverlay = document.getElementById('startOverlay');
const sectPreviewCanvas = document.getElementById('sectPreviewCanvas');
const pCtx = sectPreviewCanvas ? sectPreviewCanvas.getContext('2d') : null;
const previewSectName = document.getElementById('previewSectName');
const previewCaption = document.getElementById('previewCaption');
const tabPreviewSig = document.getElementById('tabPreviewSig');
const tabPreviewEvolve = document.getElementById('tabPreviewEvolve');
const subSectOverlay = document.getElementById('subSectOverlay');
const subSectPicker = document.getElementById('subSectPicker');
const tribIntroOverlay = document.getElementById('tribIntroOverlay');
const tribIntroTitle = document.getElementById('tribIntroTitle');
const tribIntroDesc = document.getElementById('tribIntroDesc');
const levelOverlay = document.getElementById('levelOverlay');
const levelModalBox = document.getElementById('levelModalBox');
const levelTitle = document.getElementById('levelTitle');
const levelSub = document.getElementById('levelSub');
const cardsGrid = document.getElementById('cardsGrid');
const btnRerollCards = document.getElementById('btnRerollCards');
const btnSkipLevelUp = document.getElementById('btnSkipLevelUp');
const tribRefineOverlay = document.getElementById('tribRefineOverlay');
const tribRefineModal = document.getElementById('tribRefineModal');
const tribQiCanvas = document.getElementById('tribQiCanvas');
const tribQiFxCanvas = document.getElementById('tribQiFxCanvas');
const tribQiAltar = document.getElementById('tribQiAltar');
const tribQiMood = document.getElementById('tribQiMood');
const tribRefineTitle = document.getElementById('tribRefineTitle');
const tribRefineGrid = document.getElementById('tribRefineGrid');
const btnTribClaimAll = document.getElementById('btnTribClaimAll');
const pauseOverlay = document.getElementById('pauseOverlay');
const pauseBonds = document.getElementById('pauseBonds');
const pauseDmgStats = document.getElementById('pauseDmgStats');
const ascensionOverlay = document.getElementById('ascensionOverlay');
const ascensionDmgStats = document.getElementById('ascensionDmgStats');
const btnAscendEnd = document.getElementById('btnAscendEnd');
const btnAscendEndless = document.getElementById('btnAscendEndless');
const btnFinishEndless = document.getElementById('btnFinishEndless');
const btnPauseFinishEndless = document.getElementById('btnPauseFinishEndless');
const overDmgStats = document.getElementById('overDmgStats');
const overOverlay = document.getElementById('overOverlay');
const overModalBox = document.getElementById('overModalBox');
const overLbRankPill = document.getElementById('overLbRankPill');
const startDaoNameInput = document.getElementById('startDaoNameInput');
const btnTopLeaderboard = document.getElementById('btnTopLeaderboard');
const btnStartLeaderboard = document.getElementById('btnStartLeaderboard');
const btnOverLeaderboard = document.getElementById('btnOverLeaderboard');
const leaderboardOverlay = document.getElementById('leaderboardOverlay');
const lbSourceBadge = document.getElementById('lbSourceBadge');
const lbVersionSelect = document.getElementById('lbVersionSelect');
const btnLbRefresh = document.getElementById('btnLbRefresh');
const lbDaoNameInput = document.getElementById('lbDaoNameInput');
const btnLbSaveName = document.getElementById('btnLbSaveName');
const lbTabAscend = document.getElementById('lbTabAscend');
const lbTabEndless = document.getElementById('lbTabEndless');
const lbDiffTabs = document.getElementById('lbDiffTabs');
const lbRowsWrap = document.getElementById('lbRowsWrap');
const btnCloseLeaderboard = document.getElementById('btnCloseLeaderboard');

const btnSound = document.getElementById('btnSound');
const btnPause = document.getElementById('btnPause');
const btnRestart = document.getElementById('btnRestart');
const btnStartGame = document.getElementById('btnStartGame');
const btnEnterTrib = document.getElementById('btnEnterTrib');
const btnResume = document.getElementById('btnResume');
const btnRetry = document.getElementById('btnRetry');
const btnDash = document.getElementById('btnDash');
const btnTriggerTrib = document.getElementById('btnTriggerTrib');
const wrathHudBar = document.getElementById('wrathHudBar');
const wrathHudTitle = document.getElementById('wrathHudTitle');
const wrathHudMeta = document.getElementById('wrathHudMeta');
const wrathHudFill = document.getElementById('wrathHudFill');


let selectedSect = GameStorage.getSelectedSect(SECTS, 'sword');
let selectedDifficulty = GameStorage.getSelectedDifficulty(DIFFICULTIES, 'normal');

function getDiff() { return DIFFICULTIES[selectedDifficulty] || DIFFICULTIES.normal; }
function getSect() { return SECTS[selectedSect] || SECTS.sword; }

let previewMode = 'sig'; // 'sig' | 'evolve'
let previewTime = 0;

function updatePreviewInfo() {
  if (!previewSectName || !previewCaption) return;
  const s = getSect();
  previewSectName.textContent = s.sectName;
  if (tabPreviewSig) tabPreviewSig.classList.toggle('active', previewMode === 'sig');
  if (tabPreviewEvolve) tabPreviewEvolve.classList.toggle('active', previewMode === 'evolve');
  if (previewMode === 'sig') {
    previewCaption.innerHTML = `<b>【主孔本命绝活 · ${s.sigName}】</b>（仅主修孔独享）<br/>${s.sigDesc}`;
  } else {
    const sk = SKILLS[s.starter];
    previewCaption.innerHTML = `<b><span class="inline-sk-ico">${getSkillSvg(s.starter, true)}</span>【正道仙器 · ${s.evolveTitle}】</b>（${s.evolveRecipe}）<br/>${sk ? sk.evolveDesc.replace('【仙器超武】', '') : ''}`;
  }
}
if (tabPreviewSig) tabPreviewSig.addEventListener('click', () => { previewMode = 'sig'; previewTime = 0; updatePreviewInfo(); });
if (tabPreviewEvolve) tabPreviewEvolve.addEventListener('click', () => { previewMode = 'evolve'; previewTime = 0; updatePreviewInfo(); });

function updatePickersUI() {
  const d = getDiff();
  diffBadge.textContent = d.name;
  diffBadge.className = `diff-pill diff-${d.id}`;
  updatePreviewInfo();

  [startSectPicker, overSectPicker].forEach((c) => {
    if (!c) return;
    c.innerHTML = '';
    Object.values(SECTS).forEach((s) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `sect-opt${s.id === selectedSect ? ' active' : ''}`;
      b.innerHTML = `<div class="s-title">${s.sectName}</div><div class="s-desc">${s.desc}</div>`;
      b.addEventListener('click', () => {
        selectedSect = s.id;
        GameStorage.setSelectedSect(selectedSect);
        updatePickersUI();
      });
      c.appendChild(b);
    });
  });

  [startDiffPicker, overDiffPicker].forEach((c) => {
    if (!c) return;
    c.innerHTML = '';
    Object.values(DIFFICULTIES).forEach((item) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `diff-opt${item.id === selectedDifficulty ? ' active' : ''}`;
      b.innerHTML = `<div class="d-name">${item.name}</div><div class="d-desc">${item.desc}</div>`;
      b.addEventListener('click', () => {
        selectedDifficulty = item.id;
        GameStorage.setSelectedDifficulty(selectedDifficulty);
        updatePickersUI();
      });
      c.appendChild(b);
    });
  });
}
updatePickersUI();


function hasSecret(id) { return !!(player && player.secrets && player.secrets[id]); }
function isSecretEligible(sec) {
  if (!sec || !player || player.secrets[sec.id]) return false;
  if (sec.sect === 'universal') {
    // 严防空转废卡：【生生不息诀】仅在当前构筑已具备至少 1 种连锁/破盾/合击触发源时才入池！
    if (sec.id === 'sec_uni_chainheal') {
      const hasLinkSecret = Object.keys(player.secrets || {}).some((k) => SECT_SECRETS[k] && SECT_SECRETS[k].kindTag === '合击秘诀');
      const hasAnyChain = !!(player.dualSynergy || hasLinkSecret || getBondTier('fire') >= 1 || getBondTier('poison') >= 2 || (player.skills.golden_bell || 0) >= 1 || hasSecret('sec_uni_dash') || hasSecret('sec_uni_momentum'));
      if (!hasAnyChain) return false;
    }
    return true;
  }
  if (!isSectSlotted(sec.sect)) return false;
  if (sec.requiresSkills && sec.requiresSkills.length > 0) {
    return sec.requiresSkills.some((skId) => (player.skills[skId] || 0) >= 1);
  }
  return true;
}
function triggerChainHeal() {
  if (!player || !hasSecret('sec_uni_chainheal') || (player.chainHealCd || 0) > 0) return;
  player.chainHealCd = 1.5;
  player.chainSpdTimer = 2.0;
  const h = Math.max(2, Math.round(player.maxHp * 0.02));
  player.hp = Math.min(player.maxHp, player.hp + h);
  addFloatText(player.x, player.y - 42, `连锁回元+${h}`, '#4ade80', 11);
}

function hasAnySectArt(sectId) {
  if (!player) return false;
  return Object.values(SKILLS).some((sk) => sk.sect === sectId && !sk.isStarter && (player.skills[sk.id] || 0) >= 1);
}

const MIN_WORLD_SPAN = 650;
const MIN_WORLD_ZOOM = 0.52;
const JOY_DEADZONE = 7;
const JOY_MAX_RADIUS = 46;
const JOY_FOLLOW_RADIUS = 58;

let viewW = 800, viewH = 600, dpr = 1;
let worldZoom = 1, worldViewW = 800, worldViewH = 600, canvasRect = null;
let perfQualityTier = 0; // 0: PC High, 1: Mobile Standard (dpr<=1.5), 2: Low/Stress (dpr<=1.25)
let emaFrameMs = 16.6, perfLowSec = 0, perfHighSec = 0;

function isCoarsePointer() {
  return !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
}
function isCompactMobileViewport(w, h) {
  const minDim = Math.min(w, h);
  return minDim < MIN_WORLD_SPAN && (isCoarsePointer() || minDim <= 520);
}
function computeWorldZoom(w, h) {
  // PC 端（非粗指针且常规桌面窗口）严格锁定 1.0，零退化！
  if (!isCompactMobileViewport(w, h)) return 1.0;
  const raw = Math.min(w, h) / MIN_WORLD_SPAN;
  return Math.max(MIN_WORLD_ZOOM, Math.min(1.0, +raw.toFixed(3)));
}
function getTargetDprCap() {
  if (perfQualityTier >= 2) return 1.25;
  if (isCoarsePointer() || worldZoom < 0.99) return 1.5;
  return 2.0;
}
function worldToScreen(wx, wy, camX, camY) {
  return {
    x: (wx - camX) * worldZoom + viewW * 0.5,
    y: (wy - camY) * worldZoom + viewH * 0.5
  };
}
function screenToWorld(sx, sy, camX, camY) {
  return {
    x: camX + (sx - viewW * 0.5) / worldZoom,
    y: camY + (sy - viewH * 0.5) / worldZoom
  };
}
function syncAppHeightVar() {
  const vh = (window.visualViewport && window.visualViewport.height) || window.innerHeight;
  if (vh > 180) {
    document.documentElement.style.setProperty('--app-h', `${Math.floor(vh)}px`);
  }
}
function syncShellStateClass(isStart) {
  if (!gameShell) return;
  gameShell.classList.toggle('app-state-start', !!isStart);
  gameShell.classList.toggle('app-state-playing', !isStart);
}
function applyPerfQualityClass() {
  if (!gameShell) return;
  gameShell.classList.toggle('low-quality', perfQualityTier >= 2);
}

function resize() {
  syncAppHeightVar();
  const rect = stageWrap.getBoundingClientRect();
  viewW = Math.max(200, Math.floor(rect.width));
  viewH = Math.max(200, Math.floor(rect.height));
  worldZoom = computeWorldZoom(viewW, viewH);
  worldViewW = viewW / worldZoom;
  worldViewH = viewH / worldZoom;
  if (perfQualityTier === 0 && (isCoarsePointer() || worldZoom < 0.99)) {
    perfQualityTier = 1;
  } else if (perfQualityTier === 1 && !isCoarsePointer() && worldZoom >= 0.99) {
    perfQualityTier = 0;
  }
  const nextDpr = Math.min(window.devicePixelRatio || 1, getTargetDprCap());
  dpr = nextDpr;
  const cw = Math.max(1, Math.floor(viewW * dpr));
  const ch = Math.max(1, Math.floor(viewH * dpr));
  if (canvas.width !== cw || canvas.height !== ch) {
    canvas.width = cw;
    canvas.height = ch;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  canvasRect = canvas.getBoundingClientRect();
  applyPerfQualityClass();
}

let resizeTimerId = null;
function scheduleResize(isOrientation = false) {
  if (isOrientation && typeof resetPointerDrag === 'function') resetPointerDrag();
  requestAnimationFrame(() => resize());
  if (resizeTimerId) clearTimeout(resizeTimerId);
  resizeTimerId = setTimeout(() => {
    resizeTimerId = null;
    resize();
  }, 180);
}
window.addEventListener('resize', () => scheduleResize(false));
window.addEventListener('orientationchange', () => scheduleResize(true));
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', () => scheduleResize(false));
}
if (typeof ResizeObserver === 'function' && stageWrap) {
  new ResizeObserver(() => scheduleResize(false)).observe(stageWrap);
}
window.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
resize();

// Zero-Allocation Hot Utilities: swapPop, Zero-Set Projectile Hit Tracking, Spatial Hash Grids
function swapPop(arr, i) {
  const last = arr.length - 1;
  if (i !== last) arr[i] = arr[last];
  arr.pop();
}

let nextProjId = 1;
function hasProjHitEnemy(p, e) {
  if (p.ignoreEnemy && p.ignoreEnemy === e) return true;
  if (p.hitSet) return p.hitSet.has(e);
  const pid = p.pid;
  return e._hp0 === pid || e._hp1 === pid || e._hp2 === pid || e._hp3 === pid || e._hp4 === pid || e._hp5 === pid;
}
function markProjHitEnemy(p, e) {
  if (p.hitSet) { p.hitSet.add(e); return; }
  const pid = p.pid || (p.pid = nextProjId++);
  const slot = (e._hpi || 0) % 6;
  if (slot === 0) e._hp0 = pid;
  else if (slot === 1) e._hp1 = pid;
  else if (slot === 2) e._hp2 = pid;
  else if (slot === 3) e._hp3 = pid;
  else if (slot === 4) e._hp4 = pid;
  else e._hp5 = pid;
  e._hpi = slot + 1;
}

// Dynamic Enemy Spatial Hash Grid (Zero-allocation Int32Array linked-list buckets)
const EGRID_CELL = 112;
const EGRID_BUCKETS = 2048;
const EGRID_MASK = EGRID_BUCKETS - 1;
const eGridHead = new Int32Array(EGRID_BUCKETS);
let eGridNext = new Int32Array(512);
let eGridCellKey = new Int32Array(512);
let alivePillarCount = 0, aliveEliteCount = 0, aliveGolemCount = 0, aliveNecromCount = 0;

function eGridKey(cx, cy) {
  return ((cx + 2048) << 12) | ((cy + 2048) & 4095);
}
function eGridBucket(key) {
  return ((Math.imul(key, 2654435761)) >>> 21) & EGRID_MASK;
}
function rebuildEnemyGrid() {
  eGridHead.fill(-1);
  const n = enemies.length;
  if (n > eGridNext.length) {
    const cap = Math.max(n + 128, eGridNext.length * 2);
    eGridNext = new Int32Array(cap);
    eGridCellKey = new Int32Array(cap);
  }
  alivePillarCount = 0; aliveEliteCount = 0; aliveGolemCount = 0; aliveNecromCount = 0;
  for (let i = 0; i < n; i++) {
    const e = enemies[i];
    if (!e || e.dead) continue;
    if (e.isPillar) alivePillarCount++;
    else if (e.kind === 'elite') aliveEliteCount++;
    else if (e.kind === 'golem') aliveGolemCount++;
    else if (e.kind === 'necrom') aliveNecromCount++;
    const cx = Math.floor(e.x / EGRID_CELL);
    const cy = Math.floor(e.y / EGRID_CELL);
    const key = eGridKey(cx, cy);
    const b = eGridBucket(key);
    eGridCellKey[i] = key;
    eGridNext[i] = eGridHead[b];
    eGridHead[b] = i;
  }
}
function queryEnemyGrid(x, y, rad, cb) {
  const pad = rad + 44; // cover max boss radius
  const x0 = Math.floor((x - pad) / EGRID_CELL), x1 = Math.floor((x + pad) / EGRID_CELL);
  const y0 = Math.floor((y - pad) / EGRID_CELL), y1 = Math.floor((y + pad) / EGRID_CELL);
  for (let cx = x0; cx <= x1; cx++) {
    for (let cy = y0; cy <= y1; cy++) {
      const key = eGridKey(cx, cy);
      let idx = eGridHead[eGridBucket(key)];
      while (idx !== -1) {
        if (eGridCellKey[idx] === key) {
          const e = enemies[idx];
          if (e && !e.dead) {
            if (cb(e) === false) return;
          }
        }
        idx = eGridNext[idx];
      }
    }
  }
}

// Static Obstacle Spatial Hash Grid (CELL = 128, rebuilt on terrain updates)
const OGRID_CELL = 128;
const obstacleGridMap = new Map();
function rebuildObstacleGrid() {
  obstacleGridMap.clear();
  for (let i = 0; i < obstacles.length; i++) {
    const o = obstacles[i];
    const key = eGridKey(Math.floor(o.x / OGRID_CELL), Math.floor(o.y / OGRID_CELL));
    let bucket = obstacleGridMap.get(key);
    if (!bucket) { bucket = []; obstacleGridMap.set(key, bucket); }
    bucket.push(o);
  }
}

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
function hash2D(ix, iy) {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263);
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

let state = 'start', scene = 'world', elapsed = 0, kills = 0, tribulationsPassed = 0;
let gemCombo = 0, gemComboTimer = 0, screenShake = 0, toastTimer = 0;
let nextWorldBossTime = 70, worldBossCount = 0, nextWaveRingTime = 40;
let spawnBudget = 0, currentLevelUpChoices = [], levelUpOpenedAt = 0, ascensionOpenedAt = 0;
let worldSnapshot = null, pendingTribTier = null, tribReadyTier = null;
let tribArenaRadius = 320, tribLightningTimer = 0, tribMinionTimer = 0, tribOutTick = 0;
let tribElapsed = 0, tribMode = '', tribNodes = [], tribWaveStage = 0;
// 逆天压境 · 天道逼劫状态（拒绝压级不渡劫：宽限12s后降天罚追雷+四周劫雾遮怪，溢出+3级或劫云满72s强制拘拿入劫！）
const WRATH_GRACE_SEC = 12;
const WRATH_MAX_SEC = 72;
const WRATH_MAX_OVER_LV = 3;
let tribWrathTimer = 0, tribWrathRatio = 0, tribWrathBoltTimer = 2.0, tribWrathFlash = 0, tribWrathWarnStage = 0;
let tribFlawless = true, lastTribFlawless = false, tribTracksFlawless = false, tribRefineState = null;
let pendingPostCardRefine = null, tribRefineOpenedAt = 0;
let swordRainTimer = 6, fireTrailTimer = 0;
const LB_SEASON_VERSION = (typeof normalizeLbVersion === 'function')
  ? normalizeLbVersion((typeof LEADERBOARD_VERSION === 'string' && LEADERBOARD_VERSION) ? LEADERBOARD_VERSION : GAME_VERSION)
  : ((typeof LEADERBOARD_VERSION === 'string' && LEADERBOARD_VERSION) ? LEADERBOARD_VERSION : GAME_VERSION);
let lbViewState = { version: LB_SEASON_VERSION, boardType: 'ascend', difficulty: 'normal', returnState: 'start' };
let lastSubmittedLbPayload = null;

let player = null;
let enemies = [], projectiles = [], enemyBullets = [], gems = [], pickups = [];
let fireZones = [], playerVenomZones = [], poisonPools = [], telegraphs = [], enemyLasers = [];
let thunderFields = [], echoQueue = [], realmVfxList = [], dashDecoys = [];

function hasDivineRoot(id) {
  return !!(player && player.divineRoots && player.divineRoots[id]);
}
function getAreaScale() {
  return hasDivineRoot('juling') ? 1.22 : 1;
}
function getShafaExtraCnt() {
  return hasDivineRoot('shafa') ? 1 : 0;
}
function getShafaDmgMult() {
  return hasDivineRoot('shafa') ? 0.85 : 1;
}
function calcXpNeed(lv) {
  if (lv <= 16) {
    return Math.round(14 + lv * 14 + Math.pow(lv, 1.92) * 1.45);
  }
  const base16 = 535;
  if (lv <= 32) {
    const o = lv - 16;
    return Math.round(base16 + o * 42 + Math.pow(o, 1.38) * 3.8);
  }
  const base32 = 1381;
  if (lv <= 48) {
    const o = lv - 32;
    return Math.round(base32 + o * 76 + Math.pow(o, 1.42) * 6.8);
  }
  const base48 = 2946;
  const o = lv - 48;
  return Math.round(base48 + 1100 + o * 340 + Math.pow(o, 1.35) * 38.0);
}
function updateTribFlawlessHud() {
  if (!tribFlawlessPill) return;
  if (scene !== 'tribulation' || !tribTracksFlawless) {
    tribFlawlessPill.classList.add('hidden');
    return;
  }
  tribFlawlessPill.classList.remove('hidden');
  if (tribFlawless) {
    tribFlawlessPill.classList.remove('broken');
    tribFlawlessPill.textContent = '✨ 无伤挑战 · 通关享圆满灵气';
  } else {
    tribFlawlessPill.classList.add('broken');
    tribFlawlessPill.textContent = '天地灵气 · 常规基准';
  }
}
let pendingBreakVfx = null, realmBreakBannerTimer = 0;
let heavySwords = [], thunderOrbs = [], fireLotuses = [], fireRings = [], zoneCasts = [], soulGus = [], turrets = [], bombPuppets = [];
let lightnings = [], chainArcs = [], shockwaves = [], particles = [], floatTexts = [], afterimages = [], puppets = [];
let obstacles = [], spiritArrays = [], portals = [], icePatches = [], shrines = [];
let generatedChunks = new Set();
let portalCooldown = 0, spiritBuffTimer = 0, onIcePatch = false, iceParticleTick = 0;
let pickupTimer = 48, healDropCd = 12, magnetDropCd = 24;

const keys = {};
const pointerDrag = {
  active: false,
  pointerId: null,
  startX: 0, startY: 0,
  curX: 0, curY: 0,
  nx: 0, ny: 0, strength: 0
};

function resetPointerDrag() {
  if (pointerDrag.active && pointerDrag.pointerId !== null) {
    try { canvas.releasePointerCapture(pointerDrag.pointerId); } catch (_) {}
  }
  pointerDrag.active = false;
  pointerDrag.pointerId = null;
  pointerDrag.nx = 0;
  pointerDrag.ny = 0;
  pointerDrag.strength = 0;
}

const MOVE_KEY_SET = new Set(['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright']);
window.addEventListener('blur', () => {
  for (const k of Object.keys(keys)) keys[k] = false;
  resetPointerDrag();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    for (const k of Object.keys(keys)) keys[k] = false;
    resetPointerDrag();
  }
});

function grantPostChoiceGrace(invulnSec = 1.35) {
  resetPointerDrag();
  lastTs = null; // 重置帧时间锚点，消除关闭选卡弹窗瞬间的 dt 跳帧卡顿！
  if (!player) return;
  player.invuln = Math.max(player.invuln || 0, invulnSec);
  // 清空贴脸 4.5 米内的敌方子弹并轻推重叠小怪，绝不让选卡瞬间暴毙
  for (const eb of enemyBullets) {
    if (eb.life > 0 && Math.hypot(eb.x - player.x, eb.y - player.y) < 90) eb.life = 0;
  }
  for (const e of enemies) {
    if (e.dead || isImmobileEnemy(e)) continue;
    const dx = e.x - player.x, dy = e.y - player.y, dist = Math.hypot(dx, dy) || 1;
    if (dist < player.radius + e.radius + 26) {
      const push = e.isBoss ? 18 : 34;
      e.x += (dx / dist) * push;
      e.y += (dy / dist) * push;
    }
  }
}

function resetHeavenlyWrath() {
  tribWrathTimer = 0;
  tribWrathRatio = 0;
  tribWrathBoltTimer = 1.8;
  tribWrathFlash = 0;
  tribWrathWarnStage = 0;
  if (wrathHudBar) wrathHudBar.classList.remove('show', 'danger');
  if (stageWrap) stageWrap.classList.remove('trib-pending');
}

window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  // 弹窗开启期间始终同步方向键/WASD按下状态，彻底消除选完卡瞬间按住方向键不动（吞键卡手）的问题！
  if (MOVE_KEY_SET.has(k)) {
    keys[k] = true;
    if (k.startsWith('arrow') && state !== 'start') e.preventDefault();
  }
  if (state === 'ascension_choice') {
    if (e.repeat) return;
    if (performance.now() - ascensionOpenedAt < 180) return;
    if (e.key === '1' || e.code === 'Digit1' || e.code === 'Numpad1') {
      e.preventDefault();
      chooseAscensionEnd();
    } else if (e.key === '2' || e.code === 'Digit2' || e.code === 'Numpad2') {
      e.preventDefault();
      chooseAscensionEndless();
    }
    return;
  }
  if (state === 'leaderboard') {
    if (k === 'escape') { e.preventDefault(); closeLeaderboardModal(); }
    return;
  }
  if (state === 'trib_refine') {
    if (e.repeat) return;
    if (performance.now() - tribRefineOpenedAt < 220) return;
    const activeTag = document.activeElement ? document.activeElement.tagName : '';
    if (activeTag !== 'BUTTON' && tribRefineState && tribRefineState.cards.every((c) => !c.alive)) {
      if (k === ' ' || k === 'enter') {
        e.preventDefault();
        claimAllTribCards();
      }
    }
    return;
  }
  if (state === 'levelup') {
    if (e.repeat) return;
    if (performance.now() - levelUpOpenedAt < 180) return;
    let idx = -1;
    if (e.key === '1' || e.code === 'Digit1' || e.code === 'Numpad1') idx = 0;
    else if (e.key === '2' || e.code === 'Digit2' || e.code === 'Numpad2') idx = 1;
    else if (e.key === '3' || e.code === 'Digit3' || e.code === 'Numpad3') idx = 2;
    else if (e.key === '4' || e.code === 'Digit4' || e.code === 'Numpad4') idx = 3;
    if (idx >= 0 && idx < currentLevelUpChoices.length) { e.preventDefault(); selectLevelUpChoice(idx); }
    return;
  }
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k) && state === 'playing') e.preventDefault();
  keys[k] = true;
  if (k === ' ' && state === 'playing') triggerDash();
  if (k === 't' && state === 'playing' && scene === 'world' && tribReadyTier) prepareTribulation(tribReadyTier);
  if (k === 'tab' && state === 'playing' && statsHudPanel) {
    e.preventDefault();
    const collapsed = statsHudPanel.classList.toggle('collapsed');
    if (btnToggleStats) btnToggleStats.textContent = collapsed ? '▸' : '▾';
    if (!collapsed) updateStatsHudPanel(true);
  }
  if ((k === 'p' || k === 'escape') && (state === 'playing' || state === 'paused')) togglePause();
});
window.addEventListener('keyup', (e) => { keys[e.key.toLowerCase()] = false; });

canvas.addEventListener('pointerdown', (e) => {
  if (state !== 'playing') return;
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  // 多点触控隔离：左手摇杆激活时严格忽略第二根手指落画布！
  if (pointerDrag.active && pointerDrag.pointerId !== null) return;
  e.preventDefault();
  const r = canvasRect || (canvasRect = canvas.getBoundingClientRect());
  const x = e.clientX - r.left, y = e.clientY - r.top;
  pointerDrag.active = true;
  pointerDrag.pointerId = e.pointerId;
  pointerDrag.startX = x; pointerDrag.startY = y;
  pointerDrag.curX = x; pointerDrag.curY = y;
  pointerDrag.nx = 0; pointerDrag.ny = 0; pointerDrag.strength = 0;
  try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
});
canvas.addEventListener('pointermove', (e) => {
  if (!pointerDrag.active || e.pointerId !== pointerDrag.pointerId) return;
  const r = canvasRect || (canvasRect = canvas.getBoundingClientRect());
  const x = e.clientX - r.left, y = e.clientY - r.top;
  pointerDrag.curX = x; pointerDrag.curY = y;
  let dx = x - pointerDrag.startX, dy = y - pointerDrag.startY;
  const dist = Math.hypot(dx, dy);
  if (dist > JOY_FOLLOW_RADIUS) {
    // 弹性跟手浮动摇杆：超出 58px 底座平滑漂移跟随，随时微拉毫秒换向
    const shift = dist - JOY_FOLLOW_RADIUS;
    pointerDrag.startX += (dx / dist) * shift;
    pointerDrag.startY += (dy / dist) * shift;
    dx = x - pointerDrag.startX; dy = y - pointerDrag.startY;
  }
  const nd = Math.hypot(dx, dy);
  if (nd > JOY_DEADZONE) {
    pointerDrag.nx = dx / nd;
    pointerDrag.ny = dy / nd;
    pointerDrag.strength = Math.min(1, (nd - JOY_DEADZONE) / (JOY_MAX_RADIUS - JOY_DEADZONE));
  } else {
    pointerDrag.nx = 0;
    pointerDrag.ny = 0;
    pointerDrag.strength = 0;
  }
});
const endMovePointer = (e) => {
  if (!pointerDrag.active || e.pointerId !== pointerDrag.pointerId) return;
  resetPointerDrag();
};
canvas.addEventListener('pointerup', endMovePointer);
canvas.addEventListener('pointercancel', endMovePointer);
canvas.addEventListener('lostpointercapture', endMovePointer);

function showToast(msg, duration = 2.4) {
  bannerToast.textContent = msg;
  bannerToast.classList.add('show');
  toastTimer = duration;
}

// Compute active Sect Bond points & tier (仅主修孔/辅修孔生效，门槛 3 / 6 / 10)
function isSectSlotted(sectId) {
  return !!(player && (player.sect === sectId || player.subSect === sectId));
}
function getSectPoints(sectId) {
  if (!player) return 0;
  let pts = (player.sect === sectId || player.subSect === sectId) ? 1 : 0; // Slotted sect gives +1 affinity headstart!
  for (const [id, lv] of Object.entries(player.skills)) {
    const sk = SKILLS[id];
    if (sk && sk.sect === sectId) pts += lv + (player.evolved[id] ? 2 : 0);
  }
  if (player.branches) {
    for (const bId of Object.values(player.branches)) {
      const br = ALL_BRANCH_MAP[bId];
      if (br && br.sect === sectId) pts += 1;
    }
  }
  if (player.secrets) {
    for (const sId of Object.keys(player.secrets)) {
      const sec = SECT_SECRETS[sId];
      if (sec && sec.sect === sectId) pts += 1;
    }
  }
  return pts;
}
function getBondTier(sectId) {
  if (!isSectSlotted(sectId)) return 0; // Unslotted sects never clutter active bonds!
  const p = getSectPoints(sectId);
  return p >= 10 ? 3 : (p >= 6 ? 2 : (p >= 3 ? 1 : 0));
}
function getSigStatusText() {
  if (!player || !player.sigState) return '';
  const sg = player.sigState;
  const swCap = hasSecret('sec_sw_intent') ? 25 : 20;
  const pillReq = hasSecret('sec_fi_pill') ? 38 : 55;
  const toadReq = hasSecret('sec_po_toad') ? 18 : 25;
  if (player.sect === 'sword') return `剑意 ${sg.swordIntent}/${swCap}`;
  if (player.sect === 'thunder') return sg.thunderOverload > 0 ? `⚡充能 ${sg.thunderOverload.toFixed(1)}s` : (sg.grazeCd > 0 ? `擦弹 ${sg.grazeCd.toFixed(1)}s` : '⚡擦弹就绪');
  if (player.sect === 'fire') return sg.pillDemonTimer > 0 ? `魔丹 ${sg.pillDemonTimer.toFixed(1)}s` : (sg.pillDmgTimer > 0 ? `狂丹 ${sg.pillDmgTimer.toFixed(1)}s` : `炼丹 ${sg.pillKills}/${pillReq}`);
  if (player.sect === 'body') {
    const stacks = Math.min(5, Math.floor((1 - player.hp / Math.max(1, player.maxHp)) * 10));
    return stacks > 0 ? `血怒 +${stacks * 5}%伤` : '血怒 满血';
  }
  if (player.sect === 'poison') return sg.venomToad ? `🐸毒王 ${sg.venomToad.life.toFixed(0)}s` : `养蛊 ${sg.poisonKills}/${toadReq}`;
  if (player.sect === 'summon') {
    const map = { blade: '利刃+25%伤', thunder: '雷核麻痹', shield: '护主挡弹' };
    return sg.puppetStanceTimer > 0 ? `⚙️${map[sg.puppetStance]}` : `巡卫 ${Math.ceil(sg.puppetCycleTimer)}s`;
  }
  return '';
}
function getTotalSkillLevels() {
  if (!player) return 1;
  let total = 0;
  for (const [id, lv] of Object.entries(player.skills)) total += lv + (player.evolved[id] ? 3 : 0);
  if (player.branches) total += Object.keys(player.branches).length;
  if (player.secrets) total += Object.keys(player.secrets).length;
  return total;
}

function syncPuppets() {
  if (!player) return;
  const pLv = player.skills.puppet || 0;
  const extra = (getBondTier('summon') >= 1 ? 1 : 0) + getShafaExtraCnt();
  const evolved = !!player.evolved.puppet;
  const targetCount = pLv > 0 ? (1 + pLv + extra + (evolved ? 3 : 0)) : 0;
  if (targetCount <= 0) { puppets = []; return; }
  while (puppets.length < targetCount) {
    const a = Math.random() * Math.PI * 2;
    puppets.push({
      x: player.x + Math.cos(a) * 55,
      y: player.y + Math.sin(a) * 55,
      atkCd: 0.2,
      hits: 0,
      facing: 1,
      animPhase: Math.random() * 6.28,
      evolved
    });
  }
  puppets.forEach((pp) => { pp.evolved = evolved; });
}

function initGame() {
  const d = getDiff(), sect = getSect();
  elapsed = 0; kills = 0; tribulationsPassed = 0;
  gemCombo = 0; gemComboTimer = 0; screenShake = 0;
  nextWorldBossTime = 85; worldBossCount = 0; nextWaveRingTime = 44;
  spawnBudget = 1.5; pickupTimer = 48; healDropCd = 15; magnetDropCd = 30;
  swordRainTimer = 6.5; fireTrailTimer = 0;
  currentLevelUpChoices = []; levelUpOpenedAt = 0; ascensionOpenedAt = 0;
  scene = 'world'; worldSnapshot = null; pendingTribTier = null; tribReadyTier = null;
  tribElapsed = 0; tribMode = ''; tribNodes = []; tribWaveStage = 0;
  tribFlawless = true; lastTribFlawless = false; tribTracksFlawless = false; tribRefineState = null;
  pendingPostCardRefine = null;
  lastSubmittedLbPayload = null;
  if (startDaoNameInput && startDaoNameInput.value.trim()) {
    GameStorage.setPlayerName(startDaoNameInput.value.trim());
  }
  btnTriggerTrib.classList.remove('show');
  updateTribFlawlessHud();
  resetHeavenlyWrath();
  if (btnFinishEndless) btnFinishEndless.style.display = 'none';
  if (btnPauseFinishEndless) btnPauseFinishEndless.style.display = 'none';

  const initHp = Math.round(120 * d.playerHpMult + (sect.id === 'body' ? 25 : 0));
  player = {
    x: 0, y: 0, vx: 0, vy: 0, facing: 1, lastMoveX: 1, lastMoveY: 0, radius: 18,
    sect: sect.id, subSect: null, subSectPrompted: false, dualSynergy: null, inOwnFire: false,
    ascended: false, ascendLbSubmitted: false, endlessMode: false, endlessStartElapsed: 0, endlessTribCount: 0, nextEndlessTribLv: 57,
    flawlessTribs: 0,
    rerolls: 3, lastHitBy: '', hurtFlash: 0, hpBarTrail: 1,
    hp: initHp, maxHp: initHp, regen: sect.id === 'body' ? 1.0 : 0.50,
    xp: 0, xpNeed: 22, lv: 1, realmIdx: 0, realm: '炼气期', detailedRealm: '炼气前期',
    baseSpeed: 196, pickupRange: 108, xpMult: 1, dmgMult: 1, critChance: 0.10, cdMult: 1,
    dashCdMult: 1, projSpdBonus: 0, rootDr: 0, luck: 0,
    bellShield: 0, bellMaxShield: 0,
    divineRoots: {}, divineShield: 0, divineMaxShield: 0, divineShieldCd: 0, divineGemCount: 0, divEchoToastCd: 0,
    nextThunderCrit: false, secCritCd: 0, secPupCd: 0, secThHealCd: 0,
    invuln: 0, slowTimer: 0, hurtAnim: 0, pickupPopTimer: 0,
    dashCd: 0, dashMaxCd: 1.8, dashCharges: 1, dashMaxCharges: 1, dashTime: 0, dashDirX: 1, dashDirY: 0,
    laughTimer: 1.4, animTime: 0, isMoving: false,
    skills: { [sect.starter]: 1 },
    roots: {},
    branches: {},
    secrets: {},
    evolved: {},
    timers: {
      sword: 0.25, greatsword: 1.6,
      thunder: 1.2, chain_bolt: 1.1, thunder_orb: 1.8,
      fire: 1.5, fire_lotus: 1.7, fire_ring: 1.5,
      roar: 1.8, earth_stomp: 1.9, golden_bell: 0.6,
      venom: 1.4, poison_dart: 1.0, soul_gu: 1.6,
      crossbow_turret: 1.2, bomb_puppet: 1.6
    },
    timerMax: {
      sword: 0.76, greatsword: 2.5,
      thunder: 2.1, chain_bolt: 1.7, thunder_orb: 3.0,
      fire: 2.6, fire_lotus: 2.8, fire_ring: 2.5,
      roar: 2.8, earth_stomp: 3.0, golden_bell: 10.5,
      venom: 2.7, poison_dart: 1.35, soul_gu: 2.4,
      crossbow_turret: 6.2, bomb_puppet: 3.1
    },
    orbitAngle: 0,
    sigState: {
      swordIntent: 0,
      grazeCd: 0, thunderOverload: 0,
      pillKills: 0, pillDmgTimer: 0, pillDemonTimer: 0, pillDemonTick: 0,
      poisonKills: 0, venomToad: null,
      puppetCycleTimer: 8, puppetStance: '', puppetStanceTimer: 0, puppetStanceIdx: 0
    }
  };

  enemies = []; projectiles = []; enemyBullets = []; gems = []; pickups = [];
  fireZones = []; playerVenomZones = []; poisonPools = []; telegraphs = []; enemyLasers = []; thunderFields = []; echoQueue = []; realmVfxList = []; dashDecoys = [];
  pendingBreakVfx = null; realmBreakBannerTimer = 0;
  if (realmBreakBanner) realmBreakBanner.classList.remove('show', 'minor', 'major');
  if (realmEdgeGlow) realmEdgeGlow.classList.remove('active');
  if (statsHudPanel) statsHudPanel.classList.remove('hidden');
  heavySwords = []; thunderOrbs = []; fireLotuses = []; fireRings = []; zoneCasts = []; soulGus = []; turrets = []; bombPuppets = [];
  lightnings = []; chainArcs = []; shockwaves = []; particles = []; floatTexts = []; afterimages = []; puppets = [];
  obstacles = []; spiritArrays = []; portals = []; icePatches = []; shrines = [];
  generatedChunks = new Set(); portalCooldown = 0; spiritBuffTimer = 0; onIcePatch = false; iceParticleTick = 0;
  ensureTerrainAround(0, 0);
  syncPuppets();

  bossBarWrap.classList.remove('active', 'trib-boss');
  bossShieldRow.classList.remove('active');
  sceneBadge.textContent = '无限灵域';
  sceneBadge.classList.remove('tribulation', 'endless');
  updatePickersUI();
  startOverlay.classList.add('hidden');
  if (subSectOverlay) subSectOverlay.classList.add('hidden');
  tribIntroOverlay.classList.add('hidden');
  levelOverlay.classList.add('hidden');
  if (tribRefineOverlay) tribRefineOverlay.classList.add('hidden');
  if (leaderboardOverlay) leaderboardOverlay.classList.add('hidden');
  pauseOverlay.classList.add('hidden');
  if (ascensionOverlay) ascensionOverlay.classList.add('hidden');
  overOverlay.classList.add('hidden');
  if (overModalBox) overModalBox.classList.remove('victory-modal');

  if (btnPause) btnPause.style.display = '';
  if (btnRestart) btnRestart.style.display = '';
  syncShellStateClass(false);
  if (typeof resetHudCache === 'function') resetHudCache();
  state = 'playing';
  resize();
  updateHUD();
  renderSkillAndBondBar();
  showToast(`${sect.sectName} ·【${d.name}】启程斩妖！`, 2.5);
  SFX.levelup();
}

// Procedural Interactive Terrain Generator (760x760 world chunks, balanced spacing)
const CHUNK_SIZE = 760;
function tooCloseToAnySpecial(x, y, minDist = 560) {
  for (const a of spiritArrays) if (Math.hypot(x - a.x, y - a.y) < minDist) return true;
  for (const a of icePatches) if (Math.hypot(x - a.x, y - a.y) < minDist) return true;
  for (const a of portals) if (Math.hypot(x - a.x, y - a.y) < minDist) return true;
  for (const a of shrines) if (Math.hypot(x - a.x, y - a.y) < minDist) return true;
  return false;
}

function ensureTerrainAround(px, py) {
  const cx0 = Math.floor(px / CHUNK_SIZE), cy0 = Math.floor(py / CHUNK_SIZE);
  let obsChanged = false;
  for (let cx = cx0 - 2; cx <= cx0 + 2; cx++) {
    for (let cy = cy0 - 2; cy <= cy0 + 2; cy++) {
      const key = `${cx},${cy}`;
      if (generatedChunks.has(key)) continue;
      generatedChunks.add(key);
      obsChanged = true;
      const h0 = hash2D(cx * 17 + 3, cy * 31 + 7);
      const baseX = cx * CHUNK_SIZE, baseY = cy * CHUNK_SIZE;

      // 1. Obstacles (Rocks / Ancient Pines / Cracked Sword Steles): varied sizes & shapes, denser than special terrain but well-spaced
      const obsCount = 2 + Math.floor(h0 * 2); // 2~3 per 760x760 chunk
      for (let i = 0; i < obsCount; i++) {
        const ox = baseX + 90 + hash2D(cx * 13 + i * 5, cy * 29 + i) * (CHUNK_SIZE - 180);
        const oy = baseY + 90 + hash2D(cx * 19 + i, cy * 11 + i * 7) * (CHUNK_SIZE - 180);
        if (Math.hypot(ox, oy) < 160) continue;
        let clash = false;
        for (const ex of obstacles) { if (Math.hypot(ox - ex.x, oy - ex.y) < 190) { clash = true; break; } }
        if (clash) continue;
        const kindR = hash2D(cx + i * 11, cy + i * 23);
        const kind = kindR < 0.44 ? 'rock' : (kindR < 0.76 ? 'pine' : 'stele');
        const scale = 0.72 + hash2D(cx * 37 + i, cy * 43 + i * 3) * 0.68; // 0.72 ~ 1.40 varied sizes
        const aspectX = kind === 'rock' ? (0.86 + hash2D(cx * 7 + i, cy * 19) * 0.34) : 1.0;
        const flip = hash2D(cx * 5 + i, cy * 23 + i) < 0.5 ? 1 : -1;
        const baseR = kind === 'rock' ? 25 : (kind === 'pine' ? 23 : 21);
        obstacles.push({ x: ox, y: oy, r: Math.round(baseR * scale), kind, scale, aspectX, flip });
      }

      // 2. Special Interactive Terrain Feature: SPARSE (~26% per 760x760 chunk, >=560px apart)
      const feat = hash2D(cx * 41 + 9, cy * 53 + 2);
      const fx = baseX + 150 + hash2D(cx * 7 + 1, cy * 17 + 5) * (CHUNK_SIZE - 300);
      const fy = baseY + 150 + hash2D(cx * 23 + 3, cy * 13 + 9) * (CHUNK_SIZE - 300);
      if (Math.hypot(fx, fy) > 220 && feat < 0.26 && !tooCloseToAnySpecial(fx, fy, 560)) {
        // Clear any obstacle overlapping this special feature
        obstacles = obstacles.filter((o) => Math.hypot(o.x - fx, o.y - fy) > 125);
        if (feat < 0.08) {
          spiritArrays.push({ x: fx, y: fy, r: 72, charge: 0, spent: false });
        } else if (feat < 0.145) {
          // Generate organic 10-vertex faceted crystal ice lake polygon
          const r = 92;
          const pts = [];
          for (let v = 0; v < 10; v++) {
            const a = (v / 10) * Math.PI * 2;
            const vr = r * (0.76 + hash2D(cx * 11 + v, cy * 17 + v) * 0.34);
            pts.push({ x: Math.cos(a) * vr, y: Math.sin(a) * vr });
          }
          icePatches.push({ x: fx, y: fy, r, pts });
        } else if (feat < 0.205) {
          const pAng = hash2D(cx * 3, cy * 7) * Math.PI * 2;
          const bx = fx + Math.cos(pAng) * 420, by = fy + Math.sin(pAng) * 420;
          obstacles = obstacles.filter((o) => Math.hypot(o.x - bx, o.y - by) > 95);
          const pid = `${cx}_${cy}`;
          portals.push({ id: pid + 'a', pairId: pid + 'b', x: fx, y: fy, r: 34, color: '#38bdf8' });
          portals.push({ id: pid + 'b', pairId: pid + 'a', x: bx, y: by, r: 34, color: '#c084fc' });
        } else {
          shrines.push({ x: fx, y: fy, r: 40, state: 'idle', progress: 0, duration: 12, waveTick: 0 });
        }
      }
    }
  }
  if (obstacles.length > 140) { obstacles = obstacles.filter((o) => Math.hypot(o.x - px, o.y - py) < 2600); obsChanged = true; }
  if (obsChanged || obstacleGridMap.size === 0) rebuildObstacleGrid();
  if (spiritArrays.length > 18) spiritArrays = spiritArrays.filter((o) => Math.hypot(o.x - px, o.y - py) < 2800);
  if (icePatches.length > 18) icePatches = icePatches.filter((o) => Math.hypot(o.x - px, o.y - py) < 2800);
}

function resolveCircleObstacle(ent, entR) {
  const cx0 = Math.floor(ent.x / OGRID_CELL);
  const cy0 = Math.floor(ent.y / OGRID_CELL);
  for (let cx = cx0 - 1; cx <= cx0 + 1; cx++) {
    for (let cy = cy0 - 1; cy <= cy0 + 1; cy++) {
      const bucket = obstacleGridMap.get(eGridKey(cx, cy));
      if (!bucket) continue;
      for (let k = 0; k < bucket.length; k++) {
        const o = bucket[k];
        const dx = ent.x - o.x, dy = ent.y - o.y;
        const minD = entR + o.r;
        const d2 = dx * dx + dy * dy;
        if (d2 < minD * minD) {
          const d = Math.sqrt(d2) || 0.001;
          ent.x = o.x + (dx / d) * minD;
          ent.y = o.y + (dy / d) * minD;
        }
      }
    }
  }
}

// 镇魔雷柱物理阻挡圆参数（仅贴合 trib_pillar.png 六边形底座足印，独立于受击半径 e.radius=26，杜绝空气墙）
const TRIB_PILLAR_COLLIDER_RADIUS = 15;
const TRIB_PILLAR_COLLIDER_OFFSET_Y = 10;

function resolveTribPillarCollision(ent, entR = 18, maxArenaR = 0) {
  if (!ent || scene !== 'tribulation' || !Array.isArray(enemies) || enemies.length === 0) return false;
  const r = Number.isFinite(entR) ? entR : 18;
  let collided = false;
  for (let i = 0; i < enemies.length; i++) {
    const p = enemies[i];
    if (!p || p.dead || !p.isPillar) continue;
    const cx = p.x;
    const cy = p.y + TRIB_PILLAR_COLLIDER_OFFSET_Y;
    const minD = r + TRIB_PILLAR_COLLIDER_RADIUS;
    const dx = ent.x - cx;
    const dy = ent.y - cy;
    const d2 = dx * dx + dy * dy;
    if (d2 < minD * minD) {
      let nx, ny;
      if (d2 < 1e-8) {
        // 零向量兜底：恰好与柱底中心重合时，确定性朝雷坛中心方向推离，绝不产生 NaN
        const toCenterLen = Math.hypot(-cx, -cy);
        if (toCenterLen > 1e-4) {
          nx = -cx / toCenterLen;
          ny = -cy / toCenterLen;
        } else {
          nx = 0;
          ny = 1;
        }
      } else {
        const d = Math.sqrt(d2);
        nx = dx / d;
        ny = dy / d;
      }
      ent.x = cx + nx * minD;
      ent.y = cy + ny * minD;
      if (maxArenaR > 0) {
        const outDist = Math.hypot(ent.x, ent.y);
        if (outDist > maxArenaR) {
          const distC = Math.hypot(cx, cy);
          if (distC > 1e-4 && distC + minD > maxArenaR && Math.abs(maxArenaR - minD) < distC) {
            // 与雷坛圆形边界求精确交点，避免缩圈极端夹角下挤出雷坛或高频抖动
            const ux = cx / distC, uy = cy / distC;
            const vx = -uy, vy = ux;
            const a = (maxArenaR * maxArenaR - minD * minD + distC * distC) / (2 * distC);
            const h = Math.sqrt(Math.max(0, maxArenaR * maxArenaR - a * a));
            const side = (ent.x * vx + ent.y * vy) >= 0 ? 1 : -1;
            ent.x = a * ux + side * h * vx;
            ent.y = a * uy + side * h * vy;
          } else if (outDist > 1e-4) {
            ent.x = (ent.x / outDist) * maxArenaR;
            ent.y = (ent.y / outDist) * maxArenaR;
          }
        }
      }
      collided = true;
    }
  }
  return collided;
}

function triggerDash() {
  if (!player) return;
  const maxCharges = player.dashMaxCharges || 1;
  const curCharges = player.dashCharges !== undefined ? player.dashCharges : (player.dashCd > 0 ? 0 : 1);
  if (curCharges <= 0 || player.dashTime > 0.05) return;
  const startX = player.x, startY = player.y;
  let dx = player.vx, dy = player.vy;
  const len = Math.hypot(dx, dy);
  if (len < 0.01) { dx = player.facing; dy = 0; }
  else { dx /= len; dy /= len; }
  player.dashDirX = dx; player.dashDirY = dy;
  player.dashTime = 0.19;
  player.invuln = Math.max(player.invuln, 0.34);
  const lowHpDashMult = (hasSecret('sec_bd_lowspd') && player.hp < player.maxHp * 0.65) ? 0.85 : 1;
  const cdDur = player.dashMaxCd * (player.dashCdMult || 1) * lowHpDashMult;
  player.dashCharges = Math.max(0, curCharges - 1);
  if (player.dashCharges < maxCharges && (player.dashCd || 0) <= 0) {
    player.dashCd = cdDur;
  }
  if (hasSecret('sec_th_dash')) player.nextThunderCrit = true;
  SFX.dash();
  spawnBurst(player.x, player.y, '#fde047', 12, 150);

  // 疾风·神品：原地留 2.5 秒诱饵幻影吸引小怪，结束时爆炸并清近身敌弹！
  if (hasDivineRoot('jifeng')) {
    if (dashDecoys.length >= 3) dashDecoys.shift();
    dashDecoys.push({
      x: startX, y: startY, facing: player.facing,
      life: 2.5, maxLife: 2.5,
      tauntR: 175, blastR: Math.round(112 * getAreaScale())
    });
  }

  // 雷法 6层羁绊：冲刺自动引雷！
  if (getBondTier('thunder') >= 2) {
    const cands = enemies.filter((e) => !e.dead && Math.hypot(e.x - player.x, e.y - player.y) < 360);
    for (let i = 0; i < 3; i++) {
      const t = cands.length > 0 ? cands[Math.floor(Math.random() * cands.length)] : null;
      const lx = t ? t.x : player.x + dx * (60 + i * 45);
      const ly = t ? t.y : player.y + dy * (60 + i * 45);
      strikePlayerThunder(lx, ly, 36 + (player.skills.thunder || 1) * 12, 68, false, { statKey: 'pas:bond_thunder' });
    }
    SFX.thunder();
  }

  // 通用联动心法【缩地引法诀】：冲刺触发主修宗门招牌爆发！
  if (hasSecret('sec_uni_dash')) {
    const tx = player.x + dx * 65, ty = player.y + dy * 65;
    if (player.sect === 'sword') {
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        projectiles.push({ x: player.x, y: player.y, vx: Math.cos(a) * 520, vy: Math.sin(a) * 520, ang: a, dmg: 22 + (player.skills.sword || 1) * 7, pierce: 3, pid: nextProjId++, life: 0.95, gold: true, tag: 'sword', statKey: 'pas:sec_uni_dash' });
      }
      SFX.sword();
    } else if (player.sect === 'thunder') {
      const near = enemies.filter((e) => !e.dead && Math.hypot(e.x - player.x, e.y - player.y) < 360).slice(0, 2);
      for (let k = 0; k < 2; k++) strikePlayerThunder(near[k] ? near[k].x : tx + (k - 0.5) * 60, near[k] ? near[k].y : ty, 32 + (player.skills.thunder || 1) * 10, 62, true, { statKey: 'pas:sec_uni_dash' });
      SFX.thunder();
    } else if (player.sect === 'fire') {
      fireRings.push({ x: player.x, y: player.y, r: 16, maxR: 125, dmg: 24 + (player.skills.fire || 1) * 8, pushBranch: false, life: 0.38, maxLife: 0.38, pid: nextProjId++, statKey: 'pas:sec_uni_dash' });
    } else if (player.sect === 'body') {
      addShockwave({ x: player.x, y: player.y, r: 14, maxR: 120, life: 0.32, maxLife: 0.32, color: '#fde047' });
      for (const eb of enemyBullets) if (eb.life > 0 && Math.hypot(eb.x - player.x, eb.y - player.y) < 120) eb.life = 0;
      for (const e of enemies) if (!e.dead && Math.hypot(e.x - player.x, e.y - player.y) < 120 + e.radius) damageEnemy(e, 26 + Math.round(player.maxHp * 0.12), 0, 0, 28, 'body', 0, 'pas:sec_uni_dash');
      SFX.roar();
    } else if (player.sect === 'poison') {
      addShockwave({ x: player.x, y: player.y, r: 10, maxR: 105, life: 0.30, maxLife: 0.30, color: '#4ade80' });
      for (const e of enemies) if (!e.dead && Math.hypot(e.x - player.x, e.y - player.y) < 105 + e.radius) { applyEnemyPoison(e, 4.0, 14 + (player.skills.venom || 1) * 5, 'pas:sec_uni_dash'); damageEnemy(e, 20, 0, 0, 0, 'poison', 0, 'pas:sec_uni_dash'); }
      SFX.venom();
    } else if (player.sect === 'summon') {
      bombPuppets.push({ x: player.x, y: player.y, spd: 290, r: 72, dmg: 36 + (player.skills.puppet || 1) * 10, stunCore: false, megaFire: false, life: 3.5, anim: 0, facing: player.facing, statKey: 'pas:sec_uni_dash' });
    }
    triggerChainHeal();
  }
}

function togglePause() {
  if (state === 'playing') {
    state = 'paused';
    if (pauseBonds && player) {
      pauseBonds.innerHTML = '';
      // Display current detailed realm & next tribulation
      const nextT = REALM_TIERS[player.realmIdx];
      const nextTribHint = player.endlessMode
        ? `♾️ 无尽仙域（Lv.${player.nextEndlessTribLv || 57} 可引动无尽神罚劫）`
        : (nextT ? `Lv.${nextT.triggerLv} 引动【${nextT.tribName}】` : '已证仙尊大道');
      const realmRow = document.createElement('div');
      realmRow.className = 'pb-row';
      realmRow.innerHTML = `
        <div class="pb-head"><span>🏔️ 当前境界：${getDetailedRealmName()}（Lv.${player.lv}）</span><span style="color:#fde047">${nextTribHint}</span></div>
        <div style="font-size:10.8px;color:#94a3b8">${player.endlessMode ? '无限模式已开启：可无限冲击仙尊多重天，或随时点击【功德圆满 · 飞升结算】' : '偶数级淬炼根骨 · 奇数级破境择宗门功法/分支/秘传 · 每8级渡大天劫'}</div>
      `;
      pauseBonds.appendChild(realmRow);

      const slots = [
        { id: player.sect, label: '主修孔（独享本命绝活）' },
        ...(player.subSect ? [{ id: player.subSect, label: '辅修孔（羁绊 + 合道）' }] : [])
      ];
      slots.forEach((slot) => {
        const s = SECTS[slot.id]; if (!s) return;
        const pts = getSectPoints(s.id);
        const tier = getBondTier(s.id);
        const row = document.createElement('div');
        row.className = 'pb-row';
        row.innerHTML = `
          <div class="pb-head"><span>${s.sectName} · <small style="color:#94a3b8">${slot.label}</small></span><span style="color:#fde047">${pts} 点${tier > 0 ? `（${tier}阶激活）` : ''}</span></div>
          ${slot.id === player.sect ? `<div style="color:#fef08a;font-size:11px;margin-bottom:3px;">★ 本命绝活【${s.sigName}】：${s.sigDesc}</div>` : ''}
          <div class="pb-tiers">
            <span class="${tier >= 1 ? 'on' : ''}">${s.bonds[0]}</span>
            <span class="${tier >= 2 ? 'on' : ''}">${s.bonds[1]}</span>
            <span class="${tier >= 3 ? 'on' : ''}">${s.bonds[2]}</span>
          </div>
        `;
        pauseBonds.appendChild(row);
      });
      if (!player.subSect) {
        const lockRow = document.createElement('div');
        lockRow.className = 'pb-row';
        lockRow.innerHTML = `<div class="pb-head"><span style="color:#94a3b8">辅修道孔（未开启）</span><span style="color:#38bdf8">突破元婴期觉醒</span></div>`;
        pauseBonds.appendChild(lockRow);
      } else {
        const dKey = getDualKey(player.sect, player.subSect);
        const syn = dKey && DUAL_SYNERGIES[dKey];
        if (syn) {
          const dRow = document.createElement('div');
          dRow.className = 'pb-row';
          dRow.style.borderColor = player.dualSynergy ? 'rgba(244,63,94,0.75)' : 'rgba(250,204,21,0.35)';
          dRow.innerHTML = `
            <div class="pb-head"><span>${syn.icon} 双宗合道【${syn.name}】</span><span style="color:${player.dualSynergy ? '#fda4af' : '#94a3b8'}">${player.dualSynergy ? '已激活' : '需双孔≥3点且习得对应法宝/功法'}</span></div>
            <div style="font-size:11px;color:${player.dualSynergy ? '#fecdd3' : '#94a3b8'}">${syn.desc}</div>
          `;
          pauseBonds.appendChild(dRow);
        }
      }
      // Display chosen Skill Branches & Sect Secrets
      const branchIds = Object.values(player.branches || {});
      const secretIds = Object.keys(player.secrets || {});
      if (branchIds.length > 0 || secretIds.length > 0) {
        const bsRow = document.createElement('div');
        bsRow.className = 'pb-row';
        const bHtml = branchIds.map((bid) => {
          const b = ALL_BRANCH_MAP[bid];
          return b ? `<span class="pb-badge branch" title="${b.desc}"><span class="inline-sk-ico">${getSkillSvg(b.skillId, false)}</span>${b.name}（${SKILLS[b.skillId]?.name || ''}）</span>` : '';
        }).join('');
        const sHtml = secretIds.map((sid) => {
          const s = SECT_SECRETS[sid];
          return s ? `<span class="pb-badge secret" title="${s.desc}"><span class="inline-sk-ico">${getSkillSvg(s.iconSkill || SECTS[s.sect].starter, false)}</span>${s.name}</span>` : '';
        }).join('');
        bsRow.innerHTML = `
          <div class="pb-head"><span>📜 流派质变 & 宗门秘传</span><span style="color:#67e8f9">分支 ${branchIds.length} · 秘传 ${secretIds.length}</span></div>
          <div class="pb-badge-list">${bHtml}${sHtml}</div>
        `;
        pauseBonds.appendChild(bsRow);
      }

      const divIds = Object.keys(player.divineRoots || {});
      if (divIds.length > 0) {
        const divRow = document.createElement('div');
        divRow.className = 'pb-row';
        divRow.style.borderColor = 'rgba(251, 113, 133, 0.65)';
        divRow.innerHTML = `
          <div class="pb-head"><span style="color:#fef08a">🌟 已觉醒神品根骨机制</span><span style="color:#fda4af">${divIds.length} 项</span></div>
          <div style="display:flex;flex-direction:column;gap:3px;font-size:11px;color:#fecdd3;">
            ${divIds.map((rid) => ROOTS[rid] ? `<div><b>${ROOTS[rid].icon} ${ROOTS[rid].name}（神品）</b>：${ROOTS[rid].divineDesc}</div>` : '').join('')}
          </div>
        `;
        pauseBonds.appendChild(divRow);
      }

      // Display 7 Universal 根骨 & current Luck tier odds
      const probs = getRootTierWeights(player.luck || 0).map((p) => `${Math.round(p * 100)}%`);
      const rootRow = document.createElement('div');
      rootRow.className = 'pb-row';
      rootRow.innerHTML = `
        <div class="pb-head"><span>✨ 当前根骨修为</span><span style="color:#7dd3fc">气运 ${(player.luck || 0).toFixed(1)} · 凡${probs[0]}/精${probs[1]}/极${probs[2]}/圣${probs[3]}</span></div>
        <div class="pause-roots-grid">
          <div class="pr-item"><span>⏳ 灵韵 (冷却)</span><b>${Math.round((1 - Math.max(0.50, player.cdMult)) * 100)}% (${player.roots.lingyun || 0}次)</b></div>
          <div class="pr-item"><span>💨 疾风 (移速)</span><b>${(player.baseSpeed / 20).toFixed(1)}米/秒 (${player.roots.jifeng || 0}次)</b></div>
          <div class="pr-item"><span>💥 杀伐 (伤/暴)</span><b>${Math.round(player.dmgMult * 100)}% / ${Math.round(player.critChance * 100)}%</b></div>
          <div class="pr-item"><span>🪷 长生 (血/回)</span><b>${player.maxHp} / +${player.regen.toFixed(1)}/s</b></div>
          <div class="pr-item"><span>🧲 聚灵 (吸/修)</span><b>${(player.pickupRange / 20).toFixed(1)}米 / ${Math.round(player.xpMult * 100)}%</b></div>
          <div class="pr-item"><span>🛡️ 护道 (减伤)</span><b>${Math.round((player.rootDr || 0) * 100)}% (${player.roots.hudao || 0}次)</b></div>
        </div>
      `;
      pauseBonds.appendChild(rootRow);
    }
    renderDmgStats(pauseDmgStats);
    if (btnPauseFinishEndless) btnPauseFinishEndless.style.display = (player && player.endlessMode) ? '' : 'none';
    pauseOverlay.classList.remove('hidden'); btnPause.textContent = '▶ 继续';
  }
  else if (state === 'paused') { state = 'playing'; lastTs = null; pointerDrag.active = false; pauseOverlay.classList.add('hidden'); btnPause.textContent = '⏸ 暂停'; }
}

function buildEndlessTribTier() {
  const eIdx = ((player && player.endlessTribCount) || 0) + 1;
  const modes = ['ascension', 'clones', 'shrink', 'gauntlet', 'pillars'];
  const modeNames = {
    ascension: '天道神罚',
    clones: '万相心魔',
    shrink: '寂灭缩圈',
    gauntlet: '仙域百妖',
    pillars: '四象雷狱'
  };
  const m = modes[(eIdx - 1) % modes.length];
  const nextHeaven = 1 + Math.floor(Math.max(0, ((player && player.lv) || 49) - 49) / 2) + 1;
  return {
    name: getDetailedRealmName(),
    triggerLv: (player && player.nextEndlessTribLv) || 57,
    mode: m,
    isEndlessTrib: true,
    tribName: `无尽神罚劫·第${eIdx}重（${modeNames[m]}）`,
    nextRealm: `奶蛙仙尊 · ${nextHeaven}重天`,
    bossTitle: `无尽天道化身·${eIdx}重`
  };
}

function maybeQueueEndlessTrib() {
  if (!player || !player.endlessMode || scene !== 'world' || tribReadyTier) return;
  if ((player.lv || 1) >= (player.nextEndlessTribLv || 57)) {
    tribReadyTier = buildEndlessTribTier();
    btnTriggerTrib.textContent = `⚡ ${getDetailedRealmName()} · 点击或按 [T] 引动【${tribReadyTier.tribName}】`;
    btnTriggerTrib.classList.add('show');
    showToast(`⚡ 已达无尽劫点！随时点击上方按钮或按 [T] 引动【${tribReadyTier.tribName}】！`, 3.2);
  }
}

function openAscensionChoice() {
  if (!player || !ascensionOverlay) {
    openLevelUp('trib');
    return;
  }
  state = 'ascension_choice';
  ascensionOpenedAt = performance.now();
  SFX.evolve();
  const d = getDiff();
  const curRealm = player.detailedRealm || '奶蛙仙尊';
  const elDiff = document.getElementById('ascDiff');
  const elRealm = document.getElementById('ascRealm');
  const elTime = document.getElementById('ascTime');
  const elKills = document.getElementById('ascKills');
  const elTrib = document.getElementById('ascTrib');
  if (elDiff) elDiff.textContent = d.name;
  if (elRealm) elRealm.textContent = curRealm;
  if (elTime) elTime.textContent = formatTime(elapsed);
  if (elKills) elKills.textContent = kills;
  if (elTrib) elTrib.textContent = `${tribulationsPassed} 次`;
  renderDmgStats(ascensionDmgStats);
  // 六劫尽破那一刻即锁定【飞升竞速榜】成绩，即使后续进入无尽模式也不会丢失竞速名次！
  if (!player.ascendLbSubmitted) {
    player.ascendLbSubmitted = true;
    const ascPayload = buildLeaderboardPayload('ascend', true);
    lastSubmittedLbPayload = ascPayload;
    GameStorage.submitLeaderboardRun(ascPayload).catch(() => {});
  }
  ascensionOverlay.classList.remove('hidden');
}

function chooseAscensionEnd() {
  if (state !== 'ascension_choice' || !player) return;
  if (performance.now() - ascensionOpenedAt < 260) return;
  if (ascensionOverlay) ascensionOverlay.classList.add('hidden');
  triggerGameOver('渡尽六重天劫，白日飞升证道【奶蛙仙尊】！', true);
}

function chooseAscensionEndless() {
  if (state !== 'ascension_choice' || !player) return;
  if (performance.now() - ascensionOpenedAt < 260) return;
  if (ascensionOverlay) ascensionOverlay.classList.add('hidden');
  player.endlessMode = true;
  player.endlessStartElapsed = elapsed;
  player.nextEndlessTribLv = Math.max(57, (player.lv || 49) + 8);
  player.rerolls = Math.min(5, (player.rerolls || 0) + 2);
  sceneBadge.textContent = '♾️ 无尽仙域';
  sceneBadge.classList.remove('tribulation');
  sceneBadge.classList.add('endless');
  if (btnFinishEndless) btnFinishEndless.style.display = '';
  player.detailedRealm = getDetailedRealmName();
  updateHUD();
  showToast('♾️ 踏入【无尽仙域】！可无限冲击仙尊多重天，随时可点顶栏【🏆 飞升结算】！', 3.4);
  pendingPostCardRefine = { flawless: lastTribFlawless, tribNum: tribulationsPassed };
  openLevelUp('trib');
}

function finishEndlessVictory() {
  if (!player || !player.endlessMode || state === 'gameover' || state === 'start') return;
  pendingPostCardRefine = null;
  tribRefineState = null;
  if (pauseOverlay) pauseOverlay.classList.add('hidden');
  if (levelOverlay) levelOverlay.classList.add('hidden');
  if (tribRefineOverlay) tribRefineOverlay.classList.add('hidden');
  if (leaderboardOverlay) leaderboardOverlay.classList.add('hidden');
  if (tribIntroOverlay) tribIntroOverlay.classList.add('hidden');
  if (subSectOverlay) subSectOverlay.classList.add('hidden');
  if (ascensionOverlay) ascensionOverlay.classList.add('hidden');
  if (tribFlawlessPill) tribFlawlessPill.classList.add('hidden');
  if (btnTriggerTrib) btnTriggerTrib.classList.remove('show');
  if (btnPause) btnPause.textContent = '⏸ 暂停';
  if (scene === 'tribulation') {
    scene = 'world';
    bossBarWrap.classList.remove('active', 'trib-boss');
    bossShieldRow.classList.remove('active');
    sceneBadge.textContent = '♾️ 无尽仙域';
    sceneBadge.classList.remove('tribulation');
    sceneBadge.classList.add('endless');
  }
  triggerGameOver(`无尽仙域征战至【${getDetailedRealmName()}】，仙尊功德圆满主动归位！`, true);
}

if (btnAscendEnd) btnAscendEnd.addEventListener('click', chooseAscensionEnd);
if (btnAscendEndless) btnAscendEndless.addEventListener('click', chooseAscensionEndless);
if (btnFinishEndless) btnFinishEndless.addEventListener('click', finishEndlessVictory);
if (btnPauseFinishEndless) btnPauseFinishEndless.addEventListener('click', finishEndlessVictory);

function returnToHome() {
  resetPointerDrag();
  state = 'start';
  scene = 'world';
  syncShellStateClass(true);
  previewTime = 0;
  pendingPostCardRefine = null;
  tribRefineState = null;
  currentLevelUpChoices = [];
  resetHeavenlyWrath();

  player = null;
  enemies = []; projectiles = []; enemyBullets = []; gems = []; pickups = [];
  fireZones = []; playerVenomZones = []; poisonPools = []; telegraphs = []; enemyLasers = [];
  thunderFields = []; echoQueue = []; realmVfxList = []; dashDecoys = [];
  heavySwords = []; thunderOrbs = []; fireLotuses = []; fireRings = []; zoneCasts = []; soulGus = []; turrets = []; bombPuppets = [];
  lightnings = []; chainArcs = []; shockwaves = []; particles = []; floatTexts = []; afterimages = []; puppets = [];

  if (btnPause) { btnPause.style.display = 'none'; btnPause.textContent = '⏸ 暂停'; }
  if (btnRestart) btnRestart.style.display = 'none';
  if (btnFinishEndless) btnFinishEndless.style.display = 'none';
  if (btnPauseFinishEndless) btnPauseFinishEndless.style.display = 'none';
  if (btnTriggerTrib) btnTriggerTrib.classList.remove('show');
  if (statsHudPanel) statsHudPanel.classList.add('hidden');
  if (lolSkillDock) lolSkillDock.classList.add('hidden');
  if (bossBarWrap) bossBarWrap.classList.remove('active', 'trib-boss');
  if (bossShieldRow) bossShieldRow.classList.remove('active');
  if (tribFlawlessPill) tribFlawlessPill.classList.add('hidden');
  if (realmBreakBanner) realmBreakBanner.classList.remove('show', 'minor', 'major');
  if (realmEdgeGlow) realmEdgeGlow.classList.remove('active');
  if (bannerToast) bannerToast.classList.remove('show');

  if (sceneBadge) {
    sceneBadge.textContent = '无限灵域';
    sceneBadge.classList.remove('tribulation', 'endless');
  }
  if (timeText) timeText.textContent = '00:00';
  if (killText) killText.textContent = '0';
  if (lvText) lvText.textContent = 'Lv.1';
  if (tribText) tribText.textContent = '0次';
  if (bondBar) bondBar.innerHTML = '';
  if (rootBar) rootBar.innerHTML = '';
  sigStatusPillEl = null;

  if (overOverlay) overOverlay.classList.add('hidden');
  if (overModalBox) overModalBox.classList.remove('victory-modal');
  if (pauseOverlay) pauseOverlay.classList.add('hidden');
  if (levelOverlay) levelOverlay.classList.add('hidden');
  if (tribRefineOverlay) tribRefineOverlay.classList.add('hidden');
  if (ascensionOverlay) ascensionOverlay.classList.add('hidden');
  if (tribIntroOverlay) tribIntroOverlay.classList.add('hidden');
  if (subSectOverlay) subSectOverlay.classList.add('hidden');
  if (leaderboardOverlay) leaderboardOverlay.classList.add('hidden');

  syncDaoNameInputs();
  updatePickersUI();
  if (startOverlay) startOverlay.classList.remove('hidden');
}

btnSound.addEventListener('click', () => { soundOn = !soundOn; btnSound.textContent = soundOn ? '🔊 音效开' : '🔇 音效关'; });
btnPause.addEventListener('click', togglePause);
btnRestart.addEventListener('click', initGame);
btnStartGame.addEventListener('click', initGame);
btnResume.addEventListener('click', togglePause);
btnRetry.addEventListener('click', returnToHome);
if (btnDash) {
  btnDash.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    e.preventDefault();
    btnDash.classList.add('pressed');
    if (state === 'playing') {
      if (navigator.vibrate) { try { navigator.vibrate(12); } catch (_) {} }
      triggerDash();
    }
  });
  const endDashPtr = (e) => { e.stopPropagation(); btnDash.classList.remove('pressed'); };
  btnDash.addEventListener('pointerup', endDashPtr);
  btnDash.addEventListener('pointercancel', endDashPtr);
  btnDash.addEventListener('contextmenu', (e) => e.preventDefault());
}
if (btnTriggerTrib) {
  btnTriggerTrib.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (state === 'playing' && scene === 'world' && tribReadyTier) {
      if (navigator.vibrate) { try { navigator.vibrate(16); } catch (_) {} }
      prepareTribulation(tribReadyTier);
    }
  });
  btnTriggerTrib.addEventListener('pointerup', (e) => e.stopPropagation());
  btnTriggerTrib.addEventListener('pointercancel', (e) => e.stopPropagation());
}

function prepareTribulation(tier, forcedReason = '') {
  resetPointerDrag();
  pendingTribTier = tier;
  tribReadyTier = null;
  btnTriggerTrib.classList.remove('show');
  resetHeavenlyWrath();
  state = 'trib_intro';
  SFX.tribStart();
  player.hp = player.maxHp;
  player.slowTimer = 0;
  player.invuln = 0.6;
  updateHUD();

  const modeDescMap = {
    capture5:  '【筑基雷坛 · 半径22米】祭坛浮现 <b>5 座五行阵眼</b>，需在天雷与<b>十字雷脉扫掠</b>下踩满全部阵眼（短暂躲雷保留进度，耗时越久威压越强）！',
    pillars:   '【金丹雷坛 · 半径27米】开阔雷坛四角矗立 <b>4 座镇魔雷柱</b> 赋予<b>赤焰魔猿</b> 90% 金身减伤（锁血65%）；小心魔猿<b>裂地跳劈、三连喷火与狂暴连冲</b>！',
    clones:    '【元婴雷坛 · 半径31.5米】<b>九幽冥凰</b>携 2 具镜像降临（认准脚下紫金真纹），施展<b>旋风羽阵、折返凰羽与闪现阴阳冥环</b>，半血真身换位重组！',
    shrink:    '【化神雷坛 · 半径36米缩圈】天威雷界持续收束，<b>万劫雷龙</b>驾驭<b>十字/米字裁决雷光、追猎雷链与游走磁暴核</b>，半血展开天劫护盾！',
    gauntlet:  '【渡劫雷坛 · 半径41米】宏大战场连战 <b>2 波百妖精英合围</b> 后直面<b>混元魔祖</b>（<b>阴阳双相灭世环、天坠八方魔戟、四旋魔星海</b>）！',
    ascension: '【飞升仙台 · 半径46米】终局巨型仙台：<b>四象神罚柱 + 天威收束 + 太初神罚化身</b>（<b>十字转X轮回神光、内外双劫环、缺口万雷阵</b>），斩灭天道白日飞升！'
  };

  tribIntroTitle.textContent = forcedReason ? `⚡ 天道拘拿 · ${tier.tribName} ⚡` : `⚡ ${tier.tribName} ⚡`;
  tribIntroDesc.innerHTML = `
    ${forcedReason ? `<div style="color:#fda4af;font-weight:800;margin-bottom:4px;">⚠️ ${forcedReason}，天道法则已强行开启雷池！</div>` : ''}
    修为已达<b>${tier.name}</b>巅峰，即将冲击<b>【${tier.nextRealm}】</b>！<br/>
    • <span style="color:#4ade80;font-weight:700;">渡劫前气血已完全刷新至 ${player.maxHp} / ${player.maxHp}！</span><br/>
    • ${modeDescMap[tier.mode] || ''}<br/>
    • 渡劫成功后<b>再次刷新满血</b>，先择 <b>1 项天赐宗门仙缘</b>，再入<b>【天地灵气淬体】</b>（<span style="color:#fef08a;font-weight:800;">✨无伤通关享浩瀚圆满灵气</span>，护盾承伤不破无伤；元婴劫开启辅修道孔）！
  `;
  tribIntroOverlay.classList.remove('hidden');
}

// 按六重天劫对应玩家实机秒伤与减伤精确标定的心魔、雷柱血量与基础伤害表 (tNum = 1..6，7+ 进入无尽神罚递增)
const TRIB_BOSS_HP_TABLE = [0, 2200, 7200, 33000, 59000, 94000, 145000];
const TRIB_PILLAR_HP_TABLE = [0, 600, 1450, 3400, 6300, 9800, 15200];
const TRIB_BOSS_DMG_TABLE = [0, 30, 48, 70, 98, 134, 174];

function getTribBossBaseDmg(tNum) {
  if (tNum <= 6) return TRIB_BOSS_DMG_TABLE[Math.max(1, tNum)];
  return Math.round(174 * Math.pow(1.16, Math.min(8, tNum - 6)) * (1 + Math.max(0, tNum - 14) * 0.14));
}

function getTribBuildScale() {
  const evolvedCnt = Object.keys(player.evolved || {}).length;
  return 0.85 + Math.max(0, getTotalSkillLevels() - 5) * 0.020 + evolvedCnt * 0.11 + (player.dualSynergy ? 0.11 : 0);
}

function getTribInitialRadius(tNum, mode) {
  if (tNum >= 7) return Math.min(1040, 920 + (tNum - 6) * 30);
  if (mode === 'capture5') return 440;
  if (mode === 'pillars')  return 540;
  if (mode === 'clones')   return 630;
  if (mode === 'shrink')   return 720;
  if (mode === 'gauntlet') return 820;
  if (mode === 'ascension') return 920;
  return Math.min(920, 440 + Math.max(0, tNum - 1) * 95);
}

function resolveTribBossArchetype(tier, tNum) {
  const m = tier ? tier.mode : '';
  if (tNum === 2) return 'ape';
  if (tNum === 3) return 'phoenix';
  if (tNum === 4) return 'dragon';
  if (tNum === 5) return 'ancestor';
  if (tNum === 6) return 'heaven';
  if (m === 'clones') return 'phoenix';
  if (m === 'shrink') return 'dragon';
  if (m === 'gauntlet') return 'ancestor';
  return 'heaven';
}

function spawnTribBossEntity(tier, tNum, opts = {}) {
  const d = getDiff();
  const buildScale = getTribBuildScale();
  const baseStageHp = tNum <= 6
    ? TRIB_BOSS_HP_TABLE[Math.max(1, tNum)]
    : Math.round(TRIB_BOSS_HP_TABLE[6] * Math.pow(1.36, Math.min(6, tNum - 6)) * (1 + Math.max(0, tNum - 12) * 0.35));
  const bossHp = Math.round(baseStageHp * d.tribMult * buildScale * (opts.hpScale || 1));
  const arch = resolveTribBossArchetype(tier, tNum);
  const archColors = { ape: '#f97316', phoenix: '#c026d3', dragon: '#a855f7', ancestor: '#e11d48', heaven: '#facc15' };
  const defaultY = -Math.min(240, Math.round(tribArenaRadius * 0.46));
  const boss = {
    x: opts.x ?? 0, y: opts.y ?? defaultY, kind: 'trib_boss', name: opts.name || tier.bossTitle,
    isBoss: true, isTribBoss: true, isClone: !!opts.isClone,
    tribNum: tNum, archetype: arch,
    radius: opts.isClone ? 32 : 40, hp: bossHp, maxHp: bossHp,
    shield: 0, maxShield: 0, shieldTimer: 0, shieldTriggered: false,
    cloneSplitDone: false, phaseInvuln: 0, vulnTimer: 0,
    speed: (106 + Math.min(8, tNum) * 8) * (opts.isClone ? 1.06 : 1),
    dmg: Math.round(getTribBossBaseDmg(tNum) * d.tribMult * (opts.isClone ? 0.68 : 1)),
    xpVal: 0, color: opts.isClone ? '#818cf8' : (archColors[arch] || '#c026d3'),
    hitFlash: 0, stun: 0, burnStacks: 0, poisonTimer: 0, poisonDps: 0, poisonTick: 0.4,
    shootCd: opts.isClone ? 2.1 : 1.45, patternIdx: opts.isClone ? 1 : 0,
    skillIdx: 0, burstQueue: [],
    channelKind: '', channelTimer: 0, channelTick: 0, channelAng: 0,
    leapTimer: 0, leapDur: 0, leapStartX: 0, leapStartY: 0, leapTargetX: 0, leapTargetY: 0,
    chargeTimer: opts.isClone ? 5.2 : Math.max(3.4, 4.8 - Math.max(0, tNum - 2) * 0.22), chargeTelegraph: 0, charging: 0,
    chainCharges: 0, chargeTrailTick: 0,
    chargeDirX: 0, chargeDirY: 0, orbitHitCd: 0, facing: 1, animPhase: Math.random() * 6.28, dead: false
  };
  enemies.push(boss);
  return boss;
}

function isImmobileEnemy(e) {
  return !!(e && (e.immobile || e.isPillar));
}
function isKnockbackImmuneEnemy(e) {
  return !!(e && (e.immobile || e.isPillar || e.knockbackImmune || e.isBoss || e.kind === 'golem' || e.kind === 'elite'));
}
function lockImmobileAnchor(e) {
  if (!e || !isImmobileEnemy(e)) return;
  if (typeof e.anchorX === 'number') e.x = e.anchorX;
  if (typeof e.anchorY === 'number') e.y = e.anchorY;
}

function spawnTribPillars(tNum) {
  const d = getDiff();
  const buildScale = getTribBuildScale();
  const baseStagePillar = tNum <= 6
    ? TRIB_PILLAR_HP_TABLE[Math.max(1, tNum)]
    : Math.round(TRIB_PILLAR_HP_TABLE[6] * Math.pow(1.32, Math.min(6, tNum - 6)) * (1 + Math.max(0, tNum - 12) * 0.30));
  const pHp = Math.round(baseStagePillar * d.tribMult * buildScale);
  // 随扩大后的雷坛等比外扩雷柱间距，保证柱间与柱外两侧均有充裕走位通道
  const pxOff = Math.round(tribArenaRadius * 0.56);
  const pyOff = Math.round(tribArenaRadius * 0.44);
  const coords = [[-pxOff, -pyOff], [pxOff, -pyOff], [-pxOff, pyOff], [pxOff, pyOff]];
  coords.forEach(([px, py], idx) => {
    enemies.push({
      x: px, y: py, anchorX: px, anchorY: py, kind: 'pillar', name: `镇魔雷柱${idx + 1}`,
      isBoss: false, isTribBoss: false, isPillar: true, immobile: true, knockbackImmune: true,
      radius: 26, hp: pHp, maxHp: pHp, shield: 0, maxShield: 0, shieldTimer: 0, vulnTimer: 0,
      speed: 0, dmg: Math.round(getTribBossBaseDmg(tNum) * 0.75 * d.tribMult), xpVal: 0, color: '#facc15',
      hitFlash: 0, stun: 0, burnStacks: 0, poisonTimer: 0, poisonDps: 0, poisonTick: 0.4,
      shootCd: Math.max(2.0, 2.8 - Math.max(0, tNum - 2) * 0.18) + idx * 0.45, shotIdx: idx, orbitHitCd: 0, facing: 1, animPhase: idx, dead: false
    });
  });
}

function spawnGauntletWave(stage) {
  const elites = stage === 1 ? 2 : 3;
  const mobs = stage === 1 ? ['lancer', 'lancer', 'bomber', 'bomber', 'imp', 'imp', 'frost', 'frost'] : ['lancer', 'lancer', 'bomber', 'bomber', 'frost', 'frost', 'imp', 'imp', 'golem', 'golem'];
  const eliteR = Math.round(tribArenaRadius * 0.56);
  const mobR = Math.round(tribArenaRadius * 0.68);
  for (let i = 0; i < elites; i++) {
    const a = (i / elites) * Math.PI * 2 + 0.4;
    enemies.push(makeEnemy('elite', Math.cos(a) * eliteR, Math.sin(a) * eliteR, 1.15));
  }
  mobs.forEach((k, idx) => {
    const a = (idx / mobs.length) * Math.PI * 2;
    enemies.push(makeEnemy(k, Math.cos(a) * mobR, Math.sin(a) * mobR, 1.1));
  });
  showToast(`⚠️ 百妖噬心 · 第 ${stage}/2 波精英妖潮来袭！`, 2.4);
}

btnEnterTrib.addEventListener('click', () => {
  if (!pendingTribTier) return;
  const tier = pendingTribTier;
  tribIntroOverlay.classList.add('hidden');
  worldSnapshot = { px: player.x, py: player.y, enemies, gems, pickups };

  const tNum = tribulationsPassed + 1;
  scene = 'tribulation';
  tribMode = tier.mode;
  tribElapsed = 0;
  tribNodes = [];
  tribWaveStage = 0;
  tribArenaRadius = getTribInitialRadius(tNum, tribMode);
  tribFlawless = true;
  tribTracksFlawless = !(tier && tier.nextRealm === '元婴期' && !player.subSect && !player.subSectPrompted);
  updateTribFlawlessHud();
  sceneBadge.textContent = `渡劫 · ${tier.tribName}（半径${pxToMeter(tribArenaRadius, 0)}米）`;
  sceneBadge.classList.add('tribulation');
  player.x = 0; player.y = Math.min(245, Math.round(tribArenaRadius * 0.52));
  player.hp = player.maxHp;
  player.dashCd = 0; player.dashCharges = player.dashMaxCharges || 1; player.invuln = 1.2;

  enemies = []; projectiles = []; enemyBullets = []; gems = []; pickups = [];
  fireZones = []; playerVenomZones = []; poisonPools = []; telegraphs = []; enemyLasers = []; thunderFields = []; echoQueue = []; realmVfxList = []; dashDecoys = [];
  pendingBreakVfx = null; realmBreakBannerTimer = 0;
  if (realmBreakBanner) realmBreakBanner.classList.remove('show', 'minor', 'major');
  if (realmEdgeGlow) realmEdgeGlow.classList.remove('active');
  if (statsHudPanel) statsHudPanel.classList.remove('hidden'); lightnings = []; shockwaves = [];
  heavySwords = []; thunderOrbs = []; fireLotuses = []; fireRings = []; zoneCasts = []; soulGus = []; turrets = []; bombPuppets = [];
  puppets.forEach((pp, idx) => { pp.x = (idx - 1) * 35; pp.y = player.y - 35; });

  tribLightningTimer = 1.25; tribMinionTimer = 3.5; tribOutTick = 0;
  bossShieldRow.classList.remove('active');

  if (tribMode === 'capture5') {
    // 1st Tribulation (半径18米): 5 Wuxing Capture Nodes under escalating Lightning + Cross Thunder Pulses!
    const labels = ['金', '木', '水', '火', '土'];
    const cols = ['#facc15', '#4ade80', '#38bdf8', '#fb923c', '#c084fc'];
    const nodeOrbitR = Math.round(tribArenaRadius * 0.64);
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i / 5) * Math.PI * 2;
      tribNodes.push({
        x: Math.cos(a) * nodeOrbitR, y: Math.sin(a) * nodeOrbitR, r: 52,
        label: labels[i], color: cols[i], progress: 0, graceTimer: 0, strikeCd: 0, done: false
      });
    }
    tribNodes.crossPulseStage = 0;
    bossName.textContent = '【筑基天劫·五行雷阵】踩满 0 / 5 个阵眼（威压 1/5重）';
    bossBarWrap.classList.add('active', 'trib-boss');
    bossFill.style.width = '0%';
    bossHpNum.textContent = '0 / 5 阵眼';
    showToast('⚡ 五行雷阵开启（半径22米）！走位躲避天雷与十字雷脉，踩满 5 个阵眼！', 3.0);
  } else if (tribMode === 'pillars') {
    spawnTribPillars(tNum);
    const b = spawnTribBossEntity(tier, tNum, { x: 0, y: -Math.round(tribArenaRadius * 0.44) });
    bossName.textContent = `【金身护体 · 剩余4柱】${tier.bossTitle}`;
    bossBarWrap.classList.add('active', 'trib-boss');
    bossFill.style.width = '100%'; bossHpNum.textContent = `${b.hp} / ${b.maxHp}`;
    showToast('⚡ 金丹大雷坛开启（半径27米）！先破四角镇魔雷柱，小心赤焰魔猿跳劈与三连喷火！', 3.0);
  } else if (tribMode === 'clones') {
    const cloneR = Math.min(285, Math.round(tribArenaRadius * 0.45));
    const b = spawnTribBossEntity(tier, tNum, { x: 0, y: -cloneR });
    spawnTribBossEntity(tier, tNum, { x: -cloneR, y: -Math.round(cloneR * 0.32), isClone: true, hpScale: 0.40, name: '元婴镜像·左' });
    spawnTribBossEntity(tier, tNum, { x: cloneR, y: -Math.round(cloneR * 0.32), isClone: true, hpScale: 0.40, name: '元婴镜像·右' });
    bossName.textContent = `【真假心魔 · 认准紫金真纹】${tier.bossTitle}`;
    bossBarWrap.classList.add('active', 'trib-boss');
    bossFill.style.width = '100%'; bossHpNum.textContent = `${b.hp} / ${b.maxHp}`;
    showToast('⚡ 元婴雷坛（半径31.5米）！认准紫金真纹，留意冥凰螺旋羽阵与内圈安全冥环！', 3.0);
  } else if (tribMode === 'shrink') {
    const b = spawnTribBossEntity(tier, tNum);
    bossName.textContent = `【天威缩圈】${tier.bossTitle}`;
    bossBarWrap.classList.add('active', 'trib-boss');
    bossFill.style.width = '100%'; bossHpNum.textContent = `${b.hp} / ${b.maxHp}`;
    showToast('⚡ 化神雷坛（初始半径36米）开始收束！小心万劫雷龙十字裁决雷光！', 3.0);
  } else if (tribMode === 'gauntlet') {
    tribWaveStage = 1;
    spawnGauntletWave(1);
    bossName.textContent = '【百妖噬心 · 第 1/2 波精英合围】';
    bossBarWrap.classList.add('active', 'trib-boss');
    bossFill.style.width = '100%'; bossHpNum.textContent = '清空精英妖潮';
  } else {
    // ascension
    spawnTribPillars(tNum);
    const b = spawnTribBossEntity(tier, tNum);
    bossName.textContent = `【天道神罚 · 破柱缩圈终战】${tier.bossTitle}`;
    bossBarWrap.classList.add('active', 'trib-boss');
    bossFill.style.width = '100%'; bossHpNum.textContent = `${b.hp} / ${b.maxHp}`;
    showToast('⚡ 飞升仙台（半径46米）！破四象神柱、穿轮回神光，斩灭太初神罚！', 3.2);
  }

  if (btnPause) btnPause.style.display = '';
  if (btnRestart) btnRestart.style.display = '';
  state = 'playing'; lastTs = null; pointerDrag.active = false; screenShake = 12;
});

function completeTribulation() {
  const tier = pendingTribTier;
  const wasFlawless = !!tribFlawless;
  lastTribFlawless = wasFlawless;
  if (wasFlawless) player.flawlessTribs = (player.flawlessTribs || 0) + 1;
  tribTracksFlawless = false;
  tribulationsPassed++;
  player.realmIdx = Math.min(REALM_TIERS.length, player.realmIdx + 1);
  player.realm = tier ? tier.nextRealm : '太初仙尊';
  player.maxHp += 26;
  player.hp = player.maxHp;
  player.dmgMult += 0.10;
  player.slowTimer = 0;
  player.laughTimer = 2.4;

  scene = 'world';
  updateTribFlawlessHud();
  sceneBadge.textContent = player.endlessMode ? '♾️ 无尽仙域' : '无限灵域';
  sceneBadge.classList.remove('tribulation');
  sceneBadge.classList.toggle('endless', !!player.endlessMode);
  bossBarWrap.classList.remove('active', 'trib-boss');
  bossShieldRow.classList.remove('active');

  if (worldSnapshot) {
    player.x = worldSnapshot.px; player.y = worldSnapshot.py;
    enemies = worldSnapshot.enemies; gems = worldSnapshot.gems; pickups = worldSnapshot.pickups;
    worldSnapshot = null;
  }
  enemyBullets = []; telegraphs = []; enemyLasers = []; poisonPools = []; thunderFields = []; echoQueue = []; dashDecoys = [];
  heavySwords = []; thunderOrbs = []; fireLotuses = []; fireRings = []; zoneCasts = []; soulGus = []; turrets = []; bombPuppets = [];
  puppets.forEach((pp) => { pp.x = player.x + (Math.random() - 0.5) * 80; pp.y = player.y + (Math.random() - 0.5) * 80; });
  shockwaves.push({ x: player.x, y: player.y, r: 20, maxR: 320, life: 0.7, maxLife: 0.7, color: '#fde047' });
  for (const e of enemies) {
    const d = Math.hypot(e.x - player.x, e.y - player.y) || 1;
    if (d < 280 && !isKnockbackImmuneEnemy(e)) { e.x += ((e.x - player.x) / d) * 140; e.y += ((e.y - player.y) / d) * 140; }
  }
  const unlockedYuanying = !!(tier && tier.nextRealm === '元婴期' && !player.subSect && !player.subSectPrompted);
  const isFirstAscension = !player.ascended && ((tier && tier.mode === 'ascension' && !tier.isEndlessTrib) || player.realmIdx >= REALM_TIERS.length);
  if (player.endlessMode && tier && tier.isEndlessTrib) {
    player.endlessTribCount = (player.endlessTribCount || 0) + 1;
    player.nextEndlessTribLv = Math.max((player.nextEndlessTribLv || 57) + 8, (player.lv || 49) + 8);
    player.rerolls = Math.min(5, (player.rerolls || 0) + 1);
  }
  pendingTribTier = null;
  resetHeavenlyWrath();
  // 若压境溢出较多导致破劫后等级已达下一劫门槛，自动续挂下一劫提示
  const followTier = !player.endlessMode ? REALM_TIERS[player.realmIdx] : null;
  if (followTier && player.lv >= followTier.triggerLv) {
    tribReadyTier = followTier;
    btnTriggerTrib.textContent = `⚡ ${getDetailedRealmName()} · 点击或按 [T] 引动【${followTier.tribName}】`;
    btnTriggerTrib.classList.add('show');
    if (stageWrap) stageWrap.classList.add('trib-pending');
  }
  const majorRealmName = getDetailedRealmName();
  player.detailedRealm = majorRealmName;
  updateHUD();
  triggerRealmBreakthroughVfx(true, majorRealmName);
  pendingBreakVfx = { isMajor: true, realmName: majorRealmName };
  if (isFirstAscension) {
    player.ascended = true;
    openAscensionChoice();
    return;
  }
  if (unlockedYuanying) {
    openSubSectPicker(true);
  } else {
    pendingPostCardRefine = { flawless: wasFlawless, tribNum: tribulationsPassed };
    openLevelUp('trib');
  }
}

function spawnBurst(x, y, color, count = 8, speed = 120) {
  const maxP = perfQualityTier >= 2 ? 45 : (perfQualityTier === 1 ? 90 : 180);
  if (particles.length >= maxP) return;
  if (particles.length > maxP * 0.72) count = Math.min(count, 3);
  if (perfQualityTier >= 1) count = Math.max(2, Math.ceil(count * 0.6));
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2, sp = (0.35 + Math.random() * 0.75) * speed;
    particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 1.8 + Math.random() * 2.6, color, life: 0.22 + Math.random() * 0.22, maxLife: 0.45 });
  }
}
function addShockwave(sw) {
  const maxS = perfQualityTier >= 2 ? 10 : (perfQualityTier === 1 ? 16 : 26);
  if (shockwaves.length >= maxS) shockwaves.shift();
  shockwaves.push(sw);
}
function addFireZone(zone) {
  zone.age = zone.age ?? 0;
  zone.surge = zone.surge ?? 0;
  zone.tickPulse = zone.tickPulse ?? 0.7;
  // Merge into nearby fire zone to prevent overlapping brightness stacks, with visible re-ignition surge!
  for (const f of fireZones) {
    if (Math.hypot(f.x - zone.x, f.y - zone.y) < Math.max(f.r, zone.r) * 0.55) {
      if (zone.dmg >= f.dmg && zone.statKey) f.statKey = zone.statKey;
      f.life = Math.max(f.life, zone.life);
      f.maxLife = Math.max(f.maxLife, zone.maxLife);
      f.r = Math.max(f.r, zone.r);
      f.dmg = Math.max(f.dmg, zone.dmg);
      f.evolved = f.evolved || zone.evolved;
      f.surge = 1.0;
      f.tickPulse = 1.0;
      return;
    }
  }
  if (fireZones.length >= 10) {
    let oldest = 0;
    for (let i = 1; i < fireZones.length; i++) if (fireZones[i].life < fireZones[oldest].life) oldest = i;
    fireZones.splice(oldest, 1);
  }
  fireZones.push(zone);
}
function addVenomZone(zone) {
  zone.age = zone.age ?? 0;
  zone.surge = zone.surge ?? 0;
  zone.tickPulse = zone.tickPulse ?? 0.7;
  // Merge into nearby venom zone to prevent overlapping glare, with visible corrosive splash surge!
  for (const v of playerVenomZones) {
    if (Math.hypot(v.x - zone.x, v.y - zone.y) < Math.max(v.r, zone.r) * 0.55) {
      if (zone.dps >= v.dps && zone.statKey) v.statKey = zone.statKey;
      v.life = Math.max(v.life, zone.life);
      v.maxLife = Math.max(v.maxLife, zone.maxLife);
      v.r = Math.max(v.r, zone.r);
      v.dps = Math.max(v.dps, zone.dps);
      v.evolved = v.evolved || zone.evolved;
      v.surge = 1.0;
      v.tickPulse = 1.0;
      return;
    }
  }
  if (playerVenomZones.length >= 9) {
    let oldest = 0;
    for (let i = 1; i < playerVenomZones.length; i++) if (playerVenomZones[i].life < playerVenomZones[oldest].life) oldest = i;
    playerVenomZones.splice(oldest, 1);
  }
  playerVenomZones.push(zone);
}
function addThunderField(field) {
  field.age = field.age ?? 0;
  for (const tf of thunderFields) {
    if (Math.hypot(tf.x - field.x, tf.y - field.y) < Math.max(tf.r, field.r) * 0.6) {
      tf.life = Math.max(tf.life, field.life);
      tf.maxLife = Math.max(tf.maxLife, field.maxLife);
      tf.dmg = Math.max(tf.dmg, field.dmg);
      return;
    }
  }
  if (thunderFields.length >= 6) thunderFields.shift();
  thunderFields.push(field);
}
function triggerThunderHeal() {
  if (!player || !hasSecret('sec_th_shield') || (player.secThHealCd || 0) > 0) return;
  player.secThHealCd = 3.0;
  const h = Math.max(2, Math.round(player.maxHp * 0.04));
  player.hp = Math.min(player.maxHp, player.hp + h);
  addFloatText(player.x, player.y - 42, `⚡淬体+${h}`, '#c084fc', 12);
}
function triggerRealmBreakthroughVfx(isMajor, realmName) {
  if (!player) return;
  player.detailedRealm = realmName;
  if (bannerToast) { bannerToast.classList.remove('show'); toastTimer = 0; }
  const dur = isMajor ? 2.1 : 1.45;
  realmVfxList.push({ isMajor: !!isMajor, life: dur, maxLife: dur });
  // 上升金/青色灵光粒子（通透不遮挡视野）
  const pCnt = isMajor ? 26 : 14;
  for (let i = 0; i < pCnt; i++) {
    const a = Math.random() * Math.PI * 2;
    const dist = Math.random() * (isMajor ? 48 : 34);
    particles.push({
      x: player.x + Math.cos(a) * dist,
      y: player.y + Math.sin(a) * dist * 0.6 + 8,
      vx: (Math.random() - 0.5) * (isMajor ? 32 : 24),
      vy: -(isMajor ? 95 + Math.random() * 85 : 68 + Math.random() * 62),
      r: isMajor ? (2.2 + Math.random() * 2.2) : (1.8 + Math.random() * 1.6),
      color: i % 2 === 0 ? '#fde047' : (isMajor ? '#f0abfc' : '#5eead4'),
      life: isMajor ? (0.85 + Math.random() * 0.55) : (0.65 + Math.random() * 0.40),
      maxLife: isMajor ? 1.4 : 1.05
    });
  }
  // 零强制重排 (0 Forced Reflow): 使用 rAF 异步切类替代 void el.offsetWidth
  if (realmStageBanner) {
    realmStageBanner.classList.remove('break-pulse');
    requestAnimationFrame(() => { if (realmStageBanner) realmStageBanner.classList.add('break-pulse'); });
  }
  if (isMajor && realmEdgeGlow) {
    realmEdgeGlow.classList.remove('active');
    requestAnimationFrame(() => { if (realmEdgeGlow) realmEdgeGlow.classList.add('active'); });
  }
  if (realmBreakBanner && rbbTitle && rbbSub) {
    realmBreakBanner.classList.remove('minor', 'major', 'show');
    rbbTitle.textContent = isMajor ? `⚡ 渡劫功成 · 步入${realmName}` : `✨ 突破 · ${realmName}`;
    rbbSub.textContent = isMajor ? '大道初成 · 气血充盈 · 灵威大涨' : '';
    requestAnimationFrame(() => { if (realmBreakBanner) realmBreakBanner.classList.add(isMajor ? 'major' : 'minor', 'show'); });
    realmBreakBannerTimer = isMajor ? 2.1 : 1.5;
  }
  addFloatText(player.x, player.y - 50, isMajor ? `⚡ 晋升 · ${realmName}` : `✨ 突破 · ${realmName}`, isMajor ? '#fef08a' : '#6ee7b7', isMajor ? 18 : 15);
}
function flushPendingBreakVfx() {
  if (!pendingBreakVfx) return;
  const { isMajor, realmName } = pendingBreakVfx;
  pendingBreakVfx = null;
  triggerRealmBreakthroughVfx(isMajor, realmName);
}
function addFloatText(x, y, text, color = '#fff', size = 13) {
  const maxFt = perfQualityTier >= 2 ? 18 : (perfQualityTier === 1 ? 30 : 55);
  // 移动端 / 高负载自动合并相邻小额跳字（同色纯数字 0.22s 内累加）
  if (perfQualityTier >= 1 && size <= 13) {
    const numVal = Number(text);
    if (Number.isFinite(numVal) && numVal > 0) {
      for (let i = floatTexts.length - 1; i >= 0; i--) {
        const f = floatTexts[i];
        if (f._numVal && f.color === color && f.life > f.maxLife - 0.22) {
          const dx = f.x - x, dy = f.y - y;
          if (dx * dx + dy * dy < 1024) {
            f._numVal += numVal;
            f.text = String(Math.round(f._numVal));
            f.life = f.maxLife;
            return;
          }
        }
      }
      if (floatTexts.length >= maxFt) swapPop(floatTexts, 0);
      floatTexts.push({ x, y, text, color, size, vy: -44, life: 0.62, maxLife: 0.62, _numVal: numVal });
      return;
    }
  }
  if (floatTexts.length >= maxFt) swapPop(floatTexts, 0);
  floatTexts.push({ x, y, text, color, size, vy: -44, life: 0.65, maxLife: 0.65 });
}

function hurtPlayer(amount, cause = '', isTribLightning = false) {
  if (player.invuln > 0) return;
  const d = getDiff();
  // Apply damage reduction from 护道根骨 (max 30%), 雷法 10层, 圣体本命血怒, 浴火金身, 铜皮铁骨, 玄铁护主 (total capped at 52%)
  let red = Math.min(0.30, player.rootDr || 0);
  if (isTribLightning && getBondTier('thunder') >= 3) red = Math.min(0.52, red + 0.30);
  if (player.sect === 'body') {
    const missingStacks = Math.min(5, Math.floor((1 - player.hp / Math.max(1, player.maxHp)) * 10));
    red = Math.min(0.52, red + missingStacks * 0.04);
  }
  if (hasDual('body+fire') && player.inOwnFire) red = Math.min(0.52, red + 0.20);
  if (hasSecret('sec_bd_armor')) red = Math.min(0.52, red + Math.min(0.12, (player.maxHp / 100) * 0.025));
  if (hasSecret('sec_su_guard') && puppets.length > 0) red = Math.min(0.52, red + Math.min(0.12, puppets.length * 0.025));
  const finalDmg = Math.max(1, Math.round(amount * (1 - red)));

  const hudaoExtraInv = hasDivineRoot('hudao') ? 0.20 : 0;
  let remDmg = finalDmg;

  // 0. 长生·神品【长生灵盾】：优先吸收受击伤害（护盾全挡不破渡劫无伤），破盾震退近身怪并清弹！
  if ((player.divineShield || 0) > 0 && remDmg > 0) {
    const absDiv = Math.min(player.divineShield, remDmg);
    player.divineShield = Math.max(0, player.divineShield - absDiv);
    remDmg -= absDiv;
    player.invuln = Math.max(player.invuln, 0.35 + hudaoExtraInv);
    addFloatText(player.x, player.y - 34, `🪷灵盾-${absDiv}`, '#6ee7b7', 14);
    SFX.shieldBreak();
    if (player.divineShield <= 0) {
      const divR = Math.round(135 * getAreaScale());
      addShockwave({ x: player.x, y: player.y, r: 16, maxR: divR, life: 0.38, maxLife: 0.38, color: '#4ade80' });
      for (const eb of enemyBullets) { if (eb.life > 0 && Math.hypot(eb.x - player.x, eb.y - player.y) <= divR) eb.life = 0; }
      for (const e of enemies) {
        if (e.dead || isImmobileEnemy(e)) continue;
        const dx = e.x - player.x, dy = e.y - player.y, dist = Math.hypot(dx, dy) || 1;
        if (dist < divR + e.radius) {
          const push = e.isBoss ? 24 : 52;
          e.x += (dx / dist) * push; e.y += (dy / dist) * push;
        }
      }
      addFloatText(player.x, player.y - 50, '🪷 长生灵盾破盾清弹!', '#86efac', 13);
    }
    if (remDmg <= 0) { updateHUD(); return; }
  }

  // 金钟护体罡：优先吸收受击伤害，破盾反震周围并清空弹幕！
  if (player.bellShield > 0 && remDmg > 0) {
    const absorbed = Math.min(player.bellShield, remDmg);
    player.bellShield = Math.max(0, player.bellShield - absorbed);
    const rem = remDmg - absorbed;
    player.invuln = Math.max(player.invuln, 0.35 + hudaoExtraInv);
    addFloatText(player.x, player.y - 34, `🔔盾-${absorbed}`, '#fde047', 14);
    SFX.shieldBreak();
    // 流派分支【荆棘金钟】：持盾受击反弹周围 115px 震荡伤害
    if (hasBranch('golden_bell', 'bell_thorns')) {
      const thornDmg = Math.round(20 + player.maxHp * 0.10);
      const thR = Math.round(115 * getAreaScale());
      addShockwave({ x: player.x, y: player.y, r: 10, maxR: thR, life: 0.24, maxLife: 0.24, color: '#fde047', subtle: true });
      for (const e of enemies) {
        if (!e.dead && Math.hypot(e.x - player.x, e.y - player.y) < thR + e.radius) {
          damageEnemy(e, thornDmg, 0, 0, 0, 'body', 0, 'gf:golden_bell');
          if (state !== 'playing') return;
        }
      }
    }
    if (player.bellShield <= 0) {
      const bellLv = player.skills.golden_bell || 1;
      const isNova = hasBranch('golden_bell', 'bell_nova');
      const shR = Math.round((135 + bellLv * 16) * (isNova ? 1.55 : 1) * getAreaScale());
      const novaMult = hasSecret('sec_bd_bell') ? 1.25 : 1;
      addShockwave({ x: player.x, y: player.y, r: 16, maxR: shR, life: isNova ? 0.52 : 0.38, maxLife: isNova ? 0.52 : 0.38, color: '#facc15', style: isNova ? 'bell_drop' : 'bell_break' });
      for (const eb of enemyBullets) { if (eb.life > 0 && Math.hypot(eb.x - player.x, eb.y - player.y) <= shR) eb.life = 0; }
      for (const e of enemies) {
        if (e.dead) continue;
        const dx = e.x - player.x, dy = e.y - player.y, dist = Math.hypot(dx, dy) || 1;
        if (dist < shR + e.radius) {
          if (isNova && !e.isBoss && !isImmobileEnemy(e)) e.stun = Math.max(e.stun, 1.2);
          damageEnemy(e, Math.round((28 + bellLv * 12 + player.maxHp * 0.16) * novaMult), dx / dist, dy / dist, 42, 'body', 0, 'gf:golden_bell');
          if (state !== 'playing') return;
        }
      }
      addFloatText(player.x, player.y - 50, isNova ? '🔔 震天破钟清场!' : '🔔 金钟破盾反震!', '#fef08a', 14);
    }
    if (rem <= 0) { updateHUD(); return; }
    player.hp -= rem;
  } else {
    player.hp -= remDmg;
  }
  if (scene === 'tribulation' && tribFlawless) {
    tribFlawless = false;
    updateTribFlawlessHud();
  }
  player.lastHitBy = cause || (isTribLightning ? '九霄劫雷' : '妖兽攻击');
  player.hurtFlash = 0.24;
  // 剑修本命【剑意连斩】：受击剑意减半
  if (player.sect === 'sword' && player.sigState.swordIntent > 0) {
    player.sigState.swordIntent = Math.floor(player.sigState.swordIntent / 2);
  }
  player.invuln = (d.invulnTime || 0.85) + hudaoExtraInv;
  player.hurtAnim = 0.24;
  player.dashCd = Math.max(0, player.dashCd - 0.4);
  screenShake = Math.max(screenShake, 8); SFX.hurt();
  addFloatText(player.x, player.y - 34, `-${finalDmg}`, '#ff2e3b', 19);
  spawnBurst(player.x, player.y, '#ff2e3b', 12, 150);

  if (player.hp <= 0) { player.hp = 0; updateHUD(); triggerGameOver(cause); return; }

  // 圣体 10层羁绊：受击自动大笑反震！
  const bodyT3 = getBondTier('body') >= 3;
  const guardR = bodyT3 ? 165 : 110;
  shockwaves.push({ x: player.x, y: player.y, r: 16, maxR: guardR + 8, life: 0.32, maxLife: 0.32, color: bodyT3 ? '#fde047' : 'rgba(56, 189, 248, 0.85)' });
  if (bodyT3) { player.laughTimer = Math.max(player.laughTimer, 0.7); SFX.roar(); }

  // Mark bullets dead instead of splicing in-place (prevents outer loop crash!)
  for (const eb of enemyBullets) {
    if (eb.life > 0 && Math.hypot(eb.x - player.x, eb.y - player.y) <= guardR) eb.life = 0;
  }
  for (const e of enemies) {
    if (e.dead) continue;
    const dx = e.x - player.x, dy = e.y - player.y, dist = Math.hypot(dx, dy) || 1;
    if (dist < guardR + e.radius * 0.5) {
      if (!isImmobileEnemy(e)) {
        const push = e.isBoss ? 30 : 52;
        e.x += (dx / dist) * push; e.y += (dy / dist) * push;
      }
      lockImmobileAnchor(e);
      if (bodyT3) damageEnemy(e, 38 + player.maxHp * 0.25, 0, 0, 0, 'body', 0, 'pas:bond_body');
    }
  }
}

function calcDamage(base, sourceTag = '', targetEnemy = null) {
  let bonusMult = player.dmgMult;
  // 圣体 3层羁绊：最大气血转额外攻击
  if (getBondTier('body') >= 1) bonusMult += (player.maxHp / 100) * 0.12;
  // 圣体主孔本命【不灭血怒】：每失10%血+5%伤（最高+25%）
  if (player.sect === 'body') {
    const missingStacks = Math.min(5, Math.floor((1 - player.hp / Math.max(1, player.maxHp)) * 10));
    bonusMult += missingStacks * 0.05;
  }
  // 丹鼎宗主孔本命【随身炼丹炉】丹药增伤
  if (player.sigState) {
    if (player.sigState.pillDmgTimer > 0) bonusMult += 0.35;
    if (player.sigState.pillDemonTimer > 0) bonusMult += 0.30;
  }
  // Two-stage soft diminishing returns above 3.1x & 4.6x so main run & deep endless scaling stay crisp without evaporating Bosses
  if (bonusMult > 3.1) {
    const tier1 = Math.min(bonusMult - 3.1, 1.5) * 0.60;
    const tier2 = Math.max(0, bonusMult - 4.6) * 0.35;
    bonusMult = 3.1 + tier1 + tier2;
  }
  let critC = player.critChance + (getBondTier('sword') >= 1 ? 0.10 : 0);
  if ((sourceTag === 'sword' || sourceTag === 'orbit') && hasSecret('sec_sw_intent')) critC += 0.08;
  // 修复【淬毒剑锋】(poison+sword)：剑招攻击已中毒目标时暴击率额外 +20%（在暴击判定前生效！）
  if ((sourceTag === 'sword' || sourceTag === 'orbit') && hasDual('poison+sword') && targetEnemy && targetEnemy.poisonTimer > 0) {
    critC += 0.20;
  }
  if (sourceTag === 'thunder' && (getBondTier('thunder') >= 3 || player.nextThunderCrit)) critC = 1.0;
  const allowCrit = sourceTag !== 'poison' || getBondTier('poison') >= 3;
  const isCrit = allowCrit && Math.random() < Math.min(1, critC);
  // 护道·神品：对 4.5 米 (90px) 内近身敌人伤害 +22%
  const hudaoNearMult = (hasDivineRoot('hudao') && targetEnemy && Math.hypot(targetEnemy.x - player.x, targetEnemy.y - player.y) <= 90 + (targetEnemy.radius || 0))
    ? 1.22
    : 1;
  const val = Math.max(1, Math.round(base * bonusMult * hudaoNearMult * (isCrit ? 1.75 : 1) * (0.94 + Math.random() * 0.12)));
  return { val, isCrit };
}

const DMG_SKILL_COLORS = {
  sword: '#38bdf8',
  orbit: '#7dd3fc',
  greatsword: '#0ea5e9',
  thunder: '#c084fc',
  chain_bolt: '#a855f7',
  thunder_orb: '#e879f9',
  fire: '#fb923c',
  fire_lotus: '#f97316',
  fire_ring: '#f43f5e',
  roar: '#facc15',
  earth_stomp: '#f59e0b',
  golden_bell: '#fde047',
  venom: '#4ade80',
  poison_dart: '#34d399',
  soul_gu: '#10b981',
  puppet: '#60a5fa',
  crossbow_turret: '#3b82f6',
  bomb_puppet: '#818cf8'
};

const DMG_PASSIVE_META = {
  'pas:sig_sword':   { label: '🌟 剑意连斩', tag: '本命绝活', tagCls: 'sig', color: '#fde047' },
  'pas:sig_poison':  { label: '🐸 万蛊养毒王', tag: '本命绝活', tagCls: 'sig', color: '#34d399' },
  'pas:bond_sword':  { label: '⚔️ 剑宗羁绊', tag: '分裂/剑雨', tagCls: 'bond', color: '#7dd3fc' },
  'pas:bond_thunder':{ label: '⚡ 雷殿羁绊', tag: '电链/奔雷', tagCls: 'bond', color: '#d8b4fe' },
  'pas:bond_fire':   { label: '🔥 丹鼎羁绊', tag: '尸爆/业火', tagCls: 'bond', color: '#fdba74' },
  'pas:bond_body':   { label: '🐸 圣体羁绊', tag: '受击反震', tagCls: 'bond', color: '#fde047' },
  'pas:bond_poison': { label: '☠️ 五毒羁绊', tag: '传染/蚀血', tagCls: 'bond', color: '#86efac' },
  'pas:bond_summon': { label: '🤖 天机羁绊', tag: '溅射/灵波', tagCls: 'bond', color: '#93c5fd' },
  'pas:div_jifeng':  { label: '💨 疾风神品·幻影爆', tag: '神品根骨', tagCls: 'sig', color: '#5eead4' },
  'pas:div_juling':  { label: '🧲 聚灵神品·吞灵波', tag: '神品根骨', tagCls: 'sig', color: '#a5b4fc' }
};

function resolveDefaultStatKey(sourceTag) {
  switch (sourceTag) {
    case 'sword': return 'art:sword';
    case 'orbit': return 'gf:orbit';
    case 'intent_rain': return 'pas:sig_sword';
    case 'split_sword': return 'pas:bond_sword';
    case 'thunder': return 'art:thunder';
    case 'fire': return 'art:fire';
    case 'fire_boom': return 'pas:bond_fire';
    case 'body': return 'art:roar';
    case 'poison': return 'art:venom';
    case 'summon': return 'art:puppet';
    default: return 'art:sword';
  }
}

function applyEnemyPoison(e, dur, dps, statKey) {
  if (!e || e.dead) return;
  if ((e.poisonTimer || 0) <= 0 || dps >= (e.poisonDps || 0)) {
    e.poisonStatKey = statKey || e.poisonStatKey || 'art:venom';
  }
  e.poisonTimer = Math.max(e.poisonTimer || 0, dur);
  e.poisonDps = Math.max(e.poisonDps || 0, dps);
}

function recordDmgStat(statKey, val) {
  if (!player || val <= 0) return;
  if (!player.dmgStats) player.dmgStats = {};
  const key = statKey || 'art:sword';
  player.dmgStats[key] = (player.dmgStats[key] || 0) + Math.round(val);
}

function recordEffectiveDmg(effTotal, primaryKey, rawTotal, extraFlat = 0, flatStatKey = '', momentumShare = 0, bonusAttr = null) {
  if (!player || effTotal <= 0) return;
  let rem = Math.round(effTotal);
  if (rem <= 0) return;
  const denom = Math.max(1, rawTotal);
  if (momentumShare > 0 && rem > 0) {
    const momEff = Math.min(rem, Math.max(1, Math.round(effTotal * (momentumShare / denom))));
    recordDmgStat('pas:sec_uni_momentum', momEff);
    rem -= momEff;
  }
  if (extraFlat > 0 && flatStatKey && rem > 0) {
    const preMom = Math.max(1, rawTotal - momentumShare);
    const flatEff = Math.min(rem, Math.max(1, Math.round(rem * (extraFlat / preMom))));
    recordDmgStat(flatStatKey, flatEff);
    rem -= flatEff;
  }
  if (bonusAttr && bonusAttr.key && bonusAttr.share > 0 && rem > 0) {
    const share = Math.min(1, bonusAttr.share);
    const bonusEff = Math.min(rem, Math.max(1, Math.round(rem * share)));
    recordDmgStat(bonusAttr.key, bonusEff);
    rem -= bonusEff;
  }
  if (rem > 0) recordDmgStat(primaryKey, rem);
}

function resolveDmgMeta(key) {
  if (key.startsWith('art:')) {
    const id = key.slice(4);
    const sk = SKILLS[id];
    if (!sk) return { cat: 'artifact', label: id, tagHtml: '', color: '#facc15' };
    const ev = !!(player && player.evolved && player.evolved[id]);
    const lv = (player && player.skills && player.skills[id]) || 1;
    return {
      cat: 'artifact',
      label: ev ? `${sk.icon} ${sk.evolveName}` : `${sk.icon} ${sk.name}`,
      tagHtml: ev ? `<span class="dmg-tag gold">仙器超武</span>` : `<span class="dmg-tag">Lv.${lv}</span>`,
      color: ev ? '#facc15' : (DMG_SKILL_COLORS[id] || '#38bdf8')
    };
  }
  if (key.startsWith('gf:')) {
    const id = key.slice(3);
    const sk = SKILLS[id];
    if (!sk) return { cat: 'gongfa', label: id, tagHtml: '', color: '#38bdf8' };
    const brId = player && player.branches && player.branches[id];
    const br = brId ? ALL_BRANCH_MAP[brId] : null;
    const lv = (player && player.skills && player.skills[id]) || 1;
    return {
      cat: 'gongfa',
      label: `${sk.icon} ${sk.name}`,
      tagHtml: br ? `<span class="dmg-tag branch">${br.name}</span>` : `<span class="dmg-tag">Lv.${lv}</span>`,
      color: DMG_SKILL_COLORS[id] || '#38bdf8'
    };
  }
  if (DMG_PASSIVE_META[key]) {
    const m = DMG_PASSIVE_META[key];
    return {
      cat: 'passive',
      label: m.label,
      tagHtml: `<span class="dmg-tag ${m.tagCls}">${m.tag}</span>`,
      color: m.color
    };
  }
  if (key.startsWith('pas:dual_')) {
    const dk = key.slice(9);
    const syn = DUAL_SYNERGIES[dk];
    return {
      cat: 'passive',
      label: syn ? `${syn.icon} ${syn.name}` : `☯️ ${dk}`,
      tagHtml: `<span class="dmg-tag dual">双宗合道</span>`,
      color: '#f472b6'
    };
  }
  if (key.startsWith('pas:sec_')) {
    const sid = 'sec_' + key.slice(8);
    const sec = SECT_SECRETS[sid];
    return {
      cat: 'passive',
      label: sec ? `📜 ${sec.name}` : `📜 ${sid}`,
      tagHtml: `<span class="dmg-tag xinfa">心法联动</span>`,
      color: '#a78bfa'
    };
  }
  return { cat: 'passive', label: key, tagHtml: `<span class="dmg-tag bond">宗门被动</span>`, color: '#94a3b8' };
}

function renderDmgStats(container) {
  if (!container || !player) return;
  const stats = Object.assign({}, player.dmgStats || {});
  // 确保玩家当前已拥有的每一件【本命法宝】与已学的每一门【功法】均独立展示（即使刚学尚未打出伤害）
  for (const [id, lv] of Object.entries(player.skills || {})) {
    if (!lv || !SKILLS[id]) continue;
    const k = SKILLS[id].kind === '法宝' ? `art:${id}` : `gf:${id}`;
    if (stats[k] === undefined) stats[k] = 0;
  }

  const groups = { artifact: [], gongfa: [], passive: [] };
  let total = 0;
  for (const [k, rawV] of Object.entries(stats)) {
    const v = Math.max(0, Math.round(rawV || 0));
    const meta = resolveDmgMeta(k);
    if (meta.cat === 'passive' && v <= 0) continue;
    total += v;
    groups[meta.cat].push({ key: k, val: v, meta });
  }
  Object.values(groups).forEach((arr) => arr.sort((a, b) => b.val - a.val));

  const dps = elapsed > 1 ? Math.round(total / elapsed) : total;
  const fmt = (n) => n >= 10000 ? `${(n / 10000).toFixed(1)}万` : `${n}`;
  const pctStr = (v) => total > 0 ? `${((v / total) * 100).toFixed(1)}%` : '0.0%';

  if (total <= 0 && groups.artifact.length === 0 && groups.gongfa.length === 0) {
    container.innerHTML = `<div class="dmg-stats-head"><span>⚔️ 本局伤害构成</span><span class="sub">暂无输出记录</span></div>`;
    return;
  }

  const catDefs = [
    { id: 'artifact', title: '🗡️ 本命法宝', cls: 'cat-art', empty: '暂无本命法宝记录' },
    { id: 'gongfa',   title: '📖 功法', cls: 'cat-gf', empty: '暂未习得宗门功法' },
    { id: 'passive',  title: '☯️ 宗门被动', cls: 'cat-pas', empty: '暂无直伤被动触发（增益型被动已计入法宝/功法）' }
  ];

  let html = `<div class="dmg-stats-head"><span>⚔️ 本局伤害构成（有效实伤）</span><span class="sub">总伤 ${fmt(total)} · 均秒伤 ${fmt(dps)}/s</span></div>`;
  html += `<div class="dmg-groups-scroll">`;
  for (const cd of catDefs) {
    const list = groups[cd.id];
    const subTotal = list.reduce((s, it) => s + it.val, 0);
    html += `<div class="dmg-cat-block ${cd.cls}">`;
    html += `<div class="dmg-cat-head"><span class="dmg-cat-title">${cd.title}</span><span class="dmg-cat-sub">${fmt(subTotal)} · ${pctStr(subTotal)}</span></div>`;
    if (list.length === 0) {
      html += `<div class="dmg-cat-empty">${cd.empty}</div>`;
    } else {
      for (const it of list) {
        const pct = total > 0 ? (it.val / total) * 100 : 0;
        const barW = it.val > 0 ? Math.max(0.8, Math.min(100, pct)).toFixed(1) : '0';
        html += `
          <div class="dmg-row">
            <div class="dmg-row-top">
              <span class="dmg-name">${it.meta.label}${it.meta.tagHtml}</span>
              <span class="dmg-num">${fmt(it.val)} (${pct.toFixed(1)}%)</span>
            </div>
            <div class="dmg-bar-track"><div class="dmg-bar-fill" style="width:${barW}%;background:${it.meta.color};"></div></div>
          </div>
        `;
      }
    }
    html += `</div>`;
  }
  html += `</div>`;
  container.innerHTML = html;
}

function damageEnemy(e, baseDmg, knockX = 0, knockY = 0, knockForce = 0, sourceTag = '', flatBonus = 0, statKey = '', flatStatKey = '', bonusAttr = null) {
  if (!e || e.dead) return;
  if (e.phaseInvuln > 0) return;
  const primaryStatKey = statKey || resolveDefaultStatKey(sourceTag);
  let { val, isCrit } = calcDamage(baseDmg, sourceTag, e);
  const extraFlat = flatBonus > 0 ? Math.round(flatBonus) : 0;
  if (extraFlat > 0) val += extraFlat;
  // 毒修 3层羁绊：中毒易伤 +15%
  if (e.poisonTimer > 0 && getBondTier('poison') >= 1) val = Math.round(val * 1.15);
  // 宗门秘传定向机制增幅（克制加成，非全局叠乘）
  if (e.armorBreakTimer > 0) val = Math.round(val * 1.12);
  if (sourceTag === 'thunder' && e.stun > 0 && hasSecret('sec_th_stun')) val = Math.round(val * 1.18);
  if ((sourceTag === 'fire' || sourceTag === 'fire_boom') && !e.isBoss && hasSecret('sec_fi_burn')) val = Math.round(val * 1.10);
  if ((sourceTag === 'fire' || sourceTag === 'fire_boom') && player.sect !== 'fire' && hasSecret('sec_fi_pill')) val = Math.round(val * 1.14);
  if (sourceTag === 'poison' && player.sect !== 'poison' && hasSecret('sec_po_toad')) val = Math.round(val * 1.14);
  if (sourceTag === 'poison' && e.poisonVulnTimer > 0) val = Math.round(val * 1.10);
  // 金丹/飞升破柱机制：雷柱存活时心魔 90% 金身减伤！（直接读增量计数，0 filter/some 扫描）
  let pillarsAlive = false;
  if (e.isTribBoss && !e.isClone && (tribMode === 'pillars' || tribMode === 'ascension')) {
    pillarsAlive = alivePillarCount > 0;
    if (pillarsAlive) val = Math.max(1, Math.round(val * 0.10));
  }
  // Boss 破盾虚弱易伤 +40%
  if (e.vulnTimer > 0) val = Math.round(val * 1.40);
  // 高阶天劫心魔单次伤害上限 (4.5% maxHp)，杜绝暴击超武几发秒杀跳过机制
  if (e.isTribBoss && !e.isClone) {
    val = Math.min(val, Math.max(120, Math.round(e.maxHp * 0.045)));
  }

  // 通用联动心法【斩妖蓄势诀】：消耗蓄势触发 +45% 伤害 + 金色灵气冲击波！
  let momentumShare = 0;
  if (player.momentumReady && val > 0) {
    player.momentumReady = false;
    const preMom = val;
    val = Math.round(val * 1.45);
    momentumShare = Math.max(0, val - preMom);
    addShockwave({ x: e.x, y: e.y, r: 10, maxR: 92, life: 0.30, maxLife: 0.30, color: '#fde047' });
    addFloatText(e.x, e.y - e.radius - 20, '⚡ 蓄势重击!', '#fde047', 14);
    triggerChainHeal();
  }
  // 通用联动心法【万法共振诀】：暴击缩短全部主动功法冷却 0.22s
  if (isCrit && hasSecret('sec_uni_critcd') && (player.uniCritCd || 0) <= 0) {
    player.uniCritCd = 0.45;
    for (const tk of Object.keys(player.timers || {})) {
      if (player.timers[tk] > 0) player.timers[tk] = Math.max(0.05, player.timers[tk] - 0.22);
    }
  }

  // Boss 天劫护盾吸收伤害（仅统计实际削减的有效护盾值）
  if (e.shield > 0) {
    const effShield = Math.max(0, Math.min(val, Math.round(e.shield)));
    recordEffectiveDmg(effShield, primaryStatKey, val, extraFlat, flatStatKey, momentumShare, bonusAttr);
    e.shield -= val;
    e.hitFlash = 0.08;
    addFloatText(e.x + (Math.random() - 0.5) * 16, e.y - e.radius - 8, `盾-${effShield}`, '#fde047', 13);
    SFX.hit();
    if (e.shield <= 0) {
      e.shield = 0;
      e.shieldTimer = 0;
      e.stun = 2.5;
      e.vulnTimer = 3.5;
      screenShake = 12;
      SFX.shieldBreak();
      shockwaves.push({ x: e.x, y: e.y, r: 20, maxR: 180, life: 0.45, maxLife: 0.45, color: '#fde047' });
      showToast('💥 天劫护盾已破！心魔陷入虚弱，全力输出！', 2.4);
    }
    return;
  }

  const hpBefore = Math.max(0, e.hp);
  const lockFloor = pillarsAlive ? Math.round(e.maxHp * 0.65) : 0;
  e.hp -= val; e.hitFlash = 0.1;
  // 破柱阶段锁血至 65%，强迫先破四象雷柱再斩杀
  if (pillarsAlive && e.hp < lockFloor) {
    e.hp = lockFloor;
  }
  const hpAfter = Math.max(0, e.hp);
  const effHpDmg = Math.max(0, Math.round(hpBefore - hpAfter));
  // 仅统计实际扣减的有效气血伤害，彻底杜绝溢伤(Overkill)与破柱前 65% 金身锁血刷出几十万虚高假伤害！
  recordEffectiveDmg(effHpDmg, primaryStatKey, val, extraFlat, flatStatKey, momentumShare, bonusAttr);
  const lockedZero = pillarsAlive && effHpDmg === 0;
  if (knockForce > 0 && !isKnockbackImmuneEnemy(e)) {
    e.x += knockX * knockForce; e.y += knockY * knockForce;
  }
  lockImmobileAnchor(e);

  // Trigger Clones Reshuffle at 50% HP in 元婴天劫! (phase-gated, cannot be skipped)
  if (e.isTribBoss && !e.isClone && tribMode === 'clones' && !e.cloneSplitDone && e.hp <= e.maxHp * 0.52) {
    e.cloneSplitDone = true;
    e.hp = Math.max(e.hp, Math.round(e.maxHp * 0.50));
    e.phaseInvuln = 0.9;
    enemies.forEach((o) => { if (o.isClone) o.dead = true; });
    const tier = pendingTribTier;
    const a0 = Math.random() * Math.PI * 2;
    const splitR = Math.min(255, Math.round(tribArenaRadius * 0.47));
    e.x = Math.cos(a0) * splitR; e.y = Math.sin(a0) * splitR;
    spawnTribBossEntity(tier, e.tribNum, { x: Math.cos(a0 + 2.1) * splitR, y: Math.sin(a0 + 2.1) * splitR, isClone: true, hpScale: 0.40, name: '元婴镜像' });
    spawnTribBossEntity(tier, e.tribNum, { x: Math.cos(a0 + 4.2) * splitR, y: Math.sin(a0 + 4.2) * splitR, isClone: true, hpScale: 0.40, name: '元婴镜像' });
    addShockwave({ x: e.x, y: e.y, r: 16, maxR: 160, life: 0.45, maxLife: 0.45, color: '#e879f9' });
    showToast('🌀 元婴心魔半血化身！真身已换位，认准紫金真纹！', 2.6);
    SFX.tribStart();
  }

  // Trigger Half-HP Shield Phase in 化神/渡劫/飞升! (phase-gated, 11s DPS check)
  if (e.isTribBoss && !e.isClone && (tribMode === 'shrink' || tribMode === 'gauntlet' || tribMode === 'ascension') && !e.shieldTriggered && e.hp <= e.maxHp * 0.52) {
    e.shieldTriggered = true;
    e.hp = Math.max(e.hp, Math.round(e.maxHp * 0.50));
    e.maxShield = Math.round(e.maxHp * 0.20);
    e.shield = e.maxShield;
    e.shieldTimer = 11.0;
    screenShake = 10;
    SFX.tribStart();
    addShockwave({ x: e.x, y: e.y, r: 20, maxR: 160, life: 0.45, maxLife: 0.45, color: '#e879f9' });
    const d = getDiff();
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + Math.random() * 0.5;
      telegraphs.push({ x: player.x + Math.cos(a) * 95, y: player.y + Math.sin(a) * 95, r: 48, delay: 0.9 + d.lightningDelayAdd, maxDelay: 0.9 + d.lightningDelayAdd, kind: 'lightning', dmg: Math.round(e.dmg * 0.95) });
    }
    showToast('🛡️ 心魔展开【天劫护盾】！10秒内击破护盾否则回血并引发雷暴！', 2.8);
  }

  // 剑修主孔本命【剑意连斩】：每命中叠1层剑意，满上限齐射金色剑雨！（金身锁血0伤时不刷假剑意）
  if (!lockedZero && player.sect === 'sword' && (sourceTag === 'sword' || sourceTag === 'orbit')) {
    const intentCap = hasSecret('sec_sw_intent') ? 25 : 20;
    const rainCnt = hasSecret('sec_sw_intent') ? 13 : 10;
    player.sigState.swordIntent = Math.min(intentCap, player.sigState.swordIntent + 1);
    if (player.sigState.swordIntent >= intentCap) {
      player.sigState.swordIntent = 0;
      SFX.sword();
      addFloatText(player.x, player.y - 38, '⚔️ 剑意齐射!', '#fde047', 15);
      for (let k = 0; k < rainCnt; k++) {
        const a = (k / rainCnt) * Math.PI * 2;
        projectiles.push({ x: player.x, y: player.y, vx: Math.cos(a) * 540, vy: Math.sin(a) * 540, ang: a, dmg: 26 + (player.skills.sword || 1) * 7, pierce: 3, pid: nextProjId++, life: 1.1, gold: true, tag: 'intent_rain', statKey: 'pas:sig_sword' });
      }
    }
  }
  // 宗门秘传【剑心通明】：剑招暴击缩短其余剑宗功法冷却 0.18s（0.4s 触发冷却）
  if (!lockedZero && isCrit && (sourceTag === 'sword' || sourceTag === 'orbit') && hasSecret('sec_sw_critcd') && (player.secCritCd || 0) <= 0) {
    player.secCritCd = 0.4;
    if (player.timers.sword > 0.1) player.timers.sword = Math.max(0.05, player.timers.sword - 0.18);
    if (player.timers.greatsword > 0.1) player.timers.greatsword = Math.max(0.05, player.timers.greatsword - 0.18);
  }
  // 双宗合道 · 剑系联动
  if (!lockedZero && (sourceTag === 'sword' || sourceTag === 'orbit')) {
    if (isCrit && hasDual('sword+thunder')) {
      strikePlayerThunder(e.x, e.y, 26 + (player.skills.thunder || player.skills.chain_bolt || 1) * 8, 56, true, { statKey: 'pas:dual_sword+thunder' });
      if (state !== 'playing') return;
    }
    if (hasDual('fire+sword') && !e.dead) {
      e.burnStacks = (e.burnStacks || 0) + 1;
      if (Math.random() < 0.25) {
        addShockwave({ x: e.x, y: e.y, r: 6, maxR: 54, life: 0.22, maxLife: 0.22, color: '#fb923c', subtle: true });
        for (const o of enemies) {
          if (!o.dead && o !== e && Math.hypot(o.x - e.x, o.y - e.y) < 54 + o.radius) damageEnemy(o, 18 + (player.skills.fire || player.skills.fire_lotus || 1) * 6, 0, 0, 0, 'fire_boom', 0, 'pas:dual_fire+sword');
        }
      }
    }
    if (hasDual('poison+sword') && !e.dead) {
      applyEnemyPoison(e, 3.6, 12 + (player.skills.venom || player.skills.poison_dart || 1) * 4, 'pas:dual_poison+sword');
    }
  }

  // 剑修 6层羁绊：暴击分裂追踪剑气
  if (!lockedZero && isCrit && sourceTag !== 'split_sword' && sourceTag !== 'intent_rain' && getBondTier('sword') >= 2 && projectiles.length < 70) {
    const other = enemies.find((o) => !o.dead && o !== e && Math.hypot(o.x - e.x, o.y - e.y) < 320);
    const a = other ? Math.atan2(other.y - e.y, other.x - e.x) : Math.random() * Math.PI * 2;
    projectiles.push({ x: e.x, y: e.y, vx: Math.cos(a) * 520, vy: Math.sin(a) * 520, ang: a, dmg: Math.max(12, Math.round(baseDmg * 0.65)), pierce: 2, pid: nextProjId++, ignoreEnemy: e, life: 0.9, gold: true, tag: 'split_sword', statKey: 'pas:bond_sword' });
  }

  if (lockedZero) {
    if (!e.lockHintAt || elapsed - e.lockHintAt > 0.65) {
      e.lockHintAt = elapsed;
      addFloatText(e.x, e.y - e.radius - 6, '🛡️金身锁血(先破雷柱)', '#fde047', 12);
    }
  } else {
    const txtCol = sourceTag === 'poison' ? '#4ade80' : (isCrit ? '#fde047' : '#ffffff');
    addFloatText(e.x + (Math.random() - 0.5) * 14, e.y - e.radius - 4, isCrit ? `${val}!` : `${val}`, txtCol, isCrit ? 18 : 13.5);
    if (sourceTag !== 'poison') SFX.hit();
  }

  if (e.hp <= 0) {
    e.dead = true; kills++;
    spawnBurst(e.x, e.y, e.color, e.isBoss ? 34 : 10, e.isBoss ? 250 : 130);
    spawnBurst(e.x, e.y, '#fef08a', e.isBoss ? 14 : 3, e.isBoss ? 180 : 90);
    if (e.isBoss || e.kind === 'elite') shockwaves.push({ x: e.x, y: e.y, r: 12, maxR: e.isBoss ? 140 : 72, life: 0.36, maxLife: 0.36, color: '#fde047' });

    // 通用联动心法【斩妖蓄势诀】：每击杀15怪获得蓄势
    if (hasSecret('sec_uni_momentum') && !player.momentumReady) {
      player.momentumKills = (player.momentumKills || 0) + 1;
      if (player.momentumKills >= 15) {
        player.momentumKills = 0;
        player.momentumReady = true;
        addFloatText(player.x, player.y - 44, '⚡ 斩妖蓄势就绪!', '#fde047', 13);
      }
    }
    // 本宗联动【火海生红莲】：丹火阵/灼烧怪每死6只原地长出一朵爆炎火莲
    if (e.burnStacks > 0 && hasSecret('sec_fi_link_sea') && fireLotuses.length < 8) {
      player.fireSeaKills = (player.fireSeaKills || 0) + 1;
      if (player.fireSeaKills >= 6) {
        player.fireSeaKills = 0;
        const flLv = Math.max(1, player.skills.fire_lotus || player.skills.fire || 1);
        fireLotuses.push({ x: e.x, y: e.y, sx: e.x, sy: e.y, tx: e.x, ty: e.y, flyT: 0.46, flyDur: 0.46, fuse: 0.35, r: 74 + flLv * 6, dmg: 36 + flLv * 12, vortex: hasBranch('fire_lotus', 'fl_vortex'), spin: 0, statKey: 'pas:sec_fi_link_sea' });
        triggerChainHeal();
      }
    }
    // 本宗联动【毒潭育蛊潮】：中毒怪每死5只自动钻出1只6s临时噬魂毒蛊
    if (e.poisonTimer > 0 && hasSecret('sec_po_link_tide') && soulGus.length < 6) {
      player.venomTideKills = (player.venomTideKills || 0) + 1;
      if (player.venomTideKills >= 5) {
        player.venomTideKills = 0;
        const sgLv = Math.max(1, player.skills.soul_gu || player.skills.venom || 1);
        soulGus.push({ x: e.x, y: e.y, target: null, biteCd: 0.15, anim: 0, life: 6.0, dps: 15 + sgLv * 5, dmg: 18 + sgLv * 6, statKey: 'pas:sec_po_link_tide' });
        triggerChainHeal();
      }
    }
    // 本宗联动【剑傀筑弩阵】：傀儡每斩杀8怪原地架起1座6s迷你机关连弩台
    if (sourceTag === 'summon' && hasSecret('sec_su_link_tur') && turrets.length < 5) {
      player.puppetKillTur = (player.puppetKillTur || 0) + 1;
      if (player.puppetKillTur >= 8) {
        player.puppetKillTur = 0;
        const ctLv = Math.max(1, player.skills.crossbow_turret || player.skills.puppet || 1);
        turrets.push({ x: e.x, y: e.y, life: 6.0, maxLife: 6.0, shootCd: 0.2, fireRate: 0.55, dmg: 16 + ctLv * 6, pierce: 1, angle: 0, statKey: 'pas:sec_su_link_tur' });
        addFloatText(e.x, e.y - 24, '🏹 剑傀筑弩!', '#38bdf8', 12);
        triggerChainHeal();
      }
    }

    // 丹火 3层羁绊：灼烧怪死亡尸爆！
    if (e.burnStacks > 0 && getBondTier('fire') >= 1) {
      addShockwave({ x: e.x, y: e.y, r: 8, maxR: 64, life: 0.22, maxLife: 0.22, color: '#fb923c', subtle: true });
      for (const o of enemies) {
        if (!o.dead && o !== e && Math.hypot(o.x - e.x, o.y - e.y) < 68 + o.radius) damageEnemy(o, 20 + (player.skills.fire || 1) * 7, 0, 0, 0, 'fire_boom', 0, 'pas:bond_fire');
      }
    }
    // 毒修 6层羁绊：中毒怪死亡传染剧毒+毒爆！
    if (e.poisonTimer > 0 && getBondTier('poison') >= 2) {
      addShockwave({ x: e.x, y: e.y, r: 8, maxR: 76, life: 0.24, maxLife: 0.24, color: '#4ade80', subtle: true });
      let spread = 0;
      for (const o of enemies) {
        if (!o.dead && o !== e && Math.hypot(o.x - e.x, o.y - e.y) < 110 + o.radius) {
          applyEnemyPoison(o, 4.0, e.poisonDps || 14, 'pas:bond_poison');
          if (++spread >= 3) break;
        }
      }
    }

    // 丹鼎宗主孔本命【随身炼丹炉】：每击杀55只怪(神农炉鼎38只)在脚边炼出1颗随机丹药
    if (player.sect === 'fire' && scene === 'world') {
      const pillReq = hasSecret('sec_fi_pill') ? 38 : 55;
      player.sigState.pillKills++;
      if (player.sigState.pillKills >= pillReq) {
        player.sigState.pillKills = 0;
        const rPill = Math.random();
        const pKind = rPill < 0.36 ? 'pill_heal' : (rPill < 0.72 ? 'pill_fury' : 'pill_demon');
        const pLabel = pKind === 'pill_heal' ? '回春仙丹' : (pKind === 'pill_fury' ? '狂暴灵丹' : '血煞魔丹(慎食)');
        const ang = Math.random() * Math.PI * 2;
        pickups.push({ x: player.x + Math.cos(ang) * 72, y: player.y + Math.sin(ang) * 72, kind: pKind, bob: 0 });
        showToast(`🔥 丹炉出丹：【${pLabel}】已落在身旁！`, 2.2);
        SFX.levelup();
      }
    }
    // 五毒幽谷主孔本命【万蛊养毒王】：每毒死25只怪(蛊王共生18只)孵化1只毒王小蟾（12s/18s）
    if (player.sect === 'poison' && e.poisonTimer > 0 && !player.sigState.venomToad) {
      const toadReq = hasSecret('sec_po_toad') ? 18 : 25;
      player.sigState.poisonKills++;
      if (player.sigState.poisonKills >= toadReq) {
        player.sigState.poisonKills = 0;
        player.sigState.venomToad = { x: player.x, y: player.y, life: hasSecret('sec_po_toad') ? 18.0 : 12.0, atkCd: 0.2, poolCd: 1.5, facing: 1, anim: 0 };
        showToast('🐸 万蛊养毒王！【毒王小蟾】破壳而出追咬妖兽！', 2.4);
        SFX.venom();
      }
    }

    if (e.kind === 'spider') {
      const maxPools = elapsed < 45 ? 2 : 4;
      const tooClose = poisonPools.some((pp) => Math.hypot(pp.x - e.x, pp.y - e.y) < 115);
      if (poisonPools.length < maxPools && !tooClose) {
        spawnBurst(e.x, e.y, '#ff2e3b', 5, 75);
        const spPoolDmg = tribulationsPassed <= 2
          ? Math.max(4, Math.round((6 + elapsed * 0.06) * getDiff().dmgMult))
          : Math.max(8, Math.round(e.dmg * 0.30));
        poisonPools.push({ x: e.x, y: e.y, r: 44, delay: 0.85, maxDelay: 0.85, active: false, activeAge: 0, life: 4.2, maxLife: 4.2, tick: 0.25, dmg: spPoolDmg });
      }
    }
    else if (e.kind === 'golem' && scene === 'world') {
      for (let k = 0; k < 2; k++) enemies.push(makeEnemy('slime', e.x + (k === 0 ? -14 : 14), e.y, 0.75));
    }
    if (e.isPillar) {
      alivePillarCount = Math.max(0, alivePillarCount - 1);
      const rem = alivePillarCount;
      shockwaves.push({ x: e.x, y: e.y, r: 10, maxR: 110, life: 0.35, maxLife: 0.35, color: '#facc15' });
      if (rem === 0) {
        const boss = enemies.find((b) => !b.dead && b.isTribBoss && !b.isClone);
        if (boss) { boss.stun = 2.2; boss.vulnTimer = 3.0; }
        SFX.shieldBreak();
        showToast('💥 四象雷柱尽毁！心魔金身已破，全力集火！', 2.6);
      } else {
        showToast(`⚡ 击毁镇魔雷柱！剩余 ${rem} 座！`, 1.6);
      }
      return;
    }
    if (e.isTribBoss && e.isClone) {
      // 击碎镜像分身触发反噬弹幕，鼓励认准真身
      addShockwave({ x: e.x, y: e.y, r: 10, maxR: 95, life: 0.3, maxLife: 0.3, color: '#818cf8' });
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(a) * 195, vy: Math.sin(a) * 195, r: 6, dmg: Math.round(e.dmg * 0.72), color: '#a5b4fc', life: 2.6 });
      }
      showToast('🌀 击碎镜像分身！小心反噬弹幕，认准紫金真纹！', 1.8);
      return;
    }
    if (e.isTribBoss && !e.isClone) { screenShake = 16; completeTribulation(); return; }
    if (scene === 'world' && e.xpVal > 0) {
      const dropChance = (e.isBoss || e.kind === 'elite' || elapsed < 60 || player.lv < 6)
        ? 1.0
        : Math.max(0.80, 1.0 - Math.max(0, elapsed - 60) * 0.00025 - tribulationsPassed * 0.015);
      if (Math.random() < dropChance) {
        const tier = e.xpVal >= 22 ? 3 : (e.xpVal >= 9 ? 2 : 1);
        if (gems.length >= 120) {
          // Merge XP into nearest existing gem to prevent floor clutter
          let near = null, bestD = 180 * 180;
          for (const g of gems) {
            const d2 = (g.x - e.x) ** 2 + (g.y - e.y) ** 2;
            if (d2 < bestD) { bestD = d2; near = g; }
          }
          if (near) { near.xp += e.xpVal; near.tier = near.xp >= 22 ? 3 : (near.xp >= 9 ? 2 : 1); }
        } else {
          gems.push({ x: e.x, y: e.y, xp: e.xpVal, tier, magnetized: false });
        }
      }
    }
    if (e.isBoss) {
      screenShake = Math.max(screenShake, 12);
      showToast(`🏆 斩杀地图大 Boss【${e.name}】！天降仙缘宝箱！`, 2.6);
      pickups.push({ x: e.x, y: e.y, kind: 'chest', bob: 0 });
      bossBarWrap.classList.remove('active');
    } else if (e.kind === 'elite' && scene === 'world') {
      // 普通精英不再掉落宝箱（仅地图大 Boss 掉宝箱），改为掉落高额灵珠与少量回血
      gems.push({ x: e.x + 12, y: e.y, xp: Math.round(e.xpVal * 1.1), tier: 3, magnetized: false });
      if (healDropCd <= 0 && pickups.filter((p) => p.kind === 'heal').length < 1 && Math.random() < 0.25) {
        pickups.push({ x: e.x - 10, y: e.y, kind: 'heal', bob: 0 });
        healDropCd = 28;
      }
    } else if (scene === 'world' && Math.random() < 0.0025) {
      // 普通小怪绝不掉宝箱；回血/吸星严格冷却 + 同屏上限各 1（且不受气运影响）
      const healCnt = pickups.filter((p) => p.kind === 'heal').length;
      const magCnt = pickups.filter((p) => p.kind === 'magnet').length;
      if (healDropCd <= 0 && healCnt < 1 && Math.random() < 0.70) {
        pickups.push({ x: e.x, y: e.y, kind: 'heal', bob: 0 });
        healDropCd = 28;
      } else if (magnetDropCd <= 0 && magCnt < 1) {
        pickups.push({ x: e.x, y: e.y, kind: 'magnet', bob: 0 });
        magnetDropCd = 48;
      }
    }
  }
}

function strikePlayerThunder(tx, ty, dmg, blastR, skipDual = false, opts = {}) {
  const mainStat = opts.statKey || 'art:thunder';
  const isSuper = opts.isSuper !== undefined ? !!opts.isSuper : !!(!skipDual && player && player.evolved && player.evolved.thunder && mainStat === 'art:thunder');
  const isOverload = !!opts.isOverload;
  const thLv = opts.lv || (player ? (player.skills.thunder || 1) : 1);
  const lDur = isSuper ? 0.40 : (isOverload ? 0.34 : 0.28);
  lightnings.push({
    x: tx, y: ty, life: lDur, maxLife: lDur,
    color: isSuper ? '#fde047' : (isOverload ? '#38bdf8' : '#c084fc'),
    isSuper, isOverload, lv: thLv, blastR
  });
  spawnBurst(tx, ty, isSuper ? '#fde047' : (isOverload ? '#7dd3fc' : '#c084fc'), isSuper ? 14 : 9, isSuper ? 185 : 145);
  // 双宗合道【雷火焚天】：落雷劈中丹火阵触发+45%雷火轰爆
  let fireThunderAttr = null;
  if (!skipDual && hasDual('fire+thunder')) {
    for (const f of fireZones) {
      if (Math.hypot(f.x - tx, f.y - ty) < f.r + blastR * 0.6) {
        dmg = Math.round(dmg * 1.45);
        fireThunderAttr = { key: 'pas:dual_fire+thunder', share: 0.45 / 1.45 };
        shockwaves.push({ x: tx, y: ty, r: 10, maxR: blastR + 36, life: 0.3, maxLife: 0.3, color: '#f97316' });
        addFloatText(tx, ty - 28, '雷火焚天!', '#fb923c', 13);
        break;
      }
    }
  }
  // 双宗合道【感电毒沼】：落雷劈中毒阵使阵内所有怪麻痹并受额外雷毒伤
  if (!skipDual && hasDual('poison+thunder')) {
    for (const v of playerVenomZones) {
      if (Math.hypot(v.x - tx, v.y - ty) < v.r + blastR * 0.6) {
        shockwaves.push({ x: v.x, y: v.y, r: 12, maxR: v.r + 12, life: 0.32, maxLife: 0.32, color: '#34d399' });
        for (const e of enemies) {
          if (!e.dead && Math.hypot(e.x - v.x, e.y - v.y) < v.r + e.radius) {
            if (!e.isBoss) e.stun = Math.max(e.stun, 0.6);
            damageEnemy(e, Math.round(dmg * 0.55), 0, 0, 0, 'thunder', 0, 'pas:dual_poison+thunder');
            if (state !== 'playing') return;
          }
        }
        break;
      }
    }
  }
  // 双宗合道【雷引万剑】：落雷处炸出3道散射金剑气
  if (!skipDual && hasDual('sword+thunder') && projectiles.length < 75) {
    for (let k = 0; k < 3; k++) {
      const a = Math.random() * Math.PI * 2;
      projectiles.push({ x: tx, y: ty, vx: Math.cos(a) * 500, vy: Math.sin(a) * 500, ang: a, dmg: Math.max(16, Math.round(dmg * 0.5)), pierce: 2, pid: nextProjId++, life: 0.85, gold: true, tag: 'split_sword', statKey: 'pas:dual_sword+thunder' });
    }
  }
  let primary = null;
  for (const e of enemies) {
    if (!e.dead && Math.hypot(e.x - tx, e.y - ty) < blastR + e.radius) {
      if (!primary) primary = e;
      damageEnemy(e, dmg, 0, 0, 0, 'thunder', 0, mainStat, '', fireThunderAttr);
      if (!e.isBoss) e.stun = Math.max(e.stun, 0.42);
      if (state !== 'playing') return;
    }
  }
  // 雷法 3层羁绊 / 超武：闪电链弹射！（超武自带3段归本命法宝，3点羁绊+2段归雷殿羁绊）
  const evChains = (player.evolved.thunder && mainStat === 'art:thunder') ? 3 : 0;
  const bondChains = getBondTier('thunder') >= 1 ? 2 : 0;
  const chains = evChains + bondChains;
  if (chains > 0 && primary) {
    let cur = primary;
    const hit = new Set([cur]);
    for (let c = 0; c < chains; c++) {
      let nxt = null, bestD = 180 * 180;
      for (const e of enemies) {
        if (e.dead || hit.has(e)) continue;
        const d2 = (e.x - cur.x) ** 2 + (e.y - cur.y) ** 2;
        if (d2 < bestD) { bestD = d2; nxt = e; }
      }
      if (!nxt) break;
      hit.add(nxt);
      chainArcs.push({ x1: cur.x, y1: cur.y, x2: nxt.x, y2: nxt.y, life: 0.22, maxLife: 0.22, kind: isSuper ? 'super' : 'chain' });
      const chainStat = c < evChains ? 'art:thunder' : 'pas:bond_thunder';
      damageEnemy(nxt, Math.round(dmg * 0.65), 0, 0, 0, 'thunder', 0, chainStat, '', fireThunderAttr);
      if (state !== 'playing') return;
      cur = nxt;
    }
  }
}

function makeEnemy(kind, x, y, scaleOverride = 1) {
  const d = getDiff();
  // S-curve + Realm-synchronized Monster HP & Damage:
  // 0~180s (炼气->筑基) 保持完全一致的前期爽感；金丹/元婴后按当前境界封顶时间膨胀上限，防止清怪稍慢被拖入 25 分钟血牛死循环！
  const rIdx = player ? (player.realmIdx || 0) : 0;
  const effElapsed = (player && player.endlessMode) ? elapsed : Math.min(elapsed, 165 + rIdx * 105);
  const earlyHp = 1.18 + Math.min(effElapsed, 180) / 48;
  const midLateHp = effElapsed > 180 ? (Math.pow((effElapsed - 180) / 56, 1.05) * 1.58) : 0;
  const realmHpScale = Math.pow(1.19, Math.min(6, tribulationsPassed)) * (1 + Math.max(0, tribulationsPassed - 6) * 0.24);
  const endlessSec = (player && player.endlessMode) ? Math.max(0, elapsed - (player.endlessStartElapsed || 0)) : 0;
  const endlessHpMult = (player && player.endlessMode) ? (1 + Math.pow(endlessSec / 75, 1.15) * 0.45) : 1;
  const endlessDmgMult = (player && player.endlessMode) ? (1 + Math.pow(endlessSec / 96, 0.90) * 0.34) : 1;
  const earlyGrace = elapsed < 32 ? (0.74 + (elapsed / 32) * 0.26) : 1.0;
  const hpDiff = (earlyHp + midLateHp) * realmHpScale * endlessHpMult * scaleOverride;
  const t240Base = 1.05 + 220 / 115 + Math.pow(20 / 150, 0.82) * 0.92;
  const timeDmg = effElapsed <= 240
    ? (1.05 + Math.min(effElapsed, 220) / 115 + (effElapsed > 220 ? Math.pow((effElapsed - 220) / 150, 0.82) * 0.92 : 0))
    : (t240Base + Math.pow((effElapsed - 240) / 145, 0.85) * 1.02);
  const realmDmgScale = 1
    + Math.min(2, tribulationsPassed) * 0.15
    + Math.max(0, Math.min(6, tribulationsPassed) - 2) * 0.24
    + Math.max(0, tribulationsPassed - 6) * 0.20;
  const dmgDiff = timeDmg * realmDmgScale * endlessDmgMult * earlyGrace * scaleOverride;
  const spdBonus = Math.min(38, tribulationsPassed * 6 + Math.max(0, effElapsed - 85) * 0.085);
  const table = {
    slime:  { radius: 14, hp: 36 * hpDiff,  speed: 75,  dmg: 13 * dmgDiff, xpVal: 4,  color: '#8b5cf6' },
    bat:    { radius: 12, hp: 24 * hpDiff,  speed: 126, dmg: 11 * dmgDiff, xpVal: 5,  color: '#f43f5e' },
    imp:    { radius: 15, hp: 44 * hpDiff,  speed: 80,  dmg: 15 * dmgDiff, xpVal: 7,  color: '#fb923c' },
    golem:  { radius: 23, hp: 110 * hpDiff, speed: 55,  dmg: 21 * dmgDiff, xpVal: 14, color: '#64748b' },
    spider: { radius: 14, hp: 40 * hpDiff,  speed: 104, dmg: 14 * dmgDiff, xpVal: 8,  color: '#22c55e' },
    lancer: { radius: 16, hp: 54 * hpDiff,  speed: 84,  dmg: 18 * dmgDiff, xpVal: 10, color: '#38bdf8' },
    necrom: { radius: 16, hp: 62 * hpDiff,  speed: 60,  dmg: 14 * dmgDiff, xpVal: 12, color: '#a855f7' },
    bomber: { radius: 15, hp: 36 * hpDiff,  speed: 120, dmg: 25 * dmgDiff, xpVal: 8,  color: '#ef4444' },
    frost:  { radius: 15, hp: 50 * hpDiff,  speed: 86,  dmg: 15 * dmgDiff, xpVal: 9,  color: '#67e8f9' },
    elite:  { radius: 26, hp: 260 * hpDiff, speed: 84,  dmg: 25 * dmgDiff, xpVal: 30, color: '#eab308' },
  };
  const sp = table[kind] || table.slime;
  const densNorm = 1 / Math.sqrt(d.density || 1);
  const xpRealmScale = 1
    + Math.min(0.45, elapsed / 650)
    + Math.min(2, tribulationsPassed) * 0.15
    + Math.max(0, Math.min(5, tribulationsPassed) - 2) * 0.08
    + Math.max(0, tribulationsPassed - 5) * 0.03;
  return {
    x, y, kind, isBoss: false, isTribBoss: false, radius: sp.radius,
    hp: Math.max(12, Math.round(sp.hp * d.hpMult)), maxHp: Math.max(12, Math.round(sp.hp * d.hpMult)),
    shield: 0, maxShield: 0, shieldTimer: 0, vulnTimer: 0,
    speed: sp.speed + spdBonus + Math.random() * 10, dmg: Math.max(5, Math.round(sp.dmg * d.dmgMult)),
    xpVal: Math.max(4, Math.round(sp.xpVal * xpRealmScale * densNorm)), color: sp.color, hitFlash: 0, stun: 0,
    burnStacks: 0, poisonTimer: 0, poisonDps: 0, poisonTick: 0.4,
    shootCd: 1.5 + Math.random() * 1.3,
    chargeState: 0, chargeTimer: 2.2 + Math.random() * 1.4, chargeDirX: 0, chargeDirY: 0,
    fuseTimer: 0, orbitHitCd: 0, facing: 1, animPhase: Math.random() * 6.28, dead: false
  };
}

function pickMonsterKind() {
  const r = Math.random();
  if (elapsed < 26) return r < 0.64 ? 'slime' : 'bat';
  if (elapsed < 55) {
    if (r < 0.32) return 'slime'; if (r < 0.54) return 'bat'; if (r < 0.66) return 'spider';
    if (r < 0.80) return 'imp'; if (r < 0.91) return 'lancer'; return 'bomber';
  }
  if (elapsed < 90) {
    if (r < 0.18) return 'slime'; if (r < 0.33) return 'bat'; if (r < 0.46) return 'spider';
    if (r < 0.58) return 'imp'; if (r < 0.70) return 'lancer'; if (r < 0.80) return 'bomber';
    if (r < 0.91) return 'frost'; return 'golem';
  }
  let picked = 'slime';
  if (elapsed >= 150 || tribulationsPassed >= 2) {
    // Keep agile fodder in late-game pool for crisp mowing & kill-chain triggers; keep tanky anchors bounded!
    if (r < 0.12) picked = 'slime';
    else if (r < 0.24) picked = 'bat';
    else if (r < 0.36) picked = 'spider';
    else if (r < 0.49) picked = 'imp';
    else if (r < 0.62) picked = 'bomber';
    else if (r < 0.74) picked = 'lancer';
    else if (r < 0.84) picked = 'frost';
    else if (r < 0.91) picked = 'golem';
    else if (r < 0.965) picked = 'necrom';
    else picked = 'elite';
  } else {
    if (r < 0.16) picked = 'slime';
    else if (r < 0.30) picked = 'bat';
    else if (r < 0.42) picked = 'spider';
    else if (r < 0.54) picked = 'imp';
    else if (r < 0.66) picked = 'lancer';
    else if (r < 0.76) picked = 'bomber';
    else if (r < 0.86) picked = 'frost';
    else if (r < 0.93) picked = 'golem';
    else if (r < 0.975) picked = 'necrom';
    else picked = 'elite';
  }
  // Cap simultaneous tanky/summoner mobs using incremental counts (zero filter allocation!)
  if (picked === 'elite' && aliveEliteCount >= 3) return 'lancer';
  if (picked === 'golem' && aliveGolemCount >= 9) return 'imp';
  if (picked === 'necrom' && aliveNecromCount >= 5) return 'spider';
  return picked;
}

function spawnWorldEnemy(isBoss = false) {
  const d = getDiff();
  const angle = Math.random() * Math.PI * 2;
  const halfW = worldViewW * 0.5 + 48, halfH = worldViewH * 0.5 + 48;
  const cosA = Math.cos(angle), sinA = Math.sin(angle);
  const tx = Math.abs(cosA) > 1e-4 ? halfW / Math.abs(cosA) : Infinity;
  const ty = Math.abs(sinA) > 1e-4 ? halfH / Math.abs(sinA) : Infinity;
  const dist = Math.min(tx, ty);
  const x = player.x + cosA * dist, y = player.y + sinA * dist;
  if (isBoss) {
    if (enemies.some((e) => !e.dead && e.kind === 'world_boss')) {
      nextWorldBossTime = elapsed + 20;
      return;
    }
    worldBossCount++;
    const names = ['幽冥蟾王', '赤血妖皇', '玄阴蛛后', '裂空剑魔', '焚天炎尊'];
    const bName = names[(worldBossCount - 1) % names.length];
    const WB_HP_TABLE = [0, 2800, 10500, 29000, 58000, 96000, 138000];
    const baseWbHp = worldBossCount <= 6
      ? WB_HP_TABLE[worldBossCount]
      : Math.round(138000 * Math.pow(1.34, Math.min(6, worldBossCount - 6)) * (1 + Math.max(0, worldBossCount - 12) * 0.28));
    const wbBuildScale = 0.86 + Math.max(0, getTotalSkillLevels() - 6) * 0.018 + Object.keys(player.evolved || {}).length * 0.10;
    const hp = Math.round(baseWbHp * wbBuildScale * d.hpMult);
    const firstWorldDmgMult = (worldBossCount === 1 && d.id !== 'hell') ? 0.88 : 1.0;
    const WB_DMG_TABLE = [0, 30, 50, 74, 102, 134, 168];
    const baseWbDmg = worldBossCount <= 6
      ? WB_DMG_TABLE[worldBossCount]
      : Math.round(168 * Math.pow(1.15, Math.min(8, worldBossCount - 6)) * (1 + Math.max(0, worldBossCount - 14) * 0.12));
    enemies.push({
      x, y, kind: 'world_boss', name: bName, isBoss: true, isTribBoss: false,
      isFirstWorldBoss: worldBossCount === 1,
      radius: 34, hp, maxHp: hp, shield: 0, maxShield: 0, shieldTimer: 0, vulnTimer: 0,
      speed: 92 + Math.min(48, worldBossCount * 5 + tribulationsPassed * 4),
      dmg: Math.round(baseWbDmg * d.dmgMult * firstWorldDmgMult), xpVal: 65 + worldBossCount * 22,
      color: '#e11d48', hitFlash: 0, stun: 0, burnStacks: 0, poisonTimer: 0, poisonDps: 0, poisonTick: 0.4,
      shootCd: (worldBossCount === 1 && d.id !== 'hell') ? 2.4 : 1.8, orbitHitCd: 0, facing: 1, animPhase: 0, dead: false
    });
    bossName.textContent = `【镇域妖王】${bName}`;
    bossBarWrap.classList.remove('trib-boss');
    bossBarWrap.classList.add('active');
    bossShieldRow.classList.remove('active');
    showToast(`⚠️ 镇域妖王【${bName}】降临！`, 2.5);
    screenShake = 9;
    return;
  }
  enemies.push(makeEnemy(pickMonsterKind(), x, y));
}

function spawnEncircleWave() {
  const d = getDiff();
  const count = Math.max(6, Math.round((8 + Math.min(12, elapsed / 24)) * d.density));
  const rad = Math.max(Math.min(worldViewW, worldViewH) * 0.52 + 70, 340);
  const kind = elapsed > 50 ? (Math.random() < 0.5 ? 'bat' : 'bomber') : 'bat';
  for (let i = 0; i < count; i++) {
    if (enemies.length >= d.maxEnemies) break;
    const a = (i / count) * Math.PI * 2;
    enemies.push(makeEnemy(kind, player.x + Math.cos(a) * rad, player.y + Math.sin(a) * rad, 0.85));
  }
  showToast('⚠️ 妖潮合围！四面八方涌来大量妖兽！', 2.2);
}

function findNearestEnemy(maxRange = 540, fromX = player.x, fromY = player.y) {
  let best = null, bestD = maxRange * maxRange;
  if (maxRange <= 420 && enemies.length > 24) {
    queryEnemyGrid(fromX, fromY, maxRange, (e) => {
      const dx = e.x - fromX, dy = e.y - fromY;
      const d = dx * dx + dy * dy;
      if (d < bestD) { bestD = d; best = e; }
    });
    return best;
  }
  for (let i = 0; i < enemies.length; i++) {
    const e = enemies[i];
    if (e.dead) continue;
    const dx = e.x - fromX, dy = e.y - fromY;
    const d = dx * dx + dy * dy;
    if (d < bestD) { bestD = d; best = e; }
  }
  return best;
}

function openSubSectPicker(fromTrib = false) {
  if (!subSectOverlay || !subSectPicker) { openLevelUp('trib'); return; }
  pointerDrag.active = false;
  state = 'subsect';
  player.subSectPrompted = true;
  SFX.evolve();
  subSectPicker.innerHTML = '';
  Object.values(SECTS).forEach((s) => {
    if (s.id === player.sect) return;
    const dKey = getDualKey(player.sect, s.id);
    const syn = dKey && DUAL_SYNERGIES[dKey];
    const starterSk = SKILLS[s.starter];
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'sect-opt';
    b.innerHTML = `
      <div class="s-title">${s.sectName}</div>
      <div class="s-desc" style="color:#67e8f9;margin-bottom:2px;">即赠本命法宝：${starterSk ? `<span class="inline-sk-ico">${getSkillSvg(s.starter, false)}</span>【${starterSk.name} Lv.1】` : ''}</div>
      <div class="s-desc" style="color:#fde047;margin-bottom:3px;">${syn ? `合道：${syn.icon}【${syn.name}】` : ''}</div>
      <div class="s-desc">${syn ? syn.desc.replace('【双宗合道】', '') : s.desc}</div>
    `;
    b.addEventListener('click', () => {
      player.subSect = s.id;
      if (s.starter && !(player.skills[s.starter] > 0)) {
        applySkill(s.starter);
      }
      subSectOverlay.classList.add('hidden');
      if (btnPause) btnPause.style.display = '';
      if (btnRestart) btnRestart.style.display = '';
      state = 'playing';
      grantPostChoiceGrace(1.5);
      showToast(`✨ 元婴第二灵根觉醒！辅修【${s.sectName}】入孔，获赠【${starterSk ? starterSk.name : ''} Lv.1】！`, 3.0);
      updateHUD();
      renderSkillAndBondBar();
      flushPendingBreakVfx();
    });
    subSectPicker.appendChild(b);
  });
  subSectOverlay.classList.remove('hidden');
}

function consumePendingPostCardRefine() {
  if (!pendingPostCardRefine) return false;
  const req = pendingPostCardRefine;
  pendingPostCardRefine = null;
  openTribRefine(req.flawless, req.tribNum);
  return true;
}

function selectLevelUpChoice(index) {
  if (state !== 'levelup') return;
  if (performance.now() - levelUpOpenedAt < 260) return;
  if (index < 0 || index >= currentLevelUpChoices.length) return;
  const item = currentLevelUpChoices[index];
  currentLevelUpChoices = [];
  if (item.isDual) {
    player.dualSynergy = item.dualKey;
    const syn = DUAL_SYNERGIES[item.dualKey];
    SFX.evolve();
    showToast(`🌟 双宗合道觉醒：【${syn.name}】！`, 3.0);
    spawnBurst(player.x, player.y, '#facc15', 26, 220);
    addShockwave({ x: player.x, y: player.y, r: 16, maxR: 180, life: 0.45, maxLife: 0.45, color: '#facc15' });
  } else if (item.isEvolve) {
    player.evolved[item.sk.id] = true;
    SFX.evolve();
    showToast(`🌟 仙器超武觉醒：【${item.sk.evolveName}】！`, 2.8);
    spawnBurst(player.x, player.y, '#f43f5e', 24, 210);
    if (item.sk.id === 'puppet') syncPuppets();
  } else if (item.isBranch) {
    const br = item.branch;
    player.branches[br.skillId] = br.id;
    SFX.evolve();
    showToast(`⚡ 功法进阶觉醒：【${br.name}】！`, 2.8);
    spawnBurst(player.x, player.y, '#22d3ee', 22, 190);
    if (br.skillId === 'puppet') syncPuppets();
  } else if (item.isSecret) {
    const sec = item.secret;
    player.secrets[sec.id] = true;
    SFX.levelup();
    showToast(`📜 习得心法：【${sec.name}】！`, 2.6);
    spawnBurst(player.x, player.y, '#34d399', 18, 175);
    if (sec.id === 'sec_bd_bell' && player.skills.golden_bell > 0) {
      const bellLv = player.skills.golden_bell;
      player.bellMaxShield = Math.round((28 + bellLv * 12 + player.maxHp * (0.12 + bellLv * 0.03)) * 1.22);
      if (player.bellShield > 0) player.bellShield = Math.min(player.bellMaxShield, Math.round(player.bellShield * 1.22));
    }
    if (sec.sect === 'summon') syncPuppets();
  } else if (item.isRoot) {
    applyRoot(item.root.id, item.tier);
  } else {
    applySkill(item.sk.id);
  }
  levelOverlay.classList.add('hidden');
  updateHUD();
  renderSkillAndBondBar();
  if (consumePendingPostCardRefine()) return;
  if (btnPause) btnPause.style.display = '';
  if (btnRestart) btnRestart.style.display = '';
  state = 'playing';
  grantPostChoiceGrace(1.35);
  flushPendingBreakVfx();
}

function applyRoot(rootId, tier) {
  const rt = ROOTS[rootId];
  if (!rt || !tier) return;
  player.roots[rootId] = (player.roots[rootId] || 0) + 1;
  rt.apply(tier);
  const col = tier.id === 'divine' ? '#fb7185' : (tier.id === 'saint' ? '#fde047' : (tier.id === 'epic' ? '#c084fc' : '#38bdf8'));
  spawnBurst(player.x, player.y, col, tier.id === 'divine' ? 26 : 14, tier.id === 'divine' ? 210 : 160);
}

function activateDivineRoot(rootId) {
  if (!player || !ROOTS[rootId]) return false;
  if (!player.divineRoots) player.divineRoots = {};
  if (player.divineRoots[rootId]) return false;
  player.divineRoots[rootId] = true;
  if (rootId === 'shafa') {
    syncPuppets();
  } else if (rootId === 'jifeng') {
    player.dashMaxCharges = 2;
    player.dashCharges = 2;
    player.dashCd = 0;
  } else if (rootId === 'changsheng') {
    player.divineMaxShield = Math.max(12, Math.round(player.maxHp * 0.18));
    player.divineShield = player.divineMaxShield;
    player.divineShieldCd = 14.0;
  }
  return true;
}

// ============================================================================
// 大境界天地灵气淬体 3.0 · 顶置实体灵气球 + 供灵连线 + 前景飞流 + 联动预览
// ============================================================================
let tribQiVfx = {
  motes: [],
  orbStars: [],
  streams: [],
  sparks: [],
  rings: [],
  banners: [],
  time: 0,
  orbSurge: 0,
  orbDrain: 0
};
let tribQiLayout = null;
let tribQiLayoutDirty = true;
let tribRatePulseClearTimer = null;

function markTribQiLayoutDirty() {
  tribQiLayoutDirty = true;
}

if (tribRefineGrid) {
  tribRefineGrid.addEventListener('scroll', markTribQiLayoutDirty, { passive: true });
}
window.addEventListener('resize', markTribQiLayoutDirty, { passive: true });

function initTribQiStarfield() {
  const motes = [];
  const count = 88;
  for (let i = 0; i < count; i++) {
    motes.push({
      rank: i / count,
      orbitR: 0.12 + Math.pow(Math.random(), 0.78) * 0.50,
      angle: Math.random() * Math.PI * 2,
      speed: (0.14 + Math.random() * 0.28) * (i % 5 === 0 ? -0.75 : 1),
      size: 1.0 + Math.random() * 2.0,
      twinkle: Math.random() * Math.PI * 2,
      paletteIdx: i % 4
    });
  }
  const orbStars = [];
  for (let i = 0; i < 12; i++) {
    orbStars.push({
      angle: (i / 12) * Math.PI * 2,
      tilt: ((i % 3) - 1) * 0.42 + (i % 2 === 0 ? 0.12 : -0.14),
      ecc: 0.36 + (i % 4) * 0.08,
      orbitScale: 1.38 + (i % 3) * 0.22,
      speedMul: (0.82 + (i % 4) * 0.14) * (i % 4 === 3 ? -0.88 : 1),
      size: 1.8 + (i % 3) * 0.75,
      phase: i * 0.9
    });
  }
  tribQiVfx = {
    motes,
    orbStars,
    streams: [],
    sparks: [],
    rings: [],
    banners: [],
    time: 0,
    orbSurge: 0,
    orbDrain: 0
  };
  tribQiLayoutDirty = true;
}

function refreshTribQiLayout() {
  if (!tribRefineModal) return null;
  const mr = tribRefineModal.getBoundingClientRect();
  const mw = Math.max(300, mr.width || tribRefineModal.clientWidth || 880);
  const mh = Math.max(260, mr.height || tribRefineModal.clientHeight || 520);
  const ar = tribQiAltar ? tribQiAltar.getBoundingClientRect() : null;
  const gr = tribRefineGrid ? tribRefineGrid.getBoundingClientRect() : null;

  const altarH = (ar && ar.height > 20) ? ar.height : 96;
  const orbX = (ar && ar.width > 20) ? (ar.left - mr.left) + ar.width * 0.5 : mw * 0.5;
  const orbY = (ar && ar.height > 20) ? (ar.top - mr.top) + ar.height * 0.47 : mh * 0.21;
  const gridTopY = (gr && gr.height > 10) ? (gr.top - mr.top) : (orbY + altarH * 0.52);
  const gridCenterX = (gr && gr.width > 20) ? (gr.left - mr.left) + gr.width * 0.5 : mw * 0.5;

  const cards = [];
  if (tribRefineGrid) {
    for (let i = 0; i < tribRefineGrid.children.length; i++) {
      const cardEl = tribRefineGrid.children[i];
      const cr = cardEl.getBoundingClientRect();
      const emb = cardEl.querySelector('.root-emblem');
      const er = emb ? emb.getBoundingClientRect() : null;
      const topX = (cr.left - mr.left) + cr.width * 0.5;
      const topY = (cr.top - mr.top) + 1.5;
      const centerX = topX;
      const centerY = (cr.top - mr.top) + cr.height * 0.44;
      const emblemX = (er && er.width > 8) ? (er.left - mr.left) + er.width * 0.5 : centerX;
      const emblemY = (er && er.height > 8) ? (er.top - mr.top) + er.height * 0.5 : centerY;
      cards.push({ topX, topY, centerX, centerY, emblemX, emblemY, rectTop: cr.top - mr.top, rectH: cr.height });
    }
  }
  const isThreeCol = cards.length >= 2 && Math.abs(cards[0].rectTop - cards[1].rectTop) < 30;
  tribQiLayout = { mw, mh, altarH, orbX, orbY, gridTopY, gridCenterX, isThreeCol, cards };
  tribQiLayoutDirty = false;
  return tribQiLayout;
}

function getTribCardCenterInModal(idx) {
  const lay = refreshTribQiLayout();
  if (!lay) return { x: 450, y: 270, orbX: 450, orbY: 110, w: 900, h: 520 };
  const c = lay.cards[idx];
  if (!c) return { x: lay.mw * 0.5, y: lay.mh * 0.56, orbX: lay.orbX, orbY: lay.orbY, w: lay.mw, h: lay.mh };
  return {
    x: c.emblemX,
    y: c.emblemY,
    centerX: c.centerX,
    centerY: c.centerY,
    topX: c.topX,
    topY: c.topY,
    orbX: lay.orbX,
    orbY: lay.orbY,
    w: lay.mw,
    h: lay.mh
  };
}

function spawnTribRefineStreams(fromX, fromY, toX, toY, count, colors, durMin = 0.24, durMax = 0.44, spreadScale = 1) {
  for (let i = 0; i < count; i++) {
    const spreadA = Math.random() * Math.PI * 2;
    const spreadR = (8 + Math.random() * 44) * spreadScale;
    const sx = fromX + Math.cos(spreadA) * spreadR;
    const sy = fromY + Math.sin(spreadA) * spreadR * 0.72;
    const bend = (Math.random() - 0.5) * 150;
    const midX = (sx + toX) * 0.5 + bend;
    const midY = (sy + toY) * 0.5 + (Math.random() - 0.5) * 70;
    const dur = durMin + Math.random() * (durMax - durMin);
    tribQiVfx.streams.push({
      sx, sy, cx: midX, cy: midY,
      tx: toX + (Math.random() - 0.5) * 20,
      ty: toY + (Math.random() - 0.5) * 20,
      t: -Math.random() * 0.10,
      dur,
      size: 2.2 + Math.random() * 2.5,
      color: colors[i % colors.length]
    });
  }
}

function spawnTribCardBurst(x, y, colors, count, speed, isShard = false) {
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
    const sp = (0.35 + Math.random() * 0.85) * speed;
    const life = (isShard ? 0.45 : 0.52) + Math.random() * 0.25;
    tribQiVfx.sparks.push({
      x, y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - (isShard ? 15 : 28),
      r: isShard ? (2.6 + Math.random() * 3.4) : (1.8 + Math.random() * 2.6),
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 11,
      shard: isShard,
      color: colors[i % colors.length],
      life, maxLife: life
    });
  }
}

function evalCubicBezier(t, p0x, p0y, p1x, p1y, p2x, p2y, p3x, p3y) {
  const u = 1 - t;
  const uu = u * u, uuu = uu * u;
  const tt = t * t, ttt = tt * t;
  return {
    x: uuu * p0x + 3 * uu * t * p1x + 3 * u * tt * p2x + ttt * p3x,
    y: uuu * p0y + 3 * uu * t * p1y + 3 * u * tt * p2y + ttt * p3y
  };
}

function getTribOrbPalette(q) {
  if (q >= 100) {
    return {
      id: 'vast',
      core: '#ffffff',
      inner: '#fef08a',
      mid: '#f59e0b',
      rim: '#c084fc',
      aura1: 'rgba(253, 224, 71, 0.44)',
      aura2: 'rgba(192, 132, 252, 0.30)',
      aura3: 'rgba(56, 189, 248, 0.14)',
      lineMain: '#fde047',
      lineGlow: 'rgba(192, 132, 252, 0.45)',
      starCols: ['#ffffff', '#fef08a', '#e879f9', '#7dd3fc'],
      starCount: 12,
      orbitSpeed: 2.15,
      haloMul: 2.65
    };
  }
  if (q >= 60) {
    return {
      id: 'abundant',
      core: '#f0fdfa',
      inner: '#99f6e4',
      mid: '#38bdf8',
      rim: '#0284c7',
      aura1: 'rgba(94, 234, 212, 0.36)',
      aura2: 'rgba(56, 189, 248, 0.22)',
      aura3: 'rgba(14, 165, 233, 0.08)',
      lineMain: '#5eead4',
      lineGlow: 'rgba(56, 189, 248, 0.38)',
      starCols: ['#ecfeff', '#5eead4', '#7dd3fc', '#bae6fd'],
      starCount: 8,
      orbitSpeed: 1.38,
      haloMul: 2.20
    };
  }
  if (q >= 20) {
    return {
      id: 'thin',
      core: '#fffbeb',
      inner: '#fcd34d',
      mid: '#d97706',
      rim: '#78350f',
      aura1: 'rgba(251, 191, 36, 0.26)',
      aura2: 'rgba(217, 119, 6, 0.13)',
      aura3: 'rgba(120, 53, 15, 0.04)',
      lineMain: '#fbbf24',
      lineGlow: 'rgba(245, 158, 11, 0.28)',
      starCols: ['#fef3c7', '#fbbf24', '#fdba74', '#cbd5e1'],
      starCount: 4,
      orbitSpeed: 0.68,
      haloMul: 1.65
    };
  }
  return {
    id: 'depleted',
    core: '#ffe4e6',
    inner: '#fb7185',
    mid: '#be123c',
    rim: '#4c0519',
    aura1: 'rgba(244, 63, 94, 0.24)',
    aura2: 'rgba(159, 18, 57, 0.11)',
    aura3: 'rgba(76, 5, 25, 0.02)',
    lineMain: '#fb7185',
    lineGlow: 'rgba(225, 29, 72, 0.24)',
    starCols: ['#fda4af', '#fb7185'],
    starCount: q >= 6 ? 2 : (q > 0 ? 1 : 0),
    orbitSpeed: 0.34,
    haloMul: 1.35
  };
}

function drawTribSupplyLine(ctx, p0x, p0y, p1x, p1y, p2x, p2y, p3x, p3y, opts) {
  const { color, glow, width, alpha, dashOffset, beadCount, reverse, time, socketR } = opts;
  ctx.save();
  ctx.lineCap = 'round';

  // Soft outer glow conduit
  ctx.globalAlpha = alpha * 0.42;
  ctx.strokeStyle = glow;
  ctx.lineWidth = width * 2.5;
  ctx.beginPath();
  ctx.moveTo(p0x, p0y);
  ctx.bezierCurveTo(p1x, p1y, p2x, p2y, p3x, p3y);
  ctx.stroke();

  // Base subtle solid guide thread
  ctx.globalAlpha = alpha * 0.34;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1, width * 0.72);
  ctx.beginPath();
  ctx.moveTo(p0x, p0y);
  ctx.bezierCurveTo(p1x, p1y, p2x, p2y, p3x, p3y);
  ctx.stroke();

  // Animated flowing dashed energy core
  ctx.globalAlpha = alpha * 0.94;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.setLineDash([7, 9]);
  ctx.lineDashOffset = dashOffset;
  ctx.beginPath();
  ctx.moveTo(p0x, p0y);
  ctx.bezierCurveTo(p1x, p1y, p2x, p2y, p3x, p3y);
  ctx.stroke();
  ctx.setLineDash([]);

  // Travelling spirit light beads along the curve
  for (let b = 0; b < beadCount; b++) {
    const rawT = (time * (reverse ? 1.15 : 0.72) + b / beadCount) % 1;
    const bt = reverse ? (1 - rawT) : rawT;
    const pt = evalCubicBezier(bt, p0x, p0y, p1x, p1y, p2x, p2y, p3x, p3y);
    const fade = Math.sin(bt * Math.PI);
    ctx.globalAlpha = alpha * fade * 0.95;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, width * 1.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, width * 0.72, 0, Math.PI * 2);
    ctx.fill();
  }

  // Luminous socket anchor gem at target card top-center
  if (socketR > 0) {
    ctx.globalAlpha = alpha * 0.45;
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(p3x, p3y, socketR * 2.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = alpha * 0.95;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(p3x, p3y, socketR, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(p3x, p3y, socketR * 0.48, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawTribQiCanvas(dt) {
  if (!tribRefineModal || !tribRefineState) return;
  const mw = Math.max(300, tribRefineModal.clientWidth || 880);
  const mh = Math.max(260, tribRefineModal.clientHeight || 520);
  if (tribQiLayoutDirty || !tribQiLayout || Math.abs(tribQiLayout.mw - mw) > 2 || Math.abs(tribQiLayout.mh - mh) > 2) {
    refreshTribQiLayout();
  }
  const lay = tribQiLayout;
  if (!lay) return;

  const pxRatio = Math.min(window.devicePixelRatio || 1, 2);
  const targetW = Math.floor(mw * pxRatio), targetH = Math.floor(mh * pxRatio);

  const st = tribRefineState;
  st.visualQi = (typeof st.visualQi === 'number')
    ? (st.visualQi + (st.spiritQi - st.visualQi) * Math.min(1, dt * 5.4))
    : st.spiritQi;

  const previewTarget = (typeof st.hoverPreviewQi === 'number')
    ? (st.visualQi + (st.hoverPreviewQi - st.visualQi) * 0.72)
    : st.visualQi;
  st.orbDisplayQi = (typeof st.orbDisplayQi === 'number')
    ? (st.orbDisplayQi + (previewTarget - st.orbDisplayQi) * Math.min(1, dt * 8.5))
    : st.visualQi;

  tribQiVfx.time += dt;
  tribQiVfx.orbSurge = Math.max(0, tribQiVfx.orbSurge - dt * 1.9);
  tribQiVfx.orbDrain = Math.max(0, tribQiVfx.orbDrain - dt * 2.8);

  const vQi = Math.max(0, st.orbDisplayQi);
  const norm = Math.min(1.30, vQi / 100);
  const pal = getTribOrbPalette(vQi);
  const t = tribQiVfx.time;

  // === Layer 1: Background ambient starfield (z-index: 0, behind cards) ===
  if (tribQiCanvas) {
    if (tribQiCanvas.width !== targetW || tribQiCanvas.height !== targetH) {
      tribQiCanvas.width = targetW;
      tribQiCanvas.height = targetH;
    }
    const bgCtx = tribQiCanvas.getContext('2d');
    if (bgCtx) {
      bgCtx.setTransform(pxRatio, 0, 0, pxRatio, 0, 0);
      bgCtx.clearRect(0, 0, mw, mh);

      const nebR = Math.max(90, Math.min(mw, mh) * (0.20 + norm * 0.34));
      const nebGrad = bgCtx.createRadialGradient(lay.orbX, lay.orbY, 6, lay.orbX, lay.orbY, nebR);
      nebGrad.addColorStop(0, pal.aura2);
      nebGrad.addColorStop(0.55, pal.aura3);
      nebGrad.addColorStop(1, 'rgba(10, 16, 31, 0)');
      bgCtx.fillStyle = nebGrad;
      bgCtx.fillRect(0, 0, mw, mh);

      const activeFrac = Math.max(0.08, Math.min(1, Math.pow(Math.min(1, vQi / 105), 0.78)));
      const speedScale = 0.28 + Math.min(1.25, norm) * 0.85;
      for (const m of tribQiVfx.motes) {
        m.angle += m.speed * speedScale * dt;
        const vis = m.rank <= activeFrac ? 1 : Math.max(0, 1 - (m.rank - activeFrac) * 7.5);
        if (vis <= 0.02) continue;
        const rx = mw * (0.46 * m.orbitR + 0.06);
        const ry = mh * (0.40 * m.orbitR + 0.05);
        const mx = lay.orbX + Math.cos(m.angle) * rx;
        const my = mh * 0.44 + Math.sin(m.angle) * ry;
        const tw = 0.55 + 0.45 * Math.sin(t * 3.1 + m.twinkle);
        bgCtx.save();
        bgCtx.globalAlpha = Math.min(0.75, vis * tw * (0.30 + Math.min(1, norm) * 0.42));
        bgCtx.fillStyle = pal.starCols[m.paletteIdx % pal.starCols.length];
        bgCtx.beginPath();
        bgCtx.arc(mx, my, m.size * (0.72 + Math.min(1.12, norm) * 0.30), 0, Math.PI * 2);
        bgCtx.fill();
        bgCtx.restore();
      }
    }
  }

  // === Layer 2: Foreground FX Canvas (z-index: 12, Spirit Qi Orb + 3 Supply Lines + Unoccluded Streams) ===
  if (!tribQiFxCanvas) return;
  if (tribQiFxCanvas.width !== targetW || tribQiFxCanvas.height !== targetH) {
    tribQiFxCanvas.width = targetW;
    tribQiFxCanvas.height = targetH;
  }
  const fctx = tribQiFxCanvas.getContext('2d');
  if (!fctx) return;
  fctx.setTransform(pxRatio, 0, 0, pxRatio, 0, 0);
  fctx.clearRect(0, 0, mw, mh);

  // Compute Spirit Qi Orb radius (>3.5x visual contrast from Vast -> Depleted, proportional on mobile!)
  let rDesktop;
  if (vQi >= 100) {
    rDesktop = 33 + Math.min(1, (vQi - 100) / 60) * 4;     // 33~37px (浩瀚)
  } else if (vQi >= 60) {
    rDesktop = 23 + ((vQi - 60) / 40) * 10;                // 23~33px (充盈)
  } else if (vQi >= 20) {
    rDesktop = 14 + ((vQi - 20) / 40) * 9;                 // 14~23px (稀薄)
  } else {
    rDesktop = 8.5 + (vQi / 20) * 5.5;                     // 8.5~14px (枯竭)
  }
  const altarScale = Math.max(0.64, Math.min(1.0, lay.altarH / 98));
  const breath = Math.sin(t * (vQi >= 60 ? 2.6 : 4.6)) * (vQi < 20 ? 0.75 : 1.25) * altarScale;
  const surgeMod = 1 + tribQiVfx.orbSurge * 0.22 - tribQiVfx.orbDrain * 0.10;
  const hoverAct = st.hoverAction || null;
  const orbR = Math.max(5.5, (rDesktop * altarScale + breath) * surgeMod);
  const flicker = vQi < 20 ? (0.64 + 0.36 * Math.sin(t * 9.5 + Math.sin(t * 4.1))) : 1.0;

  // 1. Dynamic Bezier Supply Lines (Orb bottom -> alive cards top-center)
  const aliveIndices = [];
  st.cards.forEach((c, idx) => { if (c.alive) aliveIndices.push(idx); });

  if (lay.isThreeCol) {
    for (const idx of aliveIndices) {
      const cRect = lay.cards[idx];
      if (!cRect) continue;
      const isHoverRefine = hoverAct && hoverAct.idx === idx && hoverAct.type === 'refine';
      const isHoverDissolve = hoverAct && hoverAct.idx === idx && hoverAct.type === 'dissolve';
      const isDimmed = hoverAct && hoverAct.idx !== idx;

      const startX = lay.orbX + (idx - 1) * Math.min(11 * altarScale, orbR * 0.42);
      const startY = lay.orbY + orbR * 0.84;
      const endX = cRect.topX;
      const endY = Math.max(lay.gridTopY + 1, cRect.topY);
      const dy = Math.max(20, endY - startY);
      const cp1x = startX + (endX - startX) * 0.16;
      const cp1y = startY + dy * 0.68;
      const cp2x = endX;
      const cp2y = startY + dy * 0.26;

      let lineColor = pal.lineMain;
      let lineGlow = pal.lineGlow;
      let lineW = vQi >= 60 ? 2.0 : (vQi >= 20 ? 1.6 : 1.25);
      let lineAlpha = isDimmed ? 0.30 : (vQi < 20 ? 0.62 * flicker : 0.86);
      let reverse = false;
      let dashSpeed = vQi >= 100 ? 44 : (vQi >= 60 ? 32 : (vQi >= 20 ? 20 : 11));
      let beadCount = vQi >= 60 ? 3 : 2;
      let socketR = 3.2;

      if (isHoverRefine) {
        lineColor = '#fef08a';
        lineGlow = 'rgba(56, 189, 248, 0.72)';
        lineW = 2.8;
        lineAlpha = 1.0;
        dashSpeed = 115;
        beadCount = 5;
        socketR = 4.6;
      } else if (isHoverDissolve) {
        lineColor = '#5eead4';
        lineGlow = 'rgba(253, 224, 71, 0.72)';
        lineW = 2.8;
        lineAlpha = 1.0;
        reverse = true;
        dashSpeed = 118;
        beadCount = 5;
        socketR = 4.6;
      }

      drawTribSupplyLine(fctx, startX, startY, cp1x, cp1y, cp2x, cp2y, endX, endY, {
        color: lineColor,
        glow: lineGlow,
        width: lineW,
        alpha: lineAlpha,
        dashOffset: reverse ? (t * dashSpeed) : (-t * dashSpeed),
        beadCount,
        reverse,
        time: t,
        socketR
      });
    }
  } else if (aliveIndices.length > 0) {
    // 1-column mobile portrait: converging spirit veins from orb bottom into card list entrance
    const count = aliveIndices.length;
    const offsets = count === 3 ? [-1, 0, 1] : (count === 2 ? [-0.65, 0.65] : [0]);
    const endY = lay.gridTopY + 2;
    const startY = lay.orbY + orbR * 0.84;
    const dy = Math.max(16, endY - startY);
    const isRev = hoverAct && hoverAct.type === 'dissolve';
    const isRef = hoverAct && hoverAct.type === 'refine';
    const lineColor = isRev ? '#5eead4' : (isRef ? '#fef08a' : pal.lineMain);
    const lineGlow = isRev ? 'rgba(253, 224, 71, 0.62)' : pal.lineGlow;
    const dashSpeed = (isRev || isRef) ? 95 : (vQi >= 60 ? 36 : 18);

    for (let k = 0; k < offsets.length; k++) {
      const off = offsets[k];
      const sx = lay.orbX + off * Math.max(8, orbR * 0.55);
      const ex = lay.gridCenterX + off * 18;
      const cp1x = sx + off * 22;
      const cp1y = startY + dy * 0.55;
      const cp2x = ex + off * 8;
      const cp2y = startY + dy * 0.35;
      drawTribSupplyLine(fctx, sx, startY, cp1x, cp1y, cp2x, cp2y, ex, endY, {
        color: lineColor,
        glow: lineGlow,
        width: off === 0 ? 2.1 : 1.5,
        alpha: vQi < 20 ? 0.65 * flicker : 0.88,
        dashOffset: isRev ? (t * dashSpeed) : (-t * dashSpeed),
        beadCount: 2,
        reverse: !!isRev,
        time: t + k * 0.27,
        socketR: off === 0 ? 3.5 : 2.3
      });
    }
  }

  // 2. Central Spirit Qi Orb (天地灵气球)
  const ox = lay.orbX, oy = lay.orbY;
  fctx.save();
  fctx.globalAlpha = flicker;

  // 2a. Wide Outer Halo (extra bright on dissolve hover or recycle surge)
  const dissolveBright = (hoverAct && hoverAct.type === 'dissolve') ? 0.28 : 0;
  const haloR = orbR * (pal.haloMul + tribQiVfx.orbSurge * 0.65 + dissolveBright * 0.8);
  const auraGrad = fctx.createRadialGradient(ox, oy, orbR * 0.2, ox, oy, haloR);
  auraGrad.addColorStop(0, (hoverAct && hoverAct.type === 'dissolve') ? 'rgba(94, 234, 212, 0.55)' : pal.aura1);
  auraGrad.addColorStop(0.45, pal.aura2);
  auraGrad.addColorStop(0.78, pal.aura3);
  auraGrad.addColorStop(1, 'rgba(10, 16, 31, 0)');
  fctx.fillStyle = auraGrad;
  fctx.beginPath();
  fctx.arc(ox, oy, haloR, 0, Math.PI * 2);
  fctx.fill();

  // 2b. Rotating Celestial Rings around the orb
  if (vQi >= 20) {
    fctx.save();
    fctx.translate(ox, oy);
    fctx.rotate(-0.18);
    fctx.scale(1.68, 0.52);
    fctx.rotate(t * (vQi >= 100 ? 0.85 : (vQi >= 60 ? 0.52 : 0.24)));
    fctx.strokeStyle = vQi >= 100 ? 'rgba(253, 224, 71, 0.52)' : (vQi >= 60 ? 'rgba(94, 234, 212, 0.42)' : 'rgba(251, 191, 36, 0.28)');
    fctx.lineWidth = vQi >= 100 ? 1.8 : 1.3;
    fctx.setLineDash([10, 7]);
    fctx.beginPath();
    fctx.arc(0, 0, orbR * 1.18, 0, Math.PI * 2);
    fctx.stroke();
    fctx.setLineDash([]);
    fctx.restore();

    if (vQi >= 60) {
      fctx.save();
      fctx.translate(ox, oy);
      fctx.rotate(0.24);
      fctx.scale(1.88, 0.44);
      fctx.rotate(-t * (vQi >= 100 ? 0.62 : 0.36));
      fctx.strokeStyle = vQi >= 100 ? 'rgba(192, 132, 252, 0.48)' : 'rgba(56, 189, 248, 0.34)';
      fctx.lineWidth = 1.3;
      fctx.setLineDash([6, 9]);
      fctx.beginPath();
      fctx.arc(0, 0, orbR * 1.24, 0, Math.PI * 2);
      fctx.stroke();
      fctx.setLineDash([]);
      fctx.restore();
    }
  }

  // 2c. Back-half Orbiting Spirit Stars
  const starCount = pal.starCount;
  const starPositions = [];
  for (let i = 0; i < starCount; i++) {
    const os = tribQiVfx.orbStars[i];
    const ang = os.angle + t * pal.orbitSpeed * os.speedMul;
    const rx = orbR * os.orbitScale * 1.22;
    const ry = orbR * os.orbitScale * os.ecc;
    const lx = Math.cos(ang) * rx;
    const ly = Math.sin(ang) * ry;
    const ct = Math.cos(os.tilt), stTilt = Math.sin(os.tilt);
    const sx = ox + lx * ct - ly * stTilt;
    const sy = oy + lx * stTilt + ly * ct;
    const depth = Math.sin(ang); // <0 behind orb, >=0 in front
    starPositions.push({ sx, sy, depth, size: os.size * altarScale, col: pal.starCols[i % pal.starCols.length], phase: os.phase });
  }

  for (const sp of starPositions) {
    if (sp.depth >= 0) continue;
    const tw = 0.65 + 0.35 * Math.sin(t * 5 + sp.phase);
    fctx.save();
    fctx.globalAlpha = 0.48 * tw * flicker;
    fctx.fillStyle = sp.col;
    fctx.beginPath();
    fctx.arc(sp.sx, sp.sy, sp.size * 0.82, 0, Math.PI * 2);
    fctx.fill();
    fctx.restore();
  }

  // 2d. Solid 3D Luminous Orb Body
  const bodyGrad = fctx.createRadialGradient(
    ox - orbR * 0.28, oy - orbR * 0.28, orbR * 0.08,
    ox, oy, orbR
  );
  bodyGrad.addColorStop(0, pal.core);
  bodyGrad.addColorStop(0.32, pal.inner);
  bodyGrad.addColorStop(0.72, pal.mid);
  bodyGrad.addColorStop(1, pal.rim);
  fctx.fillStyle = bodyGrad;
  fctx.beginPath();
  fctx.arc(ox, oy, orbR, 0, Math.PI * 2);
  fctx.fill();

  // Crisp bright rim & inner crescent sheen
  fctx.strokeStyle = (hoverAct && hoverAct.type === 'dissolve') ? 'rgba(153, 246, 228, 0.92)' : pal.inner;
  fctx.lineWidth = vQi >= 60 ? 1.8 : 1.1;
  fctx.globalAlpha = (vQi >= 20 ? 0.72 : 0.45) * flicker;
  fctx.beginPath();
  fctx.arc(ox, oy, orbR - 0.6, 0, Math.PI * 2);
  fctx.stroke();

  if (vQi >= 20) {
    fctx.save();
    fctx.translate(ox, oy);
    fctx.rotate(t * (vQi >= 100 ? 1.2 : 0.65));
    fctx.globalAlpha = 0.36;
    fctx.strokeStyle = '#ffffff';
    fctx.lineWidth = Math.max(1.2, orbR * 0.08);
    fctx.lineCap = 'round';
    fctx.beginPath();
    fctx.arc(0, 0, orbR * 0.64, -0.7, 0.9);
    fctx.stroke();
    fctx.beginPath();
    fctx.arc(0, 0, orbR * 0.42, 2.1, 3.5);
    fctx.stroke();
    fctx.restore();
  }

  // 2e. Front-half Orbiting Spirit Stars
  for (const sp of starPositions) {
    if (sp.depth < 0) continue;
    const tw = 0.70 + 0.30 * Math.sin(t * 5.2 + sp.phase);
    fctx.save();
    fctx.globalAlpha = 0.35 * tw * flicker;
    fctx.fillStyle = sp.col;
    fctx.beginPath();
    fctx.arc(sp.sx, sp.sy, sp.size * 2.1, 0, Math.PI * 2);
    fctx.fill();
    fctx.globalAlpha = 0.96 * tw * flicker;
    fctx.fillStyle = sp.col;
    fctx.beginPath();
    fctx.arc(sp.sx, sp.sy, sp.size, 0, Math.PI * 2);
    fctx.fill();
    fctx.fillStyle = '#ffffff';
    fctx.beginPath();
    fctx.arc(sp.sx, sp.sy, sp.size * 0.48, 0, Math.PI * 2);
    fctx.fill();
    fctx.restore();
  }
  fctx.restore();

  // 3. Unoccluded Top-Layer Flying Spirit Streams
  for (let i = tribQiVfx.streams.length - 1; i >= 0; i--) {
    const s = tribQiVfx.streams[i];
    s.t += dt / s.dur;
    if (s.t < 0) continue;
    if (s.t >= 1) { tribQiVfx.streams.splice(i, 1); continue; }
    const u = 1 - s.t;
    const px = u * u * s.sx + 2 * u * s.t * s.cx + s.t * s.t * s.tx;
    const py = u * u * s.sy + 2 * u * s.t * s.cy + s.t * s.t * s.ty;
    const tPrev = Math.max(0, s.t - 0.13);
    const uPrev = 1 - tPrev;
    const tx0 = uPrev * uPrev * s.sx + 2 * uPrev * tPrev * s.cx + tPrev * tPrev * s.tx;
    const ty0 = uPrev * uPrev * s.sy + 2 * uPrev * tPrev * s.cy + tPrev * tPrev * s.ty;
    const segAlpha = Math.sin(s.t * Math.PI);
    fctx.save();
    fctx.lineCap = 'round';
    fctx.strokeStyle = s.color;
    fctx.lineWidth = s.size * 2.2;
    fctx.globalAlpha = segAlpha * 0.32;
    fctx.beginPath();
    fctx.moveTo(tx0, ty0);
    fctx.lineTo(px, py);
    fctx.stroke();

    fctx.lineWidth = s.size;
    fctx.globalAlpha = segAlpha * 0.96;
    fctx.beginPath();
    fctx.moveTo(tx0, ty0);
    fctx.lineTo(px, py);
    fctx.stroke();

    fctx.fillStyle = '#ffffff';
    fctx.beginPath();
    fctx.arc(px, py, s.size * 0.72, 0, Math.PI * 2);
    fctx.fill();
    fctx.restore();
  }

  // 4. Upgrade / Leap / Dissolve Shock-Rings
  for (let i = tribQiVfx.rings.length - 1; i >= 0; i--) {
    const rg = tribQiVfx.rings[i];
    rg.life -= dt;
    if (rg.life <= 0) { tribQiVfx.rings.splice(i, 1); continue; }
    const p = 1 - rg.life / rg.maxLife;
    const curR = rg.r + (rg.maxR - rg.r) * (1 - Math.pow(1 - p, 2.2));
    fctx.save();
    fctx.globalAlpha = (1 - p) * 0.92;
    fctx.strokeStyle = rg.color;
    fctx.lineWidth = rg.width * (1 - p * 0.45);
    fctx.beginPath();
    fctx.arc(rg.x, rg.y, curR, 0, Math.PI * 2);
    fctx.stroke();
    fctx.restore();
  }

  // 5. Radial Sparks & Shattered Crystal Shards
  for (let i = tribQiVfx.sparks.length - 1; i >= 0; i--) {
    const sp = tribQiVfx.sparks[i];
    sp.life -= dt;
    if (sp.life <= 0) { tribQiVfx.sparks.splice(i, 1); continue; }
    sp.x += sp.vx * dt;
    sp.y += sp.vy * dt;
    sp.vx *= 0.93;
    sp.vy = sp.vy * 0.93 + (sp.shard ? 180 * dt : -18 * dt);
    sp.rot += sp.vrot * dt;
    fctx.save();
    fctx.globalAlpha = Math.max(0, sp.life / sp.maxLife);
    fctx.translate(sp.x, sp.y);
    fctx.rotate(sp.rot);
    fctx.fillStyle = sp.color;
    if (sp.shard) {
      fctx.beginPath();
      fctx.moveTo(0, -sp.r * 1.4);
      fctx.lineTo(sp.r, sp.r * 0.8);
      fctx.lineTo(-sp.r * 0.9, sp.r * 1.1);
      fctx.closePath();
      fctx.fill();
    } else {
      fctx.beginPath();
      fctx.arc(0, 0, sp.r, 0, Math.PI * 2);
      fctx.fill();
    }
    fctx.restore();
  }

  // 6. Floating Callouts (minimal, paren-free)
  for (let i = tribQiVfx.banners.length - 1; i >= 0; i--) {
    const bn = tribQiVfx.banners[i];
    bn.life -= dt;
    if (bn.life <= 0) { tribQiVfx.banners.splice(i, 1); continue; }
    bn.y += bn.vy * dt;
    fctx.save();
    fctx.globalAlpha = Math.min(1, (bn.life / bn.maxLife) * 1.35);
    fctx.font = '900 13.5px sans-serif';
    fctx.textAlign = 'center';
    fctx.textBaseline = 'middle';
    fctx.lineWidth = 3.5;
    fctx.strokeStyle = 'rgba(9, 12, 24, 0.95)';
    fctx.strokeText(bn.text, bn.x, bn.y);
    fctx.fillStyle = bn.color;
    fctx.fillText(bn.text, bn.x, bn.y);
    fctx.restore();
  }
}

function setTribHoverPreview(idx, actType) {
  if (state !== 'trib_refine' || !tribRefineState || !player || !tribRefineGrid) return;
  const st = tribRefineState;
  const cardsEls = tribRefineGrid.children;

  // Clear previous card hover highlight
  for (let i = 0; i < cardsEls.length; i++) {
    cardsEls[i].classList.remove('hover-refine', 'hover-dissolve');
  }

  if (idx === null || !actType) {
    st.hoverAction = null;
    st.hoverPreviewQi = null;
    // Restore active pulse or clear delta spans
    const now = performance.now();
    st.cards.forEach((c, j) => {
      const cardEl = cardsEls[j];
      if (!cardEl) return;
      const deltaEl = cardEl.querySelector('.refine-rate-delta');
      if (!deltaEl) return;
      if (c.ratePulse && now < c.ratePulse.until && c.ratePulse.delta !== 0) {
        deltaEl.textContent = c.ratePulse.delta > 0 ? `↑${c.ratePulse.delta}%` : `↓${Math.abs(c.ratePulse.delta)}%`;
        deltaEl.className = `refine-rate-delta ${c.ratePulse.delta > 0 ? 'pulse-up' : 'pulse-down'}`;
      } else {
        deltaEl.textContent = '';
        deltaEl.className = 'refine-rate-delta';
      }
    });
    return;
  }

  const src = st.cards[idx];
  if (!src || !src.alive || src.tierIdx >= 4) return;
  const curTier = TRIB_REFINE_TIERS[src.tierIdx];
  const previewQi = actType === 'dissolve'
    ? Math.min(TRIB_QI_MAX, st.spiritQi + (curTier.refundQi || 12))
    : Math.max(0, st.spiritQi - (curTier.costNext || 0));

  st.hoverAction = { idx, type: actType };
  st.hoverPreviewQi = previewQi;

  if (cardsEls[idx]) {
    cardsEls[idx].classList.add(actType === 'dissolve' ? 'hover-dissolve' : 'hover-refine');
  }

  const luck = player.luck || 0;
  st.cards.forEach((c, j) => {
    const cardEl = cardsEls[j];
    if (!cardEl) return;
    const deltaEl = cardEl.querySelector('.refine-rate-delta');
    if (!deltaEl) return;
    if (j === idx || !c.alive || c.tierIdx >= 4) {
      deltaEl.textContent = '';
      deltaEl.className = 'refine-rate-delta';
      return;
    }
    const curPct = getTribRefineChancePct(c.tierIdx, st.spiritQi, luck, st.tribNum);
    const nextPct = getTribRefineChancePct(c.tierIdx, previewQi, luck, st.tribNum);
    const diff = nextPct - curPct;
    if (diff > 0) {
      deltaEl.textContent = `↑${diff}%`;
      deltaEl.className = 'refine-rate-delta delta-up';
    } else if (diff < 0) {
      deltaEl.textContent = `↓${Math.abs(diff)}%`;
      deltaEl.className = 'refine-rate-delta delta-down';
    } else {
      deltaEl.textContent = '';
      deltaEl.className = 'refine-rate-delta';
    }
  });
}

function openTribRefine(flawless = false, tribNumOverride = null) {
  if (!player || !tribRefineOverlay) {
    openLevelUp('breakthrough');
    return;
  }
  pointerDrag.active = false;
  state = 'trib_refine';
  tribRefineOpenedAt = performance.now();
  player.laughTimer = 2.4;
  if (flawless) SFX.evolve();
  else SFX.levelup();

  // 抽取 3 张互不重复的 1阶·凡品 根骨胚子，且保底至少 1 张核心战斗根骨（杀伐/灵韵/长生/护道）
  const combatPool = ROOT_LIST.filter((r) => TRIB_CORE_COMBAT_ROOTS.includes(r.id));
  const guaranteed = combatPool[Math.floor(Math.random() * combatPool.length)];
  const restPool = ROOT_LIST.filter((r) => r.id !== guaranteed.id);
  const rawRoots = [guaranteed];
  while (rawRoots.length < 3 && restPool.length > 0) {
    const idx = Math.floor(Math.random() * restPool.length);
    rawRoots.push(restPool.splice(idx, 1)[0]);
  }
  for (let i = rawRoots.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = rawRoots[i]; rawRoots[i] = rawRoots[j]; rawRoots[j] = tmp;
  }
  const picked = rawRoots.map((rt) => ({
    root: rt,
    tierIdx: 0,
    alive: true,
    shattered: false,
    dissolved: false,
    leaped: false,
    animState: '',
    ratePulse: null
  }));

  const initQi = flawless ? TRIB_QI_FLAWLESS : TRIB_QI_BASE;
  const tNum = tribNumOverride || Math.max(1, tribulationsPassed || 1);
  tribRefineState = {
    flawless: !!flawless,
    tribNum: tNum,
    spiritQi: initQi,
    visualQi: initQi,
    orbDisplayQi: initQi,
    hoverAction: null,
    hoverPreviewQi: null,
    justDissolved: false,
    realmName: getDetailedRealmName(),
    cards: picked
  };
  initTribQiStarfield();
  renderTribRefineUI();
  tribRefineOverlay.classList.remove('hidden');
  markTribQiLayoutDirty();
  requestAnimationFrame(() => {
    refreshTribQiLayout();
    drawTribQiCanvas(0.016);
  });
}

function renderTribRefineUI() {
  if (!tribRefineState || !tribRefineGrid || !player) return;
  const st = tribRefineState;
  const qi = st.spiritQi;
  const aliveCards = st.cards.filter((c) => c.alive);
  const aliveCount = aliveCards.length;
  const now = performance.now();

  if (tribRefineTitle) {
    tribRefineTitle.textContent = `🌟 晋升【${st.realmName}】· 灵气淬体`;
  }
  if (tribQiMood) {
    const mood = getTribQiMood(qi, !!st.flawless);
    const flwCls = (st.flawless && qi >= 100) ? ' flawless' : '';
    tribQiMood.className = `trib-qi-mood ${mood.cls}${flwCls}${st.justDissolved ? ' pulse-surge' : ''}`;
    tribQiMood.textContent = mood.label;
  }

  tribRefineGrid.innerHTML = '';
  const pipNames = ['凡', '精', '极', '圣', '神'];
  let hasActivePulse = false;

  st.cards.forEach((c, idx) => {
    const cardEl = document.createElement('div');
    const rt = c.root;
    const curTier = TRIB_REFINE_TIERS[c.tierIdx];
    if (!c.alive) {
      const animCls = c.animState === 'destroyed' ? ' just-destroyed' : '';
      c.animState = '';
      cardEl.className = `trib-refine-card ${c.shattered ? 'is-shattered' : 'is-dissolved'}${animCls}`;
      cardEl.innerHTML = c.shattered
        ? `<div class="refine-dead-ico">💥</div><div class="refine-dead-title">淬体崩碎</div>`
        : `<div class="refine-dead-ico">♻️</div><div class="refine-dead-title">已回收灵气</div>`;
      tribRefineGrid.appendChild(cardEl);
      return;
    }

    const animCls = c.animState === 'leaped'
      ? ' just-leaped'
      : (c.animState === 'upgraded' ? ' just-upgraded' : '');
    const showLeapTag = c.leaped;
    c.animState = '';
    const nextTier = c.tierIdx < 4 ? TRIB_REFINE_TIERS[c.tierIdx + 1] : null;
    const curStats = rt.stats(curTier);
    const nextStats = nextTier ? rt.stats(nextTier) : null;
    const statsHtml = curStats.map(([k, v], sIdx) => {
      const nxtV = nextStats && nextStats[sIdx] && nextStats[sIdx][1] !== v ? nextStats[sIdx][1] : '';
      return `<div class="root-stat-row"><span class="root-stat-k">${k}</span><span class="root-stat-v">${v}${nxtV ? `<span class="refine-stat-next">→ ${nxtV}</span>` : ''}</span></div>`;
    }).join('');

    const pipsHtml = pipNames.map((pn, pIdx) => {
      const cls = pIdx < c.tierIdx ? 'done' : (pIdx === c.tierIdx ? 'current' : '');
      return `<span class="refine-pip ${cls}">${pn}</span>`;
    }).join('');

    const alreadyHasDiv = hasDivineRoot(rt.id);
    const isDivineNow = c.tierIdx === 4;
    const dpCls = isDivineNow ? 'unlocked' : (alreadyHasDiv ? 'owned' : '');
    const dpHead = isDivineNow
      ? '🌟 神品已觉醒'
      : (alreadyHasDiv ? '🔒 神品已激活' : '🔥 5阶·神品觉醒');

    let refineBtnHtml = '';
    if (isDivineNow) {
      refineBtnHtml = `<button type="button" class="btn-refine-up maxed-divine" disabled>✨ 五阶神品极境</button>`;
    } else {
      const chancePct = getTribRefineChancePct(c.tierIdx, qi, player.luck || 0, st.tribNum);
      const rateCls = chancePct >= 62 ? '' : (chancePct >= 35 ? 'mid' : 'low');
      const toDivCls = c.tierIdx === 3 ? ' to-divine' : '';
      let deltaHtml = '';
      let boostCls = '';
      if (c.ratePulse && now < c.ratePulse.until && c.ratePulse.delta !== 0) {
        hasActivePulse = true;
        const d = c.ratePulse.delta;
        deltaHtml = d > 0 ? `↑${d}%` : `↓${Math.abs(d)}%`;
        boostCls = d > 0 ? ' rate-boosted' : '';
      }
      const deltaCls = deltaHtml ? (c.ratePulse.delta > 0 ? ' pulse-up' : ' pulse-down') : '';
      refineBtnHtml = `<button type="button" class="btn-refine-up${toDivCls}" data-act="refine" data-idx="${idx}">
        <span>⚡ 引灵淬体 ➔ ${nextTier.name}</span>
        <span class="refine-rate-pill ${rateCls}${boostCls}"><span class="refine-rate-num">${chancePct}%</span><span class="refine-rate-delta${deltaCls}">${deltaHtml}</span></span>
      </button>`;
    }

    let dissolveBtnHtml = '';
    if (isDivineNow || aliveCount < 2) {
      dissolveBtnHtml = `<button type="button" class="btn-refine-dissolve" disabled><span>♻️ 回收灵气</span></button>`;
    } else {
      const richCls = c.tierIdx >= 2 ? ' rich' : '';
      const stars = '✦'.repeat(Math.min(4, Math.max(1, c.tierIdx + 1)));
      dissolveBtnHtml = `<button type="button" class="btn-refine-dissolve${richCls}" data-act="dissolve" data-idx="${idx}"><span>♻️ 回收灵气</span><span class="dissolve-stars">${stars}</span></button>`;
    }

    cardEl.className = `trib-refine-card ${curTier.css}${animCls}`;
    cardEl.innerHTML = `
      ${showLeapTag ? '<span class="refine-leap-tag">⚡跳阶</span>' : ''}
      <div class="refine-step-pips">${pipsHtml}</div>
      <div class="root-emblem">${rt.svg}</div>
      <div class="root-card-title">${rt.name}</div>
      <span class="root-tier-badge">${curTier.stepLabel} · ${curTier.mult.toFixed(2)}x</span>
      <div class="root-stats-list">${statsHtml}</div>
      <div class="divine-perk-box ${dpCls}">
        <div class="dp-head">${dpHead}</div>
        <div class="dp-desc">${rt.divineDesc}</div>
      </div>
      <div class="refine-actions">
        ${refineBtnHtml}
        ${dissolveBtnHtml}
      </div>
    `;

    const btnUp = cardEl.querySelector('[data-act="refine"]');
    if (btnUp) {
      btnUp.addEventListener('click', () => refineTribCard(idx));
      btnUp.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'touch') return;
        setTribHoverPreview(idx, 'refine');
      });
      btnUp.addEventListener('pointerleave', (e) => {
        if (e.pointerType === 'touch') return;
        setTribHoverPreview(null, null);
      });
    }
    const btnDis = cardEl.querySelector('[data-act="dissolve"]');
    if (btnDis) {
      btnDis.addEventListener('click', () => dissolveTribCard(idx));
      btnDis.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'touch') return;
        setTribHoverPreview(idx, 'dissolve');
      });
      btnDis.addEventListener('pointerleave', (e) => {
        if (e.pointerType === 'touch') return;
        setTribHoverPreview(null, null);
      });
    }

    tribRefineGrid.appendChild(cardEl);
  });

  if (btnTribClaimAll) {
    if (aliveCount > 0) {
      btnTribClaimAll.classList.remove('ash-mode');
      btnTribClaimAll.textContent = '✨ 全部吸收 · 出关';
    } else {
      btnTribClaimAll.classList.add('ash-mode');
      btnTribClaimAll.textContent = '⚱️ 调息出关';
    }
  }

  if (tribRatePulseClearTimer) {
    clearTimeout(tribRatePulseClearTimer);
    tribRatePulseClearTimer = null;
  }
  if (hasActivePulse) {
    tribRatePulseClearTimer = setTimeout(() => {
      tribRatePulseClearTimer = null;
      if (state !== 'trib_refine' || !tribRefineState || !tribRefineGrid) return;
      if (tribRefineState.hoverAction) return;
      const tNow = performance.now();
      tribRefineState.cards.forEach((c, j) => {
        if (c.ratePulse && tNow >= c.ratePulse.until) {
          c.ratePulse = null;
          const cardEl = tribRefineGrid.children[j];
          const deltaEl = cardEl && cardEl.querySelector('.refine-rate-delta');
          if (deltaEl) {
            deltaEl.textContent = '';
            deltaEl.className = 'refine-rate-delta';
          }
        }
      });
    }, 1280);
  }

  markTribQiLayoutDirty();
}

function refineTribCard(idx) {
  if (state !== 'trib_refine' || !tribRefineState || !player) return;
  if (performance.now() - tribRefineOpenedAt < 260) return;
  const st = tribRefineState;
  const c = st.cards[idx];
  if (!c || !c.alive || c.tierIdx >= 4) return;
  const pt = getTribCardCenterInModal(idx);
  const curTier = TRIB_REFINE_TIERS[c.tierIdx];
  const qBefore = st.spiritQi;
  const luck = player.luck || 0;
  const oldPcts = st.cards.map((card) =>
    (card.alive && card.tierIdx < 4) ? getTribRefineChancePct(card.tierIdx, qBefore, luck, st.tribNum) : null
  );
  const chancePct = getTribRefineChancePct(c.tierIdx, qBefore, luck, st.tribNum);
  st.spiritQi = Math.max(0, qBefore - curTier.costNext);
  st.justDissolved = false;
  st.hoverAction = null;
  st.hoverPreviewQi = null;
  tribQiVfx.orbDrain = 1.0;

  spawnTribRefineStreams(pt.orbX, pt.orbY, pt.x, pt.y, 26, ['#7dd3fc', '#fde047', '#e879f9', '#5eead4'], 0.20, 0.36, 0.85);

  const ok = Math.random() * 100 < chancePct;
  if (ok) {
    const leapProb = 0.06 + Math.min(0.04, Math.max(0, luck) * 0.003);
    const canLeap = qBefore >= 95 && (c.tierIdx === 0 || c.tierIdx === 1);
    const leaped = canLeap && Math.random() < leapProb;
    c.tierIdx = Math.min(4, c.tierIdx + (leaped ? 2 : 1));
    c.leaped = leaped;
    c.animState = leaped ? 'leaped' : 'upgraded';
    const tierColMap = ['#94a3b8', '#38bdf8', '#c084fc', '#fde047', '#fb7185'];
    const tCol = tierColMap[c.tierIdx] || '#fde047';
    if (leaped) {
      tribQiVfx.rings.push(
        { x: pt.x, y: pt.y, r: 16, maxR: 155, color: '#fde047', width: 4.0, life: 0.52, maxLife: 0.52 },
        { x: pt.x, y: pt.y, r: 10, maxR: 120, color: '#e879f9', width: 2.8, life: 0.44, maxLife: 0.44 }
      );
      spawnTribCardBurst(pt.x, pt.y, ['#fde047', '#e879f9', '#7dd3fc', '#ffffff'], 36, 215, false);
      tribQiVfx.banners.push({ x: pt.x, y: pt.y - 34, vy: -32, text: `⚡ 跳阶 · ${TRIB_REFINE_TIERS[c.tierIdx].name}`, color: '#fef08a', life: 1.0, maxLife: 1.0 });
      SFX.evolve();
    } else if (c.tierIdx === 4) {
      tribQiVfx.rings.push(
        { x: pt.x, y: pt.y, r: 18, maxR: 185, color: '#fb7185', width: 4.6, life: 0.58, maxLife: 0.58 },
        { x: pt.x, y: pt.y, r: 12, maxR: 140, color: '#fde047', width: 3.2, life: 0.48, maxLife: 0.48 }
      );
      spawnTribCardBurst(pt.x, pt.y, ['#fb7185', '#fde047', '#ffffff', '#f43f5e'], 46, 245, false);
      tribQiVfx.banners.push({ x: pt.x, y: pt.y - 34, vy: -30, text: '🌟 神品觉醒', color: '#fef08a', life: 1.1, maxLife: 1.1 });
      SFX.evolve();
    } else {
      tribQiVfx.rings.push({ x: pt.x, y: pt.y, r: 14, maxR: 122, color: tCol, width: 3.0, life: 0.40, maxLife: 0.40 });
      spawnTribCardBurst(pt.x, pt.y, [tCol, '#ffffff', '#fef08a'], 22, 165, false);
      tribQiVfx.banners.push({ x: pt.x, y: pt.y - 28, vy: -26, text: `✦ ${TRIB_REFINE_TIERS[c.tierIdx].name}`, color: tCol, life: 0.78, maxLife: 0.78 });
      if (c.tierIdx >= 3) SFX.evolve();
      else SFX.levelup();
    }
  } else {
    c.alive = false;
    c.shattered = true;
    c.animState = 'destroyed';
    tribQiVfx.rings.push({ x: pt.x, y: pt.y, r: 12, maxR: 118, color: '#fb7185', width: 3.2, life: 0.36, maxLife: 0.36 });
    spawnTribCardBurst(pt.x, pt.y, ['#fb7185', '#f43f5e', '#94a3b8', '#475569'], 28, 195, true);
    tribQiVfx.banners.push({ x: pt.x, y: pt.y - 26, vy: -22, text: '💥 淬体崩碎', color: '#fda4af', life: 0.80, maxLife: 0.80 });
    SFX.shieldBreak();
  }

  // Record rate delta pulse on other alive cards
  const pulseUntil = performance.now() + 1250;
  st.cards.forEach((card, j) => {
    if (j === idx || !card.alive || card.tierIdx >= 4 || oldPcts[j] === null) {
      card.ratePulse = null;
      return;
    }
    const newPct = getTribRefineChancePct(card.tierIdx, st.spiritQi, luck, st.tribNum);
    const diff = newPct - oldPcts[j];
    card.ratePulse = diff !== 0 ? { delta: diff, until: pulseUntil } : null;
  });

  renderTribRefineUI();
}

function dissolveTribCard(idx) {
  if (state !== 'trib_refine' || !tribRefineState || !player) return;
  if (performance.now() - tribRefineOpenedAt < 260) return;
  const st = tribRefineState;
  const aliveCount = st.cards.filter((x) => x.alive).length;
  const c = st.cards[idx];
  if (!c || !c.alive || c.tierIdx >= 4 || aliveCount < 2) return;
  const pt = getTribCardCenterInModal(idx);
  const curTier = TRIB_REFINE_TIERS[c.tierIdx];
  const refund = curTier.refundQi || 12;
  const qBefore = st.spiritQi;
  const luck = player.luck || 0;
  const oldPcts = st.cards.map((card) =>
    (card.alive && card.tierIdx < 4) ? getTribRefineChancePct(card.tierIdx, qBefore, luck, st.tribNum) : null
  );

  c.alive = false;
  c.dissolved = true;
  st.spiritQi = Math.min(TRIB_QI_MAX, st.spiritQi + refund);
  st.justDissolved = true;
  st.hoverAction = null;
  st.hoverPreviewQi = null;
  tribQiVfx.orbSurge = 1.0;

  const streamCntByTier = [18, 28, 42, 56];
  const streamCnt = streamCntByTier[Math.min(3, Math.max(0, c.tierIdx))] || 20;
  const streamCols = c.tierIdx >= 2
    ? ['#fde047', '#5eead4', '#99f6e4', '#7dd3fc']
    : ['#5eead4', '#7dd3fc', '#fde047'];
  spawnTribRefineStreams(pt.x, pt.y, pt.orbX, pt.orbY, streamCnt, streamCols, 0.28, 0.50, 0.9);
  tribQiVfx.rings.push(
    { x: pt.orbX, y: pt.orbY, r: 16, maxR: 138, color: c.tierIdx >= 2 ? '#fde047' : '#5eead4', width: 3.4, life: 0.50, maxLife: 0.50 },
    { x: pt.orbX, y: pt.orbY, r: 10, maxR: 96, color: '#99f6e4', width: 2.2, life: 0.42, maxLife: 0.42 }
  );
  spawnTribCardBurst(pt.orbX, pt.orbY, ['#5eead4', '#fde047', '#ffffff'], 16 + c.tierIdx * 6, 145, false);
  tribQiVfx.banners.push({
    x: pt.x, y: pt.y - 24, vy: -28,
    text: '♻️ 灵气回流',
    color: c.tierIdx >= 2 ? '#fef08a' : '#5eead4',
    life: 0.85, maxLife: 0.85
  });

  // Record rate delta pulse on other alive cards
  const pulseUntil = performance.now() + 1250;
  st.cards.forEach((card, j) => {
    if (j === idx || !card.alive || card.tierIdx >= 4 || oldPcts[j] === null) {
      card.ratePulse = null;
      return;
    }
    const newPct = getTribRefineChancePct(card.tierIdx, st.spiritQi, luck, st.tribNum);
    const diff = newPct - oldPcts[j];
    card.ratePulse = diff !== 0 ? { delta: diff, until: pulseUntil } : null;
  });

  if (c.tierIdx >= 2) SFX.evolve();
  else SFX.gem(5);
  renderTribRefineUI();
}

function claimAllTribCards() {
  if (state !== 'trib_refine' || !tribRefineState || !player) return;
  if (performance.now() - tribRefineOpenedAt < 260) return;
  const aliveCards = tribRefineState.cards.filter((c) => c.alive);
  if (aliveCards.length === 0) {
    const heal = Math.max(10, Math.round(player.maxHp * 0.15));
    player.hp = Math.min(player.maxHp, player.hp + heal);
    tribRefineState = null;
    if (tribRefineOverlay) tribRefineOverlay.classList.add('hidden');
    if (btnPause) btnPause.style.display = '';
    if (btnRestart) btnRestart.style.display = '';
    state = 'playing';
    grantPostChoiceGrace(1.5);
    addFloatText(player.x, player.y - 36, `吞灰调息+${heal}`, '#94a3b8', 15);
    updateHUD();
    flushPendingBreakVfx();
    showToast('💨 三胚尽碎！奶蛙吞纳炉中余灵回复 15% 气血，重整道心再战！', 2.8);
    return;
  }

  let hasDivine = false;
  let awakenedNames = [];
  const gainedLabels = [];
  for (const c of aliveCards) {
    const tier = TRIB_REFINE_TIERS[c.tierIdx];
    applyRoot(c.root.id, tier);
    gainedLabels.push(`${tier.name}·${c.root.short}`);
    if (c.tierIdx === 4) {
      hasDivine = true;
      if (activateDivineRoot(c.root.id)) {
        awakenedNames.push(c.root.name);
      }
    }
  }
  if (hasDivine) {
    SFX.evolve();
    addShockwave({ x: player.x, y: player.y, r: 18, maxR: 230, life: 0.56, maxLife: 0.56, color: '#fb7185' });
  } else {
    SFX.levelup();
  }
  tribRefineState = null;
  if (tribRefineOverlay) tribRefineOverlay.classList.add('hidden');
  if (btnPause) btnPause.style.display = '';
  if (btnRestart) btnRestart.style.display = '';
  state = 'playing';
  grantPostChoiceGrace(1.5);
  updateHUD();
  renderSkillAndBondBar();
  flushPendingBreakVfx();
  if (awakenedNames.length > 0) {
    showToast(`🌟 逆天成神！吸收【${gainedLabels.join(' / ')}】，觉醒【${awakenedNames.join('、')}】神品机制！`, 3.4);
  } else {
    showToast(`✨ 淬体出关！尽收【${gainedLabels.join(' / ')}】入体！`, 2.8);
  }
}
if (btnTribClaimAll) btnTribClaimAll.addEventListener('click', claimAllTribCards);

let lastLevelUpMode = 'root';
if (btnRerollCards) btnRerollCards.addEventListener('click', () => {
  if (state !== 'levelup' || !player || (player.rerolls || 0) <= 0) return;
  player.rerolls--;
  SFX.hit();
  openLevelUp(lastLevelUpMode, false);
});
if (btnSkipLevelUp) btnSkipLevelUp.addEventListener('click', () => {
  if (state !== 'levelup' || !player) return;
  const heal = Math.max(8, Math.round(player.maxHp * 0.15));
  player.hp = Math.min(player.maxHp, player.hp + heal);
  currentLevelUpChoices = [];
  levelOverlay.classList.add('hidden');
  addFloatText(player.x, player.y - 34, `调息+${heal}`, '#4ade80', 15);
  updateHUD();
  if (consumePendingPostCardRefine()) return;
  if (btnPause) btnPause.style.display = '';
  if (btnRestart) btnRestart.style.display = '';
  state = 'playing';
  grantPostChoiceGrace(1.35);
});

function openLevelUp(modeOrChest = 'root', fromTrib = false) {
  pointerDrag.active = false;
  let mode = modeOrChest;
  if (typeof modeOrChest === 'boolean') {
    mode = fromTrib ? 'trib' : (modeOrChest ? 'chest' : (player && player.lv % 2 === 1 ? 'breakthrough' : 'root'));
  }
  lastLevelUpMode = mode;
  if (btnRerollCards) {
    const rem = player ? (player.rerolls ?? 3) : 0;
    btnRerollCards.textContent = `🔄 重随仙缘 (${rem})`;
    btnRerollCards.disabled = rem <= 0;
  }
  state = 'levelup'; player.laughTimer = 2.0; SFX.levelup();

  const choices = [];
  const usedRootIds = new Set();
  const popRoot = (minTierIdx = 0, fixedTier = null) => {
    const avail = ROOT_LIST.filter((r) => !usedRootIds.has(r.id));
    if (avail.length === 0) return null;
    const root = avail[Math.floor(Math.random() * avail.length)];
    usedRootIds.add(root.id);
    return { isRoot: true, root, tier: fixedTier || rollRootTier(minTierIdx) };
  };

  const maxPickCount = (player && hasDivineRoot('qiyun')) ? 4 : 3;
  if (cardsGrid) cardsGrid.classList.toggle('four-cards', maxPickCount === 4);
  if (levelModalBox) levelModalBox.classList.toggle('wide-four-cards', maxPickCount === 4);

  if (mode === 'root') {
    // 逢偶数级普通升级：同轮品阶差不超过 1 档，且元婴后已淘汰凡品垃圾根骨！
    const anchor = rollRootTier(0);
    const anchorIdx = ROOT_TIERS.findIndex((t) => t.id === anchor.id);
    const floorIdx = (player && (player.realmIdx || 0) >= 3) ? 1 : 0;
    const lo = Math.max(floorIdx, anchorIdx - 1), hi = Math.min(ROOT_TIERS.length - 1, anchorIdx);
    while (choices.length < maxPickCount) {
      const tIdx = (choices.length === 0) ? anchorIdx : (lo + Math.floor(Math.random() * (hi - lo + 1)));
      const rtItem = popRoot(floorIdx, ROOT_TIERS[tIdx]);
      if (rtItem) choices.push(rtItem);
      else break;
    }
  } else {
    // 奇数级小境界突破 / 地图大 Boss 宝箱：严格只刷宗门功法、流派质变分支、宗门秘传、超武与合道！
    const dualKey = getDualKey(player.sect, player.subSect);
    const dualReady = !!(dualKey && DUAL_SYNERGIES[dualKey] && !player.dualSynergy
      && getSectPoints(player.sect) >= 3 && getSectPoints(player.subSect) >= 3
      && hasDualTriggerSkills(dualKey));

    const evolutions = Object.values(SKILLS)
      .filter((s) => s.isStarter && isSectSlotted(s.sect)
        && (player.skills[s.id] || 0) >= s.maxLv
        && !player.evolved[s.id]
        && (hasAnySectArt(s.sect) || getSectPoints(s.sect) >= 6))
      .map((sk) => ({ sk, isEvolve: true }));

    // 1. High-priority apex picks (超武进化 / 双宗合道)
    if (evolutions.length > 0 && choices.length < maxPickCount) {
      choices.push(evolutions[Math.floor(Math.random() * evolutions.length)]);
    }
    if (dualReady && choices.length < maxPickCount) {
      choices.push({ isDual: true, dualKey, syn: DUAL_SYNERGIES[dualKey] });
    }

    // 2. Unified Slotted Sect Pool: Skills (Lv < 5) + Skill Branches (Lv >= 3, mutually exclusive) + Sect Secrets (unlearned)
    const sectPool = [];
    for (const sk of Object.values(SKILLS)) {
      if (!isSectSlotted(sk.sect)) continue;
      const lv = player.skills[sk.id] || 0;
      if (lv < sk.maxLv) {
        sectPool.push({ sk, isEvolve: false, key: `sk:${sk.id}`, weight: lv === 0 ? 1.45 : 1.05 });
      }
    }
    for (const [skillId, brList] of Object.entries(SKILL_BRANCHES)) {
      const sk = SKILLS[skillId];
      if (!sk || !isSectSlotted(sk.sect)) continue;
      if ((player.skills[skillId] || 0) >= 3 && !player.branches[skillId]) {
        for (const br of brList) {
          sectPool.push({ isBranch: true, branch: br, key: `br:${br.id}`, weight: (mode === 'trib' || mode === 'chest') ? 1.55 : 1.35 });
        }
      }
    }
    for (const sec of SECT_SECRET_LIST) {
      if (!isSecretEligible(sec)) continue;
      sectPool.push({ isSecret: true, secret: sec, key: `sec:${sec.id}`, weight: (mode === 'trib' || mode === 'chest') ? 1.35 : 1.15 });
    }

    // Weighted draw without duplicate keys
    const pickedKeys = new Set();
    while (choices.length < maxPickCount && sectPool.length > 0) {
      let totalW = 0;
      for (const it of sectPool) if (!pickedKeys.has(it.key)) totalW += it.weight;
      if (totalW <= 0) break;
      let r = Math.random() * totalW;
      let chosen = null;
      for (const it of sectPool) {
        if (pickedKeys.has(it.key)) continue;
        r -= it.weight;
        if (r <= 0) { chosen = it; break; }
      }
      if (!chosen) break;
      pickedKeys.add(chosen.key);
      choices.push(chosen);
    }

    // Fallback ONLY when slotted sect pool is 100% exhausted -> Saint Root (圣品根骨)
    while (choices.length < maxPickCount) {
      const rtItem = popRoot(3);
      if (rtItem) choices.push(rtItem);
      else break;
    }
  }

  if (choices.length === 0) {
    currentLevelUpChoices = [];
    player.hp = player.maxHp; player.dmgMult += 0.10;
    if (consumePendingPostCardRefine()) return;
    state = 'playing';
    grantPostChoiceGrace(1.35);
    showToast('✨ 根骨功法圆满！全伤害 +10%，气血回满！', 2.2); return;
  }

  currentLevelUpChoices = choices;
  levelUpOpenedAt = performance.now();

  const quote = LAUGH_QUOTES[Math.floor(Math.random() * LAUGH_QUOTES.length)];
  if (mode === 'trib') {
    levelTitle.textContent = pendingPostCardRefine
      ? `⚡ 渡劫大捷（第1/2步 · 天赐宗门仙缘 · ${getDetailedRealmName()}）`
      : `⚡ 渡劫大捷 · 天赐仙缘（${getDetailedRealmName()}）`;
  } else if (mode === 'chest') {
    levelTitle.textContent = '🎁 妖王仙缘宝箱 · 宗门秘传';
  } else if (mode === 'breakthrough') {
    levelTitle.textContent = `🔥 境界突破 · ${getDetailedRealmName()}（Lv.${player.lv} 择宗门秘法）`;
  } else {
    levelTitle.textContent = `✨ 修为精进 Lv.${player.lv} · 淬炼根骨`;
  }
  const keyHint = choices.length >= 4 ? '1 / 2 / 3 / 4' : '1 / 2 / 3';
  levelSub.textContent = `奶蛙仰天捧肚大笑：「${quote}」（点击卡片或按 ${keyHint} 键选择）`;
  cardsGrid.innerHTML = '';

  choices.forEach((item, idx) => {
    const card = document.createElement('div');
    if (item.isDual) {
      const syn = item.syn;
      const s1 = SECTS[player.sect], s2 = SECTS[player.subSect];
      card.className = 'upgrade-card sect-skill-card rarity-immortal';
      card.innerHTML = `
        <div class="skill-banner">
          <span class="skill-banner-cat">🌟 双宗合道</span>
          <span class="skill-banner-lv">禁忌神通</span>
        </div>
        <div class="skill-hero-row">
          <div class="skill-icon-seal">${syn.icon}</div>
          <div class="skill-title-col">
            <div class="skill-hero-name">${syn.name}</div>
            <div class="skill-sect-sub">${s1.icon}${s1.name} × ${s2.icon}${s2.name}</div>
          </div>
        </div>
        <div class="card-desc">${syn.desc}</div>
        <div class="card-bond-hint unlock">★ 主辅双孔与前置功法已齐备，立即觉醒跨宗门神通！</div>
      `;
    } else if (item.isBranch) {
      const br = item.branch;
      const sk = SKILLS[br.skillId];
      const sect = SECTS[br.sect];
      const curPts = getSectPoints(br.sect);
      const curTier = curPts >= 10 ? 3 : (curPts >= 6 ? 2 : (curPts >= 3 ? 1 : 0));
      const nextTier = (curPts + 1) >= 10 ? 3 : ((curPts + 1) >= 6 ? 2 : ((curPts + 1) >= 3 ? 1 : 0));
      const willUnlock = nextTier > curTier;
      const brHint = willUnlock
        ? `★ 选此卡立即激活 ${nextTier} 阶羁绊：${sect.bonds[nextTier - 1]}`
        : '★ 选定后永久改变该功法形态（每门功法仅可择一分支）';
      card.className = `upgrade-card sect-skill-card rarity-branch sect-${br.sect}`;
      card.innerHTML = `
        <div class="skill-banner">
          <span class="skill-banner-cat">⚡ 功法进阶</span>
          <span class="skill-banner-lv">功法分支</span>
        </div>
        <div class="skill-hero-row">
          <div class="skill-icon-seal">${getSkillSvg(br.skillId, false)}</div>
          <div class="skill-title-col">
            <div class="skill-name-row">
              <div class="skill-hero-name">${br.name}</div>
              <span class="skill-pts-pill">${curPts}→${curPts + 1}点</span>
            </div>
            <div class="skill-sect-sub">进阶：${sk ? sk.name : ''} · ${sect.sectName}</div>
          </div>
        </div>
        <div class="card-desc">${br.desc}</div>
        <div class="card-bond-hint unlock">${brHint}</div>
      `;
    } else if (item.isSecret) {
      const sec = item.secret;
      const isUni = sec.sect === 'universal';
      const sect = isUni ? null : SECTS[sec.sect];
      const slotTag = isUni ? '全宗通用' : (player.sect === sec.sect ? '主修' : '辅修');
      const curPts = isUni ? 0 : getSectPoints(sec.sect);
      const curTier = isUni ? 0 : (curPts >= 10 ? 3 : (curPts >= 6 ? 2 : (curPts >= 3 ? 1 : 0)));
      const nextTier = isUni ? 0 : ((curPts + 1) >= 10 ? 3 : ((curPts + 1) >= 6 ? 2 : ((curPts + 1) >= 3 ? 1 : 0)));
      const willUnlock = !isUni && nextTier > curTier;
      const secHint = isUni
        ? '✦ 通用心法，任意宗门均可生效'
        : (willUnlock
            ? `★ 选此卡立即激活 ${nextTier} 阶羁绊：${sect.bonds[nextTier - 1]}`
            : (curTier >= 3 ? `✓ 已满阶羁绊：${sect.bonds[2]}` : `下阶羁绊 ${sect.bonds[curTier]}`));
      card.className = `upgrade-card sect-skill-card rarity-secret ${isUni ? 'rarity-immortal' : `sect-${sec.sect}`}`;
      card.innerHTML = `
        <div class="skill-banner">
          <span class="skill-banner-cat">📜 心法</span>
          <span class="skill-banner-lv">${isUni ? '通用' : '宗门'}</span>
        </div>
        <div class="skill-hero-row">
          <div class="skill-icon-seal">${getSkillSvg(sec.iconSkill || (sect ? sect.starter : 'sword'), false)}</div>
          <div class="skill-title-col">
            <div class="skill-name-row">
              <div class="skill-hero-name">${sec.name}</div>
              ${isUni ? '' : `<span class="skill-pts-pill">${curPts}→${curPts + 1}点</span>`}
            </div>
            <div class="skill-sect-sub">${isUni ? '全宗门通用' : `${sect.sectName} · ${slotTag}`}</div>
          </div>
        </div>
        <div class="card-desc">${sec.desc}</div>
        <div class="card-bond-hint${willUnlock ? ' unlock' : ''}">${secHint}</div>
      `;
    } else if (item.isRoot) {
      const rt = item.root, tier = item.tier;
      const statRows = rt.stats(tier)
        .map(([k, v]) => `<div class="root-stat-row"><span class="root-stat-k">${k}</span><span class="root-stat-v">${v}</span></div>`)
        .join('');
      card.className = `upgrade-card root-card ${tier.css}`;
      card.innerHTML = `
        <div class="root-emblem">${rt.svg}</div>
        <div class="root-card-title">${rt.name}</div>
        <div class="root-tier-badge">${tier.name}</div>
        <div class="root-stats-list">${statRows}</div>
      `;
    } else {
      const sk = item.sk;
      const sect = SECTS[sk.sect];
      const slotTag = player.sect === sk.sect ? '主修' : '辅修';
      const curLv = player.skills[sk.id] || 0;
      const curPts = getSectPoints(sk.sect);
      const nextPts = curPts + (item.isEvolve ? 2 : 1);
      const curTier = curPts >= 10 ? 3 : (curPts >= 6 ? 2 : (curPts >= 3 ? 1 : 0));
      const nextTier = nextPts >= 10 ? 3 : (nextPts >= 6 ? 2 : (nextPts >= 3 ? 1 : 0));
      const willUnlock = nextTier > curTier;
      const targetTierIdx = Math.min(2, willUnlock ? nextTier - 1 : curTier);
      const bondHintHtml = `<div class="card-bond-hint${willUnlock ? ' unlock' : ''}">${
        willUnlock
          ? `★ 选此卡立即激活 ${nextTier} 阶羁绊：${sect.bonds[nextTier - 1]}`
          : (curTier >= 3 ? `✓ 已满阶羁绊：${sect.bonds[2]}` : `下阶羁绊 ${sect.bonds[targetTierIdx]}`)
      }</div>`;

      card.className = `upgrade-card sect-skill-card sect-${sk.sect} ${item.isEvolve ? 'rarity-evolve' : ''}`;
      const catBanner = item.isEvolve ? '🔥 仙器超武' : (sk.isStarter ? '⚡ 本命法宝' : '✦ 宗门功法');
      const lvLabel = item.isEvolve ? '法宝飞升' : (curLv === 0 ? '新习得' : `Lv.${curLv} → ${curLv + 1}`);
      if (item.isEvolve) {
        card.innerHTML = `
          <div class="skill-banner">
            <span class="skill-banner-cat">${catBanner}</span>
            <span class="skill-banner-lv">${lvLabel}</span>
          </div>
          <div class="evolve-pair-row">
            <div class="evolve-pair-icons">
              <div class="evolve-from-seal" title="${sk.name}">${getSkillSvg(sk.id, false)}</div>
              <span class="evolve-arrow">➜</span>
              <div class="evolve-to-seal" title="${sk.evolveName}">${getSkillSvg(sk.id, true)}</div>
            </div>
            <span class="skill-pts-pill">${curPts}→${nextPts}点</span>
          </div>
          <div class="skill-title-col">
            <div class="skill-hero-name">${sk.evolveName}</div>
            <div class="skill-sect-sub">本命法宝飞升：${sk.name} · ${sect.sectName}</div>
          </div>
          <div class="card-desc">${sk.evolveDesc}</div>
          ${bondHintHtml}
        `;
      } else {
        card.innerHTML = `
          <div class="skill-banner">
            <span class="skill-banner-cat">${catBanner}</span>
            <span class="skill-banner-lv">${lvLabel}</span>
          </div>
          <div class="skill-hero-row">
            <div class="skill-icon-seal">${getSkillSvg(sk.id, false)}</div>
            <div class="skill-title-col">
              <div class="skill-name-row">
                <div class="skill-hero-name">${sk.name}</div>
                <span class="skill-pts-pill">${curPts}→${nextPts}点</span>
              </div>
              <div class="skill-sect-sub">${sect.sectName} · ${slotTag}</div>
            </div>
          </div>
          <div class="card-desc">${sk.desc(curLv)}</div>
          ${bondHintHtml}
        `;
      }
    }
    card.addEventListener('click', () => selectLevelUpChoice(idx));
    cardsGrid.appendChild(card);
  });
  levelOverlay.classList.remove('hidden');
}

function applySkill(id) {
  player.skills[id] = (player.skills[id] || 0) + 1;
  if (id === 'puppet' || SKILLS[id]?.sect === 'summon') syncPuppets();
  if (id === 'golden_bell') {
    const bellLv = player.skills.golden_bell;
    const bellMult = hasSecret('sec_bd_bell') ? 1.22 : 1;
    player.bellMaxShield = Math.round((28 + bellLv * 12 + player.maxHp * (0.12 + bellLv * 0.03)) * bellMult);
    player.bellShield = player.bellMaxShield;
    setSkillCooldown('golden_bell', Math.max(5.5, 11.5 - bellLv * 1.1));
  }
  spawnBurst(player.x, player.y, '#fde047', 16, 170);
}

function setSkillCooldown(id, cd) {
  if (!player) return;
  player.timers[id] = cd;
  if (player.timerMax) player.timerMax[id] = cd;
}

function getDetailedRealmName() {
  if (!player) return '炼气前期';
  const idx = player.realmIdx || 0;
  const subStages = ['前期', '中期', '后期', '圆满'];
  if (idx < REALM_TIERS.length) {
    const tier = REALM_TIERS[idx];
    const base = tier.name.replace('期', '');
    const baseLv = idx === 0 ? 1 : REALM_TIERS[idx - 1].triggerLv;
    const offset = Math.max(0, (player.lv || 1) - baseLv);
    return `${base}${subStages[Math.min(3, Math.floor(offset / 2))]}`;
  }
  const heavenLayer = 1 + Math.floor(Math.max(0, (player.lv || 49) - 49) / 2);
  if (!player.endlessMode && heavenLayer <= 1) return '奶蛙仙尊';
  return `奶蛙仙尊 · ${heavenLayer}重天`;
}

let lolSlotCache = {};
const hudCache = {
  timeSec: -1, kills: -1, lv: -1, trib: -1,
  realm: '', realmCls: '',
  hpRatio: -1, hpText: '',
  xpRatio: -1, xpText: '',
  sigText: '',
  bossActive: false, bossName: '', bossRatio: -1, bossHpText: '',
  bossShieldActive: false, bossShieldRatio: -1, bossShieldTxt: '',
  wrathRatio: -1, wrathTitle: '', wrathMeta: '', wrathDanger: false,
  dashDeg: -1, dashOnCd: false, dashCdTxt: '', dashChargesTxt: '', dashWasOnCd: false,
  lastDockMs: 0, lastStatsMs: 0
};
function resetHudCache() {
  hudCache.timeSec = -1; hudCache.kills = -1; hudCache.lv = -1; hudCache.trib = -1;
  hudCache.realm = ''; hudCache.realmCls = '';
  hudCache.hpRatio = -1; hudCache.hpText = '';
  hudCache.xpRatio = -1; hudCache.xpText = '';
  hudCache.sigText = '';
  hudCache.bossActive = false; hudCache.bossName = ''; hudCache.bossRatio = -1; hudCache.bossHpText = '';
  hudCache.bossShieldActive = false; hudCache.bossShieldRatio = -1; hudCache.bossShieldTxt = '';
  hudCache.wrathRatio = -1; hudCache.wrathTitle = ''; hudCache.wrathMeta = ''; hudCache.wrathDanger = false;
  hudCache.dashDeg = -1; hudCache.dashOnCd = false; hudCache.dashCdTxt = ''; hudCache.dashChargesTxt = ''; hudCache.dashWasOnCd = false;
  hudCache.lastDockMs = 0; hudCache.lastStatsMs = 0;
}

function renderLolSkillDock() {
  if (!lolSkillDock || !player) return;
  lolSkillDock.innerHTML = '';
  lolSlotCache = {};
  const skillEntries = Object.entries(player.skills).filter(([id, lv]) => lv > 0 && SKILLS[id]);
  skillEntries.forEach(([id, lv]) => {
    const sk = SKILLS[id];
    const isEv = !!player.evolved[id];
    const isPassive = (id === 'orbit' || id === 'puppet');
    const brId = player.branches && player.branches[id];
    const br = brId ? ALL_BRANCH_MAP[brId] : null;
    const slot = document.createElement('div');
    slot.className = `lol-slot${sk.isStarter ? ' is-starter' : ''}${isEv ? ' is-evolved' : ''}`;
    slot.title = `${isEv ? sk.evolveName : sk.name} (Lv.${lv})${br ? ` · 【${br.name}】` : ''}`;
    slot.innerHTML = `
      <span class="lol-slot-icon">${getSkillSvg(id, isEv)}</span>
      ${isPassive ? '<span class="lol-slot-passive">常</span>' : ''}
      ${br ? `<span class="lol-slot-branch" title="${br.name}">变</span>` : ''}
      <span class="lol-slot-lv">${isEv ? '仙' : `Lv.${lv}`}</span>
      <div class="lol-cd-sweep"></div>
      <div class="lol-cd-num"></div>
      <span class="lol-slot-name">${(isEv ? sk.evolveName : sk.name).slice(0, 4)}</span>
    `;
    lolSkillDock.appendChild(slot);
    lolSlotCache[id] = {
      el: slot,
      sweep: slot.querySelector('.lol-cd-sweep'),
      num: slot.querySelector('.lol-cd-num'),
      passive: isPassive,
      wasOnCd: false,
      lastDeg: -1,
      lastTxt: null,
      lastOnCd: false
    };
  });
  const sep = document.createElement('div');
  sep.className = 'lol-dock-sep';
  lolSkillDock.appendChild(sep);
  const dashSlot = document.createElement('div');
  dashSlot.className = 'lol-slot is-dash';
  dashSlot.title = '缩地成寸冲刺 (Space)';
  dashSlot.innerHTML = `
    <span class="lol-slot-icon">${SKILL_SVGS.dash}</span>
    <span class="lol-slot-lv">Space</span>
    <div class="lol-cd-sweep"></div>
    <div class="lol-cd-num"></div>
    <span class="lol-slot-name">缩地冲刺</span>
  `;
  lolSkillDock.appendChild(dashSlot);
  lolSlotCache.__dash = {
    el: dashSlot,
    sweep: dashSlot.querySelector('.lol-cd-sweep'),
    num: dashSlot.querySelector('.lol-cd-num'),
    passive: false,
    wasOnCd: false,
    lastDeg: -1,
    lastTxt: null,
    lastOnCd: false
  };
  lolSkillDock.classList.remove('hidden');
  updateLolSkillDock(true);
}

function updateLolSkillDock(force = false) {
  if (!player || !lolSkillDock) return;
  const now = performance.now();
  if (!force && now - hudCache.lastDockMs < 66) return; // 15Hz 步进降频，杜绝 60Hz conic-gradient 重绘
  hudCache.lastDockMs = now;

  // 零强制重排 (0 Forced Reflow)：使用 Web Animations API 替代 void entry.el.offsetWidth
  const triggerFlash = (entry) => {
    if (entry.el && typeof entry.el.animate === 'function') {
      entry.el.animate([
        { boxShadow: '0 0 0 0 rgba(253, 224, 71, 0.95), inset 0 0 14px rgba(253, 224, 71, 0.85)', borderColor: '#fef08a' },
        { boxShadow: '0 0 16px 3px rgba(253, 224, 71, 0), inset 0 0 6px rgba(0, 0, 0, 0.5)' }
      ], { duration: 360, easing: 'ease-out' });
    }
  };
  const applySlot = (entry, onCd, rawDeg, txt) => {
    const qDeg = onCd ? Math.min(360, Math.round(rawDeg / 6) * 6) : 0; // 6度量化步进
    if (entry.lastOnCd !== onCd) {
      entry.el.classList.toggle('on-cd', onCd);
      entry.lastOnCd = onCd;
    }
    if (entry.lastDeg !== qDeg) {
      entry.sweep.style.setProperty('--cd-deg', `${qDeg}deg`);
      entry.lastDeg = qDeg;
    }
    if (entry.lastTxt !== txt) {
      entry.num.textContent = txt;
      entry.lastTxt = txt;
    }
    if (entry.wasOnCd && !onCd) triggerFlash(entry);
    entry.wasOnCd = onCd;
  };

  // Sync mobile dash button cooldown ring, countdown, charge badge & ready ripple
  const dashMax = Math.max(0.2, player.dashMaxCd * (player.dashCdMult || 1));
  const dashMaxCh = player.dashMaxCharges || 1;
  const dashCurCh = player.dashCharges !== undefined ? player.dashCharges : (player.dashCd > 0 ? 0 : 1);
  const dashRem = Math.max(0, player.dashCd || 0);
  const dashOnCd = dashCurCh <= 0 && dashRem > 0.05;
  const dashDeg = dashOnCd ? Math.min(360, Math.round(((dashRem / dashMax) * 360) / 6) * 6) : 0;
  if (btnDash) {
    if (hudCache.dashOnCd !== dashOnCd) {
      btnDash.classList.toggle('on-cd', dashOnCd);
      hudCache.dashOnCd = dashOnCd;
    }
    if (btnDashRing && hudCache.dashDeg !== dashDeg) {
      btnDashRing.style.setProperty('--dash-cd-deg', `${dashDeg}deg`);
      hudCache.dashDeg = dashDeg;
    }
    const cdTxt = dashOnCd ? dashRem.toFixed(1) : '';
    if (btnDashCd && hudCache.dashCdTxt !== cdTxt) {
      btnDashCd.textContent = cdTxt;
      hudCache.dashCdTxt = cdTxt;
    }
    const chTxt = dashMaxCh > 1 ? `×${dashCurCh}` : '';
    if (btnDashCharges && hudCache.dashChargesTxt !== chTxt) {
      btnDashCharges.textContent = chTxt;
      btnDashCharges.classList.toggle('hidden', dashMaxCh <= 1);
      hudCache.dashChargesTxt = chTxt;
    }
    if (hudCache.dashWasOnCd && !dashOnCd) {
      btnDash.classList.remove('ready-ripple');
      requestAnimationFrame(() => { if (btnDash) btnDash.classList.add('ready-ripple'); });
    }
    hudCache.dashWasOnCd = dashOnCd;
  }

  for (const [id, entry] of Object.entries(lolSlotCache)) {
    if (id === '__dash') {
      applySlot(entry, dashOnCd, dashOnCd ? (dashRem / dashMax) * 360 : 0, dashOnCd ? dashRem.toFixed(1) : (dashMaxCh > 1 ? `×${dashCurCh}` : ''));
      continue;
    }
    if (entry.passive) {
      applySlot(entry, false, 0, '');
      continue;
    }
    if (id === 'golden_bell' && player.bellShield > 0) {
      applySlot(entry, false, 0, '');
      continue;
    }
    if (id === 'soul_gu') {
      const maxGu = 1 + Math.floor((player.skills.soul_gu || 1) / 2) + (hasBranch('soul_gu', 'gu_twin') ? 1 : 0) + getShafaExtraCnt();
      if (soulGus.length >= maxGu) {
        applySlot(entry, false, 0, '');
        continue;
      }
    }
    const rem = Math.max(0, player.timers[id] || 0);
    const maxCd = Math.max(0.2, (player.timerMax && player.timerMax[id]) || 1.5);
    const onCd = rem > 0.05;
    applySlot(entry, onCd, onCd ? (rem / maxCd) * 360 : 0, rem > 0.1 ? rem.toFixed(1) : '');
  }
}

function renderSkillAndBondBar() {
  bondBar.innerHTML = '';
  const slotIds = [
    { id: player.sect, tag: '主' },
    ...(player.subSect ? [{ id: player.subSect, tag: '辅' }] : [])
  ];
  slotIds.forEach((sl) => {
    const s = SECTS[sl.id]; if (!s) return;
    const pts = getSectPoints(s.id);
    const tier = getBondTier(s.id);
    const chip = document.createElement('div');
    chip.className = `bond-chip${tier > 0 ? ` tier-${tier}` : ''}`;
    chip.title = s.bonds.join(' | ');
    chip.textContent = `[${sl.tag}]${s.icon}${s.name} ${pts}${tier > 0 ? `·${tier}阶` : ''}`;
    bondBar.appendChild(chip);
  });
  if (!player.subSect) {
    const lock = document.createElement('div');
    lock.className = 'bond-chip slot-locked';
    lock.textContent = '[辅] 元婴解锁';
    bondBar.appendChild(lock);
  }
  if (player.dualSynergy && DUAL_SYNERGIES[player.dualSynergy]) {
    const syn = DUAL_SYNERGIES[player.dualSynergy];
    const dChip = document.createElement('div');
    dChip.className = 'bond-chip dual-synergy';
    dChip.title = syn.desc;
    dChip.textContent = `${syn.icon}${syn.name}`;
    bondBar.appendChild(dChip);
  }
  const sigPill = document.createElement('div');
  sigPill.className = 'hud-sig-pill';
  sigPill.id = 'sigStatusPill';
  const sigTxt = getSigStatusText();
  sigPill.textContent = sigTxt;
  hudCache.sigText = sigTxt;
  sigStatusPillEl = sigPill;
  bondBar.appendChild(sigPill);

  if (rootBar) {
    rootBar.innerHTML = '';
    for (const rt of ROOT_LIST) {
      const cnt = player.roots[rt.id] || 0;
      if (cnt <= 0) continue;
      const isDiv = hasDivineRoot(rt.id);
      const chip = document.createElement('div');
      chip.className = `root-chip${rt.id === 'qiyun' ? ' luck' : ''}${isDiv ? ' divine' : ''}`;
      if (isDiv) chip.title = `【神品已觉醒】${rt.divineDesc}`;
      chip.textContent = rt.id === 'qiyun' ? `${rt.icon}${rt.short} ` : `${rt.icon}${rt.short}`;
      const val = document.createElement('span');
      val.className = 'rv';
      const baseTxt = rt.id === 'qiyun' ? `${(player.luck || 0).toFixed(1)}` : `×${cnt}`;
      val.textContent = isDiv ? `${baseTxt}·神` : baseTxt;
      chip.appendChild(val);
      rootBar.appendChild(chip);
    }
  }
  renderLolSkillDock();
}

function updateStatsHudPanel(force = false) {
  if (!player || !statsHudPanel || !stEls.dmg) return;
  // 折叠态或移动端隐藏态直接短路跳过计算
  if (statsHudPanel.classList.contains('collapsed') || statsHudPanel.classList.contains('hidden')) return;
  if (viewW < 680 || viewH < 500) return;
  const now = performance.now();
  if (!force && now - hudCache.lastStatsMs < 250) return; // 展开时 4Hz 更新即可
  hudCache.lastStatsMs = now;
  const setStat = (el, text, cls = '') => {
    if (!el) return;
    if (el.textContent !== text) el.textContent = text;
    const fullCls = cls ? `hud-stat-v ${cls}` : 'hud-stat-v';
    if (el.className !== fullCls) el.className = fullCls;
  };

  // 1. Effective Damage Multiplier (matching calcDamage)
  let effDmg = player.dmgMult;
  let dmgBuffed = false;
  if (getBondTier('body') >= 1) effDmg += (player.maxHp / 100) * 0.12;
  if (player.sect === 'body') {
    const stacks = Math.min(5, Math.floor((1 - player.hp / Math.max(1, player.maxHp)) * 10));
    if (stacks > 0) { effDmg += stacks * 0.05; dmgBuffed = true; }
  }
  if (player.sigState) {
    if (player.sigState.pillDmgTimer > 0) { effDmg += 0.35; dmgBuffed = true; }
    if (player.sigState.pillDemonTimer > 0) { effDmg += 0.30; dmgBuffed = true; }
  }
  if (effDmg > 3.1) {
    effDmg = 3.1 + Math.min(effDmg - 3.1, 1.5) * 0.60 + Math.max(0, effDmg - 4.6) * 0.35;
  }
  setStat(stEls.dmg, `${Math.round(effDmg * 100)}%`, dmgBuffed ? 'buffed' : '');

  // 2. Effective Crit Chance
  let crit = player.critChance + (getBondTier('sword') >= 1 ? 0.10 : 0) + (hasSecret('sec_sw_intent') ? 0.08 : 0);
  const critPrimed = !!player.nextThunderCrit;
  const critPct = Math.min(100, Math.round(crit * 100));
  setStat(stEls.crit, critPrimed ? `${critPct}%⚡` : `${critPct}%`, critPrimed ? 'buffed' : (critPct >= 80 ? 'capped' : ''));

  // 3. Effective Cooldown Reduction (matching update cdM)
  let cdM = player.cdMult;
  let cdBuffed = false;
  if (getBondTier('body') >= 3 && player.hp < player.maxHp * 0.5) { cdM *= 0.72; cdBuffed = true; }
  if (spiritBuffTimer > 0) { cdM *= 0.80; cdBuffed = true; }
  if (player.inOwnFire) { cdM *= 0.80; cdBuffed = true; }
  const effCdM = Math.max(0.50, cdM);
  const cdrPct = Math.round((1 - effCdM) * 100);
  setStat(stEls.cdr, `${cdrPct}%`, effCdM <= 0.501 ? 'capped' : (cdBuffed ? 'buffed' : ''));

  // 4. Effective Move Speed (matching update spdFactor)
  const sg = player.sigState || {};
  const lowHpSpd = (hasSecret('sec_bd_lowspd') && player.hp < player.maxHp * 0.65) ? 1.16 : 1;
  const spdFactor = (player.slowTimer > 0 ? 0.75 : 1) * (onIcePatch ? 1.55 : 1) * (sg.pillDemonTimer > 0 ? 1.45 : 1) * lowHpSpd;
  const effSpd = Math.round(player.baseSpeed * spdFactor);
  const spdCls = player.slowTimer > 0 ? 'debuffed' : ((spdFactor > 1.01) ? 'buffed' : (player.baseSpeed >= 370 ? 'capped' : ''));
  setStat(stEls.spd, `${(effSpd / 20).toFixed(1)}米/秒`, spdCls);

  // 5. Max HP / Regen
  setStat(stEls.hpRegen, `${player.maxHp} · +${player.regen.toFixed(1)}/s`, '');

  // 6. Effective Damage Reduction (matching hurtPlayer, capped at 52%)
  let dr = Math.min(0.30, player.rootDr || 0);
  let drBuffed = false;
  if (player.sect === 'body') {
    const stacks = Math.min(5, Math.floor((1 - player.hp / Math.max(1, player.maxHp)) * 10));
    if (stacks > 0) { dr = Math.min(0.52, dr + stacks * 0.04); drBuffed = true; }
  }
  if (hasDual('body+fire') && player.inOwnFire) { dr = Math.min(0.52, dr + 0.20); drBuffed = true; }
  if (hasSecret('sec_bd_armor')) dr = Math.min(0.52, dr + Math.min(0.12, (player.maxHp / 100) * 0.025));
  if (hasSecret('sec_su_guard') && puppets.length > 0) dr = Math.min(0.52, dr + Math.min(0.12, puppets.length * 0.025));
  setStat(stEls.dr, `${Math.round(dr * 100)}%`, dr >= 0.519 ? 'capped' : (drBuffed ? 'buffed' : ''));

  // 7. Pickup Range / XP Multiplier
  setStat(stEls.pickupXp, `${(player.pickupRange / 20).toFixed(1)}米 · ${Math.round(player.xpMult * 100)}%`, player.pickupRange >= 340 ? 'capped' : '');

  // 8. Luck + High-Tier Root Odds
  const lk = player.luck || 0;
  const probs = getRootTierWeights(lk);
  const hiLabel = probs[0] <= 0.001
    ? `极/圣${Math.round((probs[2] + probs[3]) * 100)}%`
    : `高品${Math.round((1 - probs[0]) * 100)}%`;
  setStat(stEls.luck, `${lk.toFixed(1)} (${hiLabel})`, lk >= 18 ? 'capped' : (lk > 0 ? 'buffed' : ''));
}

function updateHUD() {
  if (!player) return;
  const dRealm = getDetailedRealmName();
  if (player.detailedRealm && player.detailedRealm !== dRealm && state === 'playing') {
    triggerRealmBreakthroughVfx(false, dRealm);
    pendingBreakVfx = { isMajor: false, realmName: dRealm };
  }
  player.detailedRealm = dRealm;
  if (hudCache.realm !== dRealm) {
    hudCache.realm = dRealm;
    if (realmBadge) realmBadge.textContent = dRealm;
    if (realmStageText) realmStageText.textContent = dRealm;
  }
  const rCls = `r-${Math.min(6, player.realmIdx || 0)}`;
  if (realmStageBanner && hudCache.realmCls !== rCls) {
    hudCache.realmCls = rCls;
    realmStageBanner.className = `realm-stage-banner ${rCls}`;
  }
  const sec = Math.floor(elapsed);
  if (hudCache.timeSec !== sec) {
    hudCache.timeSec = sec;
    timeText.textContent = formatTime(sec);
  }
  if (hudCache.kills !== kills) {
    hudCache.kills = kills;
    killText.textContent = kills;
  }
  if (hudCache.lv !== player.lv) {
    hudCache.lv = player.lv;
    lvText.textContent = `Lv.${player.lv}`;
  }
  if (hudCache.trib !== tribulationsPassed) {
    hudCache.trib = tribulationsPassed;
    tribText.textContent = `${tribulationsPassed}次`;
  }
  const hpRatio = Math.max(0, Math.min(1, +(player.hp / Math.max(1, player.maxHp)).toFixed(3)));
  if (hudCache.hpRatio !== hpRatio) {
    hudCache.hpRatio = hpRatio;
    hpFill.style.transform = `scaleX(${hpRatio})`;
  }
  const totalShield = Math.ceil((player.bellShield || 0) + (player.divineShield || 0));
  const nextHpTxt = totalShield > 0
    ? `${Math.ceil(player.hp)} / ${player.maxHp} (+盾${totalShield})`
    : `${Math.ceil(player.hp)} / ${player.maxHp}`;
  if (hudCache.hpText !== nextHpTxt) {
    hudCache.hpText = nextHpTxt;
    hpText.textContent = nextHpTxt;
  }
  const xpRatio = Math.max(0, Math.min(1, +(player.xp / Math.max(1, player.xpNeed)).toFixed(3)));
  if (hudCache.xpRatio !== xpRatio) {
    hudCache.xpRatio = xpRatio;
    xpFill.style.transform = `scaleX(${xpRatio})`;
  }
  const nextXpTxt = `${Math.floor(player.xp)} / ${player.xpNeed}`;
  if (hudCache.xpText !== nextXpTxt) {
    hudCache.xpText = nextXpTxt;
    xpText.textContent = nextXpTxt;
  }
  if (sigStatusPillEl) {
    const nextSig = getSigStatusText();
    if (hudCache.sigText !== nextSig) {
      hudCache.sigText = nextSig;
      sigStatusPillEl.textContent = nextSig;
    }
  }
  updateLolSkillDock(false);
  updateStatsHudPanel(false);
}

function triggerGameOver(cause = '', isVictory = false) {
  state = 'gameover';
  resetHeavenlyWrath();
  if (btnPause) btnPause.style.display = 'none';
  if (btnRestart) btnRestart.style.display = 'none';
  if (btnFinishEndless) btnFinishEndless.style.display = 'none';
  if (btnPauseFinishEndless) btnPauseFinishEndless.style.display = 'none';
  if (btnTriggerTrib) btnTriggerTrib.classList.remove('show');
  const isEndlessRun = !!(player && player.endlessMode);
  const isAscendedRun = !!(isVictory || (player && player.ascended));
  const finalCause = cause || (player && player.lastHitBy ? `被【${player.lastHitBy}】击杀` : '遭妖潮围攻力竭');
  const titleEl = document.getElementById('overTitle');
  const quoteEl = document.getElementById('overQuote');
  if (isVictory) {
    if (titleEl) titleEl.textContent = isEndlessRun ? '🌟 无尽功成 · 仙尊归位' : '🌟 白日飞升 · 证道仙尊';
    if (quoteEl) quoteEl.textContent = isEndlessRun
      ? '奶蛙仙尊纵横无尽仙域，仰天捧肚大笑，化作万道金光潇洒登临九天仙阙！'
      : '六重天劫尽数踏碎！奶蛙仰天捧肚大笑，顶上庆云万丈，白日飞升证道【奶蛙仙尊】！';
  } else if (isEndlessRun) {
    if (titleEl) titleEl.textContent = '🌟 仙尊无尽征途 · 力战归真';
    if (quoteEl) quoteEl.textContent = '虽在无尽仙域力战至最后一刻，奶蛙早已证道【奶蛙仙尊】，无上威名永载仙界金榜！';
  } else {
    if (titleEl) titleEl.textContent = scene === 'tribulation' ? '⚡ 渡劫失败 · 灰飞烟灭' : '💀 道心受损 · 陨落妖域';
    if (quoteEl) quoteEl.textContent = scene === 'tribulation'
      ? '九霄天雷实在太猛！奶蛙委屈地蹲在地上揉揉肚皮，下次换个流派再来！'
      : '妖潮凶猛，奶蛙拍拍肚皮准备换个道统再战一局！';
  }
  if (overModalBox) overModalBox.classList.toggle('victory-modal', isAscendedRun);
  const causeEl = document.getElementById('overCausePill');
  if (causeEl) {
    causeEl.classList.toggle('victory', !!isVictory);
    causeEl.textContent = isVictory
      ? `✨ 圆满结局：${finalCause}`
      : (isEndlessRun ? `⚔️ 止步原因：${finalCause}` : `☠️ 死因：${finalCause}`);
  }
  if (btnRetry) btnRetry.textContent = '🏠 返回首页';
  const curRealm = player ? (player.detailedRealm || player.realm) : '炼气前期';
  const totalEffDmg = Object.values((player && player.dmgStats) || {}).reduce((s, v) => s + v, 0);
  const runDps = Math.round(totalEffDmg / Math.max(1, elapsed));
  const best = GameStorage.recordRunAndGetBest({
    sect: player ? player.sect : selectedSect,
    subSect: player ? player.subSect : null,
    difficulty: getDiff().id,
    lv: (player && player.lv) || 1,
    realm: curRealm,
    time: elapsed,
    kills,
    tribulations: tribulationsPassed,
    flawlessTribs: (player && player.flawlessTribs) || 0,
    dps: runDps,
    version: GAME_VERSION,
    victory: !!isVictory,
    endless: isEndlessRun,
    cause: finalCause
  });
  const bestEl = document.getElementById('overBestPill');
  if (bestEl) {
    const vicSuffix = (best.victories || 0) > 0 ? ` · 飞升${best.victories}次` : '';
    bestEl.textContent = `🏆 本机最佳：${formatTime(best.time)} · ${best.kills} 斩妖 · ${best.realm}${vicSuffix}`;
  }
  document.getElementById('sumDiff').textContent = getDiff().name;
  document.getElementById('sumRealm').textContent = curRealm;
  document.getElementById('sumTime').textContent = formatTime(elapsed);
  document.getElementById('sumKills').textContent = kills;
  document.getElementById('sumTrib').textContent = `${tribulationsPassed} 次`;
  renderDmgStats(overDmgStats);
  updatePickersUI();
  submitAndShowOverRank(isEndlessRun ? 'endless' : 'ascend', !!isVictory);
  overOverlay.classList.remove('hidden');
}

function update(dt) {
  if (state !== 'playing') return;
  elapsed += dt;
  // 每帧 O(N) 重建零分配敌人空间哈希网格 + 同步各类怪物计数（消除所有热路径 enemies.filter()）
  rebuildEnemyGrid();
  if (player.pickupPopTimer > 0) player.pickupPopTimer = Math.max(0, player.pickupPopTimer - dt);
  if (toastTimer > 0) { toastTimer -= dt; if (toastTimer <= 0) bannerToast.classList.remove('show'); }
  if (pendingBreakVfx) pendingBreakVfx = null;
  if (realmBreakBannerTimer > 0) {
    realmBreakBannerTimer -= dt;
    if (realmBreakBannerTimer <= 0 && realmBreakBanner) realmBreakBanner.classList.remove('show');
  }
  for (let i = realmVfxList.length - 1; i >= 0; i--) {
    realmVfxList[i].life -= dt;
    if (realmVfxList[i].life <= 0) swapPop(realmVfxList, i);
  }
  if (screenShake > 0) screenShake = Math.max(0, screenShake - dt * 28);
  if (gemComboTimer > 0) { gemComboTimer -= dt; if (gemComboTimer <= 0) gemCombo = 0; }

  let mx = 0, my = 0;
  if (keys['w'] || keys['arrowup']) my -= 1;
  if (keys['s'] || keys['arrowdown']) my += 1;
  if (keys['a'] || keys['arrowleft']) mx -= 1;
  if (keys['d'] || keys['arrowright']) mx += 1;
  if (pointerDrag.active && pointerDrag.strength > 0) {
    mx = pointerDrag.nx;
    my = pointerDrag.ny;
  }
  const mLen2 = mx * mx + my * my;
  player.isMoving = mLen2 > 0.0001;
  if (player.isMoving) {
    const mLen = Math.sqrt(mLen2);
    mx /= mLen; my /= mLen;
    player.lastMoveX = mx; player.lastMoveY = my;
    if (Math.abs(mx) > 0.08) player.facing = mx > 0 ? 1 : -1;
  }

  if (healDropCd > 0) healDropCd = Math.max(0, healDropCd - dt);
  if (magnetDropCd > 0) magnetDropCd = Math.max(0, magnetDropCd - dt);

  const maxDashCharges = player.dashMaxCharges || 1;
  if (player.dashCharges === undefined) player.dashCharges = 1;
  if (player.dashCharges < maxDashCharges) {
    player.dashCd = Math.max(0, (player.dashCd || 0) - dt);
    if (player.dashCd <= 0) {
      player.dashCharges++;
      if (player.dashCharges < maxDashCharges) {
        const lowHpDashM = (hasSecret('sec_bd_lowspd') && player.hp < player.maxHp * 0.65) ? 0.85 : 1;
        player.dashCd = player.dashMaxCd * (player.dashCdMult || 1) * lowHpDashM;
      }
    }
  } else {
    player.dashCd = 0;
  }
  if ((player.divEchoToastCd || 0) > 0) player.divEchoToastCd = Math.max(0, player.divEchoToastCd - dt);

  // 长生·神品：每 14 秒自动生成一层 18% 最大生命护盾
  if (hasDivineRoot('changsheng')) {
    player.divineShieldCd = (player.divineShieldCd || 14) - dt;
    if (player.divineShieldCd <= 0) {
      player.divineShieldCd = 14.0;
      player.divineMaxShield = Math.max(12, Math.round(player.maxHp * 0.18));
      player.divineShield = player.divineMaxShield;
      addShockwave({ x: player.x, y: player.y, r: 10, maxR: 48, life: 0.25, maxLife: 0.25, color: '#4ade80', subtle: true });
      addFloatText(player.x, player.y - 40, `🪷 长生灵盾 +${player.divineShield}`, '#6ee7b7', 12);
    }
  }

  // 疾风·神品：2.5s 诱饵幻影吸引小怪，结束时爆炸并清近身敌弹
  for (let di = dashDecoys.length - 1; di >= 0; di--) {
    const dc = dashDecoys[di];
    dc.life -= dt;
    if (dc.life <= 0) {
      dashDecoys.splice(di, 1);
      addShockwave({ x: dc.x, y: dc.y, r: 12, maxR: dc.blastR, life: 0.34, maxLife: 0.34, color: '#5eead4' });
      spawnBurst(dc.x, dc.y, '#5eead4', 12, 150);
      SFX.boom();
      for (const eb of enemyBullets) {
        if (eb.life > 0 && Math.hypot(eb.x - dc.x, eb.y - dc.y) <= dc.blastR) eb.life = 0;
      }
      const dcDmg = Math.round(38 + (player.lv || 1) * 3.5);
      for (const e of enemies) {
        if (!e.dead && Math.hypot(e.x - dc.x, e.y - dc.y) < dc.blastR + e.radius) {
          const dist = Math.hypot(e.x - dc.x, e.y - dc.y) || 1;
          damageEnemy(e, dcDmg, (e.x - dc.x) / dist, (e.y - dc.y) / dist, 24, 'sword', 0, 'pas:div_jifeng');
          if (state !== 'playing') return;
        }
      }
    }
  }
  if (player.secCritCd > 0) player.secCritCd = Math.max(0, player.secCritCd - dt);
  if (player.secPupCd > 0) player.secPupCd = Math.max(0, player.secPupCd - dt);
  if (player.secThHealCd > 0) player.secThHealCd = Math.max(0, player.secThHealCd - dt);
  if (player.invuln > 0) player.invuln = Math.max(0, player.invuln - dt);
  if (player.slowTimer > 0) player.slowTimer = Math.max(0, player.slowTimer - dt);
  if (player.hurtAnim > 0) player.hurtAnim = Math.max(0, player.hurtAnim - dt);
  if (player.hurtFlash > 0) player.hurtFlash = Math.max(0, player.hurtFlash - dt);
  if (player.laughTimer > 0) player.laughTimer = Math.max(0, player.laughTimer - dt);
  const curHpRatio = Math.max(0, Math.min(1, player.hp / Math.max(1, player.maxHp)));
  if (player.hpBarTrail === undefined || curHpRatio > player.hpBarTrail) player.hpBarTrail = curHpRatio;
  else if (player.hpBarTrail > curHpRatio) player.hpBarTrail = Math.max(curHpRatio, player.hpBarTrail - dt * 0.85);

  const sg = player.sigState;
  if (sg.grazeCd > 0) sg.grazeCd = Math.max(0, sg.grazeCd - dt);
  if (sg.thunderOverload > 0) sg.thunderOverload = Math.max(0, sg.thunderOverload - dt);
  if (sg.pillDmgTimer > 0) sg.pillDmgTimer = Math.max(0, sg.pillDmgTimer - dt);
  if (sg.pillDemonTimer > 0) {
    sg.pillDemonTimer = Math.max(0, sg.pillDemonTimer - dt);
    sg.pillDemonTick -= dt;
    if (sg.pillDemonTick <= 0) {
      sg.pillDemonTick = 1.0;
      const drain = Math.max(1, Math.round(player.maxHp * 0.02));
      player.hp = Math.max(1, player.hp - drain);
      addFloatText(player.x, player.y - 34, `魔丹反噬-${drain}`, '#f43f5e', 11);
    }
  }
  // 天机傀儡阁主孔本命【机关巡卫】：每14秒切换5秒阵型增益
  if (player.sect === 'summon' && puppets.length > 0) {
    if (sg.puppetStanceTimer > 0) {
      sg.puppetStanceTimer = Math.max(0, sg.puppetStanceTimer - dt);
      if (sg.puppetStanceTimer <= 0) sg.puppetStance = '';
    } else {
      sg.puppetCycleTimer -= dt;
      if (sg.puppetCycleTimer <= 0) {
        const order = ['blade', 'thunder', 'shield'];
        sg.puppetStance = order[sg.puppetStanceIdx % 3];
        sg.puppetStanceIdx++;
        sg.puppetStanceTimer = 5.0;
        sg.puppetCycleTimer = 9.0;
        const names = { blade: '利刃阵(+25%伤)', thunder: '雷核阵(攻击麻痹)', shield: '护主阵(挡弹+40%)' };
        addFloatText(player.x, player.y - 38, `⚙️ ${names[sg.puppetStance]}`, '#38bdf8', 13);
      }
    }
  }
  // 五毒幽谷主孔本命【毒王小蟾】AI
  if (sg.venomToad) {
    const vt = sg.venomToad;
    vt.life -= dt; vt.anim += dt * 10; vt.atkCd -= dt; vt.poolCd -= dt;
    if (vt.life <= 0) {
      spawnBurst(vt.x, vt.y, '#4ade80', 10, 110);
      sg.venomToad = null;
    } else {
      let target = null, bestScore = Infinity;
      for (const e of enemies) {
        if (e.dead) continue;
        const d2 = Math.hypot(e.x - vt.x, e.y - vt.y);
        if (d2 < 360) {
          const sc = (e.hp / Math.max(1, e.maxHp)) * 220 + d2;
          if (sc < bestScore) { bestScore = sc; target = e; }
        }
      }
      if (target) {
        const dx = target.x - vt.x, dy = target.y - vt.y, dist = Math.hypot(dx, dy) || 1;
        if (Math.abs(dx) > 2) vt.facing = dx >= 0 ? 1 : -1;
        if (dist > target.radius + 10) { vt.x += (dx / dist) * 265 * dt; vt.y += (dy / dist) * 265 * dt; }
        if (dist < target.radius + 22 && vt.atkCd <= 0) {
          vt.atkCd = 0.55;
          applyEnemyPoison(target, 4.5, 16 + (player.skills.venom || 1) * 6, 'pas:sig_poison');
          damageEnemy(target, 22 + (player.skills.venom || 1) * 8, 0, 0, 0, 'poison', 0, 'pas:sig_poison');
          if (state !== 'playing') return;
        }
      } else {
        vt.x += (player.x - vt.x) * 3 * dt; vt.y += (player.y - vt.y) * 3 * dt;
      }
      if (vt.poolCd <= 0) {
        vt.poolCd = 2.2;
        addVenomZone({ x: vt.x, y: vt.y, r: 38, life: 2.6, maxLife: 2.6, tick: 0, dps: 12 + (player.skills.venom || 1) * 4, evolved: false, statKey: 'pas:sig_poison' });
      }
    }
  }

  const lowHpSpdMult = (hasSecret('sec_bd_lowspd') && player.hp < player.maxHp * 0.65) ? 1.16 : 1;
  if (player.uniCritCd > 0) player.uniCritCd = Math.max(0, player.uniCritCd - dt);
  if (player.chainHealCd > 0) player.chainHealCd = Math.max(0, player.chainHealCd - dt);
  if (player.chainSpdTimer > 0) player.chainSpdTimer = Math.max(0, player.chainSpdTimer - dt);
  if (player.dartBurstCd > 0) player.dartBurstCd = Math.max(0, player.dartBurstCd - dt);
  const spdFactor = (player.slowTimer > 0 ? 0.75 : 1) * (onIcePatch ? 1.55 : 1) * (sg.pillDemonTimer > 0 ? 1.45 : 1) * lowHpSpdMult * (player.chainSpdTimer > 0 ? 1.18 : 1);
  if (player.dashTime > 0) {
    player.dashTime -= dt;
    player.vx = player.dashDirX * player.baseSpeed * 3.2;
    player.vy = player.dashDirY * player.baseSpeed * 3.2;
    afterimages.push({ x: player.x, y: player.y, facing: player.facing, life: 0.22 });
  } else if (onIcePatch) {
    // True slippery ice skating physics: low friction glide + wide drift arcs!
    const targetVx = mx * player.baseSpeed * spdFactor;
    const targetVy = my * player.baseSpeed * spdFactor;
    const accel = player.isMoving ? 1.45 : 0.68;
    player.vx += (targetVx - player.vx) * Math.min(1, dt * accel);
    player.vy += (targetVy - player.vy) * Math.min(1, dt * accel);
    iceParticleTick -= dt;
    if (iceParticleTick <= 0 && Math.hypot(player.vx, player.vy) > 40) {
      iceParticleTick = 0.08;
      particles.push({ x: player.x, y: player.y + 16, vx: -player.vx * 0.15, vy: -player.vy * 0.15, r: 3, color: '#bae6fd', life: 0.35, maxLife: 0.35 });
    }
  } else {
    player.vx = mx * player.baseSpeed * spdFactor;
    player.vy = my * player.baseSpeed * spdFactor;
  }
  const stepX = player.vx * dt, stepY = player.vy * dt;
  if (scene === 'tribulation') {
    // 高速冲刺或大步长帧时细分子步推进 + 圆形平滑推挤，防止穿柱隧穿或嵌进底座，斜冲可顺滑贴柱滑行
    const stepDist = Math.hypot(stepX, stepY);
    const subSteps = stepDist > 10 ? Math.min(6, Math.ceil(stepDist / 10)) : 1;
    const subX = stepX / subSteps, subY = stepY / subSteps;
    for (let s = 0; s < subSteps; s++) {
      player.x += subX; player.y += subY;
      resolveTribPillarCollision(player, player.radius);
    }
  } else {
    player.x += stepX; player.y += stepY;
  }
  player.animTime += dt;

  // Interactive World Terrain Logic (Obstacles, Light Spirit-Drain Array, Portals, Ice, Sword Shrines)
  onIcePatch = false;
  if (portalCooldown > 0) portalCooldown = Math.max(0, portalCooldown - dt);
  if (spiritBuffTimer > 0) spiritBuffTimer = Math.max(0, spiritBuffTimer - dt);
  if (scene === 'world') {
    ensureTerrainAround(player.x, player.y);
    resolveCircleObstacle(player, player.radius);

    for (const sa of spiritArrays) {
      if (sa.spent) continue;
      if (Math.hypot(player.x - sa.x, player.y - sa.y) < sa.r) {
        sa.charge = Math.min(1, (sa.charge || 0) + dt / 1.5);
        if (sa.charge >= 1) {
          sa.spent = true;
          spiritBuffTimer = 6.0;
          // Pull spirit gems within moderate 360px radius (not full-map!)
          for (const g of gems) {
            if (Math.hypot(g.x - sa.x, g.y - sa.y) <= 360) g.magnetized = true;
          }
          shockwaves.push({ x: sa.x, y: sa.y, r: 16, maxR: 160, life: 0.38, maxLife: 0.38, color: '#fde047' });
          SFX.levelup();
          showToast('✨ 聚灵汲取！吸收附近灵珠，法宝冷却 -20%（6秒）！', 2.0);
        }
      } else if (sa.charge > 0) {
        sa.charge = Math.max(0, sa.charge - dt * 0.5);
      }
    }
    for (const ic of icePatches) {
      if (Math.hypot(player.x - ic.x, player.y - ic.y) < ic.r) { onIcePatch = true; break; }
    }
    if (portalCooldown <= 0) {
      for (const pt of portals) {
        if (Math.hypot(player.x - pt.x, player.y - pt.y) < pt.r + 6) {
          const dest = portals.find((other) => other.id === pt.pairId);
          if (dest) {
            spawnBurst(player.x, player.y, '#38bdf8', 14, 150);
            player.x = dest.x; player.y = dest.y;
            player.invuln = Math.max(player.invuln, 0.55);
            portalCooldown = 3.5;
            shockwaves.push({ x: dest.x, y: dest.y, r: 12, maxR: 90, life: 0.35, maxLife: 0.35, color: '#c084fc' });
            SFX.dash();
            showToast('🌀 缩地传送阵启动！瞬间脱身！', 1.6);
            break;
          }
        }
      }
    }
    // Sealed Sword Shrine Mini-Event (12s defense -> rich XP gems + Heal + Spirit Buff; chests are Map Big Boss exclusive!)
    for (const sh of shrines) {
      if (sh.state === 'done') continue;
      const distSh = Math.hypot(player.x - sh.x, player.y - sh.y);
      if (sh.state === 'idle' && distSh < 95) {
        sh.state = 'active';
        sh.progress = 0;
        sh.waveTick = 0.5;
        showToast('⛩️ 激活【封印剑冢】！在附近坚守 12 秒解封剑冢灵泉与海量灵珠！', 2.4);
        SFX.levelup();
      } else if (sh.state === 'active') {
        if (distSh < 240) {
          sh.progress += dt;
          sh.waveTick -= dt;
          if (sh.waveTick <= 0 && enemies.length < getDiff().maxEnemies) {
            sh.waveTick = 2.8;
            for (let k = 0; k < 3; k++) {
              const a = Math.random() * Math.PI * 2;
              enemies.push(makeEnemy(pickMonsterKind(), sh.x + Math.cos(a) * 230, sh.y + Math.sin(a) * 230, 0.95));
            }
          }
          if (sh.progress >= sh.duration) {
            sh.state = 'done';
            shockwaves.push({ x: sh.x, y: sh.y, r: 16, maxR: 220, life: 0.5, maxLife: 0.5, color: '#fde047' });
            for (let k = 0; k < 4; k++) {
              const ga = (k / 4) * Math.PI * 2 + 0.4;
              gems.push({ x: sh.x + Math.cos(ga) * 26, y: sh.y + Math.sin(ga) * 26, xp: 28, tier: 3, magnetized: false });
            }
            pickups.push({ x: sh.x + 18, y: sh.y, kind: 'heal', bob: 0 });
            spiritBuffTimer = Math.max(spiritBuffTimer, 8.0);
            showToast('🏆 剑冢解封成功！掉落海量灵珠、回春灵泉并获 8 秒灵气加速！', 2.6);
            SFX.evolve();
          }
        }
      }
    }
  }

  // 丹火 10层羁绊：奔跑拖出焚天火墙！
  if (player.isMoving && getBondTier('fire') >= 3) {
    fireTrailTimer -= dt;
    if (fireTrailTimer <= 0) {
      fireTrailTimer = 0.52;
      addFireZone({ x: player.x, y: player.y, r: 42, life: 2.4, maxLife: 2.4, tick: 0.1, dmg: 18 + (player.skills.fire || 1) * 6, evolved: !!player.evolved.fire, statKey: 'pas:bond_fire' });
    }
  }

  // 剑修 10层羁绊：万剑归宗全屏剑雨！
  if (getBondTier('sword') >= 3) {
    swordRainTimer -= dt;
    if (swordRainTimer <= 0 && enemies.length > 0) {
      swordRainTimer = 7.0;
      showToast('⚔️ 万剑归宗！漫天金剑降世！', 1.6);
      SFX.sword();
      for (let k = 0; k < 14; k++) {
        const a = (k / 14) * Math.PI * 2;
        projectiles.push({ x: player.x, y: player.y, vx: Math.cos(a) * 560, vy: Math.sin(a) * 560, ang: a, dmg: 38 + (player.skills.sword || 1) * 10, pierce: 4, pid: nextProjId++, life: 1.3, gold: true, tag: 'sword', statKey: 'pas:bond_sword' });
      }
    }
  }

  if (scene === 'tribulation') {
    const maxArenaR = Math.max(40, tribArenaRadius - 4);
    const distFromCenter = Math.hypot(player.x, player.y);
    if (distFromCenter > tribArenaRadius - 14) {
      const nx = player.x / (distFromCenter || 1), ny = player.y / (distFromCenter || 1);
      player.x -= nx * 210 * dt; player.y -= ny * 210 * dt;
      const clamped = Math.hypot(player.x, player.y);
      if (clamped > maxArenaR) { player.x = (player.x / clamped) * maxArenaR; player.y = (player.y / clamped) * maxArenaR; }
      tribOutTick -= dt;
      if (tribOutTick <= 0) { tribOutTick = 1.3; addFloatText(player.x, player.y - 32, '雷阵禁制回推!', '#e879f9', 12); spawnBurst(player.x, player.y, '#d946ef', 5, 80); }
    }
    // 与雷坛边界/缩圈约束协同收敛：确保回推后既不嵌入存活雷柱，也不被雷柱挤出雷坛
    resolveTribPillarCollision(player, player.radius, maxArenaR);
  }

  if (player.hp < player.maxHp) player.hp = Math.min(player.maxHp, player.hp + player.regen * dt);

  // Check if standing inside own fire zone (双宗合道【浴火金身】)
  player.inOwnFire = false;
  if (hasDual('body+fire')) {
    for (const f of fireZones) {
      if (Math.hypot(player.x - f.x, player.y - f.y) < f.r + player.radius) { player.inOwnFire = true; break; }
    }
  }

  // Effective cooldown multiplier (圣体10层半血加速 + 聚灵汲取 -20% CD + 浴火金身 -20% CD, 下限 0.42 防止后期无限叠频)
  let cdM = player.cdMult;
  if (getBondTier('body') >= 3 && player.hp < player.maxHp * 0.5) cdM *= 0.72;
  if (spiritBuffTimer > 0) cdM *= 0.80;
  if (player.inOwnFire) cdM *= 0.80;
  cdM = Math.max(0.50, cdM);

  const areaScale = getAreaScale();
  const shafaAdd = getShafaExtraCnt();
  const shafaMult = getShafaDmgMult();
  const queueLingyunEcho = (skillId, extra = {}) => {
    if (!hasDivineRoot('lingyun') || Math.random() >= 0.22) return;
    echoQueue.push(Object.assign({ delay: 0.25, kind: 'divine_echo', skillId }, extra));
    if ((player.divEchoToastCd || 0) <= 0) {
      player.divEchoToastCd = 1.2;
      addFloatText(player.x, player.y - 44, '⏳ 灵韵连发!', '#7dd3fc', 12);
    }
  };

  // 1. Flying Swords / 诛仙剑阵 (支持【散射剑雨】/【追魂贯日】分支 + 【御剑护心】秘传)
  const swLv = player.skills.sword || 0;
  if (swLv > 0) {
    player.timers.sword -= dt;
    if (player.timers.sword <= 0) {
      const target = findNearestEnemy(540);
      if (target) {
        const ev = !!player.evolved.sword;
        const isRain = hasBranch('sword', 'sword_rain');
        const isPierce = hasBranch('sword', 'sword_pierce');
        const count = (ev ? 6 : (1 + Math.floor(swLv / 2) + (swLv >= 5 ? 1 : 0))) + (isRain ? 2 : 0) + shafaAdd;
        const baseAng = Math.atan2(target.y - player.y, target.x - player.x);
        const extraPierce = (getBondTier('sword') >= 1 ? 1 : 0) + (isPierce ? 3 : 0);
        const spread = isPierce ? 0.08 : (isRain ? 0.18 : (ev ? 0.13 : 0.16));
        const pSpd = Math.round((490 + (player.projSpdBonus || 0)) * (isPierce ? 1.35 : 1));
        const secMult = hasSecret('sec_sw_orbit') ? 1.14 : 1;
        const brMult = isRain ? 0.76 : (isPierce ? 1.18 : 1);
        const resBoost = hasSecret('sec_sw_link_res') && (player.skills.orbit || 0) > 0;
        const swDmg = Math.max(1, Math.round((ev ? 72 : 17 + swLv * 7) * brMult * secMult * (resBoost ? 1.35 : 1) * shafaMult));
        for (let i = 0; i < count; i++) {
          const ang = baseAng + (i - (count - 1) / 2) * spread;
          projectiles.push({
            x: player.x, y: player.y, vx: Math.cos(ang) * pSpd, vy: Math.sin(ang) * pSpd, ang,
            dmg: swDmg, pierce: (ev ? 4 : 1 + Math.floor(swLv / 2)) + extraPierce,
            pid: nextProjId++, life: 1.3, gold: ev, superSword: ev, resBoost, lv: swLv, tag: 'sword', statKey: 'art:sword'
          });
        }
        const swordIntentMult = player.sect === 'sword' ? (1 / (1 + player.sigState.swordIntent * 0.01)) : 1;
        SFX.sword(); setSkillCooldown('sword', Math.max(0.20, (ev ? 0.48 : (0.74 - swLv * 0.04)) * cdM * swordIntentMult));
      } else player.timers.sword = 0.14;
    }
  }

  // 2. Orbiting Taiji Swords (支持【天罡剑域】/【太极疾旋】分支 + 【御剑护心】【重剑破甲】秘传)
  const orbLv = player.skills.orbit || 0;
  if (orbLv > 0) {
    const isOrbWide = hasBranch('orbit', 'orb_wide');
    const isOrbTurbo = hasBranch('orbit', 'orb_turbo');
    const orbSpdMult = (hasSecret('sec_sw_orbit') ? 1.20 : 1) * (isOrbTurbo ? 1.55 : 1);
    const orbDmgMult = (hasSecret('sec_sw_orbit') ? 1.14 : 1) * (isOrbTurbo ? 1.28 : 1);
    player.orbitAngle += (2.6 + orbLv * 0.36) * orbSpdMult * dt;
    const orbCount = 1 + orbLv + (isOrbWide ? 2 : 0);
    const orbRad = Math.round((70 + orbLv * 7) * (isOrbWide ? 1.26 : 1) * areaScale);
    // 形态质变【天罡剑域】：每转半圈自动向外齐射4道扇形飞刃
    if (isOrbWide) {
      player.orbFireTick = (player.orbFireTick || 0) + (2.6 + orbLv * 0.36) * orbSpdMult * dt;
      if (player.orbFireTick >= Math.PI && projectiles.length < 75) {
        player.orbFireTick = 0;
        for (let k = 0; k < 4; k++) {
          const fa = player.orbitAngle + (k * Math.PI) / 2;
          projectiles.push({ x: player.x + Math.cos(fa) * orbRad, y: player.y + Math.sin(fa) * orbRad, vx: Math.cos(fa) * 460, vy: Math.sin(fa) * 460, ang: fa, dmg: Math.round((16 + orbLv * 7) * orbDmgMult), pierce: 2, pid: nextProjId++, life: 0.72, gold: false, isCrescentSlash: true, lv: orbLv, tag: 'orbit', statKey: 'gf:orbit' });
        }
      }
    }
    // 形态质变【太极双轨轮】：额外内层反向高速剑环！
    if (isOrbTurbo) {
      const innerCount = Math.max(2, Math.floor(orbCount * 0.65));
      const innerRad = Math.round(orbRad * 0.56);
      for (let i = 0; i < innerCount; i++) {
        const a = -player.orbitAngle * 1.45 + (i * Math.PI * 2) / innerCount;
        const ox = player.x + Math.cos(a) * innerRad, oy = player.y + Math.sin(a) * innerRad;
        queryEnemyGrid(ox, oy, 18, (e) => {
          if (e.orbitHitCd > 0) return;
          const dx = e.x - ox, dy = e.y - oy, lim = e.radius + 14;
          if (dx * dx + dy * dy < lim * lim) {
            if (hasSecret('sec_sw_vuln')) e.armorBreakTimer = Math.max(e.armorBreakTimer || 0, 2.5);
            damageEnemy(e, Math.round((14 + orbLv * 6) * orbDmgMult), 0, 0, 0, 'orbit', 0, 'gf:orbit');
            e.orbitHitCd = 0.22;
            if (state !== 'playing') return false;
          }
        });
        if (state !== 'playing') return;
      }
    }
    for (let i = 0; i < orbCount; i++) {
      const a = player.orbitAngle + (i * Math.PI * 2) / orbCount;
      const ox = player.x + Math.cos(a) * orbRad, oy = player.y + Math.sin(a) * orbRad;
      queryEnemyGrid(ox, oy, 18, (e) => {
        if (e.orbitHitCd > 0) return;
        const dx = e.x - ox, dy = e.y - oy, lim = e.radius + 14;
        if (dx * dx + dy * dy < lim * lim) {
          const pdx = e.x - player.x, pdy = e.y - player.y, d = Math.sqrt(pdx * pdx + pdy * pdy) || 1;
          if (hasSecret('sec_sw_vuln')) e.armorBreakTimer = Math.max(e.armorBreakTimer || 0, 2.5);
          damageEnemy(e, Math.round((16 + orbLv * 7) * orbDmgMult), pdx / d, pdy / d, 14, 'orbit', 0, 'gf:orbit');
          e.orbitHitCd = isOrbTurbo ? 0.24 : 0.30;
          if (state !== 'playing') return false;
          if (hasSecret('sec_sw_link_gs') && heavySwords.length < 6) {
            player.orbitLinkHits = (player.orbitLinkHits || 0) + 1;
            if (player.orbitLinkHits >= 8) {
              player.orbitLinkHits = 0;
              const tgt = findNearestEnemy(480);
              if (tgt) {
                const ga = Math.atan2(tgt.y - player.y, tgt.x - player.x);
                const gLv = Math.max(1, player.skills.greatsword || orbLv);
                heavySwords.push({ x: player.x, y: player.y, vx: Math.cos(ga) * 290, vy: Math.sin(ga) * 290, spd: 290, ang: ga, r: 30 + gLv * 4, dmg: 30 + gLv * 12, boomerang: hasBranch('greatsword', 'gs_boomerang'), returning: false, spinHold: 0, life: 1.3, maxLife: 1.3, hitMap: new Map(), statKey: 'pas:sec_sw_link_gs' });
                SFX.sword(); triggerChainHeal();
              }
            }
          }
        }
      });
      if (state !== 'playing') return;
    }
  }

  // 3. Nine Heavens Thunder / 九天应元雷劫 (支持【连环追雷】/【雷池余威】分支 + 【雷步蓄势】秘传)
  const thLv = player.skills.thunder || 0;
  if (thLv > 0) {
    player.timers.thunder -= dt;
    if (player.timers.thunder <= 0) {
      const cands = enemies.filter((e) => !e.dead && Math.hypot(e.x - player.x, e.y - player.y) < 440);
      if (cands.length > 0) {
        const ev = !!player.evolved.thunder;
        const strikes = (ev ? 5 : (1 + Math.floor((thLv + 1) / 2))) + shafaAdd;
        const dashBoostR = player.nextThunderCrit ? 1.15 : 1;
        const baseThDmg = Math.max(1, Math.round((ev ? 124 : (32 + thLv * 13)) * shafaMult));
        const baseThR = Math.round((ev ? 86 : (64 + thLv * 6)) * dashBoostR * areaScale);
        const isThEcho = hasBranch('thunder', 'th_echo');
        const isThField = hasBranch('thunder', 'th_field');
        for (let i = 0; i < strikes; i++) {
          const t = cands[Math.floor(Math.random() * cands.length)];
          strikePlayerThunder(t.x, t.y, baseThDmg, baseThR, false, { isSuper: ev, lv: thLv, statKey: 'art:thunder' });
          if (isThEcho) {
            echoQueue.push({ delay: 0.35, kind: 'th_echo', x: t.x, y: t.y, dmg: Math.round(baseThDmg * 0.45), r: Math.round(baseThR * 0.75), statKey: 'art:thunder' });
          }
          if (isThField) {
            addThunderField({ x: t.x, y: t.y, r: Math.round(baseThR * 0.85), life: 2.4, maxLife: 2.4, tick: 0.35, dmg: Math.round(baseThDmg * 0.28), statKey: 'art:thunder' });
          }
          if (state !== 'playing') return;
        }
        player.nextThunderCrit = false;
        const thunderOverMult = (player.sect === 'thunder' && player.sigState.thunderOverload > 0) ? 0.65 : 1;
        SFX.thunder(); screenShake = Math.max(screenShake, 4);
        setSkillCooldown('thunder', Math.max(0.50, (ev ? 1.32 : (2.06 - thLv * 0.12)) * cdM * thunderOverMult));
      } else player.timers.thunder = 0.2;
    }
  }

  // 4. Frog Lion Roar / 太古蛙鸣·震碎虚空 (支持【双段回响】/【浴血怒吼】分支)
  const roarLv = player.skills.roar || 0;
  if (roarLv > 0) {
    player.timers.roar -= dt;
    if (player.timers.roar <= 0) {
      const ev = !!player.evolved.roar;
      const bodyT2 = getBondTier('body') >= 2;
      const maxR = Math.round((ev ? 210 : (122 + roarLv * 24)) * (bodyT2 ? 1.35 : 1) * areaScale);
      const roarDmg = ev ? Math.round(118 + player.maxHp * 0.12) : Math.round(22 + roarLv * 13 + player.maxHp * 0.06);
      addShockwave({ x: player.x, y: player.y, r: 16, maxR, life: ev ? 0.56 : 0.44, maxLife: ev ? 0.56 : 0.44, color: ev ? '#f43f5e' : '#fde047', style: ev ? 'super_roar' : 'roar', lv: roarLv });
      if (ev) addShockwave({ x: player.x, y: player.y, r: 6, maxR: maxR * 0.74, life: 0.42, maxLife: 0.42, color: '#fef08a', style: 'roar', lv: 5 });
      player.laughTimer = Math.max(player.laughTimer, 0.9);
      SFX.roar();
      let clearedBullets = 0;
      for (const eb of enemyBullets) { if (eb.life > 0 && Math.hypot(eb.x - player.x, eb.y - player.y) < maxR) { eb.life = 0; clearedBullets++; } }
      if (clearedBullets > 0 && hasSecret('sec_bd_link_roar') && (player.skills.golden_bell || 0) > 0) {
        if (player.bellShield > 0) player.bellShield = Math.min(player.bellMaxShield || 60, player.bellShield + Math.round((player.bellMaxShield || 60) * 0.06 * clearedBullets));
        if (player.timers.golden_bell > 0) player.timers.golden_bell = Math.max(0.1, player.timers.golden_bell - 0.4 * clearedBullets);
        triggerChainHeal();
      }
      let hitCount = 0, poisonHitCnt = 0;
      for (const e of enemies) {
        if (e.dead) continue;
        const dist = Math.hypot(e.x - player.x, e.y - player.y);
        if (dist < maxR + e.radius) {
          hitCount++;
          if (hasDual('body+poison') && e.poisonTimer > 0) {
            poisonHitCnt++;
            damageEnemy(e, Math.round((e.poisonDps || 14) * 1.4), 0, 0, 0, 'poison', 0, 'pas:dual_body+poison');
            if (state !== 'playing') return;
          }
          if (!e.dead) {
            damageEnemy(e, roarDmg, (e.x - player.x) / (dist || 1), (e.y - player.y) / (dist || 1), 44 + roarLv * 6, 'body', 0, 'art:roar');
            if (state !== 'playing') return;
          }
        }
      }
      // 分支【双段回响】：0.4s 后追加次级清弹音波
      if (hasBranch('roar', 'roar_echo')) {
        echoQueue.push({ delay: 0.40, kind: 'roar_echo', maxR: Math.round(maxR * 0.84), dmg: Math.round(roarDmg * 0.55), knock: 34, statKey: 'art:roar' });
      }
      // 分支【浴血怒吼】：命中按怪数回复气血（每怪 +1.5%，单次上限 8%）
      if (hitCount > 0 && hasBranch('roar', 'roar_blood')) {
        const bHeal = Math.min(Math.round(player.maxHp * 0.08), Math.max(2, Math.round(player.maxHp * 0.015 * hitCount)));
        player.hp = Math.min(player.maxHp, player.hp + bHeal);
        addFloatText(player.x, player.y - 48, `怒吼+${bHeal}`, '#f87171', 12);
      }
      // 双宗合道【气血剑鸣】：狮子吼四周齐射8把青霜剑
      if (hasDual('body+sword')) {
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2;
          projectiles.push({ x: player.x, y: player.y, vx: Math.cos(a) * 510, vy: Math.sin(a) * 510, ang: a, dmg: 22 + (player.skills.sword || 1) * 7, pierce: 3, pid: nextProjId++, life: 1.0, gold: false, tag: 'split_sword', statKey: 'pas:dual_body+sword' });
        }
      }
      // 双宗合道【雷音震体】：狮子吼自动向周围3怪劈出闪电链
      if (hasDual('body+thunder')) {
        const near = enemies.filter((e) => !e.dead && Math.hypot(e.x - player.x, e.y - player.y) < maxR + 120).slice(0, 3);
        for (const t of near) {
          chainArcs.push({ x1: player.x, y1: player.y, x2: t.x, y2: t.y, life: 0.25, maxLife: 0.25 });
          damageEnemy(t, 28 + (player.skills.thunder || 1) * 10, 0, 0, 0, 'thunder', 0, 'pas:dual_body+thunder');
          if (state !== 'playing') return;
        }
      }
      if (poisonHitCnt > 0) {
        const pHeal = Math.min(Math.round(player.maxHp * 0.12), poisonHitCnt * 4);
        player.hp = Math.min(player.maxHp, player.hp + pHeal);
        addFloatText(player.x, player.y - 44, `毒噬+${pHeal}`, '#4ade80', 13);
      }
      if (hitCount > 0 && (bodyT2 || ev)) {
        const heal = Math.round(player.maxHp * (ev ? 0.06 : 0.04));
        player.hp = Math.min(player.maxHp, player.hp + heal);
        addFloatText(player.x, player.y - 36, `+${heal}`, '#4ade80', 13);
      }
      setSkillCooldown('roar', Math.max(0.95, (ev ? 1.95 : (2.68 - roarLv * 0.15)) * cdM));
    }
  }

  // 5. Samadhi Dan Fire / 红莲业火海（从奶蛙打出丹火灵丸/红莲火种，弧线坠地轰燃铺开！）
  const fireLv = player.skills.fire || 0;
  if (fireLv > 0) {
    player.timers.fire -= dt;
    if (player.timers.fire <= 0) {
      const ev = !!player.evolved.fire;
      const cnt = (ev ? 3 : (1 + Math.floor(fireLv / 2))) + shafaAdd;
      const rScale = (getBondTier('fire') >= 1 ? 1.25 : 1.0) * areaScale;
      for (let i = 0; i < cnt; i++) {
        const t = i === 0 ? findNearestEnemy(380) : null;
        const ang = Math.random() * Math.PI * 2, dist = 55 + Math.random() * 135;
        const fx = t ? (t.x + (Math.random() - 0.5) * 24) : (player.x + Math.cos(ang) * dist);
        const fy = t ? (t.y + (Math.random() - 0.5) * 24) : (player.y + Math.sin(ang) * dist);
        const life = ev ? 5.0 : (4.0 + fireLv * 0.35);
        const fzR = Math.round((ev ? 76 : (48 + fireLv * 6)) * rScale);
        if (zoneCasts.length >= 14) zoneCasts.shift();
        zoneCasts.push({
          kind: 'fire',
          sx: player.x, sy: player.y - 6,
          tx: fx, ty: fy, x: player.x, y: player.y - 6,
          flyT: 0, flyDur: 0.20 + i * 0.04,
          r: fzR, life, dmg: Math.max(1, Math.round((ev ? 56 : (11 + fireLv * 5)) * shafaMult)),
          evolved: ev, spin: Math.random() * 6.28, statKey: 'art:fire'
        });
      }
      setSkillCooldown('fire', Math.max(1.0, (ev ? 2.1 : (2.8 - fireLv * 0.16)) * cdM));
    }
  }

  // 6. Poison Sect: 万毒噬魂阵 / 幽冥万蛊天幕（从奶蛙抛投碧玉毒囊/幽冥蛊瓮，砸地碎裂泼溅漫延！）
  const venLv = player.skills.venom || 0;
  if (venLv > 0) {
    player.timers.venom -= dt;
    if (player.timers.venom <= 0) {
      const ev = !!player.evolved.venom;
      const cnt = (ev ? 3 : (1 + Math.floor(venLv / 2))) + shafaAdd;
      const poisonMult = (1 + getBondTier('poison') * 0.12) * shafaMult;
      const venomRScale = (hasSecret('sec_po_slow') ? 1.15 : 1) * areaScale;
      for (let i = 0; i < cnt; i++) {
        const t = findNearestEnemy(420);
        const ang = Math.random() * Math.PI * 2;
        const tx = (i === 0 && t) ? t.x : player.x + Math.cos(ang) * (80 + Math.random() * 140);
        const ty = (i === 0 && t) ? t.y : player.y + Math.sin(ang) * (80 + Math.random() * 140);
        const life = ev ? 5.2 : (4.2 + venLv * 0.32);
        const vzR = Math.round((ev ? 86 : (54 + venLv * 6)) * venomRScale);
        const vzDps = Math.round((ev ? 78 : (16 + venLv * 8)) * poisonMult);
        const dropDmg = Math.round((ev ? 46 : (12 + venLv * 5)) * poisonMult);
        if (zoneCasts.length >= 14) zoneCasts.shift();
        zoneCasts.push({
          kind: 'venom',
          sx: player.x, sy: player.y - 6,
          tx, ty, x: player.x, y: player.y - 6,
          flyT: 0, flyDur: 0.22 + i * 0.04,
          r: vzR, life, dps: vzDps, dropDmg,
          evolved: ev, spin: Math.random() * 6.28, statKey: 'art:venom'
        });
      }
      SFX.venom();
      setSkillCooldown('venom', Math.max(1.05, (ev ? 2.2 : (2.9 - venLv * 0.18)) * cdM));
    }
  }

  // 7. Summon Sect: 青铜剑傀 / 十二金人战阵
  if (puppets.length > 0) {
    const pLv = player.skills.puppet || 1;
    const sumT1 = getBondTier('summon') >= 1;
    const sumT2 = getBondTier('summon') >= 2;
    const sumT3 = getBondTier('summon') >= 3;
    const isHeavyPup = hasBranch('puppet', 'pup_heavy');
    const isShadowPup = hasBranch('puppet', 'pup_shadow');
    const pSpd = (235 + pLv * 24) * (sumT1 ? 1.25 : 1) * (isShadowPup ? 1.32 : 1);
    const atkInterval = Math.max(0.20, (0.72 - pLv * 0.06) * (sumT3 ? 0.55 : 1) * (isHeavyPup ? 1.15 : (isShadowPup ? 0.78 : 1)));

    for (const pp of puppets) {
      pp.animPhase += dt * 9;
      if (pp.atkCd > 0) pp.atkCd -= dt;
      if (pp.slashTimer > 0) pp.slashTimer = Math.max(0, pp.slashTimer - dt);
      const target = findNearestEnemy(380, pp.x, pp.y) || findNearestEnemy(460, player.x, player.y);
      if (target) {
        const dx = target.x - pp.x, dy = target.y - pp.y, dist = Math.hypot(dx, dy) || 1;
        if (Math.abs(dx) > 3) pp.facing = dx >= 0 ? 1 : -1;
        if (dist > target.radius + 14) { pp.x += (dx / dist) * pSpd * dt; pp.y += (dy / dist) * pSpd * dt; }
        if (dist < target.radius + 26 && pp.atkCd <= 0) {
          pp.atkCd = atkInterval;
          pp.slashTimer = 0.24;
          pp.slashAng = Math.atan2(dy, dx);
          pp.hits++;
          const stance = (player.sect === 'summon' && player.sigState.puppetStanceTimer > 0) ? player.sigState.puppetStance : '';
          const brPupMult = isHeavyPup ? 1.32 : (isShadowPup ? 0.85 : 1);
          const pDmg = Math.max(1, Math.round((pp.evolved ? 74 : (17 + pLv * 6.5)) * (stance === 'blade' ? 1.25 : 1) * brPupMult * shafaMult));
          damageEnemy(target, pDmg, dx / dist, dy / dist, 10, 'summon', 0, 'art:puppet');
          if (state !== 'playing') return;
          // 宗门秘传【机巧共鸣】：傀儡攻击缩减主人全部技能 CD 0.10s（0.35s 冷却）
          if (hasSecret('sec_su_cd') && (player.secPupCd || 0) <= 0) {
            player.secPupCd = 0.35;
            for (const k of Object.keys(player.timers)) {
              if (player.timers[k] > 0.08) player.timers[k] = Math.max(0.04, player.timers[k] - 0.10);
            }
          }
          // 分支【狂战重傀】或超武【十二金人战阵】：重击附带 2.8米 横扫溅射
          if (isHeavyPup || pp.evolved) {
            addShockwave({ x: target.x, y: target.y, r: 8, maxR: 56, life: 0.2, maxLife: 0.2, color: '#60a5fa', subtle: true });
            for (const o of enemies) {
              if (!o.dead && o !== target && Math.hypot(o.x - target.x, o.y - target.y) < 56 + o.radius) {
                damageEnemy(o, Math.round(pDmg * 0.65), 0, 0, 0, 'summon', 0, 'art:puppet');
                if (state !== 'playing') return;
              }
            }
          }
          if ((stance === 'thunder' || hasDual('summon+thunder')) && !target.isBoss) target.stun = Math.max(target.stun, 0.35);
          if (hasDual('summon+thunder')) {
            shockwaves.push({ x: target.x, y: target.y, r: 6, maxR: 48, life: 0.2, maxLife: 0.2, color: '#c084fc' });
            for (const o of enemies) {
              if (!o.dead && o !== target && Math.hypot(o.x - target.x, o.y - target.y) < 48 + o.radius) { damageEnemy(o, Math.round(pDmg * 0.5), 0, 0, 0, 'thunder', 0, 'pas:dual_summon+thunder'); if (state !== 'playing') return; }
            }
          }
          if (hasDual('poison+summon') && !target.dead) {
            applyEnemyPoison(target, 4.2, 12 + (player.skills.venom || 1) * 4, 'pas:dual_poison+summon');
          }
          if (hasDual('fire+summon') && pp.hits % 2 === 0) {
            addFireZone({ x: target.x, y: target.y, r: 34, life: 2.4, maxLife: 2.4, tick: 0, dmg: 10 + (player.skills.fire || 1) * 4, evolved: false, statKey: 'pas:dual_fire+summon' });
          }
          if (hasDual('body+summon') && pp.hits % 3 === 0) {
            shockwaves.push({ x: pp.x, y: pp.y, r: 8, maxR: 78, life: 0.28, maxLife: 0.28, color: '#fde047' });
            for (const eb of enemyBullets) { if (eb.life > 0 && Math.hypot(eb.x - pp.x, eb.y - pp.y) < 78) eb.life = 0; }
            for (const o of enemies) {
              if (!o.dead && Math.hypot(o.x - pp.x, o.y - pp.y) < 78 + o.radius) {
                const od = Math.hypot(o.x - pp.x, o.y - pp.y) || 1;
                damageEnemy(o, Math.round(pDmg * 0.8), (o.x - pp.x) / od, (o.y - pp.y) / od, 26, 'body', 0, 'pas:dual_body+summon');
                if (state !== 'playing') return;
              }
            }
          }
          spawnBurst(target.x, target.y, pp.evolved ? '#fde047' : '#38bdf8', 4, 80);
          // 傀儡 3层羁绊：剑气溅射
          if (sumT1) {
            for (const o of enemies) {
              if (!o.dead && o !== target && Math.hypot(o.x - target.x, o.y - target.y) < 58 + o.radius) {
                damageEnemy(o, Math.round(pDmg * 0.6), 0, 0, 0, 'summon', 0, 'pas:bond_summon'); if (state !== 'playing') return;
              }
            }
          }
          // 傀儡 6层羁绊：每4击释放环形灵波
          if (sumT2 && pp.hits % 4 === 0) {
            shockwaves.push({ x: pp.x, y: pp.y, r: 8, maxR: 72, life: 0.26, maxLife: 0.26, color: '#38bdf8' });
            for (const o of enemies) {
              if (!o.dead && Math.hypot(o.x - pp.x, o.y - pp.y) < 72 + o.radius) { damageEnemy(o, pDmg, 0, 0, 0, 'summon', 0, 'pas:bond_summon'); if (state !== 'playing') return; }
            }
          }
        }
      } else {
        // Orbit gently around player when idle
        const tx = player.x + Math.cos(elapsed * 1.8 + pp.animPhase) * 65;
        const ty = player.y + Math.sin(elapsed * 1.8 + pp.animPhase) * 65;
        pp.x += (tx - pp.x) * 4 * dt; pp.y += (ty - pp.y) * 4 * dt;
      }
      // 双宗合道【万剑归傀】：每只傀儡身周2把环绕小灵剑割草
      if (hasDual('summon+sword')) {
        for (let s = 0; s < 2; s++) {
          const sa = elapsed * 5.2 + pp.animPhase + s * Math.PI;
          const sx = pp.x + Math.cos(sa) * 26, sy = pp.y + Math.sin(sa) * 26;
          for (const e of enemies) {
            if (!e.dead && e.orbitHitCd <= 0 && Math.hypot(e.x - sx, e.y - sy) < e.radius + 10) {
              e.orbitHitCd = 0.28;
              damageEnemy(e, 14 + (player.skills.sword || 1) * 5, 0, 0, 0, 'orbit', 0, 'pas:dual_summon+sword');
              if (state !== 'playing') return;
            }
          }
        }
      }
      // 傀儡 6层羁绊 或 护主阵：拦截敌方弹幕！
      const shieldStance = (player.sect === 'summon' && player.sigState.puppetStanceTimer > 0 && player.sigState.puppetStance === 'shield');
      if (sumT2 || shieldStance) {
        const blkR = shieldStance ? 26 : 18;
        for (const eb of enemyBullets) {
          if (eb.life > 0 && Math.hypot(eb.x - pp.x, eb.y - pp.y) < blkR + eb.r) {
            eb.life = 0; spawnBurst(pp.x, pp.y, '#38bdf8', 3, 60);
          }
        }
      }
    }
  }

  // === 8. SIX SECT DISTINCT ARTS (11 New 宗门功法，配合已有八卦太极剑阵共 12 功法) ===
  // 8a. 青莲剑宗 · 玄重巨剑斩 (greatsword): 自动锁定最近怪物推出巨型大宝剑（支持【回旋重剑】/【三连剑影】分支）
  const gsLv = player.skills.greatsword || 0;
  if (gsLv > 0) {
    player.timers.greatsword -= dt;
    if (player.timers.greatsword <= 0) {
      const target = findNearestEnemy(560);
      let gx, gy;
      if (target) {
        gx = target.x - player.x;
        gy = target.y - player.y;
      } else {
        gx = player.lastMoveX;
        gy = player.lastMoveY;
        if (Math.hypot(gx, gy) < 0.01) { gx = player.facing || 1; gy = 0; }
      }
      const ang = Math.atan2(gy, gx);
      const spd = 250 + gsLv * 18 + (player.projSpdBonus || 0) * 0.35;
      const isBoomerang = hasBranch('greatsword', 'gs_boomerang');
      const isTriple = hasBranch('greatsword', 'gs_triple');
      const baseR = Math.round((28 + gsLv * 4) * areaScale);
      const baseDmg = Math.max(1, Math.round((34 + gsLv * 15) * shafaMult));
      const baseLife = 1.55 + gsLv * 0.12;
      if (isTriple) {
        // 形态质变【天降镇岳剑】：从天降下 3(+1) 把巨剑垂直插地，砸出金色十字裂地冲击波并矗立镇压！
        const nearCands = enemies.filter((e) => !e.dead && Math.hypot(e.x - player.x, e.y - player.y) < 420);
        const dropCnt = 3 + shafaAdd;
        for (let k = 0; k < dropCnt; k++) {
          let tx, ty;
          if (nearCands.length > 0) {
            const pick = k === 0 && target ? target : nearCands[Math.floor(Math.random() * nearCands.length)];
            tx = pick.x + (k === 0 ? 0 : (Math.random() - 0.5) * 44);
            ty = pick.y + (k === 0 ? 0 : (Math.random() - 0.5) * 44);
          } else {
            const a = ang + (k - (dropCnt - 1) / 2) * 0.46;
            tx = player.x + Math.cos(a) * 145;
            ty = player.y + Math.sin(a) * 145;
          }
          if (heavySwords.length >= 10) heavySwords.shift();
          const dropDur = 0.28 + k * 0.07;
          heavySwords.push({
            x: tx, y: ty, tx, ty, vx: 0, vy: 0, ang: Math.PI * 0.5,
            r: Math.round(baseR * 1.05), dmg: Math.round(baseDmg * 0.82),
            skyDrop: true, dropT: 0, dropDur, impacted: false,
            life: dropDur + 1.05, maxLife: dropDur + 1.05, lv: gsLv, hitMap: new Map()
          });
        }
      } else {
        const life = isBoomerang ? baseLife * 1.38 : baseLife;
        const shotCnt = 1 + shafaAdd;
        for (let s = 0; s < shotCnt; s++) {
          const sa = ang + (s - (shotCnt - 1) / 2) * 0.22;
          heavySwords.push({
            x: player.x + Math.cos(sa) * 24, y: player.y + Math.sin(sa) * 24,
            vx: Math.cos(sa) * spd, vy: Math.sin(sa) * spd, ang: sa, spd,
            r: baseR, dmg: Math.round(baseDmg * (isBoomerang ? 0.72 : 1)),
            boomerang: isBoomerang, returning: false, lv: gsLv,
            life, maxLife: life, hitMap: new Map()
          });
        }
      }
      queueLingyunEcho('greatsword', { ang, spd, baseR, dmg: Math.round(baseDmg * 0.60), life: baseLife, isBoomerang, gsLv });
      SFX.sword();
      setSkillCooldown('greatsword', Math.max(1.2, (2.7 - gsLv * 0.24) * cdM));
    }
  }

  // 8b. 九霄雷殿 · 奔雷电弧链 (chain_bolt): 支持【九霄长链】/【聚雷穿心】分支 + 【奔雷连环】【雷步蓄势】秘传
  const cbLv = player.skills.chain_bolt || 0;
  if (cbLv > 0) {
    player.timers.chain_bolt -= dt;
    if (player.timers.chain_bolt <= 0) {
      const first = findNearestEnemy(420);
      if (first) {
        const isOverload = hasBranch('chain_bolt', 'cb_overload');
        const isFocus = hasBranch('chain_bolt', 'cb_focus');
        const extraB = (hasSecret('sec_th_chain') ? 2 : 0) + (isOverload ? 3 : 0) - (isFocus ? 1 : 0);
        const decay = hasSecret('sec_th_chain') ? 0.95 : 0.92;
        const bounces = Math.max(2, 3 + cbLv + extraB);
        const baseDmg = Math.round((26 + cbLv * 11) * (isFocus ? 1.45 : 1));
        const jumpRange = Math.round((195 + cbLv * 14) * (isOverload ? 1.35 : 1));
        const stunDur = isFocus ? 0.65 : 0.28;
        let cur = first, prevX = player.x, prevY = player.y;
        const hit = new Set();
        // 形态质变【聚雷死光束】：所有弹射锁定血量最高的精英/Boss连续高频轰击！
        if (isFocus) {
          let bossTgt = first;
          for (const e of enemies) {
            if (!e.dead && Math.hypot(e.x - player.x, e.y - player.y) < 440 && e.hp > bossTgt.hp) bossTgt = e;
          }
          if (bossTgt && !bossTgt.dead) {
            chainArcs.push({ x1: player.x, y1: player.y, x2: bossTgt.x, y2: bossTgt.y, life: 0.36, maxLife: 0.36, kind: 'beam', lv: cbLv });
          }
          for (let b = 0; b < bounces && bossTgt && !bossTgt.dead; b++) {
            damageEnemy(bossTgt, Math.round(baseDmg * 0.85), 0, 0, 0, 'thunder', 0, 'gf:chain_bolt');
            if (!bossTgt.isBoss) bossTgt.stun = Math.max(bossTgt.stun, stunDur);
            if (state !== 'playing') return;
          }
        } else {
        for (let b = 0; b < bounces && cur; b++) {
          hit.add(cur);
          chainArcs.push({ x1: prevX, y1: prevY, x2: cur.x, y2: cur.y, life: isOverload ? 0.30 : 0.24, maxLife: isOverload ? 0.30 : 0.24, kind: isOverload ? 'overload' : 'chain', lv: cbLv });
          damageEnemy(cur, Math.round(baseDmg * Math.pow(decay, b)), 0, 0, 0, 'thunder', 0, 'gf:chain_bolt');
          if (!cur.isBoss) cur.stun = Math.max(cur.stun, stunDur);
          if (state !== 'playing') return;
          prevX = cur.x; prevY = cur.y;
          // 本宗联动【电弧充雷核】：电弧经过紫霄雷球附近时使其折射4道电弧并延长1.2s！
          if (hasSecret('sec_th_link_arc')) {
            for (const ob of thunderOrbs) {
              if (!ob.arcBoosted && Math.hypot(ob.x - prevX, ob.y - prevY) < ob.r + 90) {
                ob.arcBoosted = true; ob.life += 1.2; ob.r = Math.min(115, Math.round(ob.r * 1.18));
                const targets = enemies.filter((o) => !o.dead && Math.hypot(o.x - ob.x, o.y - ob.y) < 220).slice(0, 4);
                for (const tt of targets) {
                  chainArcs.push({ x1: ob.x, y1: ob.y, x2: tt.x, y2: tt.y, life: 0.24, maxLife: 0.24, kind: 'chain' });
                  damageEnemy(tt, Math.round(baseDmg * 0.8), 0, 0, 0, 'thunder', 0, 'pas:sec_th_link_arc');
                  if (state !== 'playing') return;
                }
                triggerChainHeal();
              }
            }
          }
          let nxt = null, bestD = jumpRange * jumpRange;
          for (const e of enemies) {
            if (e.dead || hit.has(e)) continue;
            const d2 = (e.x - prevX) ** 2 + (e.y - prevY) ** 2;
            if (d2 < bestD) { bestD = d2; nxt = e; }
          }
          // 形态质变【九霄引雷链】：末端目标必遭真天雷轰击！
          if (isOverload && (!nxt || b === bounces - 1)) {
            strikePlayerThunder(prevX, prevY, Math.round(baseDmg * 1.1), 66, true, { isOverload: true, lv: cbLv, statKey: 'gf:chain_bolt' });
            if (state !== 'playing') return;
          }
          cur = nxt;
        }
        }
        player.nextThunderCrit = false;
        queueLingyunEcho('chain_bolt', { bounces, dmg: Math.round(baseDmg * 0.60), jumpRange, cbLv });
        SFX.thunder();
        setSkillCooldown('chain_bolt', Math.max(0.75, (1.85 - cbLv * 0.16) * cdM));
      } else player.timers.chain_bolt = 0.22;
    }
  }

  // 8c. 九霄雷殿 · 紫霄雷球 (thunder_orb): 支持【分裂雷珠】/【引力雷核】分支 + 【紫电淬体】秘传
  const orbThLv = player.skills.thunder_orb || 0;
  if (orbThLv > 0) {
    player.timers.thunder_orb -= dt;
    if (player.timers.thunder_orb <= 0) {
      const t = findNearestEnemy(480);
      const baseA = t ? Math.atan2(t.y - player.y, t.x - player.x) : Math.atan2(player.lastMoveY || 0, player.lastMoveX || player.facing || 1);
      const cnt = (orbThLv >= 4 ? 2 : 1) + shafaAdd;
      const isGrav = hasBranch('thunder_orb', 'orb_gravity');
      const isSplit = hasBranch('thunder_orb', 'orb_split');
      const orbSpd = isGrav ? 85 : 130;
      const orbR = Math.round((50 + orbThLv * 6) * areaScale);
      const orbDmg = Math.max(1, Math.round((18 + orbThLv * 8) * shafaMult));
      for (let i = 0; i < cnt; i++) {
        const a = baseA + (i - (cnt - 1) / 2) * 0.42;
        if (thunderOrbs.length >= 7) thunderOrbs.shift();
        thunderOrbs.push({
          x: player.x + Math.cos(a) * 20, y: player.y + Math.sin(a) * 20,
          vx: Math.cos(a) * orbSpd, vy: Math.sin(a) * orbSpd,
          r: orbR, dmg: orbDmg,
          gravity: isGrav, split: isSplit, lv: orbThLv,
          tick: 0.1, life: 3.6 + orbThLv * 0.3, maxLife: 3.6 + orbThLv * 0.3
        });
      }
      queueLingyunEcho('thunder_orb', { ang: baseA, orbSpd, orbR, dmg: Math.max(1, Math.round(orbDmg * 0.60)), isGrav, isSplit, orbThLv });
      triggerThunderHeal();
      SFX.thunder();
      setSkillCooldown('thunder_orb', Math.max(1.5, (3.2 - orbThLv * 0.25) * cdM));
    }
  }

  // 8d. 丹鼎宗 · 爆炎火莲 (fire_lotus): 支持【连环三莲】/【聚炎红莲】分支
  const flLv = player.skills.fire_lotus || 0;
  if (flLv > 0) {
    player.timers.fire_lotus -= dt;
    if (player.timers.fire_lotus <= 0) {
      const cands = enemies.filter((e) => !e.dead && Math.hypot(e.x - player.x, e.y - player.y) < 420);
      if (cands.length > 0) {
        let best = cands[0], bestScore = -1;
        for (let i = 0; i < Math.min(cands.length, 16); i++) {
          const c = cands[i];
          let cntNear = 0;
          for (const o of cands) if (Math.hypot(o.x - c.x, o.y - c.y) < 95) cntNear++;
          if (cntNear > bestScore) { bestScore = cntNear; best = c; }
        }
        const isTripleFl = hasBranch('fire_lotus', 'fl_triple');
        const isVortexFl = hasBranch('fire_lotus', 'fl_vortex');
        const cnt = (isTripleFl ? 3 : (flLv >= 4 ? 2 : 1)) + shafaAdd;
        const baseR = Math.round((76 + flLv * 8) * areaScale);
        const baseDmg = Math.max(1, Math.round((46 + flLv * 20) * shafaMult));
        for (let i = 0; i < cnt; i++) {
          const tgt = (i === 0) ? best : cands[Math.floor(Math.random() * cands.length)];
          if (fireLotuses.length >= 9) fireLotuses.shift();
          fireLotuses.push({
            x: player.x, y: player.y, sx: player.x, sy: player.y,
            tx: tgt.x + (Math.random() - 0.5) * (isTripleFl ? 58 : 26), ty: tgt.y + (Math.random() - 0.5) * (isTripleFl ? 58 : 26),
            flyT: 0, flyDur: 0.46, fuse: isVortexFl ? 0.56 : 0.34, maxFuse: isVortexFl ? 0.56 : 0.34,
            r: Math.round(baseR * (isTripleFl ? 0.76 : (isVortexFl ? 1.26 : 1))),
            dmg: Math.round(baseDmg * (isTripleFl ? 0.55 : (isVortexFl ? 1.08 : 1))),
            vortex: isVortexFl, triple: isTripleFl, lv: flLv, spin: 0
          });
        }
        queueLingyunEcho('fire_lotus', { tx: best.x, ty: best.y, r: baseR, dmg: Math.round(baseDmg * 0.60), isVortexFl, flLv });
        setSkillCooldown('fire_lotus', Math.max(1.4, (3.0 - flLv * 0.24) * cdM));
      } else player.timers.fire_lotus = 0.25;
    }
  }

  // 8e. 丹鼎宗 · 离火流炎环 (fire_ring): 支持【双环余波】/【炽焰击退】分支
  const frLv = player.skills.fire_ring || 0;
  if (frLv > 0) {
    player.timers.fire_ring -= dt;
    if (player.timers.fire_ring <= 0) {
      const maxR = Math.round((130 + frLv * 18) * areaScale);
      const dmg = 28 + frLv * 12;
      if (hasBranch('fire_ring', 'fr_push')) {
        // 形态质变【烈焰旋风环】：在奶蛙周身环绕飞转 3 道小型火焰龙卷风 3.2s！
        player.fireCycloneTimer = 3.2;
        player.fireCycloneDmg = Math.round(dmg * 0.72);
        player.fireCycloneTick = 0;
      } else {
        const isDoubleFr = hasBranch('fire_ring', 'fr_double');
        if (fireRings.length >= 5) fireRings.shift();
        fireRings.push({
          x: player.x, y: player.y, r: 18, maxR, dmg,
          pushBranch: false, doubleBranch: isDoubleFr, lv: frLv,
          life: 0.46, maxLife: 0.46, pid: nextProjId++, statKey: 'gf:fire_ring'
        });
        if (isDoubleFr) {
          echoQueue.push({ delay: 0.38, kind: 'fr_double', maxR: Math.round(maxR * 0.86), dmg: Math.round(dmg * 0.62), statKey: 'gf:fire_ring' });
          for (let k = 0; k < 8; k++) {
            const wa = (k / 8) * Math.PI * 2;
            projectiles.push({ x: player.x, y: player.y, vx: Math.cos(wa) * 380, vy: Math.sin(wa) * 380, ang: wa, dmg: Math.round(dmg * 0.75), pierce: 2, pid: nextProjId++, life: 0.7, isFireWave: true, tag: 'fire', statKey: 'gf:fire_ring' });
          }
        }
      }
      queueLingyunEcho('fire_ring', { maxR, dmg: Math.round(dmg * 0.60) });
      setSkillCooldown('fire_ring', Math.max(1.25, (2.7 - frLv * 0.22) * cdM));
    }
  }

  // 8f. 笑蛙圣体 · 震地重踏 (earth_stomp): 支持【余震裂地】/【崩山重压】分支 + 【踏岳回春】秘传
  const esLv = player.skills.earth_stomp || 0;
  if (esLv > 0) {
    player.timers.earth_stomp -= dt;
    if (player.timers.earth_stomp <= 0) {
      const isAftershock = hasBranch('earth_stomp', 'stomp_aftershock');
      const isCrush = hasBranch('earth_stomp', 'stomp_crush');
      const stompR = Math.round((112 + esLv * 16) * areaScale);
      const hpRatio = (0.16 + esLv * 0.035) * (isCrush ? 1.55 : 1);
      const stompDmg = Math.round(26 + esLv * 12 + player.maxHp * hpRatio);
      const stunDur = 0.72 + esLv * 0.08 + (hasSecret('sec_bd_stomp') ? 0.25 : 0) + (isCrush ? 0.45 : 0);
      addShockwave({ x: player.x, y: player.y, r: 12, maxR: stompR, life: isCrush ? 0.50 : 0.40, maxLife: isCrush ? 0.50 : 0.40, color: '#f59e0b', style: isCrush ? 'stomp_crush' : 'stomp', lv: esLv });
      if (isCrush) {
        // 形态质变【泰山压顶震】：震碎范围内全部敌方弹幕！
        for (const eb of enemyBullets) if (eb.life > 0 && Math.hypot(eb.x - player.x, eb.y - player.y) < stompR + 24) eb.life = 0;
      }
      if (isAftershock) {
        // 形态质变【裂地连震波】：向四周裂出 4 道沿地面推进的岩浆地裂波 + 二段余震！
        for (let k = 0; k < 4; k++) {
          const qa = (k * Math.PI) / 2 + Math.PI / 4;
          projectiles.push({ x: player.x, y: player.y, vx: Math.cos(qa) * 340, vy: Math.sin(qa) * 340, ang: qa, dmg: Math.round(stompDmg * 0.72), pierce: 5, pid: nextProjId++, life: 0.85, isQuake: true, tag: 'body', statKey: 'gf:earth_stomp' });
        }
        echoQueue.push({ delay: 0.42, kind: 'stomp_aftershock', maxR: Math.round(stompR * 1.24), dmg: Math.round(stompDmg * 0.60), statKey: 'gf:earth_stomp' });
      }
      screenShake = Math.max(screenShake, 5);
      SFX.boom();
      let poisonHitCnt = 0, stompHits = 0;
      for (const e of enemies) {
        if (e.dead) continue;
        const dist = Math.hypot(e.x - player.x, e.y - player.y);
        if (dist < stompR + e.radius) {
          stompHits++;
          if (!e.isBoss) e.stun = Math.max(e.stun, stunDur);
          if (hasDual('body+poison') && e.poisonTimer > 0) {
            poisonHitCnt++;
            damageEnemy(e, Math.round((e.poisonDps || 14) * 1.3), 0, 0, 0, 'poison', 0, 'pas:dual_body+poison');
            if (state !== 'playing') return;
          }
          if (!e.dead) {
            damageEnemy(e, stompDmg, (e.x - player.x) / (dist || 1), (e.y - player.y) / (dist || 1), 34, 'body', 0, 'gf:earth_stomp');
            if (state !== 'playing') return;
          }
        }
      }
      if (stompHits > 0 && hasSecret('sec_bd_stomp')) {
        const sHeal = Math.min(Math.round(player.maxHp * 0.06), Math.max(2, Math.round(player.maxHp * 0.012 * stompHits)));
        player.hp = Math.min(player.maxHp, player.hp + sHeal);
        addFloatText(player.x, player.y - 46, `踏岳+${sHeal}`, '#4ade80', 12);
      }
      if (hasDual('body+sword')) {
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2;
          projectiles.push({ x: player.x, y: player.y, vx: Math.cos(a) * 510, vy: Math.sin(a) * 510, ang: a, dmg: 22 + (player.skills.sword || 1) * 7, pierce: 3, pid: nextProjId++, life: 1.0, gold: false, tag: 'split_sword', statKey: 'pas:dual_body+sword' });
        }
      }
      if (hasDual('body+thunder')) {
        const near = enemies.filter((e) => !e.dead && Math.hypot(e.x - player.x, e.y - player.y) < stompR + 110).slice(0, 3);
        for (const t of near) {
          chainArcs.push({ x1: player.x, y1: player.y, x2: t.x, y2: t.y, life: 0.24, maxLife: 0.24 });
          damageEnemy(t, 26 + (player.skills.thunder || 1) * 9, 0, 0, 0, 'thunder', 0, 'pas:dual_body+thunder');
          if (state !== 'playing') return;
        }
      }
      if (poisonHitCnt > 0) {
        const pHeal = Math.min(Math.round(player.maxHp * 0.10), poisonHitCnt * 4);
        player.hp = Math.min(player.maxHp, player.hp + pHeal);
        addFloatText(player.x, player.y - 44, `毒噬+${pHeal}`, '#4ade80', 13);
      }
      queueLingyunEcho('earth_stomp', { maxR: stompR, dmg: Math.round(stompDmg * 0.60) });
      setSkillCooldown('earth_stomp', Math.max(1.5, (3.2 - esLv * 0.24) * cdM));
    }
  }

  // 8g. 笑蛙圣体 · 金钟护体罡 (golden_bell): 支持【震天破钟】分支 + 【金钟镇魂】秘传
  const bellLv = player.skills.golden_bell || 0;
  if (bellLv > 0) {
    const bellMult = hasSecret('sec_bd_bell') ? 1.22 : 1;
    player.bellMaxShield = Math.round((28 + bellLv * 12 + player.maxHp * (0.12 + bellLv * 0.03)) * bellMult);
    if (player.bellShield > 0) {
      // 形态质变【雷音反震钟】：持盾期间每 1.2s 自动向外震出一圈金色钟鸣音波！
      if (hasBranch('golden_bell', 'bell_thorns')) {
        player.bellPulseTimer = (player.bellPulseTimer || 0) - dt;
        if (player.bellPulseTimer <= 0) {
          player.bellPulseTimer = 1.2;
          const pr = 115 + bellLv * 10;
          addShockwave({ x: player.x, y: player.y, r: 16, maxR: pr, life: 0.34, maxLife: 0.34, color: '#fde047', style: 'bell_pulse' });
          for (const e of enemies) {
            if (!e.dead && Math.hypot(e.x - player.x, e.y - player.y) < pr + e.radius) {
              damageEnemy(e, 26 + Math.round(player.maxHp * 0.11), 0, 0, 18, 'body', 0, 'gf:golden_bell');
              if (state !== 'playing') return;
            }
          }
        }
      }
      // 金钟罩拦截贴身敌弹
      for (const eb of enemyBullets) {
        if (eb.life > 0 && Math.hypot(eb.x - player.x, eb.y - player.y) < 30 + eb.r) {
          eb.life = 0;
          const cost = Math.max(4, Math.round(eb.dmg * 0.55));
          player.bellShield = Math.max(0, player.bellShield - cost);
          spawnBurst(eb.x, eb.y, '#fde047', 4, 80);
          if (player.bellShield <= 0) {
            const isNova = hasBranch('golden_bell', 'bell_nova');
            const shR = Math.round((135 + bellLv * 16) * (isNova ? 1.55 : 1));
            addShockwave({ x: player.x, y: player.y, r: 16, maxR: shR, life: isNova ? 0.52 : 0.38, maxLife: isNova ? 0.52 : 0.38, color: '#facc15', style: isNova ? 'bell_drop' : 'bell_break' });
            for (const b2 of enemyBullets) if (b2.life > 0 && Math.hypot(b2.x - player.x, b2.y - player.y) <= shR) b2.life = 0;
            if (isNova) {
              for (const e of enemies) if (!e.dead && !e.isBoss && !isImmobileEnemy(e) && Math.hypot(e.x - player.x, e.y - player.y) < shR + e.radius) e.stun = Math.max(e.stun, 1.2);
            }
            addFloatText(player.x, player.y - 44, isNova ? '🔔 震天破钟清弹!' : '🔔 金钟破盾清弹!', '#fef08a', 13);
            // 本宗联动【钟碎震山岳】：金钟破盾免费触发强化版震地重踏！
            if (hasSecret('sec_bd_link_bell')) {
              const stR = 148 + bellLv * 14;
              const stDmg = Math.round(28 + player.maxHp * 0.24);
              addShockwave({ x: player.x, y: player.y, r: 16, maxR: stR, life: 0.42, maxLife: 0.42, color: '#f59e0b', style: 'stomp' });
              for (const e of enemies) {
                if (!e.dead && Math.hypot(e.x - player.x, e.y - player.y) < stR + e.radius) {
                  if (!e.isBoss && !isImmobileEnemy(e)) e.stun = Math.max(e.stun, 1.0);
                  damageEnemy(e, stDmg, 0, 0, 32, 'body', 0, 'pas:sec_bd_link_bell');
                  if (state !== 'playing') return;
                }
              }
              triggerChainHeal();
            }
            break;
          }
        }
      }
    } else {
      player.timers.golden_bell -= dt;
      if (player.timers.golden_bell <= 0) {
        player.bellShield = player.bellMaxShield;
        setSkillCooldown('golden_bell', Math.max(5.5, (11.5 - bellLv * 1.1) * cdM));
        addShockwave({ x: player.x, y: player.y, r: 12, maxR: 52, life: 0.28, maxLife: 0.28, color: '#fde047', subtle: true });
        addFloatText(player.x, player.y - 38, `🔔 金钟护体 +${player.bellShield}`, '#fde047', 12);
      }
    }
  }

  // 8h. 五毒幽谷 · 蚀骨毒镖 (poison_dart): 支持【穿透毒针】/【散花毒镖】分支
  const pdLv = player.skills.poison_dart || 0;
  if (pdLv > 0) {
    player.timers.poison_dart -= dt;
    if (player.timers.poison_dart <= 0) {
      const target = findNearestEnemy(480);
      if (target) {
        const isNeedle = hasBranch('poison_dart', 'dart_needle');
        const isFan = hasBranch('poison_dart', 'dart_fan');
        const cnt = (isFan ? 3 : (2 + pdLv)) + shafaAdd;
        const baseA = Math.atan2(target.y - player.y, target.x - player.x);
        const spread = isNeedle ? 0.05 : (isFan ? 0.42 : 0.14);
        const spd = Math.round((470 + (player.projSpdBonus || 0) * 0.7) * (isNeedle ? 1.25 : (isFan ? 0.82 : 1)));
        const dartDmg = Math.max(1, Math.round((16 + pdLv * 7) * (isNeedle ? 1.15 : (isFan ? 1.35 : 1)) * shafaMult));
        const dartDps = Math.round((15 + pdLv * 6) * (isNeedle ? 1.20 : 1.15));
        const dartPierce = isFan ? 8 : (1 + Math.floor(pdLv / 2) + (isNeedle ? 3 : 0));
        for (let i = 0; i < cnt; i++) {
          const a = baseA + (i - (cnt - 1) / 2) * spread;
          projectiles.push({
            x: player.x, y: player.y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, ang: a,
            dmg: dartDmg, pierce: dartPierce,
            pid: nextProjId++, life: isFan ? 1.35 : 1.05, maxLife: isFan ? 1.35 : 1.05,
            isDart: true, isNeedle, isScythe: isFan, spd, lv: pdLv,
            slowDur: isFan ? 2.4 : 1.6,
            poisonDps: dartDps, tag: 'poison', statKey: 'gf:poison_dart'
          });
        }
        queueLingyunEcho('poison_dart', { cnt, baseA, spread, spd, dmg: Math.max(1, Math.round(dartDmg * 0.60)), dartPierce, isNeedle, isFan, pdLv, dartDps: Math.round(dartDps * 0.60) });
        SFX.venom();
        setSkillCooldown('poison_dart', Math.max(0.62, (1.45 - pdLv * 0.12) * cdM));
      } else player.timers.poison_dart = 0.2;
    }
  }

  // 8i. 五毒幽谷 · 噬魂毒蛊 (soul_gu): 支持【子母双蛊】/【爆毒蚀骨】分支
  const sgLv = player.skills.soul_gu || 0;
  if (sgLv > 0) {
    const isTwin = hasBranch('soul_gu', 'gu_twin');
    const isBurstGu = hasBranch('soul_gu', 'gu_burst');
    const maxGu = 1 + Math.floor(sgLv / 2) + (isTwin ? 1 : 0) + shafaAdd;
    if (soulGus.length < maxGu) {
      player.timers.soul_gu -= dt;
      if (player.timers.soul_gu <= 0) {
        const spawnCnt = isTwin ? Math.min(2, maxGu - soulGus.length) : 1;
        for (let s = 0; s < spawnCnt; s++) {
          soulGus.push({
            x: player.x + (Math.random() - 0.5) * 30, y: player.y + (Math.random() - 0.5) * 30,
            target: null, biteCd: 0.2, bites: 0, anim: Math.random() * 6.28,
            branch: isTwin ? 'gu_twin' : (isBurstGu ? 'gu_burst' : ''), lv: sgLv,
            life: 14 + sgLv * 2,
            dps: Math.max(1, Math.round((19 + sgLv * 8) * (isTwin ? 0.85 : 1) * shafaMult)),
            dmg: Math.max(1, Math.round((20 + sgLv * 9) * (isTwin ? 0.78 : 1) * shafaMult)),
            statKey: 'gf:soul_gu'
          });
        }
        setSkillCooldown('soul_gu', Math.max(1.2, (2.6 - sgLv * 0.2) * cdM));
      }
    }
  }

  // 8j. 天机傀儡阁 · 机关连弩台 (crossbow_turret): 支持【巧匠续能】秘传
  const ctLv = player.skills.crossbow_turret || 0;
  if (ctLv > 0) {
    const maxTurrets = 1 + Math.floor((ctLv + 1) / 2) + shafaAdd;
    player.timers.crossbow_turret -= dt;
    if (player.timers.crossbow_turret <= 0) {
      if (turrets.length >= maxTurrets) turrets.shift();
      const a = Math.random() * Math.PI * 2;
      const lifeDur = 13 + ctLv * 2 + (hasSecret('sec_su_turret') ? 5 : 0);
      const rateMult = hasSecret('sec_su_turret') ? 0.85 : 1;
      turrets.push({
        x: player.x + Math.cos(a) * 44, y: player.y + Math.sin(a) * 44,
        life: lifeDur, maxLife: lifeDur, lv: ctLv, recoil: 0,
        shootCd: 0.25, fireRate: Math.max(0.24, (0.72 - ctLv * 0.08) * rateMult),
        dmg: Math.max(1, Math.round((19 + ctLv * 8) * shafaMult)), pierce: 1 + (ctLv >= 4 ? 1 : 0), angle: 0,
        statKey: 'gf:crossbow_turret'
      });
      SFX.hit();
      setSkillCooldown('crossbow_turret', Math.max(3.5, (6.8 - ctLv * 0.55) * cdM));
    }
  }

  // 8k. 天机傀儡阁 · 自爆灵傀 (bomb_puppet): 支持【连环赤傀】/【焚天巨核】分支 + 【赤铜烈核】秘传
  const bpLv = player.skills.bomb_puppet || 0;
  if (bpLv > 0) {
    player.timers.bomb_puppet -= dt;
    if (player.timers.bomb_puppet <= 0) {
      const isSwarm = hasBranch('bomb_puppet', 'bp_swarm');
      const isMega = hasBranch('bomb_puppet', 'bp_mega');
      const cnt = 1 + Math.floor(bpLv / 2) + (isSwarm ? 2 : 0) + shafaAdd;
      const isCore = hasSecret('sec_su_bomb');
      const bpR = Math.round((66 + bpLv * 7) * (isCore ? 1.25 : 1) * (isMega ? 1.40 : 1) * areaScale);
      const bpDmg = Math.max(1, Math.round((44 + bpLv * 18) * (isSwarm ? 0.75 : (isMega ? 1.45 : 1)) * shafaMult));
      for (let i = 0; i < cnt; i++) {
        if (bombPuppets.length >= 9) bombPuppets.shift();
        const a = Math.random() * Math.PI * 2;
        bombPuppets.push({
          x: player.x + Math.cos(a) * 26, y: player.y + Math.sin(a) * 26,
          spd: 245 + bpLv * 18,
          r: bpR,
          dmg: bpDmg,
          stunCore: isCore, megaFire: isMega, swarm: isSwarm, lv: bpLv,
          life: 4.5, anim: Math.random() * 6.28, facing: 1, statKey: 'gf:bomb_puppet'
        });
      }
      queueLingyunEcho('bomb_puppet', { spd: 245 + bpLv * 18, r: bpR, dmg: Math.max(1, Math.round(bpDmg * 0.60)), isCore, isMega, isSwarm, bpLv });
      setSkillCooldown('bomb_puppet', Math.max(1.6, (3.4 - bpLv * 0.28) * cdM));
    }
  }

  // Spawning
  const d = getDiff();
  if (scene === 'world') {
    const isEndless = !!(player && player.endlessMode);
    if (elapsed >= nextWorldBossTime) { spawnWorldEnemy(true); nextWorldBossTime += isEndless ? 50 : 72; }
    if (elapsed >= nextWaveRingTime) { spawnEncircleWave(); nextWaveRingTime += isEndless ? 32 : 42; }

    const endlessRateMult = isEndless ? (1 + Math.min(0.75, Math.max(0, elapsed - (player.endlessStartElapsed || 0)) / 210)) : 1;
    const baseRate = 1.65 + (11.8 - 1.65) * (1 - Math.exp(-elapsed / 185));
    const targetRate = baseRate * d.density * (1 + tribulationsPassed * 0.07) * endlessRateMult;
    const softCap = 28 + (d.maxEnemies - 28) * (1 - Math.exp(-elapsed / 150));
    const crowdRatio = enemies.length / Math.max(1, softCap);
    const damp = crowdRatio >= 1 ? 0 : Math.max(0.15, 1 - Math.pow(crowdRatio, 2.2) * 0.85);

    if (enemies.length < d.maxEnemies) {
      spawnBudget = Math.min(4, spawnBudget + targetRate * damp * dt);
      let emitted = 0;
      while (spawnBudget >= 1 && enemies.length < d.maxEnemies && emitted < 3) {
        spawnWorldEnemy(false); spawnBudget -= 1; emitted++;
      }
    }

    pickupTimer -= dt;
    if (pickupTimer <= 0 && pickups.length < 2) {
      const healCnt = pickups.filter((p) => p.kind === 'heal').length;
      const magCnt = pickups.filter((p) => p.kind === 'magnet').length;
      const ang = Math.random() * Math.PI * 2, dist = 260 + Math.random() * 240;
      if (healCnt < 1 && (magCnt >= 1 || Math.random() < 0.68)) {
        pickups.push({ x: player.x + Math.cos(ang) * dist, y: player.y + Math.sin(ang) * dist, kind: 'heal', bob: 0 });
      } else if (magCnt < 1) {
        pickups.push({ x: player.x + Math.cos(ang) * dist, y: player.y + Math.sin(ang) * dist, kind: 'magnet', bob: 0 });
      }
      pickupTimer = 48 + Math.random() * 20;
    }

    // 逆天压境 · 天道逼劫机制（仅限凡间六重突破天劫：宽限12s -> 天罚追雷与四周劫雾不断加剧 -> 溢出+3级或劫满72s强行拘拿入劫！）
    if (tribReadyTier && !player.endlessMode && !tribReadyTier.isEndlessTrib) {
      const overLv = Math.max(0, (player.lv || 1) - tribReadyTier.triggerLv);
      const timeMult = 1 + overLv * 0.38;
      tribWrathTimer += dt * timeMult;
      if (tribWrathFlash > 0) tribWrathFlash = Math.max(0, tribWrathFlash - dt * 2.4);

      if (overLv >= WRATH_MAX_OVER_LV || tribWrathTimer >= WRATH_MAX_SEC) {
        const reason = overLv >= WRATH_MAX_OVER_LV
          ? `压制境界溢出已达 +${overLv} 级极限`
          : '迟迟抗拒天劫，九霄劫云已彻底锁死灵域';
        screenShake = 14;
        showToast('⚡ 天道震怒！法则锁链强行拘拿入劫！', 3.0);
        prepareTribulation(tribReadyTier, reason);
        return;
      }

      const rawTimeRatio = Math.max(0, Math.min(1, (tribWrathTimer - WRATH_GRACE_SEC) / (WRATH_MAX_SEC - WRATH_GRACE_SEC)));
      const lvFloor = overLv >= 2 ? 0.66 : (overLv === 1 ? 0.33 : 0);
      tribWrathRatio = Math.min(1, Math.max(rawTimeRatio, lvFloor > 0 ? (lvFloor + rawTimeRatio * (1 - lvFloor)) : rawTimeRatio));

      if (stageWrap) stageWrap.classList.add('trib-pending');
      if (wrathHudBar) {
        wrathHudBar.classList.add('show');
        const nextDanger = tribWrathRatio >= 0.60 || overLv >= 2;
        if (hudCache.wrathDanger !== nextDanger) {
          hudCache.wrathDanger = nextDanger;
          wrathHudBar.classList.toggle('danger', nextDanger);
        }
        const remForceSec = Math.max(1, Math.ceil((WRATH_MAX_SEC - tribWrathTimer) / timeMult));
        let nextWTitle = '';
        if (tribWrathRatio <= 0.005) {
          const graceRem = Math.max(1, Math.ceil(WRATH_GRACE_SEC - tribWrathTimer));
          nextWTitle = `☁️ 劫云凝聚中（${graceRem}s 后降下天罚追雷）`;
        } else if (tribWrathRatio < 0.48) {
          nextWTitle = `⚡ 天威催劫 · 劫雾渐起（${remForceSec}s 后强制入劫）`;
        } else if (tribWrathRatio < 0.78) {
          nextWTitle = `🌩️ 劫雾锁空 · 天雷加剧（${remForceSec}s 后强制入劫）`;
        } else {
          nextWTitle = `☠️ 天道震怒 · 即将强行拘拿（剩余 ${remForceSec}s）`;
        }
        if (wrathHudTitle && hudCache.wrathTitle !== nextWTitle) {
          hudCache.wrathTitle = nextWTitle;
          wrathHudTitle.textContent = nextWTitle;
        }
        const nextWMeta = `压境 +${overLv}/${WRATH_MAX_OVER_LV}级 · 劫压 ${Math.round(tribWrathRatio * 100)}%`;
        if (wrathHudMeta && hudCache.wrathMeta !== nextWMeta) {
          hudCache.wrathMeta = nextWMeta;
          wrathHudMeta.textContent = nextWMeta;
        }
        const wRatio = Math.max(0.04, Math.min(1, +tribWrathRatio.toFixed(2)));
        if (wrathHudFill && hudCache.wrathRatio !== wRatio) {
          hudCache.wrathRatio = wRatio;
          wrathHudFill.style.transform = `scaleX(${wRatio})`;
        }
      }

      // Stage milestone warnings
      if (tribWrathRatio > 0.02 && tribWrathWarnStage < 1) {
        tribWrathWarnStage = 1;
        tribWrathFlash = 0.85;
        SFX.tribStart();
        showToast('⚡ 迟迟未渡天劫！九霄劫雾开始弥漫，天罚追雷降临（按 [T] 渡劫）！', 3.0);
      } else if (tribWrathRatio >= 0.55 && tribWrathWarnStage < 2) {
        tribWrathWarnStage = 2;
        tribWrathFlash = 1.0;
        screenShake = Math.max(screenShake, 7);
        SFX.thunder();
        showToast('🌩️ 天道威压暴涨！四周劫雾遮蔽妖兽，连环巨雷锁路！', 3.0);
      }

      // Escalating Heavenly Punishment Lightning (频率 3.1s -> 1.05s，范围 2.0米 -> 3.6米，数量 1 -> 4 道！)
      if (tribWrathRatio > 0.01) {
        tribWrathBoltTimer -= dt;
        if (tribWrathBoltTimer <= 0) {
          const boltCount = tribWrathRatio >= 0.78 ? 4 : (tribWrathRatio >= 0.48 ? 3 : (tribWrathRatio >= 0.20 ? 2 : 1));
          const boltR = Math.round(40 + tribWrathRatio * 32);
          const boltDelay = Math.max(0.68, 1.02 - tribWrathRatio * 0.28) + d.lightningDelayAdd * 0.5;
          const boltDmg = Math.max(18, Math.round(player.maxHp * (0.14 + tribWrathRatio * 0.16) * d.tribMult));
          if (Math.random() < 0.45 + tribWrathRatio * 0.4) tribWrathFlash = Math.max(tribWrathFlash, 0.45 + tribWrathRatio * 0.45);
          for (let k = 0; k < boltCount; k++) {
            let tx, ty;
            if (k === 0) {
              tx = player.x + player.vx * 0.36 + (Math.random() - 0.5) * 28;
              ty = player.y + player.vy * 0.36 + (Math.random() - 0.5) * 28;
            } else {
              const a = Math.random() * Math.PI * 2;
              const dist = 70 + Math.random() * (165 - tribWrathRatio * 40);
              tx = player.x + Math.cos(a) * dist;
              ty = player.y + Math.sin(a) * dist;
            }
            telegraphs.push({
              x: tx, y: ty, r: boltR,
              delay: boltDelay, maxDelay: boltDelay,
              kind: 'lightning', dmg: boltDmg, isWrath: true
            });
          }
          tribWrathBoltTimer = Math.max(1.05, 3.10 - tribWrathRatio * 2.05);
        }
      }
    } else if (wrathHudBar && wrathHudBar.classList.contains('show')) {
      resetHeavenlyWrath();
    }
  } else {
    const tNum = tribulationsPassed + 1;
    tribElapsed += dt;

    // Shrink arena boundary gradually in 化神(shrink) and 飞升(ascension); never shrink inside unbroken pillars!
    if (tribMode === 'shrink' || tribMode === 'ascension') {
      const alivePillars = tribMode === 'ascension' ? enemies.filter((p) => !p.dead && p.isPillar) : [];
      const pillarMaxDist = alivePillars.reduce((m, p) => Math.max(m, Math.hypot(p.x, p.y + TRIB_PILLAR_COLLIDER_OFFSET_Y) + 64), 0);
      const minR = tribMode === 'shrink' ? 280 : (alivePillars.length > 0 ? Math.max(620, pillarMaxDist) : 340);
      const shrinkSpd = tribMode === 'shrink' ? 5.6 : (alivePillars.length > 0 ? 3.0 : 5.2);
      tribArenaRadius = Math.max(minR, tribArenaRadius - shrinkSpd * dt);
      if (sceneBadge) sceneBadge.textContent = `渡劫 · ${pendingTribTier ? pendingTribTier.tribName : ''}（半径${pxToMeter(tribArenaRadius, 1)}米）`;
    }

    // 1st Tribulation (capture5): 5 Wuxing capture nodes + intense yet fair anti-lockdown lightning!
    if (tribMode === 'capture5') {
      const pressureTier = Math.min(5, 1 + Math.floor(tribElapsed / 11)); // Escalates every 11s, capped at 5 tiers
      let doneCnt = 0;
      for (const nd of tribNodes) {
        if (nd.strikeCd > 0) nd.strikeCd = Math.max(0, nd.strikeCd - dt);
        if (nd.done) { doneCnt++; continue; }
        const inside = Math.hypot(player.x - nd.x, player.y - nd.y) < nd.r + 6;
        if (inside) {
          nd.graceTimer = 0.95;
          nd.progress = Math.min(1, nd.progress + dt / 2.85);
          if (nd.progress >= 1) {
            nd.done = true; doneCnt++;
            SFX.shieldBreak();
            shockwaves.push({ x: nd.x, y: nd.y, r: 12, maxR: 130, life: 0.4, maxLife: 0.4, color: nd.color });
            showToast(`✨【${nd.label}行阵眼】点亮！进度 ${doneCnt} / 5`, 1.8);
          }
        } else if (nd.progress > 0) {
          if (nd.graceTimer > 0) {
            nd.graceTimer = Math.max(0, nd.graceTimer - dt); // Crisp dodge grace period
          } else {
            nd.progress = Math.max(0, nd.progress - dt * 0.14); // Steady decay after grace expires
          }
        }
      }
      bossName.textContent = `【筑基天劫·五行雷阵】已点亮 ${doneCnt} / 5 阵眼 · 雷劫威压 ${pressureTier}/5重`;
      bossFill.style.width = `${(doneCnt / 5) * 100}%`;
      bossHpNum.textContent = `${doneCnt} / 5 阵眼（耗时 ${Math.floor(tribElapsed)}s）`;
      if (doneCnt >= 5) { completeTribulation(); return; }
      // 阵眼里程碑变化：点亮第 2 座与第 4 座阵眼时触发【五行十字雷脉】贯穿扫掠！
      if ((doneCnt >= 2 && (tribNodes.crossPulseStage || 0) < 1) || (doneCnt >= 4 && (tribNodes.crossPulseStage || 0) < 2)) {
        const isSecond = doneCnt >= 4;
        tribNodes.crossPulseStage = isSecond ? 2 : 1;
        const cDelay = 1.05 + d.lightningDelayAdd;
        telegraphs.push({
          kind: 'laser_beams', heavy: true, x: 0, y: 0,
          angles: isSecond ? [Math.PI / 4, (3 * Math.PI) / 4] : [0, Math.PI / 2],
          len: tribArenaRadius + 16, halfW: 20,
          delay: cDelay, maxDelay: cDelay,
          dmg: Math.round(30 * 1.38 * (1 + (pressureTier - 1) * 0.05) * d.tribMult),
          cause: '被五行雷阵十字雷脉正面贯体！'
        });
        showToast(isSecond ? '⚡ 五行震荡！【斜十字雷脉】即将扫过雷坛！' : '⚡ 五行激荡！【正十字雷脉】即将扫过雷坛！', 2.0);
      }

      // High-tension yet fair lightning strikes: anti-lockdown on active/last circle + dense dispersed arena strikes
      tribLightningTimer -= dt;
      if (tribLightningTimer <= 0) {
        const diffExtra = d.id === 'hell' ? 1 : (d.id === 'casual' ? -1 : 0);
        const strikeCount = Math.max(3, Math.min(8, 3 + pressureTier + diffExtra));
        const lDelay = Math.max(0.74, 1.04 - pressureTier * 0.06) + d.lightningDelayAdd;
        const lDmg = Math.round((22 + pressureTier * 3.5) * d.tribMult);
        const lRadius = 40 + Math.min(10, pressureTier * 2);
        const nodeCd = d.id === 'hell' ? 1.20 : 1.55;
        const playerNode = tribNodes.find((n) => !n.done && Math.hypot(player.x - n.x, player.y - n.y) < n.r + 12);
        const unfinishedNodes = tribNodes.filter((n) => !n.done);
        const nodeHasTelegraph = (nd) => telegraphs.some((tg) => tg.kind === 'lightning' && Math.hypot(tg.x - nd.x, tg.y - nd.y) < nd.r + tg.r * 0.75);
        const overlapsAnyTelegraph = (x, y, minDist) => telegraphs.some((tg) => tg.kind === 'lightning' && Math.hypot(tg.x - x, tg.y - y) < minDist);

        for (let i = 0; i < strikeCount; i++) {
          let tx = 0, ty = 0, placed = false;
          if (i === 0) {
            // Strike 0 pressures the player, but never double-stacks onto a node already covered or on cooldown
            const candX = player.x + player.vx * 0.22;
            const candY = player.y + player.vy * 0.22;
            const blockedByNode = playerNode && (nodeHasTelegraph(playerNode) || playerNode.strikeCd > 0);
            if (!blockedByNode) {
              if (playerNode) {
                const angToP = Math.atan2(candY - playerNode.y, candX - playerNode.x);
                const offR = Math.max(14, Math.min(playerNode.r * 0.45, Math.hypot(candX - playerNode.x, candY - playerNode.y)));
                tx = playerNode.x + Math.cos(angToP) * offR;
                ty = playerNode.y + Math.sin(angToP) * offR;
                playerNode.strikeCd = nodeCd;
              } else {
                tx = candX; ty = candY;
              }
              placed = true;
            }
          } else if (i === 1 && unfinishedNodes.length > 1) {
            // Strike 1 pressures a different unfinished node (never piles onto the player's / last remaining node)
            const otherNodes = unfinishedNodes.filter((n) => n !== playerNode && !nodeHasTelegraph(n) && n.strikeCd <= 0);
            if (otherNodes.length > 0) {
              const targetNode = otherNodes[Math.floor(Math.random() * otherNodes.length)];
              const a = Math.random() * Math.PI * 2;
              tx = targetNode.x + Math.cos(a) * (targetNode.r * 0.35);
              ty = targetNode.y + Math.sin(a) * (targetNode.r * 0.35);
              targetNode.strikeCd = nodeCd;
              placed = true;
            }
          }

          if (!placed) {
            // Dispersed arena strike: avoid clustering telegraphs and avoid covering unfinished capture nodes
            for (let tries = 0; tries < 14; tries++) {
              const a = Math.random() * Math.PI * 2;
              const rr = Math.sqrt(Math.random()) * (tribArenaRadius - 36);
              const cx = Math.cos(a) * rr, cy = Math.sin(a) * rr;
              const coversUnfinished = unfinishedNodes.some((n) => Math.hypot(cx - n.x, cy - n.y) < n.r + lRadius * 0.85);
              if (!coversUnfinished && !overlapsAnyTelegraph(cx, cy, lRadius * 1.45)) {
                tx = cx; ty = cy; placed = true; break;
              }
            }
          }

          if (placed) {
            const distFromCenter = Math.hypot(tx, ty);
            const maxR = tribArenaRadius - 24;
            if (distFromCenter > maxR) { tx = (tx / distFromCenter) * maxR; ty = (ty / distFromCenter) * maxR; }
            telegraphs.push({ x: tx, y: ty, r: lRadius, delay: lDelay, maxDelay: lDelay, kind: 'lightning', dmg: lDmg });
          }
        }
        tribLightningTimer = Math.max(0.95, (1.68 - pressureTier * 0.14) / Math.max(0.82, d.tribMult));
      }

      // Active thunder wisps interference
      tribMinionTimer -= dt;
      if (tribMinionTimer <= 0 && enemies.length < Math.min(8, 3 + pressureTier)) {
        const a = Math.random() * Math.PI * 2;
        enemies.push(makeEnemy(Math.random() < 0.62 ? 'bat' : 'imp', Math.cos(a) * (tribArenaRadius - 20), Math.sin(a) * (tribArenaRadius - 20), 0.82));
        tribMinionTimer = Math.max(2.1, 3.6 - pressureTier * 0.3);
      }
    } else {
      // Gauntlet wave progression check (5th tribulation)
      if (tribMode === 'gauntlet' && tribWaveStage > 0 && tribWaveStage < 3 && enemies.length === 0) {
        tribWaveStage++;
        if (tribWaveStage === 2) {
          spawnGauntletWave(2);
          bossName.textContent = '【百妖噬心 · 第 2/2 波精英合围】';
        } else {
          const b = spawnTribBossEntity(pendingTribTier, tNum);
          bossName.textContent = `【终极魔祖降世】${pendingTribTier.bossTitle}`;
          bossFill.style.width = '100%'; bossHpNum.textContent = `${b.hp} / ${b.maxHp}`;
          showToast(`⚡ 精英尽灭！终极【${pendingTribTier.bossTitle}】降临！`, 2.6);
        }
      }

      // Standard / Late-game Tribulation Ambient Lightning & Minions (配合心魔大招节奏，绝不在甜甜圈安全内圈随机砸雷逼死玩家)
      tribLightningTimer -= dt;
      if (tribLightningTimer <= 0) {
        const bossBusyBig = telegraphs.some((tg) => tg.kind === 'donut' || tg.kind === 'laser_beams' || tg.kind === 'boss_slam');
        const strikeCount = Math.max(2, Math.round((bossBusyBig ? (2 + Math.floor(tNum * 0.5)) : (3 + Math.min(5, tNum))) * Math.min(1.18, d.tribMult + 0.10)));
        const lDelay = Math.max(0.76, 1.08 - tNum * 0.045) + d.lightningDelayAdd;
        const activeDonut = telegraphs.find((tg) => tg.kind === 'donut');
        for (let i = 0; i < strikeCount; i++) {
          let tx, ty;
          if (i === 0 && !activeDonut) {
            tx = player.x + player.vx * 0.30; ty = player.y + player.vy * 0.30;
          } else {
            const a = Math.random() * Math.PI * 2, rr = Math.sqrt(Math.random()) * (tribArenaRadius - 36);
            tx = Math.cos(a) * rr; ty = Math.sin(a) * rr;
          }
          if (activeDonut && Math.hypot(tx - activeDonut.x, ty - activeDonut.y) < activeDonut.innerR + 46) continue;
          telegraphs.push({ x: tx, y: ty, r: 46 + tNum * 2.2, delay: lDelay, maxDelay: lDelay, kind: 'lightning', dmg: Math.round(getTribBossBaseDmg(tNum) * 0.90 * d.tribMult) });
        }
        tribLightningTimer = Math.max(1.25, (2.15 - tNum * 0.12) / Math.max(0.75, d.tribMult));
      }

      if (tribMode !== 'gauntlet' || tribWaveStage === 3) {
        tribMinionTimer -= dt;
        if (tribMinionTimer <= 0 && enemies.length < 14) {
          const count = 2;
          const kinds = ['lancer', 'bomber', 'frost', 'imp'];
          for (let i = 0; i < count; i++) {
            const a = Math.random() * Math.PI * 2, rr = tribArenaRadius - 24;
            enemies.push(makeEnemy(kinds[Math.floor(Math.random() * kinds.length)], Math.cos(a) * rr, Math.sin(a) * rr, 0.92));
          }
          tribMinionTimer = Math.max(2.8, (4.6 - tNum * 0.28) / Math.max(0.75, d.tribMult));
        }
      }
    }
  }

  // Active Enemy Laser Flashes decay
  for (let i = enemyLasers.length - 1; i >= 0; i--) {
    enemyLasers[i].life -= dt;
    if (enemyLasers[i].life <= 0) enemyLasers.splice(i, 1);
  }

  // Telegraphs (天劫落雷 / 心魔裂地跳劈 / 内外阴阳劫环 / 十字米字裁决神光)
  const tryThunderGraze = () => {
    if (player.sect === 'thunder' && player.sigState.grazeCd <= 0) {
      player.sigState.thunderOverload = 3.5; player.sigState.grazeCd = 3.0;
      triggerThunderHeal();
      addFloatText(player.x, player.y - 36, '⚡ 擦雷充能 CD-35%!', '#c084fc', 14);
      shockwaves.push({ x: player.x, y: player.y, r: 12, maxR: 62, life: 0.25, maxLife: 0.25, color: '#c084fc' });
    }
  };
  for (let i = telegraphs.length - 1; i >= 0; i--) {
    const tg = telegraphs[i];
    if (tg.bossRef && tg.bossRef.dead) { telegraphs.splice(i, 1); continue; }
    if (tg.followBoss && !tg.followBoss.dead) { tg.x = tg.followBoss.x; tg.y = tg.followBoss.y; }
    tg.delay -= dt;
    if (tg.kind === 'boss_slam' && tg.bossRef && !tg.bossRef.dead && tg.delay > 0) {
      const p = Math.min(1, Math.max(0, 1 - tg.delay / Math.max(0.1, tg.maxDelay)));
      tg.bossRef.x = tg.bossRef.leapStartX + (tg.x - tg.bossRef.leapStartX) * p;
      tg.bossRef.y = tg.bossRef.leapStartY + (tg.y - tg.bossRef.leapStartY) * p;
      tg.bossRef.leapTimer = tg.delay;
    }
    if (tg.delay <= 0) {
      if (tg.kind === 'lightning') {
        lightnings.push({ x: tg.x, y: tg.y, life: 0.34, maxLife: 0.34, color: '#ff2e3b', isEnemy: true });
        spawnBurst(tg.x, tg.y, '#e879f9', 14, 180); SFX.thunder(); screenShake = Math.max(screenShake, 7);
        const tgDist = Math.hypot(player.x - tg.x, player.y - tg.y);
        if (tgDist < tg.r + player.radius - 4) { hurtPlayer(tg.dmg, tg.cause || '遭九霄劫雷正面轰击，道消身陨！', true); if (state !== 'playing') return; }
        else if (tgDist < tg.r + player.radius + 42) tryThunderGraze();
      } else if (tg.kind === 'boss_slam') {
        if (tg.bossRef && !tg.bossRef.dead) {
          tg.bossRef.x = tg.x; tg.bossRef.y = tg.y; tg.bossRef.leapTimer = 0;
        }
        shockwaves.push({ x: tg.x, y: tg.y, r: 14, maxR: tg.r * 1.08, life: 0.34, maxLife: 0.34, color: '#ff2e3b', isEnemy: true });
        spawnBurst(tg.x, tg.y, '#fb7185', 22, 230);
        SFX.boom(); screenShake = Math.max(screenShake, 11);
        const sDist = Math.hypot(player.x - tg.x, player.y - tg.y);
        if (sDist < tg.r + player.radius - 5) { hurtPlayer(tg.dmg, tg.cause || '被心魔裂地跳劈正面重创！'); if (state !== 'playing') return; }
        else if (sDist < tg.r + player.radius + 42) tryThunderGraze();
        const baseD = tg.baseDmg || Math.round(tg.dmg / 1.42);
        if (tg.afterMode === 'ape_lava') {
          for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2 + 0.15;
            enemyBullets.push({ x: tg.x + Math.cos(a) * 28, y: tg.y + Math.sin(a) * 28, vx: Math.cos(a) * 190, vy: Math.sin(a) * 190, r: 7, dmg: Math.round(baseD * 0.68), color: '#fb923c', life: 3.2 });
          }
          if (poisonPools.length < 7) {
            poisonPools.push({ x: tg.x, y: tg.y, r: 60, delay: 0.20, maxDelay: 0.20, active: false, activeAge: 0, life: 4.5, maxLife: 4.5, tick: 0.25, dmg: Math.max(8, Math.round(baseD * 0.45)) });
          }
        } else if (tg.afterMode === 'ancestor_halberd') {
          for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2;
            enemyBullets.push({ x: tg.x + Math.cos(a) * 28, y: tg.y + Math.sin(a) * 28, vx: Math.cos(a) * 245, vy: Math.sin(a) * 245, r: 7.5, dmg: Math.round(baseD * 0.68), color: '#f43f5e', life: 3.4 });
            enemyBullets.push({ x: tg.x + Math.cos(a) * 28, y: tg.y + Math.sin(a) * 28, vx: Math.cos(a) * 172, vy: Math.sin(a) * 172, r: 6.5, dmg: Math.round(baseD * 0.62), color: '#fb7185', life: 3.6 });
          }
        } else if (tg.afterMode === 'heaven_nova') {
          for (let k = 0; k < 14; k++) {
            const a = (k / 14) * Math.PI * 2;
            const sp = k % 2 === 0 ? 235 : 170;
            enemyBullets.push({ x: tg.x + Math.cos(a) * 28, y: tg.y + Math.sin(a) * 28, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 7, dmg: Math.round(baseD * 0.68), color: '#fde047', life: 3.6 });
          }
        }
        if (tg.nextDonut) {
          const donutMult = tg.nextDonutMult || 1.45;
          telegraphs.push({
            kind: 'donut', heavy: true, x: tg.x, y: tg.y,
            innerR: tg.nextDonutInnerR || 164, outerR: tg.nextDonutOuterR || 345,
            delay: tg.nextDonutDelay || 0.95, maxDelay: tg.nextDonutDelay || 0.95,
            dmg: Math.round(baseD * donutMult), cause: tg.cause || '被心魔阴阳外劫环吞噬！'
          });
        }
      } else if (tg.kind === 'donut') {
        shockwaves.push({ x: tg.x, y: tg.y, r: tg.innerR, maxR: tg.outerR, life: 0.34, maxLife: 0.34, color: '#ff2e3b', isEnemy: true });
        for (let k = 0; k < 10; k++) {
          const a = (k / 10) * Math.PI * 2 + Math.random() * 0.25;
          const mr = (tg.innerR + tg.outerR) * 0.5;
          lightnings.push({ x: tg.x + Math.cos(a) * mr, y: tg.y + Math.sin(a) * mr, life: 0.28, maxLife: 0.28, color: '#ff2e3b', isEnemy: true });
        }
        SFX.thunder(); screenShake = Math.max(screenShake, 10);
        const dDist = Math.hypot(player.x - tg.x, player.y - tg.y);
        if (dDist >= tg.innerR + 2 && dDist <= tg.outerR + player.radius - 5) {
          hurtPlayer(tg.dmg, tg.cause || '未能切入安全内圈，遭阴阳劫环重创！', true);
          if (state !== 'playing') return;
        } else if (Math.abs(dDist - tg.innerR) < 34 || Math.abs(dDist - tg.outerR) < 38) {
          tryThunderGraze();
        }
      } else if (tg.kind === 'laser_beams') {
        enemyLasers.push({ x: tg.x, y: tg.y, angles: tg.angles, len: tg.len, halfW: tg.halfW, life: 0.28, maxLife: 0.28 });
        SFX.thunder(); screenShake = Math.max(screenShake, 10);
        const rx = player.x - tg.x, ry = player.y - tg.y;
        let hitBeam = false, grazeBeam = false;
        for (const ang of tg.angles) {
          const ca = Math.cos(ang), sa = Math.sin(ang);
          const along = Math.abs(rx * ca + ry * sa);
          const perp = Math.abs(-rx * sa + ry * ca);
          if (along <= tg.len && perp < tg.halfW + player.radius - 4) { hitBeam = true; break; }
          if (along <= tg.len && perp < tg.halfW + player.radius + 34) grazeBeam = true;
        }
        if (hitBeam) {
          hurtPlayer(tg.dmg, tg.cause || '被心魔裁决神光正面贯穿！', true);
          if (state !== 'playing') return;
        } else if (grazeBeam) {
          tryThunderGraze();
        }
        if (tg.nextAngles && tg.nextAngles.length > 0) {
          const nd = tg.nextDelay || 0.78;
          telegraphs.push({
            kind: 'laser_beams', x: tg.x, y: tg.y,
            angles: tg.nextAngles, len: tg.len, halfW: tg.halfW,
            delay: nd, maxDelay: nd, dmg: tg.dmg, cause: tg.cause,
            nextAngles: tg.thirdAngles || null, nextDelay: nd
          });
        }
      }
      telegraphs.splice(i, 1);
    }
  }

  // 形态质变【烈焰旋风环】：3道火焰龙卷环绕奶蛙持续灼烧击退！
  if (player.fireCycloneTimer > 0) {
    player.fireCycloneTimer = Math.max(0, player.fireCycloneTimer - dt);
    player.fireCycloneTick = (player.fireCycloneTick || 0) - dt;
    if (player.fireCycloneTick <= 0) {
      player.fireCycloneTick = 0.25;
      for (let k = 0; k < 3; k++) {
        const ca = elapsed * 4.4 + (k * Math.PI * 2) / 3;
        const cx = player.x + Math.cos(ca) * 78, cy = player.y + Math.sin(ca) * 78;
        for (const e of enemies) {
          if (!e.dead && Math.hypot(e.x - cx, e.y - cy) < 34 + e.radius) {
            e.burnStacks = (e.burnStacks || 0) + 1;
            damageEnemy(e, player.fireCycloneDmg || 22, Math.cos(ca), Math.sin(ca), 18, 'fire', 0, 'gf:fire_ring');
            if (state !== 'playing') return;
          }
        }
      }
    }
  }

  // Player Projectiles (Flying Swords, Poison Darts, Turret Bolts)
  for (let i = projectiles.length - 1; i >= 0; i--) {
    const p = projectiles[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
    // 形态质变【回旋毒镰】：飞到半程折返飞回奶蛙，往返二次切割！
    if (p.isScythe) {
      p.spinAng = (p.spinAng || 0) + dt * 16;
      if (!p.returning && p.life <= (p.maxLife || 1.35) * 0.52) {
        p.returning = true; p.pid = nextProjId++; if (p.hitSet) p.hitSet.clear();
      }
      if (p.returning) {
        const dx = player.x - p.x, dy = player.y - p.y, d = Math.hypot(dx, dy) || 1;
        const rSpd = (p.spd || 380) * 1.18;
        p.vx = (dx / d) * rSpd; p.vy = (dy / d) * rSpd;
        if (d < 24) p.life = 0;
      }
    }
    // 本宗联动【连弩引爆核】：弩箭掠过自爆灵傀使其超频狂奔，爆炸伤与范围+50%！
    if (p.isBolt && hasSecret('sec_su_link_bomb')) {
      for (const bp of bombPuppets) {
        if (!bp.overclocked && Math.hypot(bp.x - p.x, bp.y - p.y) < 26) {
          bp.overclocked = true; bp.spd = Math.round(bp.spd * 1.45);
          bp.r = Math.round(bp.r * 1.5); bp.dmg = Math.round(bp.dmg * 1.5);
          addFloatText(bp.x, bp.y - 20, '⚡ 爆傀超频!', '#fde047', 12);
          triggerChainHeal();
        }
      }
    }
    // 使用空间哈希网格 + 零 Set 分配投射物命中判定 + 平方距离 + swapPop
    if (!p.pid) p.pid = nextProjId++;
    const hitPad = p.isDart ? 9 : 11;
    queryEnemyGrid(p.x, p.y, hitPad + 6, (e) => {
      if (hasProjHitEnemy(p, e)) return;
      const dx = e.x - p.x, dy = e.y - p.y, lim = e.radius + hitPad;
      if (dx * dx + dy * dy < lim * lim) {
        markProjHitEnemy(p, e);
        const len = Math.sqrt(p.vx * p.vx + p.vy * p.vy) || 1;
        if (p.isDart) {
          if (hasSecret('sec_po_link_dart') && e.poisonTimer > 0 && (player.dartBurstCd || 0) <= 0) {
            player.dartBurstCd = 0.5;
            addShockwave({ x: e.x, y: e.y, r: 8, maxR: 72, life: 0.24, maxLife: 0.24, color: '#4ade80', subtle: true });
            queryEnemyGrid(e.x, e.y, 72, (o) => {
              if (o === e) return;
              const odx = o.x - e.x, ody = o.y - e.y, olim = 72 + o.radius;
              if (odx * odx + ody * ody < olim * olim) {
                applyEnemyPoison(o, 4.0, p.poisonDps || 14, 'pas:sec_po_link_dart');
                damageEnemy(o, Math.round(p.dmg * 1.25), 0, 0, 0, 'poison', 0, 'pas:sec_po_link_dart');
                if (state !== 'playing') return false;
              }
            });
            if (state !== 'playing') return false;
            triggerChainHeal();
          }
          applyEnemyPoison(e, 4.0, p.poisonDps || 14, p.statKey || 'gf:poison_dart');
          e.slowTimer = Math.max(e.slowTimer || 0, p.slowDur || 1.6);
          if (hasSecret('sec_po_dart')) e.poisonVulnTimer = Math.max(e.poisonVulnTimer || 0, 3.5);
        }
        damageEnemy(e, p.dmg, p.vx / len, p.vy / len, p.isQuake ? 26 : (p.isDart ? 4 : 9), p.tag || 'sword', 0, p.statKey || '');
        if (state !== 'playing') return false;
        if (p.isCannon) {
          addShockwave({ x: p.x, y: p.y, r: 8, maxR: 64, life: 0.24, maxLife: 0.24, color: '#fde047', subtle: true });
          queryEnemyGrid(p.x, p.y, 64, (o) => {
            if (o === e) return;
            const odx = o.x - p.x, ody = o.y - p.y, olim = 64 + o.radius;
            if (odx * odx + ody * ody < olim * olim) {
              damageEnemy(o, Math.round(p.dmg * 0.55), 0, 0, 12, 'summon', 0, p.statKey || 'gf:crossbow_turret');
              if (state !== 'playing') return false;
            }
          });
          if (state !== 'playing') return false;
        }
        p.pierce--;
        if (p.pierce <= 0) { p.life = 0; return false; }
      }
    });
    if (state !== 'playing') return;
    if (p.life <= 0) swapPop(projectiles, i);
  }

  // Process Branch Delayed Echoes (连环追雷 / 双环余波 / 双段回响)
  for (let i = echoQueue.length - 1; i >= 0; i--) {
    const ec = echoQueue[i];
    ec.delay -= dt;
    if (ec.delay <= 0) {
      echoQueue.splice(i, 1);
      if (ec.kind === 'th_echo') {
        strikePlayerThunder(ec.x, ec.y, ec.dmg, ec.r, true, { statKey: ec.statKey || 'art:thunder' });
        if (state !== 'playing') return;
      } else if (ec.kind === 'fr_double') {
        fireRings.push({ x: player.x, y: player.y, r: 16, maxR: ec.maxR, dmg: ec.dmg, pushBranch: hasBranch('fire_ring', 'fr_push'), doubleBranch: true, isEchoRing: true, life: 0.40, maxLife: 0.40, pid: nextProjId++, statKey: ec.statKey || 'gf:fire_ring' });
      } else if (ec.kind === 'stomp_aftershock') {
        addShockwave({ x: player.x, y: player.y, r: 16, maxR: ec.maxR, life: 0.40, maxLife: 0.40, color: '#fbbf24', style: 'stomp' });
        for (const e of enemies) {
          if (e.dead) continue;
          const dist = Math.hypot(e.x - player.x, e.y - player.y);
          if (dist < ec.maxR + e.radius) {
            damageEnemy(e, ec.dmg, (e.x - player.x) / (dist || 1), (e.y - player.y) / (dist || 1), 22, 'body', 0, ec.statKey || 'gf:earth_stomp');
            if (state !== 'playing') return;
          }
        }
      } else if (ec.kind === 'roar_echo') {
        addShockwave({ x: player.x, y: player.y, r: 14, maxR: ec.maxR, life: 0.36, maxLife: 0.36, color: '#fef08a' });
        for (const eb of enemyBullets) { if (Math.hypot(eb.x - player.x, eb.y - player.y) < ec.maxR) eb.life = 0; }
        for (const e of enemies) {
          if (e.dead) continue;
          const dist = Math.hypot(e.x - player.x, e.y - player.y);
          if (dist < ec.maxR + e.radius) {
            damageEnemy(e, ec.dmg, (e.x - player.x) / (dist || 1), (e.y - player.y) / (dist || 1), ec.knock, 'body', 0, ec.statKey || 'art:roar');
            if (state !== 'playing') return;
          }
        }
      } else if (ec.kind === 'divine_echo') {
        // 灵韵·神品：主动功法 0.25s 后 60% 伤害回响连发！
        if (ec.skillId === 'greatsword' && heavySwords.length < 10) {
          heavySwords.push({
            x: player.x + Math.cos(ec.ang) * 20, y: player.y + Math.sin(ec.ang) * 20,
            vx: Math.cos(ec.ang) * ec.spd, vy: Math.sin(ec.ang) * ec.spd, ang: ec.ang, spd: ec.spd,
            r: ec.baseR, dmg: ec.dmg, boomerang: ec.isBoomerang, returning: false, lv: ec.gsLv || 1,
            life: ec.life, maxLife: ec.life, hitMap: new Map()
          });
        } else if (ec.skillId === 'chain_bolt') {
          let cur = findNearestEnemy(420), px0 = player.x, py0 = player.y;
          const hit = new Set();
          for (let b = 0; b < (ec.bounces || 4) && cur; b++) {
            hit.add(cur);
            chainArcs.push({ x1: px0, y1: py0, x2: cur.x, y2: cur.y, life: 0.22, maxLife: 0.22, kind: 'chain', lv: ec.cbLv || 1 });
            damageEnemy(cur, Math.max(1, Math.round(ec.dmg * Math.pow(0.92, b))), 0, 0, 0, 'thunder', 0, 'gf:chain_bolt');
            if (state !== 'playing') return;
            px0 = cur.x; py0 = cur.y;
            let nxt = null, bestD = (ec.jumpRange || 200) ** 2;
            for (const o of enemies) {
              if (!o.dead && !hit.has(o)) {
                const d2 = (o.x - px0) ** 2 + (o.y - py0) ** 2;
                if (d2 < bestD) { bestD = d2; nxt = o; }
              }
            }
            cur = nxt;
          }
        } else if (ec.skillId === 'thunder_orb' && thunderOrbs.length < 7) {
          thunderOrbs.push({
            x: player.x + Math.cos(ec.ang) * 20, y: player.y + Math.sin(ec.ang) * 20,
            vx: Math.cos(ec.ang) * ec.orbSpd, vy: Math.sin(ec.ang) * ec.orbSpd,
            r: ec.orbR, dmg: ec.dmg, gravity: ec.isGrav, split: ec.isSplit, lv: ec.orbThLv || 1,
            tick: 0.1, life: 3.0, maxLife: 3.0
          });
        } else if (ec.skillId === 'fire_lotus' && fireLotuses.length < 9) {
          fireLotuses.push({
            x: player.x, y: player.y, sx: player.x, sy: player.y,
            tx: ec.tx + (Math.random() - 0.5) * 32, ty: ec.ty + (Math.random() - 0.5) * 32,
            flyT: 0, flyDur: 0.42, fuse: 0.32, maxFuse: 0.32,
            r: ec.r, dmg: ec.dmg, vortex: ec.isVortexFl, lv: ec.flLv || 1, spin: 0
          });
        } else if (ec.skillId === 'fire_ring') {
          fireRings.push({ x: player.x, y: player.y, r: 16, maxR: ec.maxR, dmg: ec.dmg, isEchoRing: true, life: 0.40, maxLife: 0.40, pid: nextProjId++, statKey: 'gf:fire_ring' });
        } else if (ec.skillId === 'earth_stomp') {
          addShockwave({ x: player.x, y: player.y, r: 14, maxR: ec.maxR, life: 0.36, maxLife: 0.36, color: '#fbbf24', style: 'stomp' });
          for (const e of enemies) {
            if (!e.dead && Math.hypot(e.x - player.x, e.y - player.y) < ec.maxR + e.radius) {
              const dist = Math.hypot(e.x - player.x, e.y - player.y) || 1;
              damageEnemy(e, ec.dmg, (e.x - player.x) / dist, (e.y - player.y) / dist, 20, 'body', 0, 'gf:earth_stomp');
              if (state !== 'playing') return;
            }
          }
        } else if (ec.skillId === 'poison_dart') {
          for (let i = 0; i < ec.cnt; i++) {
            const a = ec.baseA + (i - (ec.cnt - 1) / 2) * ec.spread;
            projectiles.push({
              x: player.x, y: player.y, vx: Math.cos(a) * ec.spd, vy: Math.sin(a) * ec.spd, ang: a,
              dmg: ec.dmg, pierce: ec.dartPierce, pid: nextProjId++,
              life: ec.isFan ? 1.3 : 1.0, maxLife: ec.isFan ? 1.3 : 1.0,
              isDart: true, isNeedle: ec.isNeedle, isScythe: ec.isFan, spd: ec.spd, lv: ec.pdLv || 1,
              slowDur: 1.5, poisonDps: ec.dartDps, tag: 'poison', statKey: 'gf:poison_dart'
            });
          }
        } else if (ec.skillId === 'bomb_puppet' && bombPuppets.length < 9) {
          const a = Math.random() * Math.PI * 2;
          bombPuppets.push({
            x: player.x + Math.cos(a) * 24, y: player.y + Math.sin(a) * 24,
            spd: ec.spd, r: ec.r, dmg: ec.dmg,
            stunCore: ec.isCore, megaFire: ec.isMega, swarm: ec.isSwarm, lv: ec.bpLv || 1,
            life: 4.0, anim: 0, facing: 1, statKey: 'gf:bomb_puppet'
          });
        }
      }
    }
  }

  // Update Thunder Fields (分支【雷池余威】柔和紫电感电区)
  for (let i = thunderFields.length - 1; i >= 0; i--) {
    const tf = thunderFields[i];
    tf.age = (tf.age || 0) + dt;
    tf.life -= dt; tf.tick -= dt;
    if (tf.tick <= 0) {
      tf.tick = 0.45;
      for (const e of enemies) {
        if (!e.dead && Math.hypot(e.x - tf.x, e.y - tf.y) < tf.r + e.radius) {
          damageEnemy(e, tf.dmg, 0, 0, 0, 'thunder', 0, tf.statKey || 'art:thunder');
          if (state !== 'playing') return;
        }
      }
    }
    if (tf.life <= 0) thunderFields.splice(i, 1);
  }

  // Update Parabolic Ground-Zone Casts (丹火灵丸 / 碧玉毒囊抛投触地轰燃与泼溅！)
  for (let i = zoneCasts.length - 1; i >= 0; i--) {
    const zc = zoneCasts[i];
    zc.flyT = Math.min(zc.flyDur, zc.flyT + dt);
    zc.spin += dt * 11;
    const p = zc.flyT / Math.max(0.05, zc.flyDur);
    zc.x = zc.sx + (zc.tx - zc.sx) * p;
    zc.y = zc.sy + (zc.ty - zc.sy) * p - Math.sin(p * Math.PI) * (zc.kind === 'venom' ? 38 : 30);
    if (zc.flyT >= zc.flyDur) {
      zoneCasts.splice(i, 1);
      if (zc.kind === 'fire') {
        addFireZone({
          x: zc.tx, y: zc.ty, r: zc.r,
          life: zc.life, maxLife: zc.life, tick: 0,
          dmg: zc.dmg, evolved: zc.evolved, age: 0, tickPulse: 1, statKey: zc.statKey || 'art:fire'
        });
        addShockwave({ x: zc.tx, y: zc.ty, r: 8, maxR: zc.r * 0.96, life: 0.24, maxLife: 0.24, color: zc.evolved ? '#f43f5e' : '#fb923c', subtle: true });
        spawnBurst(zc.tx, zc.ty, zc.evolved ? '#fde047' : '#fb923c', zc.evolved ? 9 : 6, 118);
      } else {
        addVenomZone({
          x: zc.tx, y: zc.ty, r: zc.r,
          life: zc.life, maxLife: zc.life, tick: 0,
          dps: zc.dps, evolved: zc.evolved, age: 0, tickPulse: 1, statKey: zc.statKey || 'art:venom'
        });
        addShockwave({ x: zc.tx, y: zc.ty, r: 8, maxR: zc.r * 0.96, life: 0.28, maxLife: 0.28, color: zc.evolved ? '#c084fc' : '#34d399', subtle: true });
        spawnBurst(zc.tx, zc.ty, zc.evolved ? '#c084fc' : '#4ade80', zc.evolved ? 9 : 7, 110);
        for (const e of enemies) {
          if (!e.dead && Math.hypot(e.x - zc.tx, e.y - zc.ty) < zc.r + e.radius) {
            applyEnemyPoison(e, 4.2, zc.dps, zc.statKey || 'art:venom');
            damageEnemy(e, zc.dropDmg, 0, 0, 0, 'poison', 0, zc.statKey || 'art:venom');
            if (state !== 'playing') return;
          }
        }
      }
    }
  }

  // Update New Sect Art Entities: Heavy Swords, Thunder Orbs, Fire Lotuses, Fire Rings, Soul Gus, Turrets, Bomb Puppets
  for (let i = heavySwords.length - 1; i >= 0; i--) {
    const hs = heavySwords[i];
    hs.life -= dt;
    if (hs.skyDrop) {
      hs.dropT = Math.min(hs.dropDur, (hs.dropT || 0) + dt);
      if (!hs.impacted && hs.dropT >= hs.dropDur) {
        hs.impacted = true;
        hs.x = hs.tx; hs.y = hs.ty;
        addShockwave({ x: hs.x, y: hs.y, r: 10, maxR: hs.r * 1.65, life: 0.40, maxLife: 0.40, color: '#fde047', style: 'sword_drop' });
        spawnBurst(hs.x, hs.y, '#fde047', 12, 165);
        screenShake = Math.max(screenShake, 5);
        SFX.boom();
        for (const e of enemies) {
          if (e.dead) continue;
          const d = Math.hypot(e.x - hs.x, e.y - hs.y);
          if (d < e.radius + hs.r * 1.55) {
            hs.hitMap.set(e, elapsed);
            if (hasSecret('sec_sw_vuln')) e.armorBreakTimer = Math.max(e.armorBreakTimer || 0, 2.5);
            if (!e.isBoss && !isImmobileEnemy(e)) e.stun = Math.max(e.stun, 0.55);
            damageEnemy(e, Math.round(hs.dmg * 1.25), (e.x - hs.x) / (d || 1), (e.y - hs.y) / (d || 1), 28, 'sword', 0, hs.statKey || 'gf:greatsword');
            if (state !== 'playing') return;
          }
        }
      } else if (hs.impacted) {
        for (const e of enemies) {
          if (e.dead) continue;
          const lastT = hs.hitMap.get(e) || -10;
          if (elapsed - lastT < 0.34) continue;
          if (Math.hypot(e.x - hs.x, e.y - hs.y) < e.radius + hs.r * 1.15) {
            hs.hitMap.set(e, elapsed);
            damageEnemy(e, Math.round(hs.dmg * 0.42), 0, 0, 0, 'sword', 0, hs.statKey || 'gf:greatsword');
            if (state !== 'playing') return;
          }
        }
      }
      if (hs.life <= 0) heavySwords.splice(i, 1);
      continue;
    }
    if (hs.boomerang && !hs.returning && !hs.spinHoldDone && hs.life <= hs.maxLife * 0.55) {
      // 形态质变【旋风回旋剑】：最远端原地悬停自转 1.1s 成金色剑刃风暴，再折返！
      hs.spinHold = 1.1; hs.spinHoldDone = true; hs.life += 1.1; hs.hitMap.clear();
    }
    if (hs.spinHold > 0) {
      hs.spinHold -= dt;
      hs.ang += dt * 18;
    } else {
      if (hs.boomerang && hs.spinHoldDone && !hs.returning) {
        hs.returning = true; hs.hitMap.clear();
      }
      if (hs.boomerang && hs.returning) {
        const dx = player.x - hs.x, dy = player.y - hs.y, dist = Math.hypot(dx, dy) || 1;
        const retSpd = (hs.spd || 280) * 1.25;
        hs.vx = (dx / dist) * retSpd; hs.vy = (dy / dist) * retSpd;
        hs.ang = Math.atan2(hs.vy, hs.vx);
        if (dist < 26) hs.life = 0;
      }
      hs.x += hs.vx * dt; hs.y += hs.vy * dt;
    }
    const hsR = hs.r * (hs.spinHold > 0 ? 1.25 : 1);
    queryEnemyGrid(hs.x, hs.y, hsR, (e) => {
      const lastT = hs.hitMap.get(e) || -10;
      if (elapsed - lastT < (hs.spinHold > 0 ? 0.16 : 0.24)) return;
      const dx = e.x - hs.x, dy = e.y - hs.y, lim = e.radius + hsR;
      if (dx * dx + dy * dy < lim * lim) {
        hs.hitMap.set(e, elapsed);
        const len = Math.sqrt(hs.vx * hs.vx + hs.vy * hs.vy) || 1;
        if (hasSecret('sec_sw_vuln')) e.armorBreakTimer = Math.max(e.armorBreakTimer || 0, 2.5);
        damageEnemy(e, hs.dmg, hs.vx / len, hs.vy / len, hs.spinHold > 0 ? 8 : 26, 'sword', 0, hs.statKey || 'gf:greatsword');
        if (state !== 'playing') return false;
      }
    });
    if (state !== 'playing') return;
    if (hs.life <= 0) swapPop(heavySwords, i);
  }

  for (let i = thunderOrbs.length - 1; i >= 0; i--) {
    const ob = thunderOrbs[i];
    ob.x += ob.vx * dt; ob.y += ob.vy * dt; ob.life -= dt; ob.tick -= dt;
    if (ob.gravity) {
      const gLim2 = (ob.r + 12) * (ob.r + 12);
      for (const eb of enemyBullets) {
        if (eb.life > 0) {
          const bdx = eb.x - ob.x, bdy = eb.y - ob.y;
          if (bdx * bdx + bdy * bdy < gLim2) eb.life = 0;
        }
      }
      const pullMax = ob.r + 95, pullMax2 = pullMax * pullMax;
      queryEnemyGrid(ob.x, ob.y, pullMax, (e) => {
        if (e.isBoss || isImmobileEnemy(e)) return;
        const dx = ob.x - e.x, dy = ob.y - e.y, d2 = dx * dx + dy * dy;
        if (d2 > 196 && d2 < pullMax2) {
          const dist = Math.sqrt(d2);
          e.x += (dx / dist) * 105 * dt; e.y += (dy / dist) * 105 * dt;
        }
      });
    }
    if (ob.tick <= 0) {
      ob.tick = 0.36;
      queryEnemyGrid(ob.x, ob.y, ob.r, (e) => {
        const dx = e.x - ob.x, dy = e.y - ob.y, lim = ob.r + e.radius;
        if (dx * dx + dy * dy < lim * lim) {
          chainArcs.push({ x1: ob.x, y1: ob.y, x2: e.x, y2: e.y, life: 0.16, maxLife: 0.16, kind: 'mini' });
          damageEnemy(e, ob.dmg, 0, 0, 0, 'thunder', 0, 'gf:thunder_orb');
          if (!e.isBoss) e.stun = Math.max(e.stun, 0.25);
          if (state !== 'playing') return false;
          if (hasSecret('sec_th_link_orb')) {
            ob.zaps = (ob.zaps || 0) + 1;
            if (ob.zaps >= 5) {
              ob.zaps = 0;
              strikePlayerThunder(ob.x, ob.y, 34 + (player.skills.thunder || 1) * 12, 72, true, { statKey: 'pas:sec_th_link_orb' });
              triggerChainHeal();
              if (state !== 'playing') return false;
            }
          }
        }
      });
      if (state !== 'playing') return;
    }
    if (ob.life <= 0) {
      if (ob.split) {
        addShockwave({ x: ob.x, y: ob.y, r: 8, maxR: 88, life: 0.30, maxLife: 0.30, color: '#67e8f9', style: 'star_burst' });
        spawnBurst(ob.x, ob.y, '#fde047', 12, 160);
        const near = enemies.filter((e) => !e.dead && Math.hypot(e.x - ob.x, e.y - ob.y) < 280).slice(0, 6);
        for (const t of near) {
          chainArcs.push({ x1: ob.x, y1: ob.y, x2: t.x, y2: t.y, life: 0.30, maxLife: 0.30, kind: 'star_split' });
          damageEnemy(t, Math.round(ob.dmg * 1.25), 0, 0, 0, 'thunder', 0, 'gf:thunder_orb');
          if (state !== 'playing') return;
        }
      }
      thunderOrbs.splice(i, 1);
    }
  }

  for (let i = fireLotuses.length - 1; i >= 0; i--) {
    const fl = fireLotuses[i];
    fl.spin += dt * 7;
    if (fl.flyT < fl.flyDur) {
      fl.flyT = Math.min(fl.flyDur, fl.flyT + dt);
      const p = fl.flyT / fl.flyDur;
      fl.x = fl.sx + (fl.tx - fl.sx) * p;
      fl.y = fl.sy + (fl.ty - fl.sy) * p - Math.sin(p * Math.PI) * 34;
    } else {
      fl.x = fl.tx; fl.y = fl.ty;
      if (fl.vortex) {
        for (const e of enemies) {
          if (e.dead || e.isBoss || isImmobileEnemy(e)) continue;
          const dx = fl.x - e.x, dy = fl.y - e.y, dist = Math.hypot(dx, dy);
          if (dist > 14 && dist < fl.r + 50) {
            e.x += (dx / dist) * 72 * dt; e.y += (dy / dist) * 72 * dt;
          }
        }
      }
      fl.fuse -= dt;
      if (fl.fuse <= 0) {
        addShockwave({ x: fl.x, y: fl.y, r: 10, maxR: fl.r, life: fl.vortex ? 0.40 : 0.28, maxLife: fl.vortex ? 0.40 : 0.28, color: fl.vortex ? '#f43f5e' : '#fb923c', subtle: !fl.vortex });
        if (fl.vortex) addShockwave({ x: fl.x, y: fl.y, r: 6, maxR: fl.r * 0.72, life: 0.32, maxLife: 0.32, color: '#fde047' });
        spawnBurst(fl.x, fl.y, fl.vortex ? '#f43f5e' : '#fb923c', fl.vortex ? 16 : 10, fl.vortex ? 175 : 140);
        SFX.boom();
        if (hasSecret('sec_fi_lotus')) {
          addFireZone({ x: fl.x, y: fl.y, r: 42, life: 2.5, maxLife: 2.5, tick: 0.1, dmg: 12 + (player.skills.fire || 1) * 4, evolved: false, statKey: 'pas:sec_fi_lotus' });
        }
        // 形态质变【漫天莲雨】：爆炎火莲炸裂后向四周喷射6朵旋转火莲瓣弹二次贯杀！
        if (hasBranch('fire_lotus', 'fl_triple') && projectiles.length < 75) {
          for (let k = 0; k < 6; k++) {
            const fa = (k / 6) * Math.PI * 2 + fl.spin;
            projectiles.push({ x: fl.x, y: fl.y, vx: Math.cos(fa) * 340, vy: Math.sin(fa) * 340, ang: fa, dmg: Math.round(fl.dmg * 0.45), pierce: 2, pid: nextProjId++, life: 0.62, isLotusPetal: true, tag: 'fire', statKey: fl.statKey || 'gf:fire_lotus' });
          }
        }
        for (const e of enemies) {
          if (!e.dead && Math.hypot(e.x - fl.x, e.y - fl.y) < fl.r + e.radius) {
            e.burnStacks = (e.burnStacks || 0) + 2;
            damageEnemy(e, fl.dmg, 0, 0, 0, 'fire', 0, fl.statKey || 'gf:fire_lotus');
            if (state !== 'playing') return;
          }
        }
        fireLotuses.splice(i, 1);
      }
    }
  }

  for (let i = fireRings.length - 1; i >= 0; i--) {
    const fr = fireRings[i];
    fr.life -= dt;
    fr.x = player.x; fr.y = player.y;
    fr.r = 18 + (fr.maxR - 18) * (1 - Math.max(0, fr.life / fr.maxLife));
    // 本宗联动【流炎催爆莲】：炎环扫过蓄力火莲时提前双倍引爆！
    if (hasSecret('sec_fi_link_ring')) {
      for (const fl of fireLotuses) {
        if (!fl.ringBoosted && fl.flyT >= fl.flyDur && Math.abs(Math.hypot(fl.x - fr.x, fl.y - fr.y) - fr.r) < 34) {
          fl.ringBoosted = true; fl.fuse = 0; fl.r = Math.round(fl.r * 1.55); fl.dmg = Math.round(fl.dmg * 1.55);
          addFloatText(fl.x, fl.y - 24, '🔥 流炎催爆!', '#fde047', 13);
          triggerChainHeal();
        }
      }
    }
    if (!fr.pid) fr.pid = nextProjId++;
    queryEnemyGrid(fr.x, fr.y, fr.r + 22, (e) => {
      if (hasProjHitEnemy(fr, e)) return;
      const dx = e.x - fr.x, dy = e.y - fr.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (Math.abs(dist - fr.r) < e.radius + 18) {
        markProjHitEnemy(fr, e);
        const wasBurning = (e.burnStacks || 0) > 0;
        e.burnStacks = (e.burnStacks || 0) + (fr.pushBranch ? 3 : 1);
        if (fr.pushBranch) e.slowTimer = Math.max(e.slowTimer || 0, 1.2);
        const extraIgnite = (wasBurning && hasSecret('sec_fi_ring')) ? (22 + (player.skills.fire || 1) * 6) : 0;
        damageEnemy(e, fr.dmg + extraIgnite, dx / (dist || 1), dy / (dist || 1), fr.pushBranch ? 36 : 22, 'fire', 0, fr.statKey || 'gf:fire_ring');
        if (state !== 'playing') return false;
      }
    });
    if (state !== 'playing') return;
    if (fr.life <= 0) swapPop(fireRings, i);
  }

  for (let i = soulGus.length - 1; i >= 0; i--) {
    const gu = soulGus[i];
    gu.life -= dt; gu.anim += dt * 14; gu.biteCd -= dt;
    if (!gu.target || gu.target.dead) {
      let best = null, bestScore = Infinity;
      for (const e of enemies) {
        if (e.dead) continue;
        const d = Math.hypot(e.x - gu.x, e.y - gu.y);
        if (d < 420) {
          const sc = (e.hp / Math.max(1, e.maxHp)) * 220 + d;
          if (sc < bestScore) { bestScore = sc; best = e; }
        }
      }
      gu.target = best;
    }
    if (gu.target && !gu.target.dead) {
      const dx = gu.target.x - gu.x, dy = gu.target.y - gu.y, dist = Math.hypot(dx, dy) || 1;
      if (dist > gu.target.radius + 6) {
        gu.x += (dx / dist) * 320 * dt; gu.y += (dy / dist) * 320 * dt;
      }
      if (dist < gu.target.radius + 16 && gu.biteCd <= 0) {
        gu.biteCd = 0.45;
        gu.bites = (gu.bites || 0) + 1;
        const tgt = gu.target;
        const guKey = gu.statKey || 'gf:soul_gu';
        applyEnemyPoison(tgt, 4.5, gu.dps, guKey);
        if (hasSecret('sec_po_dart')) tgt.poisonVulnTimer = Math.max(tgt.poisonVulnTimer || 0, 3.5);
        damageEnemy(tgt, gu.dmg, 0, 0, 0, 'poison', 0, guKey);
        if (state !== 'playing') return;
        // 形态质变【蛊母分巢】：皇蛊母每啃咬 2 次向四周爆射 6 根翠绿骨刺毒针溅射周围妖兽！
        if (gu.branch === 'gu_twin' && gu.bites % 2 === 0 && projectiles.length < 85) {
          for (let k = 0; k < 6; k++) {
            const sa = (k / 6) * Math.PI * 2 + gu.anim * 0.25;
            projectiles.push({
              x: gu.x, y: gu.y, vx: Math.cos(sa) * 360, vy: Math.sin(sa) * 360, ang: sa,
              dmg: Math.max(8, Math.round(gu.dmg * 0.55)), pierce: 2, pid: nextProjId++, ignoreEnemy: tgt,
              life: 0.42, isDart: true, isGuSpike: true, poisonDps: gu.dps, slowDur: 1.2, tag: 'poison', statKey: guKey
            });
          }
        }
        // 分支【瘟疫毒爆蛊】：宿主被毒蛊咬死原地炸开大片持续3.5s紫绿剧毒瘴云！
        if (tgt.dead && hasBranch('soul_gu', 'gu_burst')) {
          addShockwave({ x: tgt.x, y: tgt.y, r: 8, maxR: 92, life: 0.36, maxLife: 0.36, color: '#a855f7', style: 'plague_burst' });
          addVenomZone({ x: tgt.x, y: tgt.y, r: 68, life: 3.5, maxLife: 3.5, tick: 0, dps: gu.dps, evolved: false, statKey: guKey });
          for (const o of enemies) {
            if (!o.dead && Math.hypot(o.x - tgt.x, o.y - tgt.y) < 88 + o.radius) {
              applyEnemyPoison(o, 4.0, gu.dps, guKey);
              damageEnemy(o, Math.round(gu.dmg * 1.35), 0, 0, 0, 'poison', 0, guKey);
              if (state !== 'playing') return;
            }
          }
        }
      }
    } else {
      gu.x += (player.x - gu.x) * 3.5 * dt; gu.y += (player.y - gu.y) * 3.5 * dt;
    }
    if (gu.life <= 0) soulGus.splice(i, 1);
  }

  for (let i = turrets.length - 1; i >= 0; i--) {
    const tu = turrets[i];
    tu.life -= dt; tu.shootCd -= dt;
    if (tu.recoil > 0) tu.recoil = Math.max(0, tu.recoil - dt * 5.5);
    if (tu.shootCd <= 0) {
      const t = findNearestEnemy(360, tu.x, tu.y);
      if (t) {
        tu.angle = Math.atan2(t.y - tu.y, t.x - tu.x);
        tu.recoil = 1.0;
        const isHeavyTur = hasBranch('crossbow_turret', 'tur_heavy');
        const isBurstTur = hasBranch('crossbow_turret', 'tur_burst');
        const spd = 520 + (player.projSpdBonus || 0) * 0.5;
        const tuKey = tu.statKey || 'gf:crossbow_turret';
        if (isBurstTur) {
          // 形态质变【八方机弩台】：360°旋转八方散射机弩！
          tu.spinOff = (tu.spinOff || 0) + 0.35;
          for (let k = 0; k < 8; k++) {
            const a = tu.spinOff + (k * Math.PI) / 4;
            projectiles.push({
              x: tu.x + Math.cos(a) * 14, y: tu.y + Math.sin(a) * 14,
              vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, ang: a,
              dmg: Math.round(tu.dmg * 0.48), pierce: tu.pierce, pid: nextProjId++, life: 0.85, isBolt: true, tag: 'summon', statKey: tuKey
            });
          }
          tu.shootCd = tu.fireRate * 0.92 * cdM;
        } else {
          projectiles.push({
            x: tu.x + Math.cos(tu.angle) * 14, y: tu.y + Math.sin(tu.angle) * 14,
            vx: Math.cos(tu.angle) * spd, vy: Math.sin(tu.angle) * spd, ang: tu.angle,
            dmg: Math.round(tu.dmg * (isHeavyTur ? 1.45 : 1)),
            pierce: tu.pierce + (isHeavyTur ? 3 : 0),
            pid: nextProjId++, life: 0.9, isBolt: true, isCannon: isHeavyTur, tag: 'summon', statKey: tuKey
          });
          tu.shootCd = tu.fireRate * (isHeavyTur ? 1.25 : 1) * cdM;
        }
      } else tu.shootCd = 0.15;
    }
    if (tu.life <= 0) turrets.splice(i, 1);
  }

  for (let i = bombPuppets.length - 1; i >= 0; i--) {
    const bp = bombPuppets[i];
    bp.life -= dt; bp.anim += dt * 14;
    const t = findNearestEnemy(460, bp.x, bp.y);
    let explode = bp.life <= 0;
    if (t) {
      const dx = t.x - bp.x, dy = t.y - bp.y, dist = Math.hypot(dx, dy) || 1;
      if (Math.abs(dx) > 3) bp.facing = dx >= 0 ? 1 : -1;
      if (bp.tauntTimer > 0) {
        bp.tauntTimer -= dt;
        for (const e of enemies) {
          if (!e.dead && !e.isBoss && !isImmobileEnemy(e) && Math.hypot(e.x - bp.x, e.y - bp.y) < bp.r + 65) {
            const ex = bp.x - e.x, ey = bp.y - e.y, ed = Math.hypot(ex, ey) || 1;
            e.x += (ex / ed) * 110 * dt; e.y += (ey / ed) * 110 * dt;
          }
        }
        if (bp.tauntTimer <= 0) explode = true;
      } else {
        bp.x += (dx / dist) * bp.spd * dt; bp.y += (dy / dist) * bp.spd * dt;
        if (dist < t.radius + 18) {
          if (bp.megaFire && !bp.tauntDone) { bp.tauntDone = true; bp.tauntTimer = 0.65; }
          else explode = true;
        }
      }
    }
    if (explode) {
      addShockwave({ x: bp.x, y: bp.y, r: 8, maxR: bp.r, life: bp.megaFire ? 0.42 : 0.28, maxLife: bp.megaFire ? 0.42 : 0.28, color: bp.megaFire ? '#f43f5e' : (bp.isMini ? '#fde047' : '#fb923c'), subtle: !bp.megaFire });
      if (bp.megaFire) addShockwave({ x: bp.x, y: bp.y, r: 6, maxR: bp.r * 0.72, life: 0.34, maxLife: 0.34, color: '#fde047' });
      spawnBurst(bp.x, bp.y, bp.megaFire ? '#f43f5e' : '#fb923c', bp.megaFire ? 18 : 10, bp.megaFire ? 190 : 150);
      SFX.boom();
      const bpKey = bp.statKey || 'gf:bomb_puppet';
      if (bp.megaFire) {
        addFireZone({ x: bp.x, y: bp.y, r: Math.round(bp.r * 0.72), life: 3.0, maxLife: 3.0, tick: 0, dmg: Math.round(bp.dmg * 0.26), evolved: false, statKey: bpKey });
      }
      // 形态质变【子母连环傀】：引爆后分裂出2只迷你追踪火星傀二次炸裂！
      if (!bp.isMini && hasBranch('bomb_puppet', 'bp_swarm') && bombPuppets.length < 10) {
        for (let m = 0; m < 2; m++) {
          const ma = Math.random() * Math.PI * 2;
          bombPuppets.push({ x: bp.x + Math.cos(ma) * 18, y: bp.y + Math.sin(ma) * 18, spd: bp.spd * 1.25, r: Math.round(bp.r * 0.68), dmg: Math.round(bp.dmg * 0.52), stunCore: false, megaFire: false, isMini: true, life: 2.2, anim: 0, facing: 1, statKey: bpKey });
        }
      }
      for (const e of enemies) {
        if (e.dead) continue;
        const dist = Math.hypot(e.x - bp.x, e.y - bp.y);
        if (dist < bp.r + e.radius) {
          if (bp.stunCore && !e.isBoss) e.stun = Math.max(e.stun, 0.5);
          damageEnemy(e, bp.dmg, (e.x - bp.x) / (dist || 1), (e.y - bp.y) / (dist || 1), bp.stunCore ? 40 : 28, 'summon', 0, bpKey);
          if (state !== 'playing') return;
        }
      }
      bombPuppets.splice(i, 1);
    }
  }

  // Fire Zones (with 丹火 6层业火百分比引爆 + 持续律动与升腾火星!)
  const fireT2 = getBondTier('fire') >= 2;
  for (let i = fireZones.length - 1; i >= 0; i--) {
    const f = fireZones[i];
    f.age = (f.age || 0) + dt;
    if (f.surge > 0) f.surge = Math.max(0, f.surge - dt * 3.1);
    if (f.tickPulse > 0) f.tickPulse = Math.max(0, f.tickPulse - dt * 3.4);
    f.life -= dt; f.tick -= dt;
    if (f.tick <= 0) {
      f.tick = 0.34;
      f.tickPulse = 1.0;
      if (particles.length < 135 && Math.random() < 0.72) {
        const ea = Math.random() * Math.PI * 2, er = Math.sqrt(Math.random()) * f.r * 0.76;
        particles.push({
          x: f.x + Math.cos(ea) * er, y: f.y + Math.sin(ea) * er,
          vx: (Math.random() - 0.5) * 18, vy: -36 - Math.random() * 28,
          r: f.evolved ? 2.4 : 1.9, color: f.evolved && Math.random() < 0.5 ? '#fb7185' : '#fde047',
          life: 0.38, maxLife: 0.38
        });
      }
      queryEnemyGrid(f.x, f.y, f.r, (e) => {
        const dx = e.x - f.x, dy = e.y - f.y, lim = f.r + e.radius;
        if (dx * dx + dy * dy < lim * lim) {
          e.burnStacks = (e.burnStacks || 0) + 1;
          damageEnemy(e, f.dmg, 0, 0, 0, 'fire', 0, f.statKey || 'art:fire');
          if (state !== 'playing') return false;
          if (hasDual('fire+poison') && !e.dead && e.poisonTimer > 0 && (e.venomFireCd || 0) <= 0) {
            e.venomFireCd = 2.2;
            e.poisonTimer = Math.max(e.poisonTimer, 4.0);
            addShockwave({ x: e.x, y: e.y, r: 10, maxR: 84, life: 0.26, maxLife: 0.26, color: '#a3e635', subtle: true });
            addFloatText(e.x, e.y - e.radius - 18, '☢️ 焚毒爆瘟!', '#bef264', 13);
            queryEnemyGrid(e.x, e.y, 84, (o) => {
              const odx = o.x - e.x, ody = o.y - e.y, olim = 84 + o.radius;
              if (odx * odx + ody * ody < olim * olim) {
                damageEnemy(o, 22 + (player.skills.fire || 1) * 7 + (player.skills.venom || 1) * 5, 0, 0, 0, 'fire_boom', 0, 'pas:dual_fire+poison');
                if (state !== 'playing') return false;
              }
            });
            if (state !== 'playing') return false;
          }
          const burnThresh = hasSecret('sec_fi_burn') ? 3 : 4;
          if ((fireT2 || f.evolved) && e.burnStacks >= burnThresh && !e.dead) {
            e.burnStacks = 0;
            const pctFlat = Math.min(e.isBoss ? Math.round(e.maxHp * 0.025) : Math.round(e.maxHp * 0.14), e.isBoss ? 4200 : 2400);
            addShockwave({ x: e.x, y: e.y, r: 8, maxR: 50, life: 0.22, maxLife: 0.22, color: '#f97316', subtle: true });
            addFloatText(e.x, e.y - e.radius - 16, '业火引爆!', '#fb923c', 12);
            damageEnemy(e, 26, 0, 0, 0, 'fire', pctFlat, 'pas:bond_fire');
            if (state !== 'playing') return false;
          }
        }
      });
      if (state !== 'playing') return;
    }
    if (f.life <= 0) fireZones.splice(i, 1);
  }

  // Player Venom Zones (空间哈希网格查询 + 平方距离)
  for (let i = playerVenomZones.length - 1; i >= 0; i--) {
    const v = playerVenomZones[i];
    v.age = (v.age || 0) + dt;
    if (v.surge > 0) v.surge = Math.max(0, v.surge - dt * 2.8);
    if (v.tickPulse > 0) v.tickPulse = Math.max(0, v.tickPulse - dt * 3.0);
    v.life -= dt; v.tick -= dt;
    if (v.tick <= 0) {
      v.tick = 0.38;
      v.tickPulse = 1.0;
      if (particles.length < (perfQualityTier >= 2 ? 32 : 95) && Math.random() < 0.65) {
        const va = Math.random() * Math.PI * 2, vr = Math.sqrt(Math.random()) * v.r * 0.75;
        particles.push({
          x: v.x + Math.cos(va) * vr, y: v.y + Math.sin(va) * vr,
          vx: (Math.random() - 0.5) * 14, vy: -24 - Math.random() * 20,
          r: v.evolved ? 2.4 : 1.9, color: v.evolved && Math.random() < 0.5 ? '#d8b4fe' : '#6ee7b7',
          life: 0.42, maxLife: 0.42
        });
      }
      queryEnemyGrid(v.x, v.y, v.r, (e) => {
        const dx = e.x - v.x, dy = e.y - v.y, lim = v.r + e.radius;
        if (dx * dx + dy * dy < lim * lim) {
          applyEnemyPoison(e, 4.0, v.dps, v.statKey || 'art:venom');
        }
      });
    }
    if (v.life <= 0) playerVenomZones.splice(i, 1);
  }

  // Enemy Poison Pools (带 0.85s 倒计时蓄力爆发 -> 爆发泼溅漫延成深红毒沼)
  for (let i = poisonPools.length - 1; i >= 0; i--) {
    const p = poisonPools[i];
    if (!p.active) {
      p.delay -= dt;
      if (p.delay <= 0) {
        p.active = true;
        p.activeAge = 0;
        addShockwave({ x: p.x, y: p.y, r: 8, maxR: p.r, life: 0.24, maxLife: 0.24, color: '#ff2e3b', isEnemy: true });
        spawnBurst(p.x, p.y, '#ff2e3b', 8, 95);
      }
      continue;
    }
    p.activeAge = (p.activeAge || 0) + dt;
    p.life -= dt; p.tick -= dt;
    if (p.tick <= 0 && Math.hypot(player.x - p.x, player.y - p.y) < p.r + player.radius - 6) {
      p.tick = 0.6; hurtPlayer(p.dmg, '踏入剧毒瘴池，毒气攻心！'); if (state !== 'playing') return;
    }
    if (p.life <= 0) poisonPools.splice(i, 1);
  }

  // Update Enemies (世界空间脱屏距离 + swapPop)
  let activeBoss = null;
  const poisonT1 = getBondTier('poison') >= 1;
  const poisonT3 = getBondTier('poison') >= 3;
  const viewHalfDiag = Math.hypot(worldViewW * 0.5, worldViewH * 0.5);
  const maxEnemyDespawnDist = Math.max(1150, viewHalfDiag + 420);
  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i];
    if (e.dead) { swapPop(enemies, i); continue; }
    if (e.isBoss && !e.isClone) activeBoss = e;
    if (e.hitFlash > 0) e.hitFlash -= dt;
    if (e.orbitHitCd > 0) e.orbitHitCd -= dt;
    if (e.vulnTimer > 0) e.vulnTimer -= dt;
    if (e.armorBreakTimer > 0) e.armorBreakTimer -= dt;
    if (e.poisonVulnTimer > 0) e.poisonVulnTimer -= dt;
    if (e.phaseInvuln > 0) e.phaseInvuln -= dt;
    if (e.slowTimer > 0) e.slowTimer -= dt;
    if (e.venomFireCd > 0) e.venomFireCd -= dt;

    // Poison DoT ticking (支持【蚀脉急毒】缩短跳毒间隔 0.50s -> 0.40s)
    if (e.poisonTimer > 0) {
      e.poisonTimer -= dt;
      e.poisonTick = (e.poisonTick || 0.45) - dt;
      if (e.poisonTick <= 0) {
        e.poisonTick = hasSecret('sec_po_tick') ? 0.40 : 0.50;
        const baseDot = Math.round((e.poisonDps || 12) * 0.5);
        const pctDotFlat = poisonT3 ? Math.min(e.isBoss ? 1600 : 750, Math.round(e.maxHp * (e.isBoss ? 0.005 : 0.008))) : 0;
        damageEnemy(e, baseDot, 0, 0, 0, 'poison', pctDotFlat, e.poisonStatKey || 'art:venom', pctDotFlat > 0 ? 'pas:bond_poison' : '');
        if (state !== 'playing') return;
        if (e.dead) { swapPop(enemies, i); continue; }
      }
    }

    // Boss Shield Timeout Check
    if (e.shield > 0 && e.shieldTimer > 0) {
      e.shieldTimer -= dt;
      if (e.shieldTimer <= 0) {
        e.shield = 0;
        e.hp = Math.min(e.maxHp, e.hp + Math.round(e.maxHp * 0.12));
        showToast('⚡ 未能破盾！心魔引爆天雷并回复气血！', 2.4);
        SFX.tribStart();
        for (let k = 0; k < 4; k++) {
          telegraphs.push({ x: player.x + (Math.random() - 0.5) * 160, y: player.y + (Math.random() - 0.5) * 160, r: 54, delay: 0.85 + d.lightningDelayAdd, maxDelay: 0.85 + d.lightningDelayAdd, kind: 'lightning', dmg: Math.round(e.dmg * 1.20) });
        }
      }
    }

    if (e.stun > 0) { e.stun -= dt; continue; }

    let tgtX = player.x, tgtY = player.y;
    if (!e.isBoss && !isImmobileEnemy(e) && dashDecoys.length > 0) {
      let nearDecoy = null, nearD = Infinity;
      for (const dc of dashDecoys) {
        const dd = Math.hypot(dc.x - e.x, dc.y - e.y);
        if (dd <= (dc.tauntR || 175) && dd < nearD) { nearDecoy = dc; nearD = dd; }
      }
      if (nearDecoy) { tgtX = nearDecoy.x; tgtY = nearDecoy.y; }
    }
    const dx = tgtX - e.x, dy = tgtY - e.y, dist = Math.hypot(dx, dy) || 1;
    const pRealDist = Math.hypot(player.x - e.x, player.y - e.y) || 1;
    if (Math.abs(dx) > 4) e.facing = dx >= 0 ? 1 : -1;
    if (scene === 'world' && !e.isBoss && pRealDist > maxEnemyDespawnDist) { swapPop(enemies, i); continue; }

    const poisonSlow = (e.poisonTimer > 0 && poisonT1) ? (hasSecret('sec_po_slow') ? 0.63 : 0.75) : (e.poisonTimer > 0 && hasSecret('sec_po_slow') ? 0.88 : 1.0);
    const moveMult = Math.min(poisonSlow, (e.slowTimer > 0) ? 0.75 : 1.0);

    if (e.isPillar || e.immobile) {
      lockImmobileAnchor(e);
      const pdx = player.x - e.x, pdy = player.y - e.y, pdist = Math.hypot(pdx, pdy) || 1;
      e.shootCd -= dt;
      if (e.shootCd <= 0) {
        e.shotIdx = (e.shotIdx || 0) + 1;
        const baseA = Math.atan2(pdy, pdx);
        const pBulletDmg = Math.max(10, Math.round(e.dmg * 0.68));
        for (let s = -1; s <= 1; s++) enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(baseA + s * 0.32) * 175, vy: Math.sin(baseA + s * 0.32) * 175, r: 5.5, dmg: pBulletDmg, color: '#facc15', life: 3.4 });
        if (e.shotIdx % 2 === 0 && pdist < 420) {
          const pDelay = 0.92 + d.lightningDelayAdd;
          telegraphs.push({ x: player.x + (Math.random() - 0.5) * 60, y: player.y + (Math.random() - 0.5) * 60, r: 44, delay: pDelay, maxDelay: pDelay, kind: 'lightning', dmg: Math.max(14, Math.round(e.dmg * 1.00)), cause: '被镇魔雷柱引雷击中！' });
        }
        e.shootCd = 3.2;
      }
      // 镇魔雷柱已改为贴合底座的平滑物理碰撞阻挡（resolveTribPillarCollision），不再造成接触碰撞伤害
      continue;
    }

    if (e.kind === 'lancer') {
      if (e.chargeState === 0) {
        e.x += (dx / dist) * e.speed * moveMult * dt; e.y += (dy / dist) * e.speed * moveMult * dt; e.chargeTimer -= dt;
        if (e.chargeTimer <= 0 && dist < 340) { e.chargeState = 1; e.chargeTimer = 0.65; e.chargeDirX = dx / dist; e.chargeDirY = dy / dist; }
      } else if (e.chargeState === 1) {
        e.chargeTimer -= dt; if (e.chargeTimer <= 0) { e.chargeState = 2; e.chargeTimer = 0.42; }
      } else {
        e.x += e.chargeDirX * 420 * dt; e.y += e.chargeDirY * 420 * dt; e.chargeTimer -= dt;
        if (e.chargeTimer <= 0) { e.chargeState = 0; e.chargeTimer = 2.4; }
      }
    } else if (e.kind === 'bomber') {
      if (e.fuseTimer > 0) {
        e.fuseTimer -= dt;
        if (e.fuseTimer <= 0) {
          e.dead = true; SFX.boom(); screenShake = Math.max(screenShake, 6);
          spawnBurst(e.x, e.y, '#f97316', 18, 190);
          shockwaves.push({ x: e.x, y: e.y, r: 10, maxR: 78, life: 0.28, maxLife: 0.28, color: '#ff2e3b', isEnemy: true });
          if (Math.hypot(player.x - e.x, player.y - e.y) < 78 + player.radius) { hurtPlayer(e.dmg, '被自爆火灵炸飞！'); if (state !== 'playing') return; }
          continue;
        }
      } else {
        e.x += (dx / dist) * e.speed * moveMult * dt; e.y += (dy / dist) * e.speed * moveMult * dt;
        if (pRealDist < 62) e.fuseTimer = 0.55;
      }
    } else if (e.kind === 'necrom') {
      if (dist > 220) { e.x += (dx / dist) * e.speed * moveMult * dt; e.y += (dy / dist) * e.speed * moveMult * dt; }
      e.shootCd -= dt;
      if (e.shootCd <= 0 && enemies.length < Math.max(20, d.maxEnemies - 8)) {
        for (let s = 0; s < 2; s++) { const a = Math.random() * Math.PI * 2; enemies.push(makeEnemy('slime', e.x + Math.cos(a) * 28, e.y + Math.sin(a) * 28, 0.65)); }
        spawnBurst(e.x, e.y, '#c084fc', 8, 90); e.shootCd = 4.2;
      }
    } else if (e.isTribBoss) {
      const enrage = e.hp < e.maxHp * 0.5;
      const hiTier = Math.max(0, (e.tribNum || 2) - 2);
      const arch = e.archetype || 'ape';
      const baseA = Math.atan2(dy, dx);

      // Process multi-wave staggered burst queue (如赤焰魔猿三连扇形怒喷)
      if (e.burstQueue && e.burstQueue.length > 0) {
        for (let bi = e.burstQueue.length - 1; bi >= 0; bi--) {
          const bq = e.burstQueue[bi];
          bq.delay -= dt;
          if (bq.delay <= 0) {
            e.burstQueue.splice(bi, 1);
            const aimA = Math.atan2(player.y - e.y, player.x - e.x) + (bq.angOffset || 0);
            const cnt = bq.cnt || 6;
            const spd = bq.spd || 235;
            for (let k = 0; k < cnt; k++) {
              const a = aimA + (k - (cnt - 1) / 2) * (bq.spread || 0.16);
              enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, r: 6.5, dmg: Math.round(e.dmg * (bq.dmgMult || 0.78)), color: bq.color || '#fb923c', life: 3.3 });
            }
            SFX.hit();
          }
        }
      }

      if ((e.donutCastTimer || 0) > 0) e.donutCastTimer = Math.max(0, e.donutCastTimer - dt);
      // Process active Boss channel (九幽旋风羽阵 / 四旋魔星海 / 诸天六臂星轨)
      if (e.channelTimer > 0) {
        e.channelTimer -= dt;
        e.channelTick -= dt;
        const arms = e.channelKind === 'spiral6' ? 6 : (e.channelKind === 'spiral4' ? 4 : (e.channelKind === 'spiral3' ? 3 : 2));
        e.channelAng += dt * (e.channelKind === 'spiral4' ? 3.2 : 3.8);
        if (e.channelTick <= 0 && enemyBullets.length < 130) {
          e.channelTick = e.channelKind === 'spiral6' ? 0.14 : 0.12;
          const bSpd = 195 + hiTier * 12;
          const col = arch === 'phoenix' ? '#e879f9' : (arch === 'heaven' ? '#fde047' : '#fb7185');
          for (let k = 0; k < arms; k++) {
            const a = e.channelAng + (k / arms) * Math.PI * 2;
            enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(a) * bSpd, vy: Math.sin(a) * bSpd, r: 6, dmg: Math.round(e.dmg * 0.65), color: col, life: 3.6 });
          }
        }
      } else if (e.leapTimer > 0) {
        // Boss is airborne during boss_slam telegraph (position interpolated by telegraph)
      } else if (e.chargeTelegraph > 0) {
        e.chargeTelegraph -= dt;
        if (e.chargeTelegraph <= 0) {
          e.charging = arch === 'dragon' || arch === 'heaven' ? 0.60 : 0.50;
          e.chargeTrailTick = 0.08;
          spawnBurst(e.x, e.y, e.color || '#e879f9', 16, 165);
        }
      } else if (e.charging > 0) {
        e.charging -= dt;
        const cSpd = (enrage ? 465 : 375) + (arch === 'dragon' || arch === 'heaven' ? 55 : 0);
        e.x += e.chargeDirX * cSpd * dt;
        e.y += e.chargeDirY * cSpd * dt;
        e.chargeTrailTick = (e.chargeTrailTick || 0) - dt;
        if (e.chargeTrailTick <= 0 && !e.isClone) {
          if (arch === 'ape') {
            // 赤焰魔猿狂冲沿途向两侧崩飞熔火火星！
            e.chargeTrailTick = 0.16;
            const pAng = Math.atan2(e.chargeDirY, e.chargeDirX) + Math.PI * 0.5;
            for (const s of [-1, 1]) {
              enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(pAng) * 155 * s, vy: Math.sin(pAng) * 155 * s, r: 5.5, dmg: Math.round(e.dmg * 0.65), color: '#fb923c', life: 2.6 });
            }
          } else if (arch === 'phoenix' && poisonPools.length < 7) {
            // 九幽冥凰凤翔掠空留下九幽瘴火池！
            e.chargeTrailTick = 0.24;
            poisonPools.push({ x: e.x, y: e.y, r: 46, delay: 0.45, maxDelay: 0.45, active: false, activeAge: 0, life: 3.6, maxLife: 3.6, tick: 0.25, dmg: Math.max(8, Math.round(e.dmg * 0.45)) });
          } else {
            e.chargeTrailTick = 9;
          }
        }
        if (e.charging <= 0 && !e.isClone) {
          if ((arch === 'dragon' || arch === 'heaven') && enemyBullets.length < 120) {
            // 万劫雷龙 / 太初神罚贯冲终点炸开雷环！
            const ringN = enrage ? 14 : 10;
            for (let k = 0; k < ringN; k++) {
              const a = (k / ringN) * Math.PI * 2;
              enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(a) * 195, vy: Math.sin(a) * 195, r: 6.5, dmg: Math.round(e.dmg * 0.68), color: '#c084fc', life: 3.2 });
            }
          }
          if (e.chainCharges > 0) {
            e.chainCharges--;
            const ndx = player.x - e.x, ndy = player.y - e.y, nd = Math.hypot(ndx, ndy) || 1;
            e.chargeDirX = ndx / nd; e.chargeDirY = ndy / nd;
            e.chargeTelegraph = 0.48;
          }
        }
      } else if ((e.donutCastTimer || 0) > 0) {
        // Boss 吟唱安全内圈技能期间原地悬停结印，绝不追着贴脸把钻进安全内圈的玩家撞掉血！
      } else {
        e.x += (dx / dist) * e.speed * moveMult * (enrage ? 1.30 : 1) * dt;
        e.y += (dy / dist) * e.speed * moveMult * (enrage ? 1.30 : 1) * dt;
        e.chargeTimer -= dt;
        if (e.chargeTimer <= 0) {
          e.chargeTelegraph = 0.64;
          e.chargeDirX = dx / dist; e.chargeDirY = dy / dist;
          e.chainCharges = (!e.isClone && enrage && (arch === 'ape' || arch === 'heaven')) ? 1 : 0;
          e.chargeTimer = Math.max(3.2, (enrage ? 4.0 : 5.2) - hiTier * 0.22);
        }
      }

      const bd = Math.hypot(e.x, e.y);
      if (bd > tribArenaRadius - 32) { e.x = (e.x / bd) * (tribArenaRadius - 32); e.y = (e.y / bd) * (tribArenaRadius - 32); }

      // Clones use clean synchronized feather fans/rings so screen stays readable; True Body uses full signature movesets!
      e.shootCd -= dt;
      if (e.shootCd <= 0 && e.chargeTelegraph <= 0 && e.charging <= 0 && e.leapTimer <= 0 && e.channelTimer <= 0) {
        if (e.isClone) {
          e.patternIdx = (e.patternIdx + 1) % 2;
          if (e.patternIdx === 0) {
            for (let k = -2; k <= 2; k++) {
              const a = baseA + k * 0.20;
              enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(a) * 215, vy: Math.sin(a) * 215, r: 6, dmg: Math.round(e.dmg * 0.68), color: '#c084fc', life: 3.2 });
            }
          } else {
            for (let k = 0; k < 8; k++) {
              const a = (k / 8) * Math.PI * 2 + elapsed;
              enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(a) * 180, vy: Math.sin(a) * 180, r: 6, dmg: Math.round(e.dmg * 0.68), color: '#818cf8', life: 3.2 });
            }
          }
          e.shootCd = enrage ? 1.85 : 2.35;
        } else {
          // Helper to schedule Boss Leap Slam (🔴 Heavy 1.42x~1.45x, carrying baseDmg to prevent double-multiplication on afterMode/nextDonut)
          const startBossLeap = (slamR, slamDelay, afterMode, causeTxt, extraOpts = {}) => {
            let tx = player.x + player.vx * 0.24, ty = player.y + player.vy * 0.24;
            const td = Math.hypot(tx, ty), lim = Math.max(60, tribArenaRadius - slamR * 0.65);
            if (td > lim) { tx = (tx / td) * lim; ty = (ty / td) * lim; }
            e.leapStartX = e.x; e.leapStartY = e.y;
            e.leapTimer = slamDelay; e.leapDur = slamDelay;
            const slamMult = extraOpts.slamMult || 1.42;
            telegraphs.push(Object.assign({
              kind: 'boss_slam', heavy: true, x: tx, y: ty, r: slamR,
              delay: slamDelay, maxDelay: slamDelay,
              baseDmg: e.dmg, dmg: Math.round(e.dmg * slamMult), bossRef: e, afterMode, cause: causeTxt
            }, extraOpts));
          };

          if (arch === 'ape') {
            // 🔥 金丹心魔·赤焰魔猿：1.撼地熔岩跳劈(🔴1.42x)  2.赤焰三连怒喷(🟡0.78x)  3.熔火四连追猎爆(🟡1.00x)  4.重拳火环压制(🟢0.68x)
            const move = e.skillIdx % 4;
            e.skillIdx++;
            if (move === 0) {
              startBossLeap(enrage ? 106 : 96, 0.90 + d.lightningDelayAdd, 'ape_lava', '被赤焰魔猿【撼地跳劈】砸中！', { slamMult: 1.42 });
              addFloatText(e.x, e.y - 46, '🔥 ⚠撼地跳劈!', '#fde047', 14);
              e.shootCd = enrage ? 2.0 : 2.4;
            } else if (move === 1) {
              e.burstQueue.push(
                { delay: 0.01, cnt: 5, spd: 220, spread: 0.17, angOffset: 0, dmgMult: 0.78, color: '#fb923c' },
                { delay: 0.24, cnt: 6, spd: 235, spread: 0.16, angOffset: 0.07, dmgMult: 0.78, color: '#f97316' },
                { delay: 0.48, cnt: enrage ? 8 : 7, spd: 250, spread: 0.15, angOffset: -0.05, dmgMult: 0.78, color: '#fb7185' }
              );
              addFloatText(e.x, e.y - 46, '🔥 赤焰三连喷!', '#fb923c', 13);
              e.shootCd = enrage ? 1.75 : 2.15;
            } else if (move === 2) {
              const stepAng = Math.hypot(player.vx, player.vy) > 25 ? Math.atan2(player.vy, player.vx) : baseA;
              const cnt = enrage ? 5 : 4;
              for (let k = 0; k < cnt; k++) {
                let tx = player.x + Math.cos(stepAng) * (k * 64), ty = player.y + Math.sin(stepAng) * (k * 64);
                const td = Math.hypot(tx, ty), lim = tribArenaRadius - 42;
                if (td > lim) { tx = (tx / td) * lim; ty = (ty / td) * lim; }
                const dl = 0.72 + k * 0.16 + d.lightningDelayAdd;
                telegraphs.push({ kind: 'lightning', x: tx, y: ty, r: 48, delay: dl, maxDelay: dl, dmg: Math.round(e.dmg * 1.00), cause: '被赤焰魔猿【熔火连环地爆】吞没！' });
              }
              e.shootCd = enrage ? 1.65 : 2.05;
            } else {
              const n = enrage ? 16 : 12;
              for (let k = 0; k < n; k++) {
                const a = (k / n) * Math.PI * 2 + elapsed;
                enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(a) * 195, vy: Math.sin(a) * 195, r: 7, dmg: Math.round(e.dmg * 0.68), color: '#fb923c', life: 3.6 });
              }
              e.shootCd = enrage ? 1.50 : 1.90;
            }
          } else if (arch === 'phoenix') {
            // 🟣 元婴心魔·九幽冥凰：1.九幽旋风羽阵(🟢0.65x)  2.冥凰折返翎羽(🟡0.80x)  3.闪现·阴阳冥环(🔴1.45x)  4.追魂扇羽(🟡0.80x)
            const move = e.skillIdx % 4;
            e.skillIdx++;
            if (move === 0) {
              e.channelKind = enrage ? 'spiral3' : 'spiral2';
              e.channelTimer = 1.35; e.channelTick = 0.02; e.channelAng = baseA;
              addFloatText(e.x, e.y - 46, '🟣 九幽旋风羽阵!', '#e879f9', 14);
              e.shootCd = enrage ? 1.95 : 2.35;
            } else if (move === 1) {
              const n = enrage ? 12 : 10;
              for (let k = 0; k < n; k++) {
                const a = (k / n) * Math.PI * 2 + baseA;
                enemyBullets.push({
                  x: e.x, y: e.y, vx: Math.cos(a) * 235, vy: Math.sin(a) * 235, spd: 235,
                  r: 6.5, dmg: Math.round(e.dmg * 0.80), color: '#f472b6',
                  boomerang: true, returnOwner: e, returning: false, life: 2.3, maxLife: 2.3
                });
              }
              addFloatText(e.x, e.y - 46, '🪶 冥凰折返翎!', '#f472b6', 13);
              e.shootCd = enrage ? 1.65 : 2.0;
            } else if (move === 2) {
              const blinkA = Math.random() * Math.PI * 2;
              let bx = player.x + Math.cos(blinkA) * 135, by = player.y + Math.sin(blinkA) * 135;
              const bDist = Math.hypot(bx, by), lim = tribArenaRadius - 56;
              if (bDist > lim) { bx = (bx / bDist) * lim; by = (by / bDist) * lim; }
              spawnBurst(e.x, e.y, '#e879f9', 12, 150);
              e.x = bx; e.y = by;
              spawnBurst(e.x, e.y, '#f0abfc', 14, 160);
              const dDelay = 1.02 + d.lightningDelayAdd;
              e.donutCastTimer = dDelay + 0.18;
              telegraphs.push({
                kind: 'donut', heavy: true, x: e.x, y: e.y, innerR: 168, outerR: 325,
                delay: dDelay, maxDelay: dDelay, dmg: Math.round(e.dmg * 1.45),
                followBoss: e, cause: '未能切入九幽冥凰安全内圈，被冥火外环吞没！'
              });
              addFloatText(e.x, e.y - 48, '☯️ ⚠阴阳冥环(进内圈安全)!', '#fde047', 14);
              e.shootCd = enrage ? 1.9 : 2.25;
            } else {
              const fanN = enrage ? 9 : 7;
              for (let k = 0; k < fanN; k++) {
                const a = baseA + (k - (fanN - 1) / 2) * 0.16;
                enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(a) * 255, vy: Math.sin(a) * 255, r: 6.5, dmg: Math.round(e.dmg * 0.80), color: '#fb7185', life: 3.3 });
              }
              e.shootCd = enrage ? 1.45 : 1.80;
            }
          } else if (arch === 'dragon') {
            // ⚡ 化神心魔·万劫雷龙：1.十字/米字裁决雷光(🔴1.42x)  2.游龙五连追猎雷(🟡1.00x)  3.雷狱游走磁暴核(🟡0.95x/🟢0.62x)  4.龙息疾电扇(🟢0.72x)
            const move = e.skillIdx % 4;
            e.skillIdx++;
            if (move === 0) {
              const lDelay = 0.92 + d.lightningDelayAdd;
              const ang0 = baseA;
              const angles = enrage
                ? [ang0, ang0 + Math.PI / 4, ang0 + Math.PI / 2, ang0 + (3 * Math.PI) / 4]
                : [ang0, ang0 + Math.PI / 2];
              telegraphs.push({
                kind: 'laser_beams', heavy: true, x: e.x, y: e.y, angles,
                len: tribArenaRadius * 1.7, halfW: 21,
                delay: lDelay, maxDelay: lDelay, dmg: Math.round(e.dmg * 1.42),
                cause: '被万劫雷龙【九霄裁决雷光】正面贯穿！'
              });
              addFloatText(e.x, e.y - 48, enrage ? '⚡ ⚠八荒米字雷光!' : '⚡ ⚠十字裁决雷光!', '#fde047', 14);
              e.shootCd = enrage ? 1.85 : 2.25;
            } else if (move === 1) {
              const stepAng = Math.hypot(player.vx, player.vy) > 25 ? Math.atan2(player.vy, player.vx) : baseA;
              for (let k = 0; k < 5; k++) {
                let tx = player.x + Math.cos(stepAng) * (k * 68), ty = player.y + Math.sin(stepAng) * (k * 68);
                const td = Math.hypot(tx, ty), lim = tribArenaRadius - 38;
                if (td > lim) { tx = (tx / td) * lim; ty = (ty / td) * lim; }
                const dl = 0.68 + k * 0.15 + d.lightningDelayAdd;
                telegraphs.push({ kind: 'lightning', x: tx, y: ty, r: 50, delay: dl, maxDelay: dl, dmg: Math.round(e.dmg * 1.00), cause: '被万劫雷龙【游龙追猎雷链】劈中！' });
              }
              addFloatText(e.x, e.y - 46, '⚡ 游龙追猎雷链!', '#d8b4fe', 13);
              e.shootCd = enrage ? 1.60 : 1.95;
            } else if (move === 2) {
              const orbCnt = enrage ? 4 : 3;
              for (let k = 0; k < orbCnt; k++) {
                const a = baseA + (k - (orbCnt - 1) / 2) * 0.65;
                enemyBullets.push({
                  x: e.x, y: e.y, vx: Math.cos(a) * 92, vy: Math.sin(a) * 92,
                  r: 11, dmg: Math.round(e.dmg * 0.95), color: '#a855f7',
                  orbEmitter: true, emitCd: 0.75, life: 3.8
                });
              }
              addFloatText(e.x, e.y - 46, '🔮 雷狱磁暴矩阵!', '#c084fc', 13);
              e.shootCd = enrage ? 1.75 : 2.10;
            } else {
              const n = enrage ? 11 : 9;
              for (let k = 0; k < n; k++) {
                const a = baseA + (k - (n - 1) / 2) * 0.15;
                enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(a) * 265, vy: Math.sin(a) * 265, r: 6.5, dmg: Math.round(e.dmg * 0.72), color: '#e879f9', life: 3.4 });
              }
              e.shootCd = enrage ? 1.35 : 1.70;
            }
          } else if (arch === 'ancestor') {
            // ☠️ 灭世心魔·混元魔祖：1.天坠魔戟+外环二段爆(🔴1.42x+1.45x)  2.四旋魔星海(🟢0.65x)  3.破界米字魔光(🔴1.42x)  4.混元灭世外环(🔴1.45x)
            const move = e.skillIdx % 4;
            e.skillIdx++;
            if (move === 0) {
              startBossLeap(112, 0.90 + d.lightningDelayAdd, 'ancestor_halberd', '被混元魔祖【天坠魔戟】正面碾碎！', {
                slamMult: 1.42, nextDonut: true, nextDonutMult: 1.45, nextDonutInnerR: 164, nextDonutOuterR: 345, nextDonutDelay: 0.95 + d.lightningDelayAdd
              });
              addFloatText(e.x, e.y - 48, '☠️ ⚠魔祖天坠 · 二段冥环!', '#fde047', 14);
              e.shootCd = enrage ? 2.15 : 2.55;
            } else if (move === 1) {
              e.channelKind = 'spiral4';
              e.channelTimer = 1.45; e.channelTick = 0.02; e.channelAng = baseA;
              addFloatText(e.x, e.y - 48, '🌀 四旋魔星海!', '#f43f5e', 14);
              e.shootCd = enrage ? 1.95 : 2.30;
            } else if (move === 2) {
              const lDelay = 0.88 + d.lightningDelayAdd;
              const angles = enrage
                ? [0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4]
                : [Math.PI / 4, (3 * Math.PI) / 4];
              telegraphs.push({
                kind: 'laser_beams', heavy: true, x: e.x, y: e.y, angles,
                len: tribArenaRadius * 1.8, halfW: 22,
                delay: lDelay, maxDelay: lDelay, dmg: Math.round(e.dmg * 1.42),
                cause: '被混元魔祖【破界魔光】轰杀！'
              });
              addFloatText(e.x, e.y - 48, '💥 ⚠破界魔光束!', '#fde047', 14);
              e.shootCd = enrage ? 1.65 : 2.0;
            } else {
              const dDelay = 0.98 + d.lightningDelayAdd;
              e.donutCastTimer = dDelay + 0.18;
              telegraphs.push({
                kind: 'donut', heavy: true, x: e.x, y: e.y, innerR: 176, outerR: 355,
                delay: dDelay, maxDelay: dDelay, dmg: Math.round(e.dmg * 1.45),
                followBoss: e, cause: '被混元魔祖【混元灭世外环】震灭！'
              });
              if (enrage && enemies.length < 14) {
                for (let s = 0; s < 2; s++) {
                  const sa = Math.random() * Math.PI * 2;
                  enemies.push(makeEnemy('bomber', Math.cos(sa) * (tribArenaRadius - 30), Math.sin(sa) * (tribArenaRadius - 30), 1.0));
                }
              }
              addFloatText(e.x, e.y - 48, '☯️ ⚠混元灭世环(贴内圈)!', '#fde047', 14);
              e.shootCd = enrage ? 1.70 : 2.05;
            }
          } else {
            // 🌟 天道化身·太初神罚：1.十字转X轮回神光(🔴1.42x)  2.太初陨星坠+审判外环(🔴1.45x+1.48x)  3.万雷归墟(外环🟡1.05x+中心🔴1.42x)  4.诸天六臂星轨(🟢0.65x)+磁暴核(🟡0.95x)
            const move = e.skillIdx % 4;
            e.skillIdx++;
            if (move === 0) {
              const lDelay = 0.86 + d.lightningDelayAdd;
              telegraphs.push({
                kind: 'laser_beams', heavy: true, x: e.x, y: e.y,
                angles: [0, Math.PI / 2],
                nextAngles: [Math.PI / 4, (3 * Math.PI) / 4],
                thirdAngles: enrage ? [0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4] : null,
                nextDelay: 0.76 + d.lightningDelayAdd,
                len: tribArenaRadius * 1.85, halfW: 22,
                delay: lDelay, maxDelay: lDelay, dmg: Math.round(e.dmg * 1.42),
                cause: '被太初神罚【轮回十字神光】贯穿道躯！'
              });
              addFloatText(e.x, e.y - 50, '🌟 ⚠太初轮回神光(十➔X)!', '#fde047', 14);
              e.shootCd = enrage ? 2.20 : 2.60;
            } else if (move === 1) {
              startBossLeap(120, 0.88 + d.lightningDelayAdd, 'heaven_nova', '被太初神罚【陨星天坠】正面轰碎！', {
                slamMult: 1.45, nextDonut: true, nextDonutMult: 1.48, nextDonutInnerR: 168, nextDonutOuterR: 360, nextDonutDelay: 0.95 + d.lightningDelayAdd
              });
              addFloatText(e.x, e.y - 50, '☄️ ⚠太初陨星 · 审判双环!', '#fde047', 14);
              e.shootCd = enrage ? 2.10 : 2.45;
            } else if (move === 2) {
              const gapIdx = Math.floor(Math.random() * 8);
              const rDelay = 0.96 + d.lightningDelayAdd;
              for (let k = 0; k < 8; k++) {
                if (k === gapIdx) continue;
                const a = (k / 8) * Math.PI * 2;
                let tx = player.x + Math.cos(a) * 138, ty = player.y + Math.sin(a) * 138;
                const td = Math.hypot(tx, ty), lim = tribArenaRadius - 36;
                if (td > lim) { tx = (tx / td) * lim; ty = (ty / td) * lim; }
                telegraphs.push({ kind: 'lightning', x: tx, y: ty, r: 48, delay: rDelay, maxDelay: rDelay, dmg: Math.round(e.dmg * 1.05), cause: '陷入太初神罚【万雷归墟】未能从缺口突围！' });
              }
              telegraphs.push({ kind: 'lightning', heavy: true, x: player.x, y: player.y, r: 54, delay: rDelay + 0.14, maxDelay: rDelay + 0.14, dmg: Math.round(e.dmg * 1.42), cause: '被【万雷归墟】中心神雷轰杀！' });
              addFloatText(e.x, e.y - 50, '⚡ ⚠万雷归墟(寻缺口突围)!', '#fef08a', 14);
              e.shootCd = enrage ? 1.75 : 2.10;
            } else {
              e.channelKind = 'spiral6';
              e.channelTimer = 1.45; e.channelTick = 0.02; e.channelAng = baseA;
              for (let k = 0; k < 2; k++) {
                const a = baseA + (k === 0 ? -0.9 : 0.9);
                enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(a) * 88, vy: Math.sin(a) * 88, r: 11, dmg: Math.round(e.dmg * 0.95), color: '#fde047', orbEmitter: true, emitCd: 0.8, life: 3.6 });
              }
              addFloatText(e.x, e.y - 50, '✨ 诸天六臂星轨!', '#fde047', 14);
              e.shootCd = enrage ? 1.90 : 2.25;
            }
          }
        }
      }
    } else {
      const stopDist = (e.kind === 'imp' || e.kind === 'frost') ? 170 : 0;
      if (e.kind === 'world_boss') {
        // 大世界【镇域妖王】增加冲锋预警与扇形/八方轮换攻击，告别单调站桩吐弹！
        if (e.chargeTelegraph > 0) {
          e.chargeTelegraph -= dt;
          if (e.chargeTelegraph <= 0) { e.charging = 0.46; spawnBurst(e.x, e.y, '#fb7185', 12, 145); }
        } else if (e.charging > 0) {
          e.charging -= dt;
          e.x += e.chargeDirX * 340 * dt; e.y += e.chargeDirY * 340 * dt;
        } else {
          e.x += (dx / dist) * e.speed * moveMult * dt; e.y += (dy / dist) * e.speed * moveMult * dt;
          if (!e.isFirstWorldBoss || d.id === 'hell') {
            e.chargeTimer = (e.chargeTimer ?? 5.2) - dt;
            if (e.chargeTimer <= 0 && dist < 340) {
              e.chargeTelegraph = 0.68; e.chargeDirX = dx / dist; e.chargeDirY = dy / dist; e.chargeTimer = 5.6;
            }
          }
        }
      } else if (dist > stopDist) {
        e.x += (dx / dist) * e.speed * moveMult * dt; e.y += (dy / dist) * e.speed * moveMult * dt;
      }
      if ((e.kind === 'imp' || e.kind === 'frost' || e.kind === 'elite' || e.kind === 'world_boss') && dist < 440 && !(e.chargeTelegraph > 0)) {
        e.shootCd -= dt;
        if (e.shootCd <= 0) {
          const baseA = Math.atan2(dy, dx);
          if (e.kind === 'frost') {
            for (let s = -1; s <= 1; s++) enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(baseA + s * 0.24) * 185, vy: Math.sin(baseA + s * 0.24) * 185, r: 5.5, dmg: Math.round(e.dmg * 0.7), color: '#67e8f9', frost: true, life: 2.8 });
            e.shootCd = 2.8;
          } else if (e.kind === 'elite') {
            for (let s = 0; s < 8; s++) { const a = (s / 8) * Math.PI * 2; enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(a) * 175, vy: Math.sin(a) * 175, r: 6, dmg: Math.round(e.dmg * 0.65), color: '#facc15', life: 2.8 }); }
            e.shootCd = 2.6;
          } else if (e.kind === 'world_boss') {
            const wbSoft = e.isFirstWorldBoss && d.id !== 'hell';
            const wbSpd = wbSoft ? 195 : 225;
            e.wbPat = ((e.wbPat || 0) + 1) % (wbSoft ? 2 : 3);
            if (e.wbPat === 1 && !wbSoft) {
              for (let s = 0; s < 10; s++) { const a = (s / 10) * Math.PI * 2 + elapsed; enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(a) * 185, vy: Math.sin(a) * 185, r: 6.5, dmg: Math.round(e.dmg * 0.68), color: '#f97316', life: 3.2 }); }
            } else if (e.wbPat === 2) {
              const bDelay = 0.95 + d.lightningDelayAdd;
              for (let k = 0; k < 2; k++) telegraphs.push({ kind: 'lightning', x: player.x + (Math.random() - 0.5) * 90, y: player.y + (Math.random() - 0.5) * 90, r: 48, delay: bDelay, maxDelay: bDelay, dmg: Math.round(e.dmg * 1.00), cause: '被镇域妖王妖雷轰击！' });
            } else {
              for (let s = -2; s <= 2; s++) enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(baseA + s * 0.2) * wbSpd, vy: Math.sin(baseA + s * 0.2) * wbSpd, r: 7, dmg: Math.round(e.dmg * 0.68), color: '#fb7185', life: 3.1 });
            }
            e.shootCd = wbSoft ? 2.4 : 1.95;
          } else {
            enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(baseA) * 195, vy: Math.sin(baseA) * 195, r: 5, dmg: Math.round(e.dmg * 0.75), color: '#fb923c', life: 2.9 });
            e.shootCd = 2.7;
          }
        }
      }
    }

    if (scene === 'world' && !e.isBoss && e.kind !== 'bat' && e.kind !== 'frost') {
      resolveCircleObstacle(e, e.radius);
    }
    if (e.leapTimer > 0) continue; // 腾空跳劈飞行途中不产生地面碰撞伤害，落地预警读满才结算！
    if (e.isTribBoss && (e.donutCastTimer || 0) > 0) continue; // 吟唱安全内圈技能时不触发躯干摩擦碰伤，彻底修复钻内圈撞Boss痛点！
    if (pRealDist < e.radius + player.radius - 3) {
      const touchDmg = (e.isTribBoss && !(e.charging > 0))
        ? Math.max(8, Math.round(e.dmg * 0.68))
        : ((e.kind === 'world_boss' && !(e.charging > 0)) ? Math.max(8, Math.round(e.dmg * 0.72)) : e.dmg);
      hurtPlayer(touchDmg);
      if (state !== 'playing') return;
    }
  }

  // Dirty-cached GPU scaleX Boss Bar
  if (activeBoss) {
    if (!hudCache.bossActive) {
      hudCache.bossActive = true;
      bossBarWrap.classList.add('active');
    }
    if (activeBoss.isTribBoss && (tribMode === 'pillars' || tribMode === 'ascension')) {
      const nextBName = alivePillarCount > 0 ? `【金身减伤90% · 剩余${alivePillarCount}柱】${activeBoss.name}` : `【金身已破】${activeBoss.name}`;
      if (hudCache.bossName !== nextBName) { hudCache.bossName = nextBName; bossName.textContent = nextBName; }
    }
    const bRatio = Math.max(0, Math.min(1, +(activeBoss.hp / Math.max(1, activeBoss.maxHp)).toFixed(3)));
    if (hudCache.bossRatio !== bRatio) { hudCache.bossRatio = bRatio; bossFill.style.transform = `scaleX(${bRatio})`; }
    const bHpTxt = `${Math.max(0, Math.ceil(activeBoss.hp))} / ${activeBoss.maxHp}`;
    if (hudCache.bossHpText !== bHpTxt) { hudCache.bossHpText = bHpTxt; bossHpNum.textContent = bHpTxt; }
    if (activeBoss.shield > 0) {
      if (!hudCache.bossShieldActive) { hudCache.bossShieldActive = true; bossShieldRow.classList.add('active'); }
      const sRatio = Math.max(0, Math.min(1, +(activeBoss.shield / Math.max(1, activeBoss.maxShield)).toFixed(3)));
      if (hudCache.bossShieldRatio !== sRatio) { hudCache.bossShieldRatio = sRatio; bossShieldFill.style.transform = `scaleX(${sRatio})`; }
      const sTxt = `天劫护盾 ${Math.max(0, activeBoss.shieldTimer).toFixed(1)}s`;
      if (hudCache.bossShieldTxt !== sTxt) { hudCache.bossShieldTxt = sTxt; bossShieldTxt.textContent = sTxt; }
    } else if (hudCache.bossShieldActive) {
      hudCache.bossShieldActive = false;
      bossShieldRow.classList.remove('active');
    }
  } else if (scene !== 'tribulation' || (tribMode !== 'capture5' && tribMode !== 'gauntlet')) {
    if (hudCache.bossActive) { hudCache.bossActive = false; bossBarWrap.classList.remove('active'); }
    if (hudCache.bossShieldActive) { hudCache.bossShieldActive = false; bossShieldRow.classList.remove('active'); }
  }

  // O(N) True Spatial Neighbor Separation via enemyGrid (fixes cross-wave monster stacking!)
  rebuildEnemyGrid();
  const sepOffsets = [[0, 0], [1, 0], [-1, 1], [0, 1], [1, 1]];
  for (let i = 0; i < enemies.length; i++) {
    const a = enemies[i];
    if (!a || a.dead) continue;
    const aFixed = a.isBoss || isImmobileEnemy(a);
    const acx = Math.floor(a.x / EGRID_CELL), acy = Math.floor(a.y / EGRID_CELL);
    for (let o = 0; o < 5; o++) {
      const key = eGridKey(acx + sepOffsets[o][0], acy + sepOffsets[o][1]);
      let idx = eGridHead[eGridBucket(key)];
      while (idx !== -1) {
        if (eGridCellKey[idx] === key && (o > 0 || idx > i)) {
          const b = enemies[idx];
          if (b && !b.dead) {
            const bFixed = b.isBoss || isImmobileEnemy(b);
            if (!(aFixed && bFixed)) {
              const dx = b.x - a.x, dy = b.y - a.y, minD = a.radius + b.radius;
              const d2 = dx * dx + dy * dy;
              if (d2 > 0.0001 && d2 < minD * minD) {
                const d = Math.sqrt(d2);
                const push = (minD - d) * (aFixed || bFixed ? 0.56 : 0.28);
                const nx = dx / d, ny = dy / d;
                if (!aFixed) { a.x -= nx * push; a.y -= ny * push; }
                if (!bFixed) { b.x += nx * push; b.y += ny * push; }
              }
            }
          }
        }
        idx = eGridNext[idx];
      }
    }
  }
  // Hard per-frame invariant: keep immobile pillars locked to anchor & keep all tribulation enemies inside active barrier!
  for (const e of enemies) {
    if (!e || e.dead) continue;
    if (isImmobileEnemy(e)) {
      lockImmobileAnchor(e);
    } else if (scene === 'tribulation') {
      const maxR = Math.max(80, tribArenaRadius - (e.isBoss ? 30 : 18));
      const bd2 = e.x * e.x + e.y * e.y;
      if (bd2 > maxR * maxR) {
        const bd = Math.sqrt(bd2);
        e.x = (e.x / bd) * maxR; e.y = (e.y / bd) * maxR;
      }
    }
  }

  for (let i = enemyBullets.length - 1; i >= 0; i--) {
    const b = enemyBullets[i];
    if (!b || b.life <= 0) { swapPop(enemyBullets, i); continue; }
    if (b.boomerang && !b.returning && b.life <= (b.maxLife || 2.3) * 0.56) {
      b.returning = true;
      if (b.returnOwner && !b.returnOwner.dead) {
        const rx = b.returnOwner.x - b.x, ry = b.returnOwner.y - b.y, rd = Math.sqrt(rx * rx + ry * ry) || 1;
        b.vx = (rx / rd) * (b.spd || 225); b.vy = (ry / rd) * (b.spd || 225);
      } else {
        b.vx = -b.vx; b.vy = -b.vy;
      }
    }
    if (b.orbEmitter) {
      b.emitCd = (b.emitCd || 0.8) - dt;
      if (b.emitCd <= 0 && enemyBullets.length < 135) {
        b.emitCd = 0.92;
        const rot = elapsed * 1.3;
        for (let k = 0; k < 4; k++) {
          const a = rot + (k * Math.PI) / 2;
          enemyBullets.push({ x: b.x, y: b.y, vx: Math.cos(a) * 180, vy: Math.sin(a) * 180, r: 5, dmg: Math.max(8, Math.round(b.dmg * 0.65)), color: '#e879f9', life: 2.2 });
        }
      }
    }
    b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
    // Obstacles block enemy bullets in world scene via obstacleGridMap (99% fewer checks!)
    if (scene === 'world') {
      const bcx = Math.floor(b.x / OGRID_CELL), bcy = Math.floor(b.y / OGRID_CELL);
      outerObs: for (let cx = bcx - 1; cx <= bcx + 1; cx++) {
        for (let cy = bcy - 1; cy <= bcy + 1; cy++) {
          const bucket = obstacleGridMap.get(eGridKey(cx, cy));
          if (!bucket) continue;
          for (let k = 0; k < bucket.length; k++) {
            const o = bucket[k];
            const odx = b.x - o.x, ody = b.y - o.y, olim = o.r + b.r;
            if (odx * odx + ody * ody < olim * olim) {
              b.life = 0; spawnBurst(b.x, b.y, '#cbd5e1', 3, 60); break outerObs;
            }
          }
        }
      }
      if (b.life <= 0) { swapPop(enemyBullets, i); continue; }
    }
    const bdx = b.x - player.x, bdy = b.y - player.y;
    const bDist2 = bdx * bdx + bdy * bdy;
    const hitLim = b.r + player.radius - 2;
    const grazeLim = b.r + player.radius + 32;
    if (bDist2 < hitLim * hitLim) {
      if (b.frost) { player.slowTimer = Math.max(player.slowTimer, 1.2); addFloatText(player.x, player.y - 44, '冰冻减速!', '#67e8f9', 13); }
      b.life = 0; hurtPlayer(b.dmg); if (state !== 'playing') return;
    } else if (player.sect === 'thunder' && !b.grazed && player.sigState.grazeCd <= 0 && bDist2 < grazeLim * grazeLim) {
      b.grazed = true;
      player.sigState.thunderOverload = 3.5; player.sigState.grazeCd = 3.0;
      triggerThunderHeal();
      addFloatText(player.x, player.y - 36, '⚡ 擦弹充能 CD-35%!', '#c084fc', 14);
      addShockwave({ x: player.x, y: player.y, r: 10, maxR: 56, life: 0.24, maxLife: 0.24, color: '#c084fc' });
    }
    if (b.life <= 0) swapPop(enemyBullets, i);
  }

  const maxGemDespawnDist = Math.max(1400, viewHalfDiag + 520);
  const maxGemDespawnDist2 = maxGemDespawnDist * maxGemDespawnDist;
  const pickupR2 = player.pickupRange * player.pickupRange;
  const collectR2 = (player.radius + 10) * (player.radius + 10);
  for (let i = gems.length - 1; i >= 0; i--) {
    const g = gems[i], dx = player.x - g.x, dy = player.y - g.y, dist2 = dx * dx + dy * dy;
    if (dist2 > maxGemDespawnDist2) { swapPop(gems, i); continue; }
    if (dist2 < pickupR2) g.magnetized = true;
    if (g.magnetized) {
      const inv = 470 * dt / (Math.sqrt(dist2) || 1);
      g.x += dx * inv; g.y += dy * inv;
    }
    if (dist2 < collectR2) {
      const wrathXpPenalty = (tribReadyTier && !player.endlessMode && player.lv > tribReadyTier.triggerLv)
        ? Math.max(0.55, 1 - (player.lv - tribReadyTier.triggerLv) * 0.18)
        : 1;
      player.xp += g.xp * player.xpMult * wrathXpPenalty;
      player.pickupPopTimer = 0.16; // 拾取灵珠 Q 弹微缩放反馈
      gemCombo++; gemComboTimer = 0.6; SFX.gem(gemCombo);
      swapPop(gems, i);
      // 聚灵·神品：每拾取 40 颗灵晶向四周震出一次清杂灵波 (9.5米)
      if (hasDivineRoot('juling')) {
        player.divineGemCount = (player.divineGemCount || 0) + 1;
        if (player.divineGemCount >= 40) {
          player.divineGemCount -= 40;
          const waveR = Math.round(190 * getAreaScale());
          const waveDmg = Math.round(36 + (player.lv || 1) * 4);
          addShockwave({ x: player.x, y: player.y, r: 14, maxR: waveR, life: 0.38, maxLife: 0.38, color: '#a5b4fc' });
          addFloatText(player.x, player.y - 42, '🧲 吞灵清场波!', '#a5b4fc', 12);
          for (const e of enemies) {
            if (!e.dead && Math.hypot(e.x - player.x, e.y - player.y) < waveR + e.radius) {
              const ed = Math.hypot(e.x - player.x, e.y - player.y) || 1;
              damageEnemy(e, waveDmg, (e.x - player.x) / ed, (e.y - player.y) / ed, 20, 'sword', 0, 'pas:div_juling');
              if (state !== 'playing') return;
            }
          }
        }
      }
      if (player.xp >= player.xpNeed) {
        player.xp -= player.xpNeed; player.lv++;
        player.xpNeed = calcXpNeed(player.lv);
        updateHUD();
        const nextTier = REALM_TIERS[player.realmIdx];
        if (scene === 'world' && nextTier && player.lv >= nextTier.triggerLv && !tribReadyTier) {
          tribReadyTier = nextTier;
          btnTriggerTrib.textContent = `⚡ ${getDetailedRealmName()} · 点击或按 [T] 引动【${nextTier.tribName}】`;
          btnTriggerTrib.classList.add('show');
          if (stageWrap) stageWrap.classList.add('trib-pending');
          showToast(`⚡ ${getDetailedRealmName()}！12秒内按 [T] 渡劫，否则将招致天道雷罚与劫雾！`, 3.4);
        } else if (player.endlessMode) {
          maybeQueueEndlessTrib();
        }
        // 压境溢出达 +3 级硬上限：不再发放升级卡，直接触发天道强行拘拿入劫！
        if (scene === 'world' && tribReadyTier && !player.endlessMode && (player.lv - tribReadyTier.triggerLv) >= WRATH_MAX_OVER_LV) {
          screenShake = 14;
          showToast(`⚡ 压境溢出 +${WRATH_MAX_OVER_LV} 级触犯天条！天道强行拘拿入劫！`, 3.2);
          prepareTribulation(tribReadyTier, `压制境界溢出已达 +${WRATH_MAX_OVER_LV} 级上限`);
          return;
        }
        if (nextTier && player.lv === nextTier.triggerLv) {
          // 每 8 级大境界圆满触发天劫（奖励在渡劫成功后发放，避免同级双重刷卡）
          const healAmt = Math.round(player.maxHp * 0.22);
          player.hp = Math.min(player.maxHp, player.hp + healAmt);
          SFX.levelup();
          addFloatText(player.x, player.y - 44, `⚡ ${getDetailedRealmName()} · 准备渡劫!`, '#f0abfc', 16);
          updateHUD();
          continue;
        }
        if (player.lv % 2 === 0) {
          openLevelUp('root');
        } else {
          openLevelUp('breakthrough');
        }
        return;
      }
    }
  }

  for (let i = pickups.length - 1; i >= 0; i--) {
    const p = pickups[i]; p.bob += dt * 4;
    if (Math.hypot(player.x - p.x, player.y - p.y) < player.radius + 18) {
      if (p.kind === 'heal') { const heal = Math.round(player.maxHp * 0.42); player.hp = Math.min(player.maxHp, player.hp + heal); addFloatText(player.x, player.y - 28, `+${heal} 气血`, '#4ade80', 15); showToast('🪷 饮下回春灵泉，气血大增！', 1.8); SFX.levelup(); }
      else if (p.kind === 'pill_heal') { const heal = Math.round(player.maxHp * 0.25); player.hp = Math.min(player.maxHp, player.hp + heal); addFloatText(player.x, player.y - 28, `仙丹+${heal}`, '#4ade80', 15); showToast('💚 服下【回春仙丹】，回复 25% 气血！', 1.8); SFX.levelup(); }
      else if (p.kind === 'pill_fury') { player.sigState.pillDmgTimer = 8.0; addFloatText(player.x, player.y - 28, '狂暴灵丹 +35%伤!', '#facc15', 15); showToast('🔥 服下【狂暴灵丹】，8秒伤害 +35%！', 1.8); SFX.levelup(); }
      else if (p.kind === 'pill_demon') { player.sigState.pillDemonTimer = 8.0; player.sigState.pillDemonTick = 1.0; addFloatText(player.x, player.y - 28, '血煞魔丹 狂飙!', '#f43f5e', 15); showToast('🩸 吞下【血煞魔丹】！8秒移速+45%·伤+30%，持续灼血！', 2.2); SFX.roar(); }
      else if (p.kind === 'magnet') { gems.forEach((g) => { g.magnetized = true; }); showToast('💎 吸星磁石！全图灵珠归元！', 1.8); SFX.roar(); }
      else if (p.kind === 'chest') { pickups.splice(i, 1); openLevelUp('chest'); return; }
      pickups.splice(i, 1);
    }
  }

  for (let i = lightnings.length - 1; i >= 0; i--) { lightnings[i].life -= dt; if (lightnings[i].life <= 0) swapPop(lightnings, i); }
  for (let i = chainArcs.length - 1; i >= 0; i--) { chainArcs[i].life -= dt; if (chainArcs[i].life <= 0) swapPop(chainArcs, i); }
  for (let i = shockwaves.length - 1; i >= 0; i--) { const s = shockwaves[i]; s.life -= dt; s.r = s.maxR * (1 - s.life / s.maxLife); if (s.life <= 0) swapPop(shockwaves, i); }
  for (let i = particles.length - 1; i >= 0; i--) { const p = particles[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.94; p.vy *= 0.94; p.life -= dt; if (p.life <= 0) swapPop(particles, i); }
  for (let i = floatTexts.length - 1; i >= 0; i--) { const f = floatTexts[i]; f.y += f.vy * dt; f.life -= dt; if (f.life <= 0) swapPop(floatTexts, i); }
  for (let i = afterimages.length - 1; i >= 0; i--) { afterimages[i].life -= dt; if (afterimages[i].life <= 0) swapPop(afterimages, i); }
  updateHUD();
}


// ============================================================================
// 分版本全网仙界金榜控制器 (Versioned Cloud Leaderboard Controller)
// ============================================================================
function syncDaoNameInputs() {
  const curName = GameStorage.getPlayerName();
  if (startDaoNameInput && document.activeElement !== startDaoNameInput) startDaoNameInput.value = curName;
  if (lbDaoNameInput && document.activeElement !== lbDaoNameInput) lbDaoNameInput.value = curName;
}
syncDaoNameInputs();

if (startDaoNameInput) {
  startDaoNameInput.addEventListener('change', () => {
    const saved = GameStorage.setPlayerName(startDaoNameInput.value);
    startDaoNameInput.value = saved;
    syncDaoNameInputs();
  });
}

function buildLeaderboardPayload(boardType = 'ascend', victory = false) {
  const p = player;
  const totalDmg = Object.values((p && p.dmgStats) || {}).reduce((s, v) => s + v, 0);
  const dps = Math.round(totalDmg / Math.max(1, elapsed));
  let topSkill = '';
  if (p && p.dmgStats && totalDmg > 0) {
    let bestK = '', bestV = 0;
    for (const [k, v] of Object.entries(p.dmgStats)) {
      if (v > bestV) { bestV = v; bestK = k; }
    }
    if (bestK) {
      const meta = resolveDmgMeta(bestK);
      const cleanLabel = String(meta.label || bestK).replace(/^[^\u4e00-\u9fa5A-Za-z0-9]+/, '');
      topSkill = `${cleanLabel} ${Math.round((bestV / totalDmg) * 100)}%`;
    }
  }
  const badges = [];
  if (p) {
    for (const skId of Object.keys(p.evolved || {})) {
      if (p.evolved[skId] && SKILLS[skId]) badges.push(`仙·${SKILLS[skId].evolveName.slice(0, 4)}`);
    }
    if (p.dualSynergy && DUAL_SYNERGIES[p.dualSynergy]) {
      badges.push(`合·${DUAL_SYNERGIES[p.dualSynergy].name.slice(0, 4)}`);
    }
    for (const divId of Object.keys(p.divineRoots || {})) {
      if (p.divineRoots[divId] && ROOTS[divId]) badges.push(`神·${ROOTS[divId].short}`);
    }
  }
  return {
    version: LB_SEASON_VERSION,
    boardType,
    difficulty: getDiff().id,
    sect: p ? p.sect : selectedSect,
    subSect: p ? p.subSect : null,
    realm: p ? (p.detailedRealm || p.realm) : '炼气前期',
    lv: (p && p.lv) || 1,
    timeSec: Math.max(3, Math.floor(elapsed)),
    kills,
    tribulations: tribulationsPassed,
    flawlessTribs: (p && p.flawlessTribs) || 0,
    dps,
    victory: !!victory,
    topSkill,
    badges: badges.slice(0, 4)
  };
}

async function submitAndShowOverRank(boardType, isVictory) {
  if (!overLbRankPill) return;
  const boardName = boardType === 'endless' ? '无尽仙尊榜' : '飞升竞速榜';
  overLbRankPill.textContent = `🌐 ${LB_SEASON_VERSION} ${boardName}同步中…`;
  let payload = lastSubmittedLbPayload;
  if (!(player && player.ascendLbSubmitted && boardType === 'ascend')) {
    payload = buildLeaderboardPayload(boardType, isVictory);
    lastSubmittedLbPayload = payload;
    await GameStorage.submitLeaderboardRun(payload);
  }
  const diffId = getDiff().id;
  const res = await GameStorage.fetchLeaderboard({ version: LB_SEASON_VERSION, boardType, difficulty: diffId });
  const myIdx = res.rows.findIndex((r) => r.isMe);
  const srcTag = res.source === 'cloud' ? '🌐 全服' : '💻 本机';
  if (myIdx >= 0) {
    overLbRankPill.textContent = `${srcTag} ${LB_SEASON_VERSION} ${boardName}：第 ${myIdx + 1} 名！`;
  } else {
    overLbRankPill.textContent = `${srcTag} ${LB_SEASON_VERSION} ${boardName}：点击下方查看天骄榜`;
  }
}

function escapeHtml(s) {
  return String(s || '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

async function openLeaderboardModal(prefBoard = null) {
  if (!leaderboardOverlay) return;
  if (state === 'leaderboard') return;
  // 若正在局内战斗中点顶栏金榜，自动进入暂存状态并在关闭时安全恢复
  if (state === 'playing') {
    pointerDrag.active = false;
  }
  lbViewState.returnState = state;
  lbViewState.version = LB_SEASON_VERSION;
  lbViewState.difficulty = getDiff().id;
  if (prefBoard) lbViewState.boardType = prefBoard;
  else if (player && player.endlessMode) lbViewState.boardType = 'endless';
  else lbViewState.boardType = 'ascend';

  state = 'leaderboard';
  syncDaoNameInputs();
  leaderboardOverlay.classList.remove('hidden');

  if (lbVersionSelect) {
    lbVersionSelect.innerHTML = `<option value="${LB_SEASON_VERSION}">${LB_SEASON_VERSION} (当前版本)</option>`;
    GameStorage.fetchLeaderboardVersions(LB_SEASON_VERSION).then((vers) => {
      if (!lbVersionSelect) return;
      lbVersionSelect.innerHTML = vers.map((v) =>
        `<option value="${escapeHtml(v)}"${v === lbViewState.version ? ' selected' : ''}>${escapeHtml(v)}${v === LB_SEASON_VERSION ? ' (当前版本)' : ' (历史归档)'}</option>`
      ).join('');
    });
  }
  updateLbFilterTabsUI();
  await refreshLeaderboardUI();
}

function closeLeaderboardModal() {
  if (!leaderboardOverlay || state !== 'leaderboard') return;
  leaderboardOverlay.classList.add('hidden');
  const prev = lbViewState.returnState || 'start';
  state = prev;
  if (state === 'playing') {
    lastTs = null;
    pointerDrag.active = false;
  }
}

function updateLbFilterTabsUI() {
  if (lbTabAscend) lbTabAscend.classList.toggle('active', lbViewState.boardType === 'ascend');
  if (lbTabEndless) lbTabEndless.classList.toggle('active', lbViewState.boardType === 'endless');
  if (lbDiffTabs) {
    lbDiffTabs.querySelectorAll('.lb-diff-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.diff === lbViewState.difficulty);
    });
  }
}

async function refreshLeaderboardUI() {
  if (!lbRowsWrap) return;
  updateLbFilterTabsUI();
  lbRowsWrap.innerHTML = `<div class="lb-empty">正在读取【${escapeHtml(lbViewState.version)}】仙界玉简…</div>`;
  const res = await GameStorage.fetchLeaderboard({
    version: lbViewState.version,
    boardType: lbViewState.boardType,
    difficulty: lbViewState.difficulty
  });

  if (lbSourceBadge) {
    const isCloud = res.source === 'cloud';
    lbSourceBadge.classList.toggle('local', !isCloud);
    lbSourceBadge.textContent = isCloud ? '🌐 全服实时联机' : '💻 本机仙榜 (云端待授权/离线)';
  }

  if (!res.rows || res.rows.length === 0) {
    const emptyTip = lbViewState.boardType === 'endless'
      ? `【${escapeHtml(lbViewState.version)}】该难度暂无无尽仙尊记录，飞升后踏入无尽仙域即可开榜夺魁！`
      : `【${escapeHtml(lbViewState.version)}】该难度虚位以待，快来抢下本版本第一尊天骄席位！`;
    lbRowsWrap.innerHTML = `<div class="lb-empty">${emptyTip}</div>`;
    return;
  }

  const medals = ['🥇', '🥈', '🥉'];
  lbRowsWrap.innerHTML = res.rows.map((r, idx) => {
    const rankNum = idx + 1;
    const rankTxt = idx < 3 ? medals[idx] : `${rankNum}`;
    const mainS = SECTS[r.sect];
    const subS = r.sub_sect ? SECTS[r.sub_sect] : null;
    const sectHtml = `${mainS ? `${mainS.icon}${mainS.name}` : escapeHtml(r.sect)}${subS ? ` <span style="color:#94a3b8">+</span> ${subS.icon}${subS.name}` : ''}`;
    const badgesArr = Array.isArray(r.badges) ? r.badges : [];
    const badgesHtml = badgesArr.map((bg) => {
      const isDiv = String(bg).startsWith('神·');
      return `<span class="lb-mini-badge${isDiv ? ' div' : ''}">${escapeHtml(bg)}</span>`;
    }).join('');
    const topSkHtml = r.top_skill ? `<div class="lb-top-skill">主力：${escapeHtml(r.top_skill)} · 均秒伤 ${r.dps || 0}/s</div>` : `<div class="lb-top-skill">均秒伤 ${r.dps || 0}/s</div>`;

    let scoreMain = '', scoreSub = '', mainCls = '';
    if (lbViewState.boardType === 'endless') {
      scoreMain = `渡劫 ${r.tribulations || 6} 次`;
      scoreSub = `斩妖 ${r.kills || 0} · ${formatTime(r.time_sec || 0)}`;
    } else if (r.victory) {
      scoreMain = `⚡ ${formatTime(r.time_sec || 0)} 飞升`;
      scoreSub = `${(r.flawless_tribs || 0) > 0 ? `✨无伤×${r.flawless_tribs} · ` : ''}斩妖 ${r.kills || 0}`;
    } else {
      mainCls = ' unascended';
      scoreMain = `未飞升 · ${r.kills || 0}斩`;
      scoreSub = `渡劫 ${r.tribulations || 0}次 · ${formatTime(r.time_sec || 0)}`;
    }

    return `
      <div class="lb-row${rankNum <= 3 ? ` rank-${rankNum}` : ''}${r.isMe ? ' is-me' : ''}">
        <div class="lb-rank">${rankTxt}</div>
        <div class="lb-name" title="${escapeHtml(r.player_name)}">${escapeHtml(r.player_name)}${r.isMe ? '<span class="lb-me-tag">我</span>' : ''}</div>
        <div class="lb-col-build">
          <div class="lb-sects-line"><span>${sectHtml}</span>${badgesHtml}</div>
          ${topSkHtml}
        </div>
        <div class="lb-realm">${escapeHtml(r.realm || '炼气期')}<small>Lv.${r.lv || 1}</small></div>
        <div class="lb-score">
          <div class="lb-score-main${mainCls}">${scoreMain}</div>
          <div class="lb-score-sub">${scoreSub}</div>
        </div>
      </div>
    `;
  }).join('');
}

if (btnTopLeaderboard) btnTopLeaderboard.addEventListener('click', () => openLeaderboardModal());
if (btnStartLeaderboard) btnStartLeaderboard.addEventListener('click', () => openLeaderboardModal());
if (btnOverLeaderboard) btnOverLeaderboard.addEventListener('click', () => {
  const pref = (player && player.endlessMode) ? 'endless' : 'ascend';
  openLeaderboardModal(pref);
});
if (btnCloseLeaderboard) btnCloseLeaderboard.addEventListener('click', closeLeaderboardModal);
if (btnLbRefresh) btnLbRefresh.addEventListener('click', () => refreshLeaderboardUI());
if (lbVersionSelect) {
  lbVersionSelect.addEventListener('change', () => {
    const rawVer = lbVersionSelect.value || LB_SEASON_VERSION;
    lbViewState.version = (typeof normalizeLbVersion === 'function') ? normalizeLbVersion(rawVer) : rawVer;
    refreshLeaderboardUI();
  });
}
if (lbTabAscend) {
  lbTabAscend.addEventListener('click', () => {
    lbViewState.boardType = 'ascend';
    refreshLeaderboardUI();
  });
}
if (lbTabEndless) {
  lbTabEndless.addEventListener('click', () => {
    lbViewState.boardType = 'endless';
    refreshLeaderboardUI();
  });
}
if (lbDiffTabs) {
  lbDiffTabs.querySelectorAll('.lb-diff-btn').forEach((b) => {
    b.addEventListener('click', () => {
      lbViewState.difficulty = b.dataset.diff || 'normal';
      refreshLeaderboardUI();
    });
  });
}
if (btnLbSaveName) {
  btnLbSaveName.addEventListener('click', async () => {
    if (!lbDaoNameInput) return;
    const saved = GameStorage.setPlayerName(lbDaoNameInput.value);
    syncDaoNameInputs();
    if (lastSubmittedLbPayload) {
      await GameStorage.submitLeaderboardRun(Object.assign({}, lastSubmittedLbPayload, { forceCloud: true }));
    }
    btnLbSaveName.textContent = '✓ 已保存';
    setTimeout(() => { if (btnLbSaveName) btnLbSaveName.textContent = '保存道号'; }, 1200);
    refreshLeaderboardUI();
  });
}

let lastTs = null;
function updateDynamicQuality(frameMs, dt) {
  if (state !== 'playing') return;
  emaFrameMs = emaFrameMs * 0.92 + Math.min(50, frameMs) * 0.08;
  const baseTier = (isCoarsePointer() || worldZoom < 0.99) ? 1 : 0;
  if (emaFrameMs > 22.2) {
    perfLowSec += dt;
    perfHighSec = 0;
    if (perfLowSec >= 2.0 && perfQualityTier < 2) {
      perfQualityTier = 2;
      perfLowSec = 0;
      resize();
    }
  } else if (emaFrameMs < 15.0) {
    perfHighSec += dt;
    perfLowSec = 0;
    if (perfHighSec >= 5.0 && perfQualityTier > baseTier) {
      perfQualityTier = baseTier;
      perfHighSec = 0;
      resize();
    }
  } else {
    perfLowSec = Math.max(0, perfLowSec - dt * 0.5);
    perfHighSec = Math.max(0, perfHighSec - dt * 0.5);
  }
}

window.__NAILONG_DEBUG__ = {
  getMetrics: () => ({
    version: typeof GAME_VERSION === 'string' ? GAME_VERSION : '',
    leaderboardVersion: LB_SEASON_VERSION,
    state, scene, viewW, viewH, dpr, worldZoom, worldViewW, worldViewH,
    perfQualityTier, emaFrameMs: +emaFrameMs.toFixed(2),
    enemiesCount: enemies.length, obstaclesCount: obstacles.length,
    projectilesCount: projectiles.length, particlesCount: particles.length,
    pointerDragActive: pointerDrag.active, pointerDragId: pointerDrag.pointerId,
    playerX: player ? Math.round(player.x) : 0,
    playerY: player ? Math.round(player.y) : 0
  }),
  // Local test-only triggers (never submit to cloud leaderboard)
  openLevelUpPreview: (mode = 'root') => { if (player) openLevelUp(mode); },
  openTribRefinePreview: (flawless = true) => { if (player) openTribRefine(flawless, 1); },
  getTribRefineSnapshot: () => tribRefineState ? {
    spiritQi: tribRefineState.spiritQi,
    visualQi: +tribRefineState.visualQi.toFixed(1),
    flawless: tribRefineState.flawless,
    hoverAction: tribRefineState.hoverAction,
    hoverPreviewQi: tribRefineState.hoverPreviewQi,
    cards: tribRefineState.cards.map((c) => ({ id: c.root.id, name: c.root.name, tierIdx: c.tierIdx, alive: c.alive, shattered: c.shattered, dissolved: c.dissolved, leaped: c.leaped })),
    layout: tribQiLayout
  } : null,
  setTribRefineStateForTest: (opts = {}) => {
    if (!tribRefineState) return;
    if (typeof opts.spiritQi === 'number') {
      tribRefineState.spiritQi = opts.spiritQi;
      tribRefineState.visualQi = opts.spiritQi;
      tribRefineState.orbDisplayQi = opts.spiritQi;
    }
    if (Array.isArray(opts.cards)) {
      opts.cards.forEach((patch, i) => {
        if (!tribRefineState.cards[i] || !patch) return;
        Object.assign(tribRefineState.cards[i], patch);
      });
    }
    renderTribRefineUI();
    refreshTribQiLayout();
    drawTribQiCanvas(0.016);
  },
  spawnTribVfxPreview: (mode = 'refine', idx = 1) => {
    if (!tribRefineState) return;
    const pt = getTribCardCenterInModal(idx);
    if (mode === 'dissolve') {
      tribQiVfx.orbSurge = 0.85;
      spawnTribRefineStreams(pt.x, pt.y, pt.orbX, pt.orbY, 44, ['#fde047', '#5eead4', '#99f6e4', '#7dd3fc'], 0.35, 0.55, 0.9);
      tribQiVfx.rings.push({ x: pt.orbX, y: pt.orbY, r: 18, maxR: 120, color: '#5eead4', width: 3.4, life: 0.45, maxLife: 0.45 });
    } else {
      tribQiVfx.orbDrain = 0.7;
      spawnTribRefineStreams(pt.orbX, pt.orbY, pt.x, pt.y, 30, ['#7dd3fc', '#fde047', '#e879f9', '#5eead4'], 0.30, 0.48, 0.85);
      tribQiVfx.rings.push({ x: pt.x, y: pt.y, r: 14, maxR: 110, color: '#fde047', width: 3.2, life: 0.42, maxLife: 0.42 });
    }
    drawTribQiCanvas(0.14);
  },
  buildLeaderboardPayloadPreview: (boardType = 'ascend', victory = false) => buildLeaderboardPayload(boardType, victory),
  triggerDashNow: () => { if (player && state === 'playing') triggerDash(); },
  openAscensionPreview: () => {
    if (!player) return;
    player.ascendLbSubmitted = true; // Strictly block any Supabase submission!
    openAscensionChoice();
  }
};

function loop(ts) {
  const frameStart = performance.now();
  if (lastTs === null) lastTs = ts;
  const dt = Math.max(0, Math.min(0.05, (ts - lastTs) / 1000));
  lastTs = ts;
  if (state === 'start') drawSectPreview(dt);
  if (state === 'trib_refine') drawTribQiCanvas(dt);
  update(dt);
  render();
  updateDynamicQuality(performance.now() - frameStart, dt);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
