// ============================================================================
// 数据存储与未来后端/数据库扩展层 (Storage & Future Backend API Adapter)
// 当前默认采用浏览器 localStorage 持久化；未来接入后端数据库（排行榜/云存档/账号体系）时，
// 仅需配置 API_BASE_URL 并启用远程同步，无需改动游戏战斗与 UI 逻辑。
// ============================================================================

const GameStorage = (() => {
  const KEYS = {
    SECT: 'nailong_xiuxian_sect',
    DIFF: 'nailong_xiuxian_diff',
    BEST: 'nailong_xiuxian_best',
    HISTORY: 'nailong_xiuxian_history'
  };

  // 预留后端 API 基础地址（例如 '/api/v1'），为空时纯本地运行
  const API_BASE_URL = '';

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
      // 保留最近 20 局战绩明细，便于后续本地战绩榜或一键同步至数据库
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
        victory: !!runData.victory,
        endless: !!runData.endless,
        cause: runData.cause || ''
      });
      if (hist.length > 20) hist.length = 20;
      localStorage.setItem(KEYS.HISTORY, JSON.stringify(hist));
    } catch (e) {}

    if (API_BASE_URL) {
      fetch(`${API_BASE_URL}/runs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(runData)
      }).catch(() => {});
    }
    return best;
  }

  return {
    getSelectedSect,
    setSelectedSect,
    getSelectedDifficulty,
    setSelectedDifficulty,
    getBestRecord,
    recordRunAndGetBest
  };
})();
