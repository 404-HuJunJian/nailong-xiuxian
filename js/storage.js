// ============================================================================
// 数据存储与 Supabase 云端分版本排行榜适配层 (Storage & Versioned Cloud Leaderboard)
// 支持：1) 按主次版本号独立分榜 (v4.7 / v4.6 / v4.5 等，自动无损兼容历史 .0 记录)  2) 飞升竞速榜 / 无尽仙尊榜 + 三难度独立排行
//       3) Supabase REST 云端实时排行 + localStorage 本地容灾双兜底
// ============================================================================

const GameStorage = (() => {
  const KEYS = {
    SECT: 'nailong_xiuxian_sect',
    DIFF: 'nailong_xiuxian_diff',
    BEST: 'nailong_xiuxian_best',
    HISTORY: 'nailong_xiuxian_history',
    TOKEN: 'nailong_xiuxian_client_token',
    DAO_NAME: 'nailong_xiuxian_dao_name',
    LB_LOCAL: 'nailong_xiuxian_lb_v1'
  };

  // Supabase 公开 REST 接口与 Publishable Key（安全策略由数据库 RLS 强约束：仅允许 SELECT 与合法范围 INSERT）
  const SUPABASE_REST_URL = 'https://axtgjlyyhqdpfirmcasv.supabase.co/rest/v1';
  const SUPABASE_KEY = 'sb_publishable_GfeqYioC3nAXqIiaEjaIvQ_nj6X3g_a';
  const TABLE_NAME = 'nailong_leaderboard';

  function fnvHashHex(str, seed) {
    let h = seed >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h.toString(16).padStart(8, '0');
  }

  function getClientToken() {
    try {
      let tok = localStorage.getItem(KEYS.TOKEN);
      if (!tok || tok.length < 12) {
        const arr = new Uint8Array(16);
        if (window.crypto && window.crypto.getRandomValues) {
          window.crypto.getRandomValues(arr);
        } else {
          for (let i = 0; i < 16; i++) arr[i] = Math.floor(Math.random() * 256);
        }
        tok = Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
        localStorage.setItem(KEYS.TOKEN, tok);
      }
      return tok;
    } catch (e) {
      return 'fallback_local_nailong_token';
    }
  }

  function getPlayerHash() {
    const src = 'nailong_salt_v1:' + getClientToken();
    return 'nl_' + fnvHashHex(src, 0x811c9dc5) + fnvHashHex(src, 0x9e3779b9) + fnvHashHex(src + '#2', 0x85ebca6b);
  }

  function getPlayerName() {
    try {
      const saved = (localStorage.getItem(KEYS.DAO_NAME) || '').trim();
      if (saved) return saved.slice(0, 10);
      const suffix = getPlayerHash().slice(-4).toUpperCase();
      const defName = `奶蛙道友${suffix}`;
      localStorage.setItem(KEYS.DAO_NAME, defName);
      return defName;
    } catch (e) {
      return '奶蛙道友';
    }
  }

  function setPlayerName(name) {
    const clean = String(name || '').replace(/[\r\n\t<>]/g, '').trim().slice(0, 10);
    if (!clean) return getPlayerName();
    try { localStorage.setItem(KEYS.DAO_NAME, clean); } catch (e) {}
    return clean;
  }

  function getSelectedSect(validMap, fallback = 'sword') {
    try {
      const val = localStorage.getItem(KEYS.SECT);
      if (val && (!validMap || validMap[val])) return val;
    } catch (e) {}
    return fallback;
  }

  function setSelectedSect(sectId) {
    try { localStorage.setItem(KEYS.SECT, sectId); } catch (e) {}
  }

  function getSelectedDifficulty(validMap, fallback = 'normal') {
    try {
      const val = localStorage.getItem(KEYS.DIFF);
      if (val && (!validMap || validMap[val])) return val;
    } catch (e) {}
    return fallback;
  }

  function setSelectedDifficulty(diffId) {
    try { localStorage.setItem(KEYS.DIFF, diffId); } catch (e) {}
  }

  function getBestRecord() {
    let best = { time: 0, kills: 0, lv: 1, realm: '炼气前期', victories: 0 };
    try {
      const raw = localStorage.getItem(KEYS.BEST);
      if (raw) best = Object.assign(best, JSON.parse(raw));
    } catch (e) {}
    return best;
  }

  function recordRunAndGetBest(runData) {
    const best = getBestRecord();
    if ((runData.time || 0) > (best.time || 0)) best.time = Math.floor(runData.time);
    if ((runData.kills || 0) > (best.kills || 0)) best.kills = runData.kills;
    if ((runData.lv || 1) >= (best.lv || 0)) {
      best.lv = runData.lv || 1;
      best.realm = runData.realm || best.realm;
    }
    if (runData.victory) {
      best.victories = (best.victories || 0) + 1;
    }
    try {
      localStorage.setItem(KEYS.BEST, JSON.stringify(best));
      const rawHist = localStorage.getItem(KEYS.HISTORY);
      const hist = rawHist ? JSON.parse(rawHist) : [];
      hist.unshift({
        ts: Date.now(),
        sect: runData.sect || 'sword',
        subSect: runData.subSect || null,
        difficulty: runData.difficulty || 'normal',
        lv: runData.lv || 1,
        realm: runData.realm || '炼气前期',
        time: Math.floor(runData.time || 0),
        kills: runData.kills || 0,
        tribulations: runData.tribulations || 0,
        flawlessTribs: runData.flawlessTribs || 0,
        dps: runData.dps || 0,
        victory: !!runData.victory,
        endless: !!runData.endless,
        version: runData.version || '',
        cause: runData.cause || ''
      });
      if (hist.length > 25) hist.length = 25;
      localStorage.setItem(KEYS.HISTORY, JSON.stringify(hist));
    } catch (e) {}
    return best;
  }

  // === 分版本双模式仙界金榜排序与去重核心 ===
  function normalizeLbVersion(ver) {
    const s = String(ver || '').trim();
    const m = s.match(/^v?(\d+\.\d+)(?:\.\d+)*$/i);
    return m ? `v${m[1]}` : (s || 'v4.7');
  }

  function compareVersionsDesc(a, b) {
    const pa = String(a || '').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
    const pb = String(b || '').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
    const len = Math.max(pa.length, pb.length);
    for (let i = 0; i < len; i++) {
      const diff = (pb[i] || 0) - (pa[i] || 0);
      if (diff !== 0) return diff;
    }
    return String(b || '').localeCompare(String(a || ''));
  }

  function getDefaultLbVersion() {
    return normalizeLbVersion((typeof LEADERBOARD_VERSION === 'string' && LEADERBOARD_VERSION) ? LEADERBOARD_VERSION : 'v4.7');
  }
  function compareLeaderboardRows(a, b, boardType) {
    if (boardType === 'endless') {
      if ((b.tribulations || 0) !== (a.tribulations || 0)) return (b.tribulations || 0) - (a.tribulations || 0);
      if ((b.kills || 0) !== (a.kills || 0)) return (b.kills || 0) - (a.kills || 0);
      return (b.time_sec || 0) - (a.time_sec || 0);
    }
    // 飞升竞速榜 (ascend)：已飞升排前，按飞升耗时从短到长 -> 无伤劫数 -> 秒伤；未飞升按渡劫数 -> 等级 -> 斩妖数
    const av = !!a.victory, bv = !!b.victory;
    if (av !== bv) return av ? -1 : 1;
    if (av && bv) {
      if ((a.time_sec || 999999) !== (b.time_sec || 999999)) return (a.time_sec || 999999) - (b.time_sec || 999999);
      if ((b.flawless_tribs || 0) !== (a.flawless_tribs || 0)) return (b.flawless_tribs || 0) - (a.flawless_tribs || 0);
      return (b.dps || 0) - (a.dps || 0);
    }
    if ((b.tribulations || 0) !== (a.tribulations || 0)) return (b.tribulations || 0) - (a.tribulations || 0);
    if ((b.lv || 1) !== (a.lv || 1)) return (b.lv || 1) - (a.lv || 1);
    return (b.kills || 0) - (a.kills || 0);
  }

  function dedupeAndRankRows(rows, boardType, limit = 30) {
    const myHash = getPlayerHash();
    const sorted = [...rows].sort((a, b) => compareLeaderboardRows(a, b, boardType));
    const seen = new Set();
    const out = [];
    for (const r of sorted) {
      const key = r.player_hash || `${r.player_name}_${r.id || ''}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(Object.assign({}, r, { isMe: r.player_hash === myHash }));
      if (out.length >= limit) break;
    }
    return out;
  }

  function getLocalLbRows() {
    try {
      const raw = localStorage.getItem(KEYS.LB_LOCAL);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveLocalLbRow(entry) {
    try {
      const list = getLocalLbRows();
      const canonVer = normalizeLbVersion(entry.version);
      const normalizedEntry = Object.assign({}, entry, { version: canonVer });
      const idx = list.findIndex((x) =>
        x.player_hash === normalizedEntry.player_hash
        && normalizeLbVersion(x.version) === canonVer
        && x.board_type === normalizedEntry.board_type
        && x.difficulty === normalizedEntry.difficulty
      );
      let isNewBest = false;
      if (idx < 0) {
        list.push(normalizedEntry);
        isNewBest = true;
      } else {
        const cmp = compareLeaderboardRows(normalizedEntry, list[idx], normalizedEntry.board_type);
        if (cmp < 0) {
          list[idx] = normalizedEntry;
          isNewBest = true;
        } else {
          list[idx].version = canonVer;
          if (list[idx].player_name !== normalizedEntry.player_name) {
            list[idx].player_name = normalizedEntry.player_name;
            isNewBest = true;
          }
        }
      }
      if (list.length > 80) list.splice(0, list.length - 80);
      localStorage.setItem(KEYS.LB_LOCAL, JSON.stringify(list));
      return isNewBest;
    } catch (e) {
      return true;
    }
  }

  async function submitLeaderboardRun(payload) {
    const boardType = payload.boardType === 'endless' ? 'endless' : 'ascend';
    const timeSec = Math.max(3, Math.floor(payload.timeSec || 0));
    const tribs = Math.max(0, Math.floor(payload.tribulations || 0));
    const victory = !!payload.victory;

    // 过滤极短无效开局与不满足榜单基本门槛的数据
    if (boardType === 'ascend' && !victory && timeSec < 15 && (payload.kills || 0) < 10) {
      return { submitted: false, reason: 'too_short' };
    }
    if (boardType === 'ascend' && victory && (timeSec < 180 || tribs < 6)) {
      return { submitted: false, reason: 'invalid_victory' };
    }
    if (boardType === 'endless' && tribs < 6) {
      return { submitted: false, reason: 'not_endless' };
    }

    const defaultLbVer = getDefaultLbVersion();
    const row = {
      player_hash: getPlayerHash(),
      player_name: getPlayerName(),
      version: normalizeLbVersion(payload.version || defaultLbVer).slice(0, 16),
      board_type: boardType,
      difficulty: payload.difficulty || 'normal',
      sect: payload.sect || 'sword',
      sub_sect: payload.subSect || null,
      realm: String(payload.realm || '炼气前期').slice(0, 24),
      lv: Math.max(1, Math.min(500, Math.floor(payload.lv || 1))),
      time_sec: Math.min(86400, timeSec),
      kills: Math.max(0, Math.min(1000000, Math.floor(payload.kills || 0))),
      tribulations: Math.min(200, tribs),
      flawless_tribs: Math.max(0, Math.min(200, Math.floor(payload.flawlessTribs || 0))),
      dps: Math.max(0, Math.min(2000000, Math.floor(payload.dps || 0))),
      victory,
      top_skill: String(payload.topSkill || '').slice(0, 40),
      badges: Array.isArray(payload.badges) ? payload.badges.slice(0, 5) : []
    };

    const isLocalBest = saveLocalLbRow(row);
    let cloudOk = false;

    if (SUPABASE_REST_URL && SUPABASE_KEY && (isLocalBest || payload.forceCloud)) {
      try {
        const res = await fetch(`${SUPABASE_REST_URL}/${TABLE_NAME}`, {
          method: 'POST',
          headers: {
            apikey: SUPABASE_KEY,
            'Content-Type': 'application/json',
            Prefer: 'return=minimal'
          },
          body: JSON.stringify(row)
        });
        cloudOk = res.ok;
      } catch (e) {
        cloudOk = false;
      }
    }
    return { submitted: true, isLocalBest, cloudOk, row };
  }

  async function fetchLeaderboard({ version = getDefaultLbVersion(), boardType = 'ascend', difficulty = 'normal' } = {}) {
    const canonVer = normalizeLbVersion(version);
    const localMatches = getLocalLbRows()
      .filter((r) => normalizeLbVersion(r.version) === canonVer && r.board_type === boardType && r.difficulty === difficulty)
      .map((r) => Object.assign({}, r, { version: canonVer }));
    if (!SUPABASE_REST_URL || !SUPABASE_KEY) {
      return { source: 'local', rows: dedupeAndRankRows(localMatches, boardType, 30) };
    }
    const orderClause = boardType === 'endless'
      ? 'tribulations.desc,kills.desc,time_sec.desc'
      : 'victory.desc,time_sec.asc,flawless_tribs.desc,dps.desc,tribulations.desc,lv.desc,kills.desc';
    const qs = `select=id,player_hash,player_name,version,board_type,difficulty,sect,sub_sect,realm,lv,time_sec,kills,tribulations,flawless_tribs,dps,victory,top_skill,badges,updated_at`
      + `&version=in.(${encodeURIComponent(canonVer)},${encodeURIComponent(canonVer + '.0')})`
      + `&board_type=eq.${encodeURIComponent(boardType)}`
      + `&difficulty=eq.${encodeURIComponent(difficulty)}`
      + `&order=${orderClause}&limit=120`;
    try {
      const res = await fetch(`${SUPABASE_REST_URL}/${TABLE_NAME}?${qs}`, {
        method: 'GET',
        headers: { apikey: SUPABASE_KEY }
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const cloudRows = await res.json();
      const normalizedCloud = Array.isArray(cloudRows)
        ? cloudRows.map((r) => Object.assign({}, r, { version: canonVer }))
        : [];
      const merged = [...normalizedCloud, ...localMatches];
      return { source: 'cloud', rows: dedupeAndRankRows(merged, boardType, 30) };
    } catch (e) {
      return { source: 'local', error: e.message || 'offline', rows: dedupeAndRankRows(localMatches, boardType, 30) };
    }
  }

  async function fetchLeaderboardVersions(currentVer = getDefaultLbVersion()) {
    const canonCurrent = normalizeLbVersion(currentVer);
    const set = new Set([canonCurrent]);
    for (const r of getLocalLbRows()) {
      if (r && r.version) set.add(normalizeLbVersion(r.version));
    }
    if (SUPABASE_REST_URL && SUPABASE_KEY) {
      try {
        const res = await fetch(`${SUPABASE_REST_URL}/${TABLE_NAME}?select=version&order=version.desc&limit=150`, {
          method: 'GET',
          headers: { apikey: SUPABASE_KEY }
        });
        if (res.ok) {
          const arr = await res.json();
          if (Array.isArray(arr)) {
            for (const item of arr) if (item && item.version) set.add(normalizeLbVersion(item.version));
          }
        }
      } catch (e) {}
    }
    const others = [...set].filter((v) => v !== canonCurrent).sort(compareVersionsDesc);
    return [canonCurrent, ...others];
  }

  return {
    normalizeLbVersion,
    getPlayerHash,
    getPlayerName,
    setPlayerName,
    getSelectedSect,
    setSelectedSect,
    getSelectedDifficulty,
    setSelectedDifficulty,
    getBestRecord,
    recordRunAndGetBest,
    submitLeaderboardRun,
    fetchLeaderboard,
    fetchLeaderboardVersions
  };
})();
