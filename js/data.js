// ============================================================================
// 游戏核心配置与数值表 (Game Data: 宗门 / 合道 / 难度 / 境界 / 根骨 / 法宝功法 / 进阶 / 心法)
// 距离单位统一约定：1 米 = 20 像素 (PIXEL_PER_METER = 20)
// ============================================================================

const GAME_VERSION = 'v4.7.1';
function normalizeLbVersion(ver) {
  const s = String(ver || '').trim();
  const m = s.match(/^v?(\d+\.\d+)(?:\.\d+)*$/i);
  return m ? `v${m[1]}` : (s || 'v4.7');
}
const LEADERBOARD_VERSION = normalizeLbVersion(GAME_VERSION); // 'v4.7.1' -> 'v4.7'
const PIXEL_PER_METER = 20;
function pxToMeter(px, digits = 1) {
  return +((px || 0) / PIXEL_PER_METER).toFixed(digits);
}

// 3. Six Cultivation Sects / Build Systems (六大流派 + 主孔本命绝活)
const SECTS = {
  sword: {
    id: 'sword', name: '剑修', sectName: '⚔️ 青莲剑宗', icon: '⚔️', starter: 'sword',
    desc: '高频穿透与暴击分裂 · 本命【剑意连斩】',
    sigName: '剑意连斩',
    sigDesc: '每次剑招命中叠 1 层剑意（上限20层，每层+1%剑速），满20层自动齐射 10 把金色剑雨；受击剑意减半。',
    evolveTitle: '诛仙剑阵',
    evolveRecipe: '青霜御剑术 Lv.5 + 任意剑宗功法 Lv.1+（或剑修羁绊≥6点）',
    bonds: ['(3)穿透+1·暴击+10%', '(6)暴击分裂追踪剑气', '(10)万剑归宗全屏剑雨']
  },
  thunder: {
    id: 'thunder', name: '雷法', sectName: '⚡ 九霄雷殿', icon: '⚡', starter: 'thunder',
    desc: '紫雷麻痹与冲刺引雷 · 本命【引雷擦弹】',
    sigName: '引雷擦弹',
    sigDesc: '贴近敌弹或劫雷边缘极限闪避（3秒冷却），立刻触发 3.5 秒【雷躯充能】：落雷冷却 -35%！',
    evolveTitle: '九天应元雷劫',
    evolveRecipe: '九霄神雷引 Lv.5 + 任意雷殿功法 Lv.1+（或雷法羁绊≥6点）',
    bonds: ['(3)落雷附带2次闪电链', '(6)冲刺落地劈3道天雷', '(10)雷劫减伤30%·雷法必暴']
  },
  fire: {
    id: 'fire', name: '丹火', sectName: '🔥 丹鼎宗', icon: '🔥', starter: 'fire',
    desc: '灼烧尸爆与业火引爆 · 本命【随身炼丹炉】',
    sigName: '随身炼丹炉',
    sigDesc: '每击杀 55 只妖兽在脚边炼出 1 颗随机品阶丹药（回春仙丹 / 狂暴灵丹 / 高危血煞魔丹，可自选拾取）。',
    evolveTitle: '红莲业火海',
    evolveRecipe: '三昧丹火阵 Lv.5 + 任意丹鼎功法 Lv.1+（或丹火羁绊≥6点）',
    bonds: ['(3)火阵+25%·灼烧尸爆', '(6)叠4层业火百分比引爆', '(10)奔跑拖出焚天火墙']
  },
  body: {
    id: 'body', name: '圣体', sectName: '🐸 笑蛙圣体', icon: '🐸', starter: 'roar',
    desc: '气血转攻与清弹回血 · 本命【不灭血怒】',
    sigName: '不灭血怒',
    sigDesc: '每损失 10% 气血，体型微涨并获 +5% 伤害与 +4% 减伤（半血封顶 +25%伤 / +20%减伤），越战越勇！',
    evolveTitle: '太古蛙鸣·震碎虚空',
    evolveRecipe: '奶蛙狮子吼 Lv.5 + 任意圣体功法 Lv.1+（或圣体羁绊≥6点）',
    bonds: ['(3)气血转化为额外伤害', '(6)狮子吼回血+清弹+35%', '(10)半血攻速+30%·受击反震']
  },
  poison: {
    id: 'poison', name: '毒修', sectName: '☠️ 五毒幽谷', icon: '☠️', starter: 'venom',
    desc: '剧毒易伤与死亡传染 · 本命【万蛊养毒王】',
    sigName: '万蛊养毒王',
    sigDesc: '每毒死 25 只妖兽孵化 1 只存在 12 秒的【毒王小蟾】（最多1只），自动追咬残血怪并留下迷你毒圈。',
    evolveTitle: '幽冥万蛊天幕',
    evolveRecipe: '万毒噬魂阵 Lv.5 + 任意五毒功法 Lv.1+（或毒修羁绊≥6点）',
    bonds: ['(3)中毒减速25%·易伤15%', '(6)毒死传染并触发毒爆', '(10)毒可暴击+扣最大血1.5%/s']
  },
  summon: {
    id: 'summon', name: '傀儡', sectName: '🤖 天机傀儡阁', icon: '🤖', starter: 'puppet',
    desc: '自主索敌剑傀大军 · 本命【机关巡卫】',
    sigName: '机关巡卫',
    sigDesc: '每 14 秒为全体傀儡切换 5 秒阵型增益（轮换：利刃+25%伤 / 雷核带麻痹 / 护主挡弹范围+40%）。',
    evolveTitle: '十二金人战阵',
    evolveRecipe: '青铜剑傀 Lv.5 + 任意天机功法 Lv.1+（或傀儡羁绊≥6点）',
    bonds: ['(3)傀儡攻击剑气溅射', '(6)傀儡可挡敌弹+灵波', '(10)傀儡攻速翻倍·战阵狂暴']
  }
};

// Dual-Sect Synergies (双宗合道 · 仙品神通，需主孔≥3且辅孔≥3，且实际拥有对应触发法宝/功法)
const DUAL_SYNERGIES = {
  'sword+thunder': { id: 'sword+thunder', name: '雷引万剑', icon: '🌩️', req: [['sword','greatsword','orbit'], ['thunder','chain_bolt','thunder_orb']], desc: '【双宗合道】剑招暴击在目标处召一道小雷，落雷处炸出 3 道散射金剑气！' },
  'fire+poison':   { id: 'fire+poison',   name: '焚毒爆瘟', icon: '☢️', req: [['fire','fire_lotus','fire_ring'], ['venom','poison_dart','soul_gu']], desc: '【双宗合道】丹火灼烧中毒目标触发大范围「毒火连环爆」并刷新剧毒！' },
  'summon+sword':  { id: 'summon+sword',  name: '万剑归傀', icon: '⚔️', req: [['puppet'], ['sword','orbit','greatsword']], desc: '【双宗合道】每只傀儡身周额外环绕 2 把自动割草的小灵剑！' },
  'body+summon':   { id: 'body+summon',   name: '金刚爆傀', icon: '🛡️', req: [['roar','earth_stomp','golden_bell'], ['puppet']], desc: '【双宗合道】傀儡每 3 次攻击原地释放小号「狮子吼」，震退妖兽并清除近身弹幕！' },
  'poison+thunder':{ id: 'poison+thunder',name: '感电毒沼', icon: '⚡', req: [['venom'], ['thunder','chain_bolt','thunder_orb']], desc: '【双宗合道】落雷击中毒阵使其通电，阵内妖兽麻痹 0.6s 并受额外雷毒伤害！' },
  'body+fire':     { id: 'body+fire',     name: '浴火金身', icon: '🔥', req: [['roar','earth_stomp','golden_bell'], ['fire']], desc: '【双宗合道】站在自己的丹火阵中获得 20% 护体减伤与 +25% 全法宝攻速！' },
  'fire+sword':    { id: 'fire+sword',    name: '烈焰剑罡', icon: '☄️', req: [['fire','fire_lotus','fire_ring'], ['sword','greatsword','orbit']], desc: '【双宗合道】剑招命中叠加灼烧，25% 概率在目标脚下爆开炽烈火环！' },
  'body+sword':    { id: 'body+sword',    name: '气血剑鸣', icon: '🗡️', req: [['roar','earth_stomp'], ['sword','orbit','greatsword']], desc: '【双宗合道】每次释放狮子吼或震地重踏，同时向四周齐射 8 把高穿透青霜剑气！' },
  'poison+sword':  { id: 'poison+sword',  name: '淬毒剑锋', icon: '🧪', req: [['venom','poison_dart','soul_gu'], ['sword','greatsword','orbit']], desc: '【双宗合道】剑招命中附加剧毒，攻击已中毒目标时暴击率额外 +20%！' },
  'fire+thunder':  { id: 'fire+thunder',  name: '雷火焚天', icon: '💥', req: [['fire'], ['thunder','chain_bolt','thunder_orb']], desc: '【双宗合道】落雷劈中丹火阵时引发大范围雷火轰爆，伤害提升 45%！' },
  'body+thunder':  { id: 'body+thunder',  name: '雷音震体', icon: '📢', req: [['roar','earth_stomp'], ['thunder','chain_bolt','thunder_orb']], desc: '【双宗合道】狮子吼或震地重踏释放时自动向周围 3 名妖兽劈出高伤闪电链！' },
  'summon+thunder':{ id: 'summon+thunder',name: '雷霆机甲', icon: '⚡', req: [['puppet'], ['thunder','chain_bolt','thunder_orb']], desc: '【双宗合道】傀儡斩击附带小范围雷暴溅射与 0.35s 麻痹！' },
  'fire+summon':   { id: 'fire+summon',   name: '赤焰战傀', icon: '🔥', req: [['fire','fire_lotus','fire_ring'], ['puppet']], desc: '【双宗合道】傀儡每 2 次攻击在目标脚下留下一片持续灼烧的小丹火圈！' },
  'body+poison':   { id: 'body+poison',   name: '毒瘴噬血', icon: '🪷', req: [['roar','earth_stomp'], ['venom','poison_dart','soul_gu']], desc: '【双宗合道】狮子吼或震地重踏引爆范围内所有中毒妖兽的剧毒，并按命中数回复气血！' },
  'poison+summon': { id: 'poison+summon', name: '万蛊傀阵', icon: '☠️', req: [['venom','poison_dart','soul_gu'], ['puppet']], desc: '【双宗合道】傀儡斩击必给目标挂上强力剧毒并延长中毒时间！' }
};
function getDualKey(a, b) { return a && b && a !== b ? [a, b].sort().join('+') : null; }
function hasDual(key) { return !!(player && player.dualSynergy && player.dualSynergy === key); }
function hasDualTriggerSkills(dualKey) {
  const syn = DUAL_SYNERGIES[dualKey];
  if (!syn || !player) return false;
  return syn.req.every((group) => group.some((id) => (player.skills[id] || 0) >= 1));
}

// 4. Three Difficulty Tiers (标准档 1.0x 基准对齐 12 分钟六劫成长模型，三档梯度分明)
const DIFFICULTIES = {
  casual: {
    id: 'casual', name: '炼气休闲', desc: '怪潮缓和 · 初始血量+20% · 渡劫友好',
    density: 0.78, hpMult: 0.74, dmgMult: 0.70, maxEnemies: 115,
    tribMult: 0.74, lightningDelayAdd: 0.20, playerHpMult: 1.20, invulnTime: 0.85
  },
  normal: {
    id: 'normal', name: '筑基修仙', desc: '标准肉鸽挑战 · 走位博弈与构筑检验并重',
    density: 1.00, hpMult: 1.00, dmgMult: 1.00, maxEnemies: 140,
    tribMult: 1.00, lightningDelayAdd: 0.06, playerHpMult: 1.00, invulnTime: 0.62
  },
  hell: {
    id: 'hell', name: '九霄渡劫', desc: '高密凶兽 · 紧凑无敌帧 · 九死一生极限天劫',
    density: 1.20, hpMult: 1.28, dmgMult: 1.26, maxEnemies: 165,
    tribMult: 1.26, lightningDelayAdd: 0.0, playerHpMult: 0.95, invulnTime: 0.46
  }
};


const REALM_TIERS = [
  { name: '炼气期', triggerLv: 9,  mode: 'capture5',  tribName: '筑基天劫·五行雷阵', nextRealm: '筑基期',   bossTitle: '九霄雷劫·五行淬体' },
  { name: '筑基期', triggerLv: 17, mode: 'pillars',   tribName: '金丹天劫·四象破阵', nextRealm: '金丹期',   bossTitle: '金丹心魔·赤焰魔猿' },
  { name: '金丹期', triggerLv: 25, mode: 'clones',    tribName: '元婴天劫·真假心魔', nextRealm: '元婴期',   bossTitle: '元婴心魔·九幽冥凰' },
  { name: '元婴期', triggerLv: 33, mode: 'shrink',    tribName: '化神天劫·天威缩圈', nextRealm: '化神期',   bossTitle: '化神心魔·万劫雷龙' },
  { name: '化神期', triggerLv: 41, mode: 'gauntlet',  tribName: '渡劫大天劫·百妖噬心', nextRealm: '渡劫期', bossTitle: '灭世心魔·混元魔祖' },
  { name: '渡劫期', triggerLv: 49, mode: 'ascension', tribName: '飞升成仙劫·天道神罚', nextRealm: '奶蛙仙尊', bossTitle: '天道化身·太初神罚' },
];

const LAUGH_QUOTES = [
  '哈哈哈！本蛙道统大成啦！',
  '区区天雷，给本蛙挠痒痒呢！',
  '肚皮一拍，万法齐发！',
  '呱哈哈哈！六道合一，谁能挡我！',
  '灵气真香，再吃十颗大灵珠！',
];

// 5. Seven Universal 根骨 (Roots) with 4 Minor Tiers (凡/精/极/圣) + Major Realm 5-Tier Spirit Qi Refining (含 5阶·神品)
const ROOT_TIERS = [
  { id: 'common', name: '凡品', mult: 1.0,  css: 'rarity-common' },
  { id: 'fine',   name: '精品', mult: 1.45, css: 'rarity-fine' },
  { id: 'epic',   name: '极品', mult: 2.0,  css: 'rarity-epic' },
  { id: 'saint',  name: '圣品', mult: 2.7,  css: 'rarity-saint' },
];
const TRIB_REFINE_TIERS = [
  { idx: 0, id: 'common', name: '凡品', stepLabel: '1阶·凡品', mult: 0.50, css: 'rarity-common', costNext: 8,  refundQi: 12, floorRate: 0.38, ref100Rate: 0.94, qiPower: 0.48, overSlope: 0.0010, maxCap: 0.97 },
  { idx: 1, id: 'fine',   name: '精品', stepLabel: '2阶·精品', mult: 0.80, css: 'rarity-fine',   costNext: 14, refundQi: 18, floorRate: 0.24, ref100Rate: 0.84, qiPower: 0.65, overSlope: 0.0016, maxCap: 0.95 },
  { idx: 2, id: 'epic',   name: '极品', stepLabel: '3阶·极品', mult: 1.10, css: 'rarity-epic',   costNext: 24, refundQi: 30, floorRate: 0.10, ref100Rate: 0.60, qiPower: 0.95, overSlope: 0.0024, maxCap: 0.88 },
  { idx: 3, id: 'saint',  name: '圣品', stepLabel: '4阶·圣品', mult: 1.70, css: 'rarity-saint',  costNext: 32, refundQi: 46, floorRate: 0.06, ref100Rate: 0.46, qiPower: 1.10, overSlope: 0.0028, maxCap: 0.78 },
  { idx: 4, id: 'divine', name: '神品', stepLabel: '5阶·神品', mult: 3.20, css: 'rarity-divine', costNext: 0,  refundQi: 0,  floorRate: 0,    ref100Rate: 0,    qiPower: 1,    overSlope: 0,      maxCap: 0    },
];
const TRIB_QI_BASE = 100;
const TRIB_QI_FLAWLESS = 130;
const TRIB_QI_MAX = 160;
const TRIB_CORE_COMBAT_ROOTS = ['shafa', 'lingyun', 'changsheng', 'hudao'];

function getTribRealmRefineBonus(tribNum = 1) {
  if (tribNum <= 1) return 0.00;
  if (tribNum === 2) return 0.03;
  if (tribNum === 3) return 0.05;
  if (tribNum === 4) return 0.08;
  if (tribNum === 5) return 0.11;
  if (tribNum === 6) return 0.13;
  return Math.min(0.19, 0.13 + (tribNum - 6) * 0.015);
}

function getTribQiMood(spiritQi, flawless = false) {
  const q = Math.max(0, spiritQi || 0);
  if (q >= 100) return { id: 'vast',     label: flawless ? '✨ 天地灵气 · 浩瀚' : '🌌 天地灵气 · 浩瀚', cls: 'mood-vast' };
  if (q >= 60)  return { id: 'abundant', label: '🌊 天地灵气 · 充盈', cls: 'mood-abundant' };
  if (q >= 20)  return { id: 'thin',     label: '🌫️ 天地灵气 · 稀薄', cls: 'mood-thin' };
  return               { id: 'depleted', label: '🌑 天地灵气 · 枯竭', cls: 'mood-depleted' };
}

function getTribRefineChancePct(tierIdx, spiritQi, luckVal = 0, tribNum = 1) {
  const tier = TRIB_REFINE_TIERS[tierIdx];
  if (!tier || tierIdx >= TRIB_REFINE_TIERS.length - 1) return 0;
  const q = Math.max(0, Math.min(TRIB_QI_MAX, spiritQi || 0));
  const norm = Math.min(1, q / 100);
  const basePart = tier.floorRate + (tier.ref100Rate - tier.floorRate) * Math.pow(norm, tier.qiPower);
  const overPart = Math.max(0, q - 100) * tier.overSlope;
  const rbScale = 0.35 + 0.65 * Math.min(1, q / 55);
  const realmAdd = getTribRealmRefineBonus(tribNum) * rbScale;
  const luckAdd = Math.min(0.08, Math.max(0, luckVal || 0) * 0.006);
  const raw = basePart + overPart + realmAdd + luckAdd;
  return Math.max(5, Math.min(Math.round(tier.maxCap * 100), Math.round(raw * 100)));
}
function getRootTierWeights(luckVal = 0, realmIdx = null) {
  const lk = Math.min(18, Math.max(0, luckVal));
  const rIdx = realmIdx !== null
    ? realmIdx
    : ((typeof player !== 'undefined' && player) ? (player.realmIdx || 0) : 0);
  // 元婴期 (rIdx >= 3) 起小境界彻底淘汰凡品垃圾根骨（保底精品起步），金丹期 (rIdx === 2) 大幅降低凡品占比；炼气/筑基保持前期节奏不变
  let wCommon = 0;
  if (rIdx <= 0) {
    wCommon = Math.max(16, 62 - lk * 2.4);
  } else if (rIdx === 1) {
    wCommon = Math.max(10, 46 - lk * 2.2);
  } else if (rIdx === 2) {
    wCommon = Math.max(0, 20 - lk * 1.8);
  } else {
    wCommon = 0;
  }
  const wFine  = (rIdx >= 4 ? 30 : (rIdx === 3 ? 46 : (rIdx === 2 ? 42 : 26))) + lk * (rIdx >= 3 ? 0.3 : 0.9);
  const wEpic  = (rIdx >= 4 ? 42 : (rIdx === 3 ? 35 : (rIdx === 2 ? 24 : 10))) + lk * 1.15;
  const wSaint = Math.min(36, (rIdx >= 4 ? 20 : (rIdx === 3 ? 12 : (rIdx === 2 ? 7 : 2))) + lk * 0.95);
  const sum = wCommon + wFine + wEpic + wSaint;
  return [wCommon / sum, wFine / sum, wEpic / sum, wSaint / sum];
}
function rollRootTier(minTierIdx = 0) {
  const probs = getRootTierWeights(player ? player.luck : 0);
  let total = 0;
  for (let i = minTierIdx; i < ROOT_TIERS.length; i++) total += probs[i];
  let r = Math.random() * total;
  for (let i = minTierIdx; i < ROOT_TIERS.length; i++) {
    r -= probs[i];
    if (r <= 0) return ROOT_TIERS[i];
  }
  return ROOT_TIERS[ROOT_TIERS.length - 1];
}
const ROOTS = {
  lingyun: {
    id: 'lingyun', name: '灵韵根骨', short: '灵韵', icon: '⏳',
    divineDesc: '主动功法释放时有 22% 概率在 0.25 秒后触发一次 60% 伤害的连发',
    svg: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 5a19 19 0 1 1-14.2 6.4" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="5 3"/>
      <path d="M20 5l5.5-2-1.2 5.6" fill="#7dd3fc"/>
      <path d="M16 12h16M16 36h16" stroke="#bae6fd" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M18.5 12v4.5c0 3.2 5.5 6.5 5.5 7.5s-5.5 4.3-5.5 7.5V36h11v-4.5c0-3.2-5.5-6.5-5.5-7.5s5.5-4.3 5.5-7.5V12h-11z" fill="rgba(56,189,248,0.22)" stroke="#e0f2fe" stroke-width="2"/>
      <path d="M20.5 15.5h7l-3.5 5.2-3.5-5.2zM20 33.5h8l-4-5.5-4 5.5z" fill="#38bdf8"/>
    </svg>`,
    stats: (t) => [
      ['法宝&功法冷却', `-${Math.round(3.5 * t.mult)}%`],
      ['弹道速度', `+${+(14 * t.mult / 20).toFixed(1)}米/秒`],
    ],
    apply: (t) => {
      const cdPct = Math.round(3.5 * t.mult) / 100;
      player.cdMult = Math.max(0.50, player.cdMult * (1 - cdPct));
      player.projSpdBonus = Math.min(220, (player.projSpdBonus || 0) + Math.round(14 * t.mult));
    }
  },
  jifeng: {
    id: 'jifeng', name: '疾风根骨', short: '疾风', icon: '💨',
    divineDesc: '冲刺变为 2 层充能，原地留 2.5 秒诱饵幻影吸引小怪，结束爆炸并清近身敌弹',
    svg: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 19h10M4 25h12M8 31h9" stroke="#5eead4" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M16 33c2-11 10-20 25-23-3 7-7 11-12 13 4 0 8-1 11-3-3 6-8 10-14 11 3 1 6 1 9 0-5 5-12 7-19 6l0-4z" fill="rgba(45,212,191,0.28)" stroke="#5eead4" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M21 29c4-6 10-11 17-14" stroke="#ccfbf1" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    stats: (t) => [
      ['移动速度', `+${Math.round(4.5 * t.mult)}%`],
      ['冲刺冷却', `-${Math.round(4.5 * t.mult)}%`],
    ],
    apply: (t) => {
      const mvPct = Math.round(4.5 * t.mult) / 100;
      const dashPct = Math.round(4.5 * t.mult) / 100;
      player.baseSpeed = Math.min(370, Math.round(player.baseSpeed * (1 + mvPct)));
      player.dashCdMult = Math.max(0.50, (player.dashCdMult || 1) * (1 - dashPct));
    }
  },
  shafa: {
    id: 'shafa', name: '杀伐根骨', short: '杀伐', icon: '💥',
    divineDesc: '所有发射类技能每次齐射数 +1，召唤物上限 +1，单发基础伤害 -15%',
    svg: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 6l2.4 7.6L34 16l-7.6 2.4L24 26l-2.4-7.6L14 16l7.6-2.4L24 6z" fill="rgba(250,204,21,0.32)" stroke="#fde047" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M11 37l24-24 4-2-2 4-24 24-3 1 1-3z" fill="#fda4af" stroke="#f43f5e" stroke-width="2" stroke-linejoin="round"/>
      <path d="M37 37L13 13l-4-2 2 4 24 24 3 1-1-3z" fill="#fecdd3" stroke="#e11d48" stroke-width="2" stroke-linejoin="round"/>
      <path d="M11 31l6 6M37 31l-6 6" stroke="#fde047" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,
    stats: (t) => [
      ['全技能伤害', `+${Math.round(8 * t.mult)}%`],
      ['暴击率', `+${+(2.5 * t.mult).toFixed(1)}%`],
    ],
    apply: (t) => {
      player.dmgMult += Math.round(8 * t.mult) / 100;
      player.critChance = Math.min(0.80, player.critChance + (2.5 * t.mult) / 100);
    }
  },
  changsheng: {
    id: 'changsheng', name: '长生根骨', short: '长生', icon: '🪷',
    divineDesc: '每 14 秒自动生成一层 18% 最大生命护盾，破盾震退近身怪并清近身敌弹',
    svg: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 40S9 30.5 9 19a8.5 8.5 0 0 1 15-5.4A8.5 8.5 0 0 1 39 19c0 11.5-15 21-15 21z" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M24 18v12M18 24h12" stroke="#dcfce7" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M19 10c1.5-3 4.5-4.5 5-4.5s3.5 1.5 5 4.5" stroke="#86efac" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    stats: (t) => [
      ['最大气血', `+${Math.round(18 * t.mult)}`],
      ['每秒回血', `+${+(0.35 * t.mult).toFixed(2)}`],
      ['立即回复', '+18%血'],
    ],
    apply: (t) => {
      const hpAdd = Math.round(18 * t.mult);
      player.maxHp += hpAdd;
      player.hp = Math.min(player.maxHp, player.hp + Math.round(player.maxHp * 0.18));
      player.regen += +(0.35 * t.mult).toFixed(2);
    }
  },
  juling: {
    id: 'juling', name: '聚灵根骨', short: '聚灵', icon: '🧲',
    divineDesc: '所有技能攻击/爆炸/地面范围 +22%，每拾取 40 颗灵晶震出一次清杂灵波',
    svg: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="17" stroke="rgba(129,140,248,0.45)" stroke-width="2" stroke-dasharray="5 4"/>
      <path d="M24 10c7.7 0 14 6.3 14 14 0 5.5-4.5 10-10 10-4.2 0-7.5-3.3-7.5-7.5 0-3 2.4-5.5 5.5-5.5" stroke="#a5b4fc" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M24 38c-7.7 0-14-6.3-14-14 0-5.5 4.5-10 10-10 4.2 0 7.5 3.3 7.5 7.5" stroke="#5eead4" stroke-width="2.4" stroke-linecap="round"/>
      <polygon points="24,18 28.5,24 24,30 19.5,24" fill="#5eead4" stroke="#ffffff" stroke-width="1.5"/>
      <circle cx="11" cy="13" r="2.8" fill="#fde047"/>
      <circle cx="38" cy="15" r="2.4" fill="#7dd3fc"/>
      <circle cx="36" cy="36" r="2.6" fill="#d8b4fe"/>
    </svg>`,
    stats: (t) => [
      ['灵珠拾取范围', `+${Math.round(14 * t.mult)}%`],
      ['修为获取', `+${Math.round(6 * t.mult)}%`],
    ],
    apply: (t) => {
      const rngPct = Math.round(14 * t.mult) / 100;
      player.pickupRange = Math.min(340, Math.round(player.pickupRange * (1 + rngPct)));
      player.xpMult = Math.min(1.75, player.xpMult + Math.round(6 * t.mult) / 100);
    }
  },
  hudao: {
    id: 'hudao', name: '护道根骨', short: '护道', icon: '🛡️',
    divineDesc: '受击无敌时间延长 +0.2 秒，对 4.5 米内近身敌人伤害 +22%',
    svg: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 6l15 5.5v11.8c0 9.6-6.2 16.2-15 19.7-8.8-3.5-15-10.1-15-19.7V11.5L24 6z" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="24,13 31,17 31,26 24,31 17,26 17,17" fill="rgba(226,232,240,0.16)" stroke="#fef08a" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="24" cy="22" r="3.4" fill="#fde047"/>
    </svg>`,
    stats: (t) => [
      ['受击减伤', `+${+(2.5 * t.mult).toFixed(1)}%`],
    ],
    apply: (t) => {
      player.rootDr = Math.min(0.30, (player.rootDr || 0) + (2.5 * t.mult) / 100);
    }
  },
  qiyun: {
    id: 'qiyun', name: '气运根骨', short: '气运', icon: '🍀',
    divineDesc: '后续所有小境界升级选卡永久由「3 选 1」变为「4 选 1」',
    svg: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="17" stroke="rgba(250,204,21,0.45)" stroke-width="1.8" stroke-dasharray="4 4"/>
      <path d="M24 7l3.8 11.2L39 22l-11.2 3.8L24 37l-3.8-11.2L9 22l11.2-3.8L24 7z" fill="rgba(250,204,21,0.34)" stroke="#fde047" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="24" cy="22" r="3.2" fill="#ffffff"/>
      <path d="M12 36c3-3 7-3 10 0 2-2.2 5-2.2 7 0 2-1.8 5-1.8 7 0" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="36" cy="11" r="2.2" fill="#fef08a"/>
      <circle cx="12" cy="12" r="1.8" fill="#fef08a"/>
    </svg>`,
    stats: (t) => [
      ['气运值', `+${+(1.0 * t.mult).toFixed(1)}`],
      ['精/极/圣品根骨概率', '显著提升'],
    ],
    apply: (t) => {
      player.luck = +((player.luck || 0) + +(1.0 * t.mult).toFixed(1)).toFixed(1);
    }
  }
};
const ROOT_LIST = Object.values(ROOTS);

// 6. Symmetric Sect Skills: 6 Sects × (1 Starter 法宝 + 2 Distinct 功法) = 18 Skills + 6 Super-Weapon Evolutions (距离统一采用「米」，1米=20像素)
const SKILLS = {
  // ⚔️ 青莲剑宗
  sword: {
    id: 'sword', name: '青霜御剑术', icon: '🗡️', kind: '法宝', sect: 'sword', isStarter: true, maxLv: 5, rarity: 'spirit',
    evolveName: '诛仙剑阵', evolveDesc: '赤金诛仙巨剑 6 把扇形齐射（单剑伤 72），穿透 +4，暴击分裂追踪剑气！',
    desc: (lv) => lv === 0 ? '自动锁定近敌发射青霜飞剑（伤 24 · 穿透 1）。' : `单剑伤害 ${17 + lv * 7}→${24 + lv * 7}，冷却 -0.04s，齐射与穿透同步增强（Lv.${lv + 1}）。`
  },
  orbit: {
    id: 'orbit', name: '八卦太极剑阵', icon: '☯️', kind: '功法', sect: 'sword', maxLv: 5, rarity: 'spirit',
    desc: (lv) => lv === 0 ? '召唤 2 把灵剑在周身 3.8米 环绕高速割草并击退妖兽（单剑伤 23）。' : `环绕剑数 ${1 + lv}→${2 + lv} 把，单剑伤害 ${16 + lv * 7}→${23 + lv * 7}，环绕半径 +0.35米（Lv.${lv + 1}）。`
  },
  greatsword: {
    id: 'greatsword', name: '玄重巨剑斩', icon: '⚔️', kind: '功法', sect: 'sword', maxLv: 5, rarity: 'spirit',
    desc: (lv) => lv === 0 ? '朝近敌推出玄重巨剑，沿途碾压穿透并强力击退（伤 49）。' : `碾压伤害 ${34 + lv * 15}→${49 + lv * 15}，剑宽 +0.4米，冷却 -0.22s（Lv.${lv + 1}）。`
  },

  // ⚡ 九霄雷殿
  thunder: {
    id: 'thunder', name: '九霄神雷引', icon: '⚡', kind: '法宝', sect: 'thunder', isStarter: true, maxLv: 5, rarity: 'spirit',
    evolveName: '九天应元雷劫', evolveDesc: '紫金神罚天雷 5 道齐轰（单雷伤 124），范围 4.3米 雷暴 + 3 段连锁闪电链！',
    desc: (lv) => lv === 0 ? '引动紫金天雷轰击附近妖兽，3.5米 范围雷伤 45 并短暂麻痹。' : `单雷伤害 ${32 + lv * 13}→${45 + lv * 13}，雷暴范围 +0.3米，冷却 -0.12s（Lv.${lv + 1}）。`
  },
  chain_bolt: {
    id: 'chain_bolt', name: '奔雷电弧链', icon: '🌩️', kind: '功法', sect: 'thunder', maxLv: 5, rarity: 'spirit',
    desc: (lv) => lv === 0 ? '释放弹射 4 次的紫电连锁弧光，跳跃麻痹怪群（初伤 37）。' : `弹射次数 ${3 + lv}→${4 + lv} 次，单段伤害 ${26 + lv * 11}→${37 + lv * 11}，弹射距离 +0.7米（Lv.${lv + 1}）。`
  },
  thunder_orb: {
    id: 'thunder_orb', name: '紫霄雷球', icon: '🔮', kind: '功法', sect: 'thunder', maxLv: 5, rarity: 'spirit',
    desc: (lv) => lv === 0 ? '朝敌群推进 2.8米 球形闪电，周期电击并麻痹周围妖兽（跳伤 26）。' : `电击伤害 ${18 + lv * 8}→${26 + lv * 8}，电域半径 +0.3米，Lv.4+ 双球齐发（Lv.${lv + 1}）。`
  },

  // 🔥 丹鼎宗
  fire: {
    id: 'fire', name: '三昧丹火阵', icon: '🔥', kind: '法宝', sect: 'fire', isStarter: true, maxLv: 5, rarity: 'spirit',
    evolveName: '红莲业火海', evolveDesc: '抛洒 3 片超大十二品红莲火海（半径 3.8米 · 跳伤 56），高频触发百分比业火爆！',
    desc: (lv) => lv === 0 ? '朝妖兽抛洒三昧真火形成 2.7米 灼烧火阵，持续融化妖兽（跳伤 16）。' : `灼烧跳伤 ${11 + lv * 5}→${16 + lv * 5}，火阵半径 +0.3米，持续 +0.35s（Lv.${lv + 1}）。`
  },
  fire_lotus: {
    id: 'fire_lotus', name: '爆炎火莲', icon: '🏵️', kind: '功法', sect: 'fire', maxLv: 5, rarity: 'spirit',
    desc: (lv) => lv === 0 ? '朝怪群抛投爆炎火莲，蓄力后 4.2米 范围炸裂（伤 66）并叠 2 层灼烧。' : `爆炸伤害 ${46 + lv * 20}→${66 + lv * 20}，爆炸范围 +0.4米，冷却 -0.24s（Lv.${lv + 1}）。`
  },
  fire_ring: {
    id: 'fire_ring', name: '离火流炎环', icon: '⭕', kind: '功法', sect: 'fire', maxLv: 5, rarity: 'spirit',
    desc: (lv) => lv === 0 ? '以自身为中心扩散 7.4米 烈焰环，击退妖兽并挂灼烧（伤 40）。' : `炎环伤害 ${28 + lv * 12}→${40 + lv * 12}，扩散范围 +0.9米，冷却 -0.22s（Lv.${lv + 1}）。`
  },

  // 🐸 笑蛙圣体
  roar: {
    id: 'roar', name: '奶蛙狮子吼', icon: '📢', kind: '法宝', sect: 'body', isStarter: true, maxLv: 5, rarity: 'spirit',
    evolveName: '太古蛙鸣·震碎虚空', evolveDesc: '太古蛙尊法相咆哮释放 10.5米 裂空音爆（伤 118+12%最大气血），震碎全部敌弹并回血 6%！',
    desc: (lv) => lv === 0 ? '释放 7.3米 金色声波气浪，震退妖兽（伤 35+6%气血）并清除近身弹幕。' : `声波伤害 ${22 + lv * 13}→${35 + lv * 13}（+6%气血），声波范围 +1.2米，冷却 -0.15s（Lv.${lv + 1}）。`
  },
  earth_stomp: {
    id: 'earth_stomp', name: '震地重踏', icon: '🦶', kind: '功法', sect: 'body', maxLv: 5, rarity: 'spirit',
    desc: (lv) => lv === 0 ? '纵身重踏震裂 6.4米 大地，造成 38 + 20% 最大气血伤害并眩晕 0.8s。' : `基础伤 ${26 + lv * 12}→${38 + lv * 12}，气血加成 ${Math.round(16 + lv * 3.5)}%→${Math.round(19.5 + lv * 3.5)}%，震裂范围 +0.8米（Lv.${lv + 1}）。`
  },
  golden_bell: {
    id: 'golden_bell', name: '金钟护体罡', icon: '🔔', kind: '功法', sect: 'body', maxLv: 5, rarity: 'spirit',
    desc: (lv) => lv === 0 ? '生成 40 + 15% 最大气血的金钟护盾吸收敌弹，破盾镇落金钟反震清弹！' : `基础盾 ${28 + lv * 12}→${40 + lv * 12}，血量盾比 ${12 + lv * 3}%→${15 + lv * 3}%，冷却 -1.1s（Lv.${lv + 1}）。`
  },

  // ☠️ 五毒幽谷
  venom: {
    id: 'venom', name: '万毒噬魂阵', icon: '☠️', kind: '法宝', sect: 'poison', isStarter: true, maxLv: 5, rarity: 'spirit',
    evolveName: '幽冥万蛊天幕', evolveDesc: '3 片 4.3米 幽冥游蛊大阵覆盖全场，落地爆毒 46 + 每秒 78 高额毒伤并传染！',
    desc: (lv) => lv === 0 ? '投掷毒葫芦爆开 3.0米 毒雾（落地伤 17 · 秒毒 24），持续挂毒削弱敌人。' : `剧毒秒伤 ${16 + lv * 8}→${24 + lv * 8}，毒阵半径 +0.3米，持续 +0.32s（Lv.${lv + 1}）。`
  },
  poison_dart: {
    id: 'poison_dart', name: '蚀骨毒镖', icon: '🎯', kind: '功法', sect: 'poison', maxLv: 5, rarity: 'spirit',
    desc: (lv) => lv === 0 ? '扇形齐射 3 枚穿透翠绿毒针（单伤 23 · 秒毒 21），命中减速。' : `毒针数量 ${2 + lv}→${3 + lv} 枚，单针伤 ${16 + lv * 7}→${23 + lv * 7}，秒毒 +6（Lv.${lv + 1}）。`
  },
  soul_gu: {
    id: 'soul_gu', name: '噬魂毒蛊', icon: '🪲', kind: '功法', sect: 'poison', maxLv: 5, rarity: 'spirit',
    desc: (lv) => lv === 0 ? '释放追踪残血怪的噬魂毒蛊持续啃咬挂毒（咬伤 29 · 秒毒 27）。' : `啃咬伤害 ${20 + lv * 9}→${29 + lv * 9}，剧毒秒伤 ${19 + lv * 8}→${27 + lv * 8}，持续 +2s（Lv.${lv + 1}）。`
  },

  // 🤖 天机傀儡阁
  puppet: {
    id: 'puppet', name: '青铜剑傀', icon: '🤖', kind: '法宝', sect: 'summon', isStarter: true, maxLv: 5, rarity: 'spirit',
    evolveName: '十二金人战阵', evolveDesc: '额外 +3 尊金甲巨神兵持方天戟横扫（单戟伤 74 · 2.8米半月溅射），并护主挡弹！',
    desc: (lv) => lv === 0 ? '召唤 2 只自主索敌冲锋的青铜剑傀助战（单次斩击 24 伤）。' : `剑傀数量 ${1 + lv}→${2 + lv} 只，单次斩击伤害 ${Math.round(17 + lv * 6.5)}→${Math.round(23.5 + lv * 6.5)}（Lv.${lv + 1}）。`
  },
  crossbow_turret: {
    id: 'crossbow_turret', name: '机关连弩台', icon: '🏹', kind: '功法', sect: 'summon', maxLv: 5, rarity: 'spirit',
    desc: (lv) => lv === 0 ? '原地部署持续 15s 的机关连弩炮台，高频点射 18米 内妖兽（单箭 27）。' : `单箭伤害 ${19 + lv * 8}→${27 + lv * 8}，射速间隔 -0.08s，持续 +2s（Lv.${lv + 1}）。`
  },
  bomb_puppet: {
    id: 'bomb_puppet', name: '自爆灵傀', icon: '💣', kind: '功法', sect: 'summon', maxLv: 5, rarity: 'spirit',
    desc: (lv) => lv === 0 ? '派出冲向怪群引爆的赤铜灵傀，3.6米 范围炸裂重伤 62 并击退。' : `爆炸伤害 ${44 + lv * 18}→${62 + lv * 18}，爆炸半径 +0.35米，冷却 -0.28s（Lv.${lv + 1}）。`
  }
};
// 6a. 24 Custom High-Clarity Vector SVG Icons (18 宗门法宝/功法 + 6 仙器超武 + 冲刺图标)
const SKILL_SVGS = {
  // ⚔️ 青莲剑宗
  sword: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 38l23-23 7-5-5 7-23 23-4 2 2-4z" fill="rgba(103,232,249,0.28)" stroke="#67e8f9" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M15 33l19-19" stroke="#e0f2fe" stroke-width="2" stroke-linecap="round"/>
    <path d="M12 28l8 8" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
    <path d="M8 24c4-8 10-13 18-16" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="4 3"/>
    <path d="M24 40c8-3 13-9 16-17" stroke="#7dd3fc" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="4 3"/>
  </svg>`,
  orbit: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="18" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="5 3"/>
    <circle cx="24" cy="24" r="10" fill="rgba(56,189,248,0.2)" stroke="#e0f2fe" stroke-width="2"/>
    <path d="M24 14a10 10 0 0 1 0 20a5 5 0 0 1 0-10a5 5 0 0 0 0-10z" fill="#67e8f9"/>
    <circle cx="24" cy="19" r="1.8" fill="#0f172a"/><circle cx="24" cy="29" r="1.8" fill="#e0f2fe"/>
    <path d="M24 3l2.6 6h-5.2L24 3zM24 45l-2.6-6h5.2L24 45zM3 24l6-2.6v5.2L3 24zM45 24l-6 2.6v-5.2L45 24z" fill="#fde047"/>
  </svg>`,
  greatsword: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 4l7 9v18H17V13l7-9z" fill="rgba(56,189,248,0.26)" stroke="#bae6fd" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M24 8v21" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M12 31h24v4H12v-4z" fill="#f59e0b" stroke="#fef08a" stroke-width="1.6" stroke-linejoin="round"/>
    <rect x="21" y="35" width="6" height="8" rx="1.5" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.5"/>
    <path d="M9 19c-2 5-1 10 2 13M39 19c2 5 1 10-2 13" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  sword_ev: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="18" fill="rgba(250,204,21,0.14)" stroke="#fde047" stroke-width="1.8" stroke-dasharray="6 3"/>
    <path d="M24 4l3 7v26l-3 7-3-7V11l3-7z" fill="#fef08a" stroke="#f59e0b" stroke-width="1.6"/>
    <path d="M4 24l7-3h26l7 3-7 3H11l-7-3z" fill="#fde047" stroke="#f59e0b" stroke-width="1.6"/>
    <path d="M10 10l28 28M38 10L10 38" stroke="#fb7185" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="24" cy="24" r="5" fill="#f43f5e" stroke="#fef08a" stroke-width="2"/>
  </svg>`,

  // ⚡ 九霄雷殿
  thunder: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M28 5L14 24h9l-4 15 16-20h-9l2-14z" fill="rgba(192,132,252,0.34)" stroke="#e9d5ff" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M26 10l-8 12h7l-2 10" stroke="#fde047" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="24" cy="40" rx="14" ry="4" stroke="#c084fc" stroke-width="2" stroke-dasharray="4 3"/>
  </svg>`,
  chain_bolt: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 13l11 4-4 8 15-3-5 11 13 4" stroke="#fde047" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M9 13l11 4-4 8 15-3-5 11 13 4" stroke="#e9d5ff" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="9" cy="13" r="4.2" fill="#a855f7" stroke="#fef08a" stroke-width="1.8"/>
    <circle cx="25" cy="23" r="4.2" fill="#c084fc" stroke="#ffffff" stroke-width="1.8"/>
    <circle cx="39" cy="37" r="4.2" fill="#a855f7" stroke="#fef08a" stroke-width="1.8"/>
  </svg>`,
  thunder_orb: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="17" stroke="rgba(192,132,252,0.55)" stroke-width="1.8" stroke-dasharray="5 4"/>
    <circle cx="24" cy="24" r="11" fill="rgba(168,85,247,0.38)" stroke="#e9d5ff" stroke-width="2.2"/>
    <circle cx="24" cy="24" r="5" fill="#fef08a"/>
    <path d="M7 18l6 2-2 5M41 30l-6-2 2-5M20 6l3 5 4-2M28 42l-3-5-4 2" stroke="#fde047" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  thunder_ev: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11 19a7 7 0 0 1 6-8 9 9 0 0 1 16 1 6 6 0 0 1 4 11H12a5 5 0 0 1-1-4z" fill="rgba(126,34,206,0.52)" stroke="#e9d5ff" stroke-width="2"/>
    <path d="M25 22l-5 10h4l-3 11 9-13h-4l2-8z" fill="#fde047" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="M14 23l-4 8h3l-2 7 6-9h-3l1-6zM35 23l-4 8h3l-2 7 6-9h-3l1-6z" fill="#f0abfc"/>
  </svg>`,

  // 🔥 丹鼎宗
  fire: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="24" cy="37" rx="16" ry="5.5" fill="rgba(249,115,22,0.22)" stroke="#fb923c" stroke-width="2" stroke-dasharray="5 3"/>
    <path d="M24 7c5 7 11 11 11 20a11 11 0 1 1-22 0c0-5 2.5-9 5-12 0 4 2 5 3 5 0-5 1-9 3-13z" fill="rgba(249,115,22,0.38)" stroke="#fdba74" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M24 19c3 4 5 6.5 5 10a5 5 0 1 1-10 0c0-3.5 2-6 5-10z" fill="#fde047"/>
  </svg>`,
  fire_lotus: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 8c5 7 7 15 0 24-7-9-5-17 0-24z" fill="rgba(249,115,22,0.48)" stroke="#fef08a" stroke-width="2" stroke-linejoin="round"/>
    <path d="M24 32C14 29 9 22 10 14c7 2 12 8 14 18zM24 32c10-3 15-10 14-18-7 2-12 8-14 18z" fill="rgba(234,88,12,0.42)" stroke="#fb923c" stroke-width="2" stroke-linejoin="round"/>
    <path d="M12 34c4 4 20 4 24 0" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="24" cy="24" r="3.5" fill="#fef08a"/>
  </svg>`,
  fire_ring: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="17" stroke="#f97316" stroke-width="3.2"/>
    <circle cx="24" cy="24" r="12" stroke="#fde047" stroke-width="2" stroke-dasharray="6 4"/>
    <circle cx="24" cy="24" r="5" fill="rgba(251,146,60,0.45)" stroke="#fef08a" stroke-width="1.8"/>
    <path d="M24 3l2.5 5h-5L24 3zM45 24l-5 2.5v-5L45 24zM24 45l-2.5-5h5L24 45zM3 24l5-2.5v5L3 24z" fill="#fde047"/>
  </svg>`,
  fire_ev: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="18" fill="rgba(225,29,72,0.2)" stroke="#fb7185" stroke-width="2" stroke-dasharray="5 3"/>
    <path d="M24 7c5 8 7 16 0 26-7-10-5-18 0-26z" fill="#f43f5e" stroke="#fef08a" stroke-width="1.8"/>
    <path d="M24 33C13 30 7 22 8 13c8 3 13 9 16 20zM24 33c11-3 17-11 16-20-8 3-13 9-16 20z" fill="rgba(249,115,22,0.55)" stroke="#fde047" stroke-width="1.8"/>
    <circle cx="24" cy="23" r="4.5" fill="#fef08a"/>
  </svg>`,

  // 🐸 笑蛙圣体
  roar: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="6" fill="#fde047" stroke="#fff" stroke-width="1.8"/>
    <path d="M15 16a12 12 0 0 0 0 16M33 16a12 12 0 0 1 0 16" stroke="#facc15" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M9 11a19 19 0 0 0 0 26M39 11a19 19 0 0 1 0 26" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`,
  earth_stomp: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 7v16M17 17l7 7 7-7" stroke="#fef08a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="24" cy="34" rx="17" ry="6.5" fill="rgba(245,158,11,0.24)" stroke="#f59e0b" stroke-width="2.4"/>
    <path d="M12 34l-6 4M36 34l6 4M18 39l-3 5M30 39l3 5M24 38v6" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`,
  golden_bell: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="19" stroke="rgba(250,204,21,0.42)" stroke-width="1.8" stroke-dasharray="5 3"/>
    <path d="M24 10c-7 0-11 5.5-11 13v8l-3 4h28l-3-4v-8c0-7.5-4-13-11-13z" fill="rgba(250,204,21,0.34)" stroke="#fef08a" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M21 7h6M19 35a5 5 0 0 0 10 0" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="24" cy="23" r="3" fill="#fef08a"/>
  </svg>`,
  roar_ev: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="18" stroke="#fb7185" stroke-width="2.6"/>
    <circle cx="24" cy="24" r="12" stroke="#fde047" stroke-width="2.4" stroke-dasharray="7 4"/>
    <path d="M24 6l4 13 13 5-13 5-4 13-4-13-13-5 13-5 4-13z" fill="rgba(250,204,21,0.36)" stroke="#fef08a" stroke-width="1.8" stroke-linejoin="round"/>
  </svg>`,

  // ☠️ 五毒幽谷
  venom: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="24" cy="38" rx="16" ry="5" fill="rgba(16,185,129,0.22)" stroke="#34d399" stroke-width="2" stroke-dasharray="4 3"/>
    <path d="M20 9h8l-1.5 5c4 1.5 6.5 5 6.5 9.5 0 6.5-4.5 11.5-9 11.5s-9-5-9-11.5c0-4.5 2.5-8 6.5-9.5L20 9z" fill="rgba(34,197,94,0.34)" stroke="#6ee7b7" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="21" cy="24" r="2.2" fill="#bbf7d0"/><circle cx="27" cy="27" r="1.8" fill="#a7f3d0"/><circle cx="25" cy="19" r="1.5" fill="#fde047"/>
  </svg>`,
  poison_dart: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 35l27-19-8 12-19 7z" fill="#4ade80" stroke="#dcfce7" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M8 22l22-11-6 9-16 2z" fill="rgba(52,211,153,0.75)" stroke="#a7f3d0" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M18 40l21-12-5 9-16 3z" fill="rgba(52,211,153,0.75)" stroke="#a7f3d0" stroke-width="1.6" stroke-linejoin="round"/>
  </svg>`,
  soul_gu: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="24" cy="25" rx="9" ry="12" fill="rgba(16,185,129,0.42)" stroke="#6ee7b7" stroke-width="2.2"/>
    <path d="M17 17c-4-3-7-2-9 1M31 17c4-3 7-2 9 1M15 25H8M33 25h7M16 33l-6 5M32 33l6 5" stroke="#34d399" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M21 13l-3-6M27 13l3-6" stroke="#c084fc" stroke-width="2" stroke-linecap="round"/>
    <circle cx="21" cy="20" r="2" fill="#fde047"/><circle cx="27" cy="20" r="2" fill="#fde047"/>
  </svg>`,
  venom_ev: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="18" fill="rgba(88,28,135,0.34)" stroke="#c084fc" stroke-width="2.2" stroke-dasharray="6 3"/>
    <circle cx="24" cy="24" r="11" fill="rgba(16,185,129,0.35)" stroke="#4ade80" stroke-width="2.2"/>
    <path d="M17 20l4 3-4 3M31 20l-4 3 4 3M19 30h10" stroke="#fef08a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  // 🤖 天机傀儡阁
  puppet: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="15" y="10" width="18" height="14" rx="4" fill="rgba(56,189,248,0.28)" stroke="#93c5fd" stroke-width="2.2"/>
    <rect x="19" y="15" width="10" height="4" rx="2" fill="#fde047"/>
    <path d="M16 26h16l2 14H14l2-14z" fill="rgba(96,165,250,0.26)" stroke="#60a5fa" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M35 28l8-13" stroke="#bae6fd" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M33 25l5 3" stroke="#facc15" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`,
  crossbow_turret: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 21c6-8 18-8 24 0" stroke="#60a5fa" stroke-width="3" stroke-linecap="round"/>
    <path d="M12 21l12 6 12-6" stroke="#93c5fd" stroke-width="1.8"/>
    <path d="M24 7v24M20 12l4-5 4 5" stroke="#fde047" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="24" cy="34" r="6.5" fill="rgba(56,189,248,0.28)" stroke="#bae6fd" stroke-width="2.2" stroke-dasharray="4 2"/>
    <circle cx="24" cy="34" r="2.2" fill="#fde047"/>
  </svg>`,
  bomb_puppet: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="27" r="13" fill="rgba(244,63,94,0.3)" stroke="#fb923c" stroke-width="2.4"/>
    <circle cx="24" cy="27" r="5" fill="#fde047" stroke="#f43f5e" stroke-width="2"/>
    <path d="M24 14c1-4 4-6 8-6" stroke="#cbd5e1" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M34 5l1.5 3.5L39 10l-3.5 1.5L34 15l-1.5-3.5L29 10l3.5-1.5L34 5z" fill="#fde047"/>
    <path d="M18 39l-3 4M30 39l3 4" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`,
  puppet_ev: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="18" stroke="#fde047" stroke-width="2" stroke-dasharray="6 3"/>
    <rect x="19" y="10" width="10" height="9" rx="2.5" fill="#fde047" stroke="#b45309" stroke-width="1.6"/>
    <path d="M17 21h14l2 14H15l2-14z" fill="rgba(250,204,21,0.45)" stroke="#fef08a" stroke-width="2"/>
    <rect x="7" y="20" width="7" height="13" rx="2" fill="rgba(96,165,250,0.45)" stroke="#93c5fd" stroke-width="1.6"/>
    <rect x="34" y="20" width="7" height="13" rx="2" fill="rgba(96,165,250,0.45)" stroke="#93c5fd" stroke-width="1.6"/>
  </svg>`,
  dash: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 17h12M5 24h14M9 31h11" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M23 11l16 13-16 13v-8h-5v-10h5v-8z" fill="rgba(56,189,248,0.34)" stroke="#bae6fd" stroke-width="2.2" stroke-linejoin="round"/>
  </svg>`
};
function getSkillSvg(skillId, evolved = false) {
  if (evolved && SKILL_SVGS[`${skillId}_ev`]) return SKILL_SVGS[`${skillId}_ev`];
  return SKILL_SVGS[skillId] || SKILL_SVGS.sword;
}

// 6b. 功法流派「形态级」质变分支 (6 初始法宝走 Lv.5 超武，12 宗门功法全部走 Lv.3+ 形态大改质变！)
const SKILL_BRANCHES = {
  orbit: [
    { id: 'orb_wide',  skillId: 'orbit', sect: 'sword', icon: '🌀', name: '天罡剑域', desc: '剑阵扩大 +2 剑，每旋转半圈自动向外齐射 4 道扇形飞刃，近战化作中远程弹幕阵！' },
    { id: 'orb_turbo', skillId: 'orbit', sect: 'sword', icon: '⚡', name: '太极双轨轮', desc: '裂变为内外双层反向高速旋转剑环，内环极速绞肉、外环护体击退！' },
  ],
  greatsword: [
    { id: 'gs_boomerang', skillId: 'greatsword', sect: 'sword', icon: '🪃', name: '旋风回旋剑', desc: '飞至最远端后原地悬停高速自转 1.1s 形成金色剑刃风暴，再折返飞回！' },
    { id: 'gs_triple',    skillId: 'greatsword', sect: 'sword', icon: '🔱', name: '天降镇岳剑', desc: '改为从天降下 3 把巨剑垂直插地，砸出金色裂地冲击波震碎敌群！' },
  ],
  chain_bolt: [
    { id: 'cb_overload', skillId: 'chain_bolt', sect: 'thunder', icon: '🌩️', name: '九霄引雷链', desc: '弹射 +3 次、跳距 +35%，且末端目标必遭一道从天而降的真天雷轰击！' },
    { id: 'cb_focus',    skillId: 'chain_bolt', sect: 'thunder', icon: '⚡', name: '聚雷死光束', desc: '所有弹射收敛锁定血量最高的精英/Boss，化作高频单体连续雷轰死光！' },
  ],
  thunder_orb: [
    { id: 'orb_split',   skillId: 'thunder_orb', sect: 'thunder', icon: '✨', name: '星爆分裂珠', desc: '雷球消散瞬间炸裂为 6 道全屏追踪雷弧，收割全场残敌！' },
    { id: 'orb_gravity', skillId: 'thunder_orb', sect: 'thunder', icon: '🧲', name: '雷电黑洞核', desc: '球体化作暗紫引力黑洞，强力牵引小怪并直接吞噬清除近身敌方弹幕！' },
  ],
  fire_lotus: [
    { id: 'fl_triple', skillId: 'fire_lotus', sect: 'fire', icon: '🌺', name: '漫天莲雨', desc: '连抛 3 朵火莲，每朵炸裂后向四周喷射 6 颗炽烈火球二次贯杀！' },
    { id: 'fl_vortex', skillId: 'fire_lotus', sect: 'fire', icon: '🌋', name: '聚炎炼狱莲', desc: '火莲落地化为旋转火焰漩涡强力吸怪 0.6s，再引发超大红莲核爆！' },
  ],
  fire_ring: [
    { id: 'fr_double', skillId: 'fire_ring', sect: 'fire', icon: '💫', name: '双环焚浪', desc: '扩散双层回声炎环，同时向四周甩出 8 道炽烈火浪向前推进！' },
    { id: 'fr_push',   skillId: 'fire_ring', sect: 'fire', icon: '🔥', name: '烈焰旋风环', desc: '化作 3 道小型火焰龙卷风环绕奶蛙高速飞转 3.2s，持续灼烧击退！' },
  ],
  earth_stomp: [
    { id: 'stomp_aftershock', skillId: 'earth_stomp', sect: 'body', icon: '🌊', name: '裂地连震波', desc: '重踏向四周裂出 4 道沿地面向前推进的岩浆地裂冲击波 + 二段余震！' },
    { id: 'stomp_crush',      skillId: 'earth_stomp', sect: 'body', icon: '⛰️', name: '泰山压顶震', desc: '超大范围震地重压，直接震碎范围内所有敌方弹幕，血量转伤 +55%！' },
  ],
  golden_bell: [
    { id: 'bell_thorns', skillId: 'golden_bell', sect: 'body', icon: '✴️', name: '雷音反震钟', desc: '持盾期间每 1.2s 自动向外震出一圈金色钟鸣音波，受击反弹震荡伤害！' },
    { id: 'bell_nova',   skillId: 'golden_bell', sect: 'body', icon: '💥', name: '万钧镇魂钟', desc: '破盾瞬间巨型金钟虚影镇落，清弹范围 +55% 并强力定身非 Boss 1.6s！' },
  ],
  poison_dart: [
    { id: 'dart_needle', skillId: 'poison_dart', sect: 'poison', icon: '🪡', name: '暴雨毒针幕', desc: '窄角极速连射高穿透毒针流，穿透 +3、单针伤 115%、毒伤 +20%！' },
    { id: 'dart_fan',    skillId: 'poison_dart', sect: 'poison', icon: '🌙', name: '回旋毒镰', desc: '化作 3 把大型旋转翠绿毒镰，弧线飞出后折返往返二次切割挂剧毒！' },
  ],
  soul_gu: [
    { id: 'gu_twin',  skillId: 'soul_gu', sect: 'poison', icon: '🪲', name: '蛊母分巢', desc: '双生毒蛊上限 +1，啃咬期间周期爆出毒刺溅射周围妖兽！' },
    { id: 'gu_burst', skillId: 'soul_gu', sect: 'poison', icon: '☣️', name: '瘟疫毒爆蛊', desc: '宿主被咬死原地炸开大片持续 3.5s 的紫绿剧毒瘴云并传染剧毒！' },
  ],
  crossbow_turret: [
    { id: 'tur_heavy', skillId: 'crossbow_turret', sect: 'summon', icon: '🎯', name: '重炮穿透台', desc: '炮台化作重型灵能火炮，发射命中炸裂冲击波的贯穿金光重炮！' },
    { id: 'tur_burst', skillId: 'crossbow_turret', sect: 'summon', icon: '🏹', name: '八方机弩台', desc: '炮台改为 360° 旋转八方散射机弩，高频向四周倾泻扇形弩箭！' },
  ],
  bomb_puppet: [
    { id: 'bp_swarm', skillId: 'bomb_puppet', sect: 'summon', icon: '🧨', name: '子母连环傀', desc: '每次派出 3 只疾速小爆傀，引爆后分裂出 2 只迷你追踪火星傀二次炸裂！' },
    { id: 'bp_mega',  skillId: 'bomb_puppet', sect: 'summon', icon: '🌋', name: '嘲讽核爆傀', desc: '冲进怪堆先发出光环聚怪嘲讽 0.65s，再引发超大红莲核爆留 3s 火海！' },
  ],
};
const ALL_BRANCH_MAP = {};
Object.values(SKILL_BRANCHES).forEach((arr) => arr.forEach((b) => { ALL_BRANCH_MAP[b.id] = b; }));
function hasBranch(skillId, branchId) { return !!(player && player.branches && player.branches[skillId] === branchId); }

// 6c. 心法四层生态（基础数值 + 单技机制 + 本宗 A→B 特定联动 + 4 张全宗门通用联动心法）
const SECT_SECRETS = {
  // ✨ 散修秘典 (4 张，诸宗皆可修习)
  sec_uni_dash:      { id: 'sec_uni_dash',      sect: 'universal', kindTag: '散修秘典', iconSkill: 'dash',   requiresSkills: null, name: '缩地引法诀', desc: '每次缩地冲刺，立刻在落点免费释放一次主修宗门招牌爆发（6剑齐射/2道天雷/炎环/小狮子吼/毒爆/临时爆傀）！' },
  sec_uni_critcd:    { id: 'sec_uni_critcd',    sect: 'universal', kindTag: '散修秘典', iconSkill: 'sword',  requiresSkills: null, name: '万法共振诀', desc: '任意攻击暴击时，缩短全部主动功法当前冷却 0.22s（0.45s 触发冷却），越打越快！' },
  sec_uni_momentum:  { id: 'sec_uni_momentum',  sect: 'universal', kindTag: '散修秘典', iconSkill: 'fire',   requiresSkills: null, name: '斩妖蓄势诀', desc: '每击杀 15 只妖兽获得【蓄势】，下一次攻击额外 +45% 伤害并炸开一圈金色灵气冲击波！' },
  sec_uni_chainheal: { id: 'sec_uni_chainheal', sect: 'universal', kindTag: '散修秘典', iconSkill: 'roar',   requiresSkills: null, name: '生生不息诀', desc: '每触发双宗合道、业火爆、毒爆、破盾或合击秘诀时，回复 2% 气血并获 2s 移速 +18%（1.5s CD）！' },

  // ⚔️ 青莲剑宗
  sec_sw_orbit:    { id: 'sec_sw_orbit',    sect: 'sword', kindTag: '宗门心诀', iconSkill: 'orbit',      requiresSkills: ['orbit'],               name: '御剑护心', desc: '飞剑与环绕剑伤害 +14%，且八卦剑阵旋转速度 +20%。' },
  sec_sw_vuln:     { id: 'sec_sw_vuln',     sect: 'sword', kindTag: '秘传心诀', iconSkill: 'greatsword', requiresSkills: ['greatsword', 'orbit'], name: '重剑破甲', desc: '玄重巨剑斩或八卦剑阵命中使目标破甲 2.5s（受击伤害 +12%）。' },
  sec_sw_link_gs:  { id: 'sec_sw_link_gs',  sect: 'sword', kindTag: '合击秘诀', iconSkill: 'greatsword', requiresSkills: ['orbit', 'greatsword'], name: '太极引重锋', desc: '八卦太极剑阵每命中 8 次，自动朝最近妖兽免费斩出一道【玄重巨剑斩】！' },
  sec_sw_link_res: { id: 'sec_sw_link_res', sect: 'sword', kindTag: '合击秘诀', iconSkill: 'sword',      requiresSkills: ['sword', 'orbit'],      name: '剑心共振', desc: '青霜飞剑穿过八卦剑阵时获共鸣强化，伤害 +35% 且必定暴击！' },

  // ⚡ 九霄雷殿
  sec_th_stun:     { id: 'sec_th_stun',     sect: 'thunder', kindTag: '宗门心诀', iconSkill: 'thunder',     requiresSkills: ['thunder', 'chain_bolt', 'thunder_orb'], name: '引雷穿心', desc: '对处于麻痹状态的妖兽，雷法伤害额外 +18%。' },
  sec_th_dash:     { id: 'sec_th_dash',     sect: 'thunder', kindTag: '秘传心诀', iconSkill: 'thunder',     requiresSkills: ['thunder', 'chain_bolt'],                name: '雷步蓄势', desc: '缩地冲刺后，下一次雷法攻击必暴击且范围 +15%。' },
  sec_th_link_orb: { id: 'sec_th_link_orb', sect: 'thunder', kindTag: '合击秘诀', iconSkill: 'thunder_orb', requiresSkills: ['thunder_orb'],                          name: '雷核引天劫', desc: '紫霄雷球每电击 5 次，自动在雷球中心劈落一道【九霄神雷】！' },
  sec_th_link_arc: { id: 'sec_th_link_arc', sect: 'thunder', kindTag: '合击秘诀', iconSkill: 'chain_bolt',  requiresSkills: ['chain_bolt', 'thunder_orb'],            name: '电弧充雷核', desc: '奔雷电弧链经过紫霄雷球附近时，雷球立刻向四周折射 4 道电弧并延长 1.2s！' },

  // 🔥 丹鼎宗
  sec_fi_burn:      { id: 'sec_fi_burn',      sect: 'fire', kindTag: '宗门心诀', iconSkill: 'fire',       requiresSkills: ['fire'],                      name: '文武火候', desc: '业火引爆门槛由 4 层降至 3 层，且非 Boss 目标额外承受 +10% 火伤。' },
  sec_fi_lotus:     { id: 'sec_fi_lotus',     sect: 'fire', kindTag: '秘传心诀', iconSkill: 'fire_lotus', requiresSkills: ['fire_lotus'],                name: '青莲火种', desc: '爆炎火莲炸裂后在原地留下一片持续 2.5s 的小型三昧丹火。' },
  sec_fi_link_ring: { id: 'sec_fi_link_ring', sect: 'fire', kindTag: '合击秘诀', iconSkill: 'fire_ring',  requiresSkills: ['fire_ring', 'fire_lotus'],   name: '流炎催爆莲', desc: '离火流炎环扫过蓄力中的【爆炎火莲】时，瞬间提前引爆且伤害与范围 ×1.55！' },
  sec_fi_link_sea:  { id: 'sec_fi_link_sea',  sect: 'fire', kindTag: '合击秘诀', iconSkill: 'fire',       requiresSkills: ['fire', 'fire_lotus'],        name: '火海生红莲', desc: '三昧丹火阵内每烧死 6 只妖兽，原地自动长出一朵【爆炎火莲】炸裂！' },

  // 🐸 笑蛙圣体
  sec_bd_armor:     { id: 'sec_bd_armor',     sect: 'body', kindTag: '宗门心诀', iconSkill: 'roar',        requiresSkills: null,                  name: '铜皮铁骨', desc: '每 100 点最大气血额外提供 +2.5% 减伤（上限 +12%，计入总上限 52%）。' },
  sec_bd_lowspd:    { id: 'sec_bd_lowspd',    sect: 'body', kindTag: '秘传心诀', iconSkill: 'roar',        requiresSkills: null,                  name: '血沸疾行', desc: '气血低于 65% 时移速 +16%，缩地冲刺冷却额外 -15%。' },
  sec_bd_link_bell: { id: 'sec_bd_link_bell', sect: 'body', kindTag: '合击秘诀', iconSkill: 'golden_bell', requiresSkills: ['golden_bell'],       name: '钟碎震山岳', desc: '金钟护体罡破盾瞬间，免费触发一次强化版【震地重踏】震晕周围妖兽！' },
  sec_bd_link_roar: { id: 'sec_bd_link_roar', sect: 'body', kindTag: '合击秘诀', iconSkill: 'roar',        requiresSkills: ['roar', 'golden_bell'],name: '狮吼铸金钟', desc: '狮子吼每震碎 1 颗敌弹，立刻回复 6% 金钟护盾并缩短金钟冷却 0.4s！' },

  // ☠️ 五毒幽谷
  sec_po_tick:      { id: 'sec_po_tick',      sect: 'poison', kindTag: '宗门心诀', iconSkill: 'venom',       requiresSkills: ['venom', 'poison_dart', 'soul_gu'], name: '蚀脉急毒', desc: '剧毒持续跳伤间隔由 0.50s 缩短至 0.40s（跳毒频率提升 25%）。' },
  sec_po_slow:      { id: 'sec_po_slow',      sect: 'poison', kindTag: '秘传心诀', iconSkill: 'venom',       requiresSkills: ['venom'],                           name: '缠骨瘴毒', desc: '中毒妖兽减速额外加深 12%（总减速最高 37%），毒阵范围 +15%。' },
  sec_po_link_dart: { id: 'sec_po_link_dart', sect: 'poison', kindTag: '合击秘诀', iconSkill: 'poison_dart', requiresSkills: ['poison_dart'],                     name: '毒镖催蛊爆', desc: '蚀骨毒镖穿透中毒或被毒蛊寄生的妖兽时，触发 3.6米 范围剧毒爆裂（0.5s CD）！' },
  sec_po_link_tide: { id: 'sec_po_link_tide', sect: 'poison', kindTag: '合击秘诀', iconSkill: 'soul_gu',     requiresSkills: ['venom', 'soul_gu'],                name: '毒潭育蛊潮', desc: '万毒噬魂阵内每毒死 5 只妖兽，自动钻出 1 只持续 6s 的临时【噬魂毒蛊】！' },

  // 🤖 天机傀儡阁
  sec_su_guard:     { id: 'sec_su_guard',     sect: 'summon', kindTag: '宗门心诀', iconSkill: 'puppet',          requiresSkills: ['puppet'],                      name: '玄铁护主', desc: '场上每存在 1 只青铜剑傀，主人获 +2.5% 减伤（上限 +12%，计入总上限 52%）。' },
  sec_su_turret:    { id: 'sec_su_turret',    sect: 'summon', kindTag: '秘传心诀', iconSkill: 'crossbow_turret', requiresSkills: ['crossbow_turret'],             name: '巧匠续能', desc: '机关连弩台持续时间 +5s、射速额外 +15%。' },
  sec_su_link_tur:  { id: 'sec_su_link_tur',  sect: 'summon', kindTag: '合击秘诀', iconSkill: 'crossbow_turret', requiresSkills: ['puppet'],                      name: '剑傀筑弩阵', desc: '青铜剑傀每斩杀 8 只妖兽，原地自动架起 1 座持续 6s 的迷你【机关连弩台】！' },
  sec_su_link_bomb: { id: 'sec_su_link_bomb', sect: 'summon', kindTag: '合击秘诀', iconSkill: 'bomb_puppet',     requiresSkills: ['crossbow_turret', 'bomb_puppet'], name: '连弩引爆核', desc: '机关连弩弩箭掠过【自爆灵傀】时使其超频狂奔，爆炸伤害与范围 +50%！' },
};
const SECT_SECRET_LIST = Object.values(SECT_SECRETS);
