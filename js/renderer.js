// ============================================================================
// Canvas 2D 战场与全流派差异化仙法特效渲染引擎 (Renderer & VFX Engine)
// ============================================================================

function drawBackground(camX, camY) {
  if (scene === 'tribulation') {
    const grad = ctx.createRadialGradient(viewW / 2, viewH / 2, 40, viewW / 2, viewH / 2, Math.max(viewW, viewH) * 0.75);
    grad.addColorStop(0, '#2a123f'); grad.addColorStop(0.6, '#150a24'); grad.addColorStop(1, '#08040f');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, viewW, viewH);
    const cx = -camX + viewW / 2, cy = -camY + viewH / 2;
    ctx.save(); ctx.translate(cx, cy);
    ctx.fillStyle = 'rgba(42, 24, 66, 0.88)';
    ctx.beginPath(); ctx.arc(0, 0, tribArenaRadius, 0, Math.PI * 2); ctx.fill();
    // 扩大后的仙古雷坛石砖网格与八卦阵纹（提供清晰的走位移动速度参照）
    ctx.save();
    ctx.beginPath(); ctx.arc(0, 0, tribArenaRadius - 3, 0, Math.PI * 2); ctx.clip();
    const tStep = 110;
    const maxN = Math.ceil(tribArenaRadius / tStep);
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.10)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let g = -maxN; g <= maxN; g++) {
      const pos = g * tStep;
      ctx.moveTo(pos, -tribArenaRadius); ctx.lineTo(pos, tribArenaRadius);
      ctx.moveTo(-tribArenaRadius, pos); ctx.lineTo(tribArenaRadius, pos);
    }
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = 'rgba(216, 180, 254, 0.22)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, tribArenaRadius * 0.75, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, tribArenaRadius * 0.50, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, tribArenaRadius * 0.25, 0, Math.PI * 2); ctx.stroke();
    ctx.rotate(elapsed * 0.16); ctx.strokeStyle = 'rgba(192, 132, 252, 0.18)';
    ctx.beginPath();
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * tribArenaRadius, Math.sin(a) * tribArenaRadius); }
    ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(cx, cy);
    const isShrinkMode = (tribMode === 'shrink' || tribMode === 'ascension');
    ctx.strokeStyle = isShrinkMode
      ? `rgba(255, 46, 59, ${0.78 + Math.sin(elapsed * 12) * 0.20})`
      : `rgba(232, 121, 249, ${0.68 + Math.sin(elapsed * 10) * 0.25})`;
    ctx.lineWidth = isShrinkMode ? 5.5 : 5;
    ctx.beginPath(); ctx.arc(0, 0, tribArenaRadius, 0, Math.PI * 2); ctx.stroke();
    if (isShrinkMode) {
      ctx.strokeStyle = '#ff6b7a'; ctx.lineWidth = 1.8; ctx.setLineDash([12, 8]);
      ctx.beginPath(); ctx.arc(0, 0, tribArenaRadius - 5, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
    return;
  }

  // Organic Xianxia Jade-Moss Meadow & Ancient Stone Terrain (柔和自然青玉草地 + 古石地砖 + 浮游灵尘)
  const bgGrad = ctx.createRadialGradient(viewW * 0.5, viewH * 0.5, 40, viewW * 0.5, viewH * 0.5, Math.max(viewW, viewH) * 0.78);
  bgGrad.addColorStop(0, '#142c24');
  bgGrad.addColorStop(0.62, '#0e211b');
  bgGrad.addColorStop(1, '#081511');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, viewW, viewH);

  const tile = 112;
  const startX = Math.floor((camX - viewW / 2) / tile) - 1, endX = Math.ceil((camX + viewW / 2) / tile) + 1;
  const startY = Math.floor((camY - viewH / 2) / tile) - 1, endY = Math.ceil((camY + viewH / 2) / tile) + 1;
  for (let gx = startX; gx <= endX; gx++) {
    for (let gy = startY; gy <= endY; gy++) {
      const h = hash2D(gx, gy);
      const h2 = hash2D(gx * 7 + 13, gy * 11 + 5);
      const cx = gx * tile + tile * 0.5 - camX + viewW / 2, cy = gy * tile + tile * 0.5 - camY + viewH / 2;
      if (h < 0.28) {
        ctx.fillStyle = h < 0.14 ? 'rgba(20, 62, 48, 0.34)' : 'rgba(10, 38, 30, 0.32)';
        ctx.beginPath(); ctx.ellipse(cx + (h2 - 0.5) * 32, cy + (h - 0.14) * 40, 34 + h2 * 24, 22 + h * 18, h2 * 3.14, 0, Math.PI * 2); ctx.fill();
      } else if (h < 0.40) {
        ctx.fillStyle = 'rgba(30, 56, 48, 0.22)';
        ctx.strokeStyle = 'rgba(110, 231, 183, 0.06)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.roundRect(cx - 22, cy - 15, 44, 30, 6); ctx.fill(); ctx.stroke();
      } else if (h < 0.52) {
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.15)'; ctx.lineWidth = 1.4; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy + 4); ctx.lineTo(cx - 4, cy - 4);
        ctx.moveTo(cx, cy + 4); ctx.lineTo(cx + 1, cy - 6);
        ctx.moveTo(cx, cy + 4); ctx.lineTo(cx + 5, cy - 3);
        ctx.stroke();
      }
      if (h2 > 0.88) {
        const fx = cx + Math.sin(elapsed * 0.9 + gx) * 18;
        const fy = cy + Math.cos(elapsed * 1.1 + gy) * 14;
        const fa = 0.22 + 0.25 * Math.sin(elapsed * 2.8 + gx * 3 + gy);
        ctx.fillStyle = `rgba(167, 243, 208, ${fa.toFixed(2)})`;
        ctx.beginPath(); ctx.arc(fx, fy, 2.2, 0, Math.PI * 2); ctx.fill();
      }
    }
  }
}

function drawSpriteNailong(x, y, facing, animT, isMoving, laughing, hurt, slowed, alpha = 1) {
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha = alpha;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
  ctx.beginPath(); ctx.ellipse(0, 22, 18, 6, 0, 0, Math.PI * 2); ctx.fill();
  if (slowed) {
    ctx.strokeStyle = 'rgba(103, 232, 249, 0.78)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 21, 22, 7.5, 0, 0, Math.PI * 2); ctx.stroke();
  }
  if (spriteReady && spriteSheet) {
    const at = Math.max(0, animT || 0);
    let row = 0, col = 0;
    if (laughing) { row = 4; col = Math.floor(at * 9) % 5; }
    else if (isMoving) { row = facing >= 0 ? 1 : 2; col = Math.floor(at * 12) % 8; }
    else if (hurt) { row = 5; col = 3 + (Math.floor(at * 8) % 3); }
    else { row = 0; col = Math.floor(at * 5) % 6; }
    const drawW = 54, drawH = drawW * (FRAME_H / FRAME_W);
    ctx.drawImage(spriteSheet, col * FRAME_W, row * FRAME_H, FRAME_W, FRAME_H, -drawW / 2, -drawH * 0.56, drawW, drawH);
    if (hurt) {
      ctx.strokeStyle = 'rgba(248, 113, 113, 0.72)'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, 0, 24, 0, Math.PI * 2); ctx.stroke();
    }
  } else {
    ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawPuppet(pp, sx, sy) {
  ctx.save(); ctx.translate(sx, sy);
  const bob = Math.sin(pp.animPhase) * 3;
  const isGold = !!pp.evolved;
  const pLv = player ? (player.skills.puppet || 1) : 1;
  const isHeavy = hasBranch('puppet', 'pup_heavy');
  const OL = '#141022';
  // Ground shadow + Twelve-Golden-Colossi radiant ground halo
  ctx.fillStyle = 'rgba(0,0,0,0.36)';
  ctx.beginPath(); ctx.ellipse(0, isGold ? 18 : 15, isGold ? 17 : 11, isGold ? 6 : 4.5, 0, 0, Math.PI * 2); ctx.fill();
  if (isGold) {
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.45)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(0, 17, 20, 7.5, 0, 0, Math.PI * 2); ctx.stroke();
  }
  // Attack crescent blade wave (青铜剑傀青蓝斩弧 vs 超武【十二金人战阵】赤金巨型半月戟罡!)
  if (pp.slashTimer > 0) {
    const sp = pp.slashTimer / 0.24;
    ctx.save();
    ctx.rotate(pp.slashAng || 0);
    ctx.globalAlpha = Math.min(1, sp * 1.25);
    const sr = isGold ? 34 : (20 + pLv * 1.2);
    ctx.strokeStyle = isGold ? 'rgba(244, 63, 94, 0.78)' : 'rgba(56, 189, 248, 0.65)';
    ctx.lineWidth = isGold ? 9 * sp + 2 : 5 * sp + 1.5;
    ctx.beginPath(); ctx.arc(6, 0, sr, -0.95, 0.95); ctx.stroke();
    ctx.strokeStyle = isGold ? '#fef08a' : '#e0f2fe';
    ctx.lineWidth = isGold ? 3.5 : 2;
    ctx.beginPath(); ctx.arc(8, 0, sr + 1.5, -0.82, 0.82); ctx.stroke();
    ctx.restore();
  }

  ctx.translate(0, -bob);
  const sc = (isGold ? 1.34 : (0.96 + pLv * 0.03)) * (isHeavy ? 1.12 : 1);
  ctx.scale(pp.facing * sc, sc);

  // Evolved Super-Weapon【十二金人战阵】: Rotating Golden Celestial Dharma Wheel behind back!
  if (isGold) {
    ctx.save();
    ctx.translate(0, -6);
    ctx.rotate(elapsed * 2.4);
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.82)'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.stroke();
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * 11, Math.sin(a) * 11); ctx.lineTo(Math.cos(a) * 18, Math.sin(a) * 18); ctx.stroke();
    }
    ctx.restore();
  }

  // Fluttering spirit cape/ribbon behind construct
  ctx.fillStyle = isGold ? 'rgba(225, 29, 72, 0.85)' : 'rgba(56, 189, 248, 0.62)';
  const wave = Math.sin(pp.animPhase * 1.4) * 3;
  ctx.beginPath(); ctx.moveTo(-6, -6); ctx.quadraticCurveTo(-16, -1 + wave, isGold ? -21 : -17, (isGold ? 12 : 9) + wave); ctx.lineTo(-9, 8); ctx.closePath(); ctx.fill();

  // Armored Torso with gradient plating
  const bodyGrad = ctx.createLinearGradient(-8, -9, 8, 10);
  bodyGrad.addColorStop(0, isGold ? '#fef9c3' : '#38bdf8');
  bodyGrad.addColorStop(0.5, isGold ? '#f59e0b' : '#0369a1');
  bodyGrad.addColorStop(1, isGold ? '#78350f' : '#0c4a6e');
  ctx.fillStyle = bodyGrad; ctx.strokeStyle = OL; ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-8.5, -8); ctx.lineTo(8.5, -8); ctx.lineTo(10.5, 4); ctx.lineTo(5.5, 11); ctx.lineTo(-5.5, 11); ctx.lineTo(-10.5, 4);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  // Layered shoulder pauldrons (winged imperial pauldrons for Gold Colossi)
  ctx.fillStyle = isGold ? '#fde047' : '#7dd3fc';
  ctx.beginPath(); ctx.arc(-9.5, -6, isGold ? 5.8 : 4.8, Math.PI * 0.6, Math.PI * 2.1); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(9.5, -6, isGold ? 5.8 : 4.8, -Math.PI * 1.1, Math.PI * 0.4); ctx.fill(); ctx.stroke();

  // Glowing rune chest core
  ctx.fillStyle = isGold ? '#f43f5e' : '#fde047';
  ctx.beginPath(); ctx.moveTo(0, -4.5); ctx.lineTo(4, 0); ctx.lineTo(0, 5); ctx.lineTo(-4, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, 1.6, 0, Math.PI * 2); ctx.fill();

  // Ornate Winged Helm / Imperial Golden Crown + luminous visor
  ctx.fillStyle = isGold ? '#facc15' : '#0ea5e9';
  ctx.beginPath(); ctx.arc(0, -12, 7.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  if (isGold) {
    // Three-pronged Imperial Crown Crest
    ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-5, -17); ctx.lineTo(-6, -23); ctx.lineTo(-2, -19); ctx.lineTo(0, -25);
    ctx.lineTo(2, -19); ctx.lineTo(6, -23); ctx.lineTo(5, -17); ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else {
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(3, -16); ctx.lineTo(-3, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.fillStyle = '#0f172a'; ctx.fillRect(-4.5, -14, 10, 4);
  ctx.fillStyle = isGold ? '#fef08a' : '#67e8f9'; ctx.fillRect(-2.5, -13, 7, 2);

  // Weapon: Bronze Spirit Sword vs Evolved Crimson-Gold Fangtian Halberd (赤金方天巨戟)!
  const swing = pp.slashTimer > 0.08 ? -0.75 : Math.sin(pp.animPhase * 0.8) * 0.14;
  ctx.save(); ctx.translate(9, -1); ctx.rotate(swing);
  if (isGold) {
    // Crimson-Gold Fangtian Halberd
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(24, 0); ctx.stroke();
    // Crescent halberd side-moon blade + spear tip
    ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(14, -1.5); ctx.lineTo(27, 0); ctx.lineTo(14, 1.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fb7185'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(11, -2); ctx.quadraticCurveTo(16, -10, 22, -5); ctx.quadraticCurveTo(17, -3, 15, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(11, 2); ctx.quadraticCurveTo(16, 10, 22, 5); ctx.quadraticCurveTo(17, 3, 15, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else {
    const bLen = 17 + pLv * 0.9;
    ctx.fillStyle = 'rgba(103,232,249,0.24)';
    ctx.beginPath(); ctx.ellipse(9, 0, 12 + pLv * 0.6, 4.2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#67e8f9'; ctx.strokeStyle = '#0c4a6e'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(2, -3); ctx.lineTo(bLen, 0); ctx.lineTo(2, 3); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(3, 0); ctx.lineTo(bLen - 3, 0); ctx.stroke();
    ctx.fillStyle = '#facc15'; ctx.fillRect(0, -5, 2.8, 10);
  }
  ctx.restore();
  ctx.restore();
}

function drawBossAura(e) {
  const enrage = e.isTribBoss && e.hp < e.maxHp * 0.5;
  const baseR = e.radius + (e.isBoss ? 14 : 8);
  ctx.save();
  ctx.rotate(elapsed * (enrage ? 2.4 : (e.isTribBoss ? 1.2 : 0.75)));
  ctx.strokeStyle = e.isTribBoss ? (enrage ? 'rgba(244, 63, 94, 0.85)' : 'rgba(216, 180, 254, 0.72)') : (e.kind === 'elite' ? 'rgba(250, 204, 21, 0.65)' : 'rgba(248, 113, 113, 0.72)');
  ctx.lineWidth = e.isBoss ? 2.6 : 1.8;
  ctx.beginPath(); ctx.arc(0, 0, baseR, 0, Math.PI * 2); ctx.stroke();
  const ticks = e.isBoss ? 8 : 6;
  ctx.beginPath();
  for (let i = 0; i < ticks; i++) {
    const a = (i / ticks) * Math.PI * 2;
    ctx.moveTo(Math.cos(a) * (baseR - 5), Math.sin(a) * (baseR - 5));
    ctx.lineTo(Math.cos(a) * (baseR + 5), Math.sin(a) * (baseR + 5));
  }
  ctx.stroke();
  if (enrage) {
    ctx.strokeStyle = 'rgba(232, 121, 249, 0.9)'; ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 12; i++) {
      const a = (i / 12) * Math.PI * 2, rr = baseR + 8 + ((i % 2 === 0) ? 5 : -3) * Math.sin(elapsed * 18 + i);
      if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.stroke();
  }
  ctx.restore();
  // Active Tribulation Shield Dome!
  if (e.shield > 0) {
    ctx.save();
    ctx.fillStyle = 'rgba(250, 204, 21, 0.18)';
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.arc(0, 0, e.radius + 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
}

function drawEnemy(e, sx, sy) {
  ctx.save(); ctx.translate(sx, sy);
  const flash = e.hitFlash > 0, t = elapsed * 6.5 + (e.animPhase || 0), face = e.facing || 1;
  const squashX = flash ? 1.16 : 1, squashY = flash ? 0.86 : 1;

  ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
  ctx.beginPath(); ctx.ellipse(0, e.radius * 0.88, e.radius * 0.88, Math.max(4, e.radius * 0.32), 0, 0, Math.PI * 2); ctx.fill();

  if (e.isBoss || e.kind === 'elite') drawBossAura(e);

  if (e.isPillar) {
    // 镇魔雷柱渲染（带镇山石台底座，视觉强调固定阵基不可撼动）
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 18, 25, 9.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = flash ? '#ffffff' : '#78350f';
    ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.roundRect(-16, -34, 32, 54, 6); ctx.fill(); ctx.stroke();
    if (!flash) {
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.arc(0, -22, 7 + Math.sin(elapsed * 8) * 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-8, -4); ctx.lineTo(8, -4); ctx.moveTo(-6, 6); ctx.lineTo(6, 6); ctx.stroke();
    }
    const w = 52;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)'; ctx.fillRect(-w / 2, -46, w, 5);
    ctx.fillStyle = '#facc15'; ctx.fillRect(-w / 2, -46, w * Math.max(0, e.hp / e.maxHp), 5);
    ctx.restore();
    return;
  }

  if (e.kind === 'world_boss' || e.kind === 'trib_boss' || e.kind === 'elite') {
    const sp = enemySprites[e.kind];
    const enrage = e.isTribBoss && e.hp < e.maxHp * 0.5;
    const leapProg = (e.leapTimer > 0 && e.leapDur > 0) ? Math.min(1, Math.max(0, 1 - e.leapTimer / e.leapDur)) : 0;
    const leapLift = leapProg > 0 ? Math.sin(leapProg * Math.PI) * 128 : 0;
    if (leapLift > 1) {
      const shScale = Math.max(0.45, 1 - leapLift / 220);
      ctx.fillStyle = 'rgba(8, 4, 16, 0.58)';
      ctx.beginPath(); ctx.ellipse(0, 16, 36 * shScale, 14 * shScale, 0, 0, Math.PI * 2); ctx.fill();
    }
    const bob = (e.isTribBoss ? Math.sin(t * 0.9) * 5.5 - 4 : Math.abs(Math.sin(t)) * 3.5) + leapLift;
    const breathX = 1 + Math.sin(t * 0.85) * 0.035, breathY = 1 - Math.sin(t * 0.85) * 0.035;
    if (sp && sp.ready && sp.img) {
      ctx.save(); ctx.translate(0, -bob); ctx.scale(face * squashX * breathX, squashY * breathY);
      const drawSz = e.isTribBoss ? 96 : (e.isBoss ? 90 : 66);
      ctx.drawImage(sp.img, -drawSz / 2, -drawSz * 0.56, drawSz, drawSz);
      if (flash && sp.flash) { ctx.globalAlpha = 0.72; ctx.drawImage(sp.flash, -drawSz / 2, -drawSz * 0.56, drawSz, drawSz); ctx.globalAlpha = 1; }
      else if (enrage && Math.floor(elapsed * 12) % 2 === 0 && sp.flash) { ctx.globalAlpha = 0.16; ctx.drawImage(sp.flash, -drawSz / 2, -drawSz * 0.56, drawSz, drawSz); ctx.globalAlpha = 1; }
      ctx.restore();
    } else {
      ctx.save(); ctx.translate(0, -bob); ctx.scale(face * squashX, squashY);
      ctx.fillStyle = flash ? '#fff' : e.color; ctx.strokeStyle = '#1a1025'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, e.radius, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
    }
  } else {
    const r = e.radius, OL = '#1b1426';
    ctx.save();
    if (e.kind === 'slime') {
      const jx = (1 + Math.sin(t * 1.1) * 0.10) * squashX, jy = (1 - Math.sin(t * 1.1) * 0.10) * squashY;
      ctx.scale(face * jx, jy); ctx.fillStyle = flash ? '#fff' : '#7c3aed'; ctx.strokeStyle = OL; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-r * 1.05, r * 0.55); ctx.bezierCurveTo(-r * 1.12, -r * 0.95, r * 1.12, -r * 0.95, r * 1.05, r * 0.55); ctx.quadraticCurveTo(0, r * 0.95, -r * 1.05, r * 0.55); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (!flash) {
        ctx.fillStyle = 'rgba(196, 181, 253, 0.35)'; ctx.beginPath(); ctx.ellipse(0, 0, r * 0.72, r * 0.55, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#34d399'; ctx.beginPath(); ctx.arc(1, 2 + Math.sin(t) * 1.5, 4.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(-r * 0.38, -r * 0.35, 3.6, 1.8, -0.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(-3.5, -2.5, 2.3, 0, Math.PI * 2); ctx.arc(5, -2.5, 2.3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = OL; ctx.beginPath(); ctx.arc(-3, -2.5, 1.1, 0, Math.PI * 2); ctx.arc(5.5, -2.5, 1.1, 0, Math.PI * 2); ctx.fill();
      }
    } else if (e.kind === 'bat') {
      const flap = Math.sin(t * 2.8) * 8;
      ctx.translate(0, Math.sin(t * 1.6) * 3.5); ctx.scale(face * squashX, squashY);
      ctx.fillStyle = flash ? '#fff' : '#9f1239'; ctx.strokeStyle = OL; ctx.lineWidth = 1.8;
      for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 5, -2); ctx.quadraticCurveTo(s * 16, -12 + flap, s * 23, -3 + flap * 0.9); ctx.quadraticCurveTo(s * 17, 5 + flap * 0.4, s * 13, 3); ctx.quadraticCurveTo(s * 10, 8, s * 6, 4); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      ctx.fillStyle = flash ? '#fff' : '#e11d48'; ctx.beginPath(); ctx.arc(0, 0, r * 0.85, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-6, -7); ctx.lineTo(-9, -16); ctx.lineTo(-1, -9); ctx.moveTo(6, -7); ctx.lineTo(9, -16); ctx.lineTo(1, -9); ctx.fill(); ctx.stroke();
      if (!flash) {
        ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(-3.5, -1.5, 2.4, 0, Math.PI * 2); ctx.arc(3.5, -1.5, 2.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-3.5, 4); ctx.lineTo(-2, 7.5); ctx.lineTo(-0.5, 4); ctx.moveTo(0.5, 4); ctx.lineTo(2, 7.5); ctx.lineTo(3.5, 4); ctx.fill();
      }
    } else if (e.kind === 'spider') {
      const legSwing = Math.sin(t * 2.2) * 3.5;
      ctx.scale(face * squashX, squashY); ctx.strokeStyle = OL; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
      for (let k = -1; k <= 1; k++) { const off = (k === 0 ? -legSwing : legSwing); for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 6, k * 4); ctx.lineTo(s * 14, k * 7 - 3 + off * 0.5); ctx.lineTo(s * 19, k * 9 + 4 + off); ctx.stroke(); } }
      ctx.fillStyle = flash ? '#fff' : '#15803d'; ctx.lineWidth = 1.9; ctx.beginPath(); ctx.ellipse(-5, 1, r * 0.78, r * 0.68, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (!flash) { ctx.fillStyle = '#86efac'; ctx.beginPath(); ctx.arc(-7, -2, 3, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#7e22ce'; ctx.beginPath(); ctx.arc(-4, 3, 2.6, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = flash ? '#fff' : '#22c55e'; ctx.beginPath(); ctx.arc(6, 0, r * 0.56, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (!flash) { ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(8, -3, 1.8, 0, Math.PI * 2); ctx.arc(8, 2.5, 1.8, 0, Math.PI * 2); ctx.arc(10.5, -1.5, 1.2, 0, Math.PI * 2); ctx.arc(10.5, 1.2, 1.2, 0, Math.PI * 2); ctx.fill(); }
    } else if (e.kind === 'imp') {
      ctx.translate(0, -Math.abs(Math.sin(t * 1.4)) * 3.5); ctx.scale(face * squashX, squashY);
      ctx.fillStyle = flash ? '#fff' : '#f97316'; ctx.strokeStyle = OL; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-r * 0.7, 5); ctx.quadraticCurveTo(-r * 1.4, -2 + Math.sin(t * 2) * 4, -r * 1.15, -10); ctx.quadraticCurveTo(-r * 0.7, -5, -r * 0.5, 3); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = flash ? '#fff' : '#ea580c'; ctx.beginPath(); ctx.ellipse(0, 1, r * 0.9, r * 0.95, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = flash ? '#fff' : '#fef08a'; ctx.beginPath(); ctx.moveTo(-6, -10); ctx.quadraticCurveTo(-13, -19, -7, -21); ctx.lineTo(-2, -12); ctx.moveTo(6, -10); ctx.quadraticCurveTo(13, -19, 7, -21); ctx.lineTo(2, -12); ctx.fill(); ctx.stroke();
      if (!flash) { ctx.fillStyle = '#fdba74'; ctx.beginPath(); ctx.ellipse(2, 5, r * 0.5, r * 0.45, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(-3, -3, 2.7, 0, Math.PI * 2); ctx.arc(5, -3, 2.7, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(r * 0.95, 2 + Math.sin(t * 2.5) * 2, 4, 0, Math.PI * 2); ctx.fill(); }
    } else if (e.kind === 'lancer') {
      const march = Math.sin(t * 1.8) * 2.5;
      ctx.save(); ctx.translate(0, -Math.abs(march)); ctx.scale(face * squashX, squashY);
      ctx.fillStyle = flash ? '#fff' : '#be123c'; ctx.strokeStyle = OL; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-4, -4); ctx.lineTo(-18, 8 + march); ctx.lineTo(-10, 14); ctx.lineTo(0, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = flash ? '#fff' : '#0284c7'; ctx.beginPath(); ctx.roundRect(-10, -7, 20, 21, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = flash ? '#fff' : '#334155'; ctx.beginPath(); ctx.moveTo(0, -21); ctx.lineTo(15, -8); ctx.lineTo(-15, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      const aimAng = (e.chargeState > 0) ? Math.atan2(e.chargeDirY, e.chargeDirX) : Math.atan2(player.y - e.y, player.x - e.x);
      ctx.save(); ctx.rotate(aimAng); ctx.strokeStyle = '#78350f'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(22, 0); ctx.stroke();
      ctx.fillStyle = e.chargeState === 1 ? '#f87171' : '#e0f2fe'; ctx.strokeStyle = OL; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(32, 0); ctx.lineTo(18, -5); ctx.lineTo(21, 0); ctx.lineTo(18, 5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    } else if (e.kind === 'bomber') {
      const swell = e.fuseTimer > 0 ? (1 + (0.55 - e.fuseTimer) * 0.7 + Math.sin(elapsed * 38) * 0.1) : (1 + Math.sin(t * 1.5) * 0.06);
      const blinkHot = e.fuseTimer > 0 && Math.floor(elapsed * 20) % 2 === 0;
      ctx.scale(face * swell * squashX, swell * squashY);
      ctx.fillStyle = (flash || blinkHot) ? '#fef08a' : '#292524'; ctx.strokeStyle = OL; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (!flash) {
        ctx.strokeStyle = blinkHot ? '#ef4444' : '#f97316'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(-9, -6); ctx.lineTo(-2, -1); ctx.lineTo(-7, 7); ctx.moveTo(8, -7); ctx.lineTo(2, 0); ctx.lineTo(9, 6); ctx.stroke();
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(-4.5, -2, 2.8, 0, Math.PI * 2); ctx.arc(4.5, -2, 2.8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(0, -r - 3, 4 + Math.sin(elapsed * 24) * 1.5, 0, Math.PI * 2); ctx.fill();
      }
    } else if (e.kind === 'frost') {
      const sway = Math.sin(t * 1.4) * 4;
      ctx.translate(0, Math.sin(t * 1.1) * 4 - 3); ctx.scale(face * squashX, squashY);
      ctx.fillStyle = flash ? '#fff' : '#38bdf8'; ctx.strokeStyle = OL; ctx.lineWidth = 1.9;
      ctx.beginPath(); ctx.arc(0, -3, r * 0.88, Math.PI, 0); ctx.lineTo(r * 0.85, r * 0.7); ctx.quadraticCurveTo(r * 0.4 + sway * 0.4, r * 1.25, sway * 0.6, r * 0.75); ctx.quadraticCurveTo(-r * 0.4 + sway * 0.4, r * 1.25, -r * 0.85, r * 0.7); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = flash ? '#fff' : '#e0f2fe'; ctx.beginPath(); ctx.moveTo(-8, -11); ctx.lineTo(-10, -21); ctx.lineTo(-3, -14); ctx.lineTo(0, -24); ctx.lineTo(3, -14); ctx.lineTo(10, -21); ctx.lineTo(8, -11); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (!flash) { ctx.fillStyle = '#0c4a6e'; ctx.beginPath(); ctx.ellipse(-3.5, -3, 2.6, 3.4, 0, 0, Math.PI * 2); ctx.ellipse(4.5, -3, 2.6, 3.4, 0, 0, Math.PI * 2); ctx.fill(); }
    } else if (e.kind === 'necrom') {
      ctx.translate(0, Math.sin(t * 1.1) * 3 - 2); ctx.scale(face * squashX, squashY);
      ctx.fillStyle = flash ? '#fff' : '#581c87'; ctx.strokeStyle = OL; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, -18); ctx.quadraticCurveTo(13, -12, 14, 14); ctx.lineTo(-14, 14); ctx.quadraticCurveTo(-13, -12, 0, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (!flash) {
        ctx.fillStyle = '#0f071a'; ctx.beginPath(); ctx.ellipse(2, -7, 7, 6.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#4ade80'; ctx.beginPath(); ctx.arc(0, -7, 2, 0, Math.PI * 2); ctx.arc(5, -7, 2, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#d6d3d1'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(15, -14); ctx.lineTo(15, 13); ctx.stroke();
        ctx.fillStyle = '#f5f5f4'; ctx.strokeStyle = OL; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(15, -16, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
      if (!flash) { for (let w = 0; w < 2; w++) { const wa = elapsed * 2.8 + w * Math.PI + (e.animPhase || 0); ctx.fillStyle = '#4ade80'; ctx.beginPath(); ctx.arc(Math.cos(wa) * 23, Math.sin(wa) * 12 - 4, 3.2, 0, Math.PI * 2); ctx.fill(); } }
      ctx.save();
    } else {
      ctx.rotate(Math.sin(t * 0.9) * 0.08); ctx.scale(face * squashX, squashY);
      ctx.fillStyle = flash ? '#fff' : '#475569'; ctx.strokeStyle = OL; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.roundRect(-r * 1.1, -r * 0.72, r * 2.2, r * 1.15, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = flash ? '#fff' : '#64748b'; ctx.beginPath(); ctx.roundRect(-r * 0.78, -r * 0.95, r * 1.56, r * 1.85, 6); ctx.fill(); ctx.stroke();
      if (!flash) { ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(-6, 7); ctx.lineTo(0, 13); ctx.lineTo(6, 7); ctx.closePath(); ctx.stroke(); ctx.fillStyle = '#fbbf24'; ctx.fillRect(-8, -11, 5.5, 3.5); ctx.fillRect(3.5, -11, 5.5, 3.5); }
    }
    ctx.restore();
  }

  // Status tint indicators on enemies (Poison green ring / Stun yellow stars)
  if (e.poisonTimer > 0) {
    ctx.strokeStyle = 'rgba(74, 222, 128, 0.85)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, e.radius + 3, 0, Math.PI * 2); ctx.stroke();
  }
  if (!e.isBoss && e.hp < e.maxHp) {
    const w = e.radius * 2;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.8)'; ctx.fillRect(-w / 2, -e.radius - 13, w, 4.5);
    ctx.fillStyle = e.kind === 'elite' ? '#facc15' : '#ef4444'; ctx.fillRect(-w / 2, -e.radius - 13, w * Math.max(0, e.hp / e.maxHp), 4.5);
  }
  ctx.restore();
}

function render() {
  if (!player) { ctx.fillStyle = '#0f221b'; ctx.fillRect(0, 0, viewW, viewH); return; }
  const shakeX = screenShake > 0 ? (Math.random() - 0.5) * screenShake : 0;
  const shakeY = screenShake > 0 ? (Math.random() - 0.5) * screenShake : 0;
  const camX = player.x + shakeX, camY = player.y + shakeY;
  const toSX = (wx) => wx - camX + viewW / 2, toSY = (wy) => wy - camY + viewH / 2;

  drawBackground(camX, camY);

  // 0. Interactive World Terrain Floors (Organic Crystal Ice, Bagua Spirit Array, PNG Portals & Shrines)
  if (scene === 'world') {
    for (const ic of icePatches) {
      const sx = toSX(ic.x), sy = toSY(ic.y);
      if (sx < -ic.r - 30 || sx > viewW + ic.r + 30 || sy < -ic.r - 30 || sy > viewH + ic.r + 30) continue;
      ctx.save(); ctx.translate(sx, sy);
      const pts = ic.pts || [];
      ctx.beginPath();
      if (pts.length >= 3) {
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.closePath();
      } else {
        ctx.arc(0, 0, ic.r, 0, Math.PI * 2);
      }
      const grad = ctx.createRadialGradient(-16, -16, 12, 0, 0, ic.r * 1.05);
      grad.addColorStop(0, 'rgba(224, 242, 254, 0.52)');
      grad.addColorStop(0.55, 'rgba(56, 189, 248, 0.34)');
      grad.addColorStop(1, 'rgba(14, 116, 144, 0.22)');
      ctx.fillStyle = grad; ctx.fill();
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.78)'; ctx.lineWidth = 2.4; ctx.stroke();
      // Diagonal crystalline sheen & inner frost cracks
      ctx.save(); ctx.clip();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.beginPath(); ctx.moveTo(-ic.r, -24); ctx.lineTo(24, -ic.r); ctx.lineTo(48, -ic.r); ctx.lineTo(-ic.r, 8); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.45)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(-42, -16); ctx.lineTo(-6, 8); ctx.lineTo(36, -14); ctx.moveTo(-6, 8); ctx.lineTo(18, 42); ctx.stroke();
      ctx.restore();
      ctx.restore();
    }
    for (const sa of spiritArrays) {
      const sx = toSX(sa.x), sy = toSY(sa.y);
      if (sx < -sa.r - 30 || sx > viewW + sa.r + 30 || sy < -sa.r - 30 || sy > viewH + sa.r + 30) continue;
      const activeHere = !sa.spent && Math.hypot(player.x - sa.x, player.y - sa.y) < sa.r;
      ctx.save(); ctx.translate(sx, sy);
      if (sa.spent) ctx.globalAlpha = 0.28;
      const grad = ctx.createRadialGradient(0, 0, 8, 0, 0, sa.r);
      grad.addColorStop(0, activeHere ? 'rgba(254, 240, 138, 0.36)' : 'rgba(110, 231, 183, 0.22)');
      grad.addColorStop(0.7, activeHere ? 'rgba(245, 158, 11, 0.16)' : 'rgba(16, 185, 129, 0.09)');
      grad.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(0, 0, sa.r, 0, Math.PI * 2); ctx.fill();
      ctx.save(); ctx.rotate(elapsed * (sa.spent ? 0 : (activeHere ? 1.1 : 0.35)));
      ctx.strokeStyle = sa.spent ? '#64748b' : (activeHere ? '#fde047' : '#34d399'); ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, sa.r - 2, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, sa.r * 0.78, 0, Math.PI * 2); ctx.stroke();
      for (let k = 0; k < 8; k++) {
        ctx.save(); ctx.rotate((k / 8) * Math.PI * 2);
        ctx.fillStyle = sa.spent ? '#64748b' : (activeHere ? '#fef08a' : '#6ee7b7');
        ctx.fillRect(-7, -sa.r * 0.92, 14, 2.2);
        ctx.fillRect(-7, -sa.r * 0.85, 5, 2.2); ctx.fillRect(2, -sa.r * 0.85, 5, 2.2);
        ctx.restore();
      }
      ctx.restore();
      if (!sa.spent && sa.charge > 0) {
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(0, 0, sa.r + 4, -Math.PI / 2, -Math.PI / 2 + sa.charge * Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
      ctx.font = '700 11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillStyle = sa.spent ? '#64748b' : (activeHere ? '#fef08a' : '#6ee7b7');
      ctx.fillText(sa.spent ? '灵气已汲取' : (activeHere ? `汲取中 ${Math.round((sa.charge || 0) * 100)}%` : '✨聚灵阵'), sx, sy + sa.r + 15);
    }
    for (const pt of portals) {
      const sx = toSX(pt.x), sy = toSY(pt.y);
      if (sx < -60 || sx > viewW + 60 || sy < -60 || sy > viewH + 60) continue;
      const pSp = terrainSprites.portal;
      ctx.save(); ctx.translate(sx, sy);
      ctx.rotate(elapsed * 0.65);
      if (pSp && pSp.ready && pSp.img) {
        const sz = pt.r * 2.25;
        ctx.drawImage(pSp.img, -sz / 2, -sz / 2, sz, sz);
      } else {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.72)'; ctx.beginPath(); ctx.arc(0, 0, pt.r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = pt.color; ctx.lineWidth = 3; ctx.stroke();
      }
      ctx.restore();
      ctx.font = '700 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#bae6fd';
      ctx.fillText('🌀缩地传送阵', sx, sy + pt.r + 16);
    }
    for (const sh of shrines) {
      const sx = toSX(sh.x), sy = toSY(sh.y);
      if (sx < -95 || sx > viewW + 95 || sy < -95 || sy > viewH + 95) continue;
      const sSp = terrainSprites.shrine;
      ctx.save(); ctx.translate(sx, sy);
      if (sh.state === 'active') {
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.35)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, 115, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(0, 0, 52, -Math.PI / 2, -Math.PI / 2 + (sh.progress / sh.duration) * Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(0,0,0,0.38)'; ctx.beginPath(); ctx.ellipse(0, 26, 44, 16, 0, 0, Math.PI * 2); ctx.fill();
      if (sSp && sSp.ready && sSp.img) {
        if (sh.state === 'done') ctx.globalAlpha = 0.45;
        const sz = 96;
        ctx.drawImage(sSp.img, -sz / 2, -sz * 0.58, sz, sz);
        ctx.globalAlpha = 1;
      } else {
        ctx.fillStyle = '#4c1d95'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(0, 0, sh.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
      ctx.font = '700 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = sh.state === 'done' ? '#94a3b8' : '#fde047';
      ctx.fillText(sh.state === 'active' ? `坚守剑冢 ${Math.ceil(sh.duration - sh.progress)}s` : (sh.state === 'done' ? '剑冢已解封' : '⛩️封印剑冢'), sx, sy + 48);
    }
  }

  // Tribulation-specific floor visuals (5 Wuxing Capture Nodes & Pillar Tether Beams!)
  if (scene === 'tribulation') {
    if (tribMode === 'capture5') {
      for (const nd of tribNodes) {
        const sx = toSX(nd.x), sy = toSY(nd.y);
        const inside = !nd.done && Math.hypot(player.x - nd.x, player.y - nd.y) < nd.r + 6;
        ctx.save(); ctx.translate(sx, sy);
        ctx.fillStyle = nd.done ? 'rgba(250, 204, 21, 0.28)' : (inside ? 'rgba(52, 211, 153, 0.26)' : 'rgba(30, 41, 59, 0.55)');
        ctx.beginPath(); ctx.arc(0, 0, nd.r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = nd.done ? '#fde047' : (inside ? '#4ade80' : (nd.progress > 0 ? '#fb923c' : nd.color));
        ctx.lineWidth = nd.done ? 3.5 : 2.5;
        ctx.beginPath(); ctx.arc(0, 0, nd.r, 0, Math.PI * 2); ctx.stroke();
        // Progress arc!
        if (!nd.done && nd.progress > 0) {
          ctx.strokeStyle = inside ? '#fde047' : (nd.graceTimer > 0 ? '#38bdf8' : '#f97316');
          ctx.lineWidth = 6;
          ctx.beginPath(); ctx.arc(0, 0, nd.r + 5, -Math.PI / 2, -Math.PI / 2 + nd.progress * Math.PI * 2); ctx.stroke();
        }
        ctx.font = '800 20px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = nd.done ? '#fef08a' : '#fff';
        ctx.fillText(nd.done ? '✓' : nd.label, 0, -4);
        ctx.font = '700 11px ui-monospace, monospace';
        ctx.fillStyle = nd.done ? '#fde047' : (inside ? '#86efac' : '#cbd5e1');
        ctx.fillText(nd.done ? '已点亮' : `${Math.round(nd.progress * 100)}%`, 0, 16);
        ctx.restore();
      }
    }
    if (tribMode === 'pillars' || tribMode === 'ascension') {
      const boss = enemies.find((b) => !b.dead && b.isTribBoss && !b.isClone);
      if (boss) {
        for (const p of enemies) {
          if (!p.dead && p.isPillar) {
            ctx.save(); ctx.strokeStyle = 'rgba(250, 204, 21, 0.65)'; ctx.lineWidth = 3; ctx.setLineDash([8, 6]);
            ctx.beginPath(); ctx.moveTo(toSX(p.x), toSY(p.y)); ctx.lineTo(toSX(boss.x), toSY(boss.y)); ctx.stroke(); ctx.restore();
          }
        }
      }
    }
  }

  // 1. PLAYER FRIENDLY GROUND LAYER: Venom Zones (基础《万毒噬魂阵》翠绿六角毒池 vs 仙器超武【幽冥万蛊天幕】紫青深渊游蛊大阵；带泼溅漫延、沸腾破泡、叠毒翻涌与渗地收拢动画！)
  const venDensityScale = playerVenomZones.length > 4 ? Math.max(0.48, 4 / playerVenomZones.length) : 1;
  for (const v of playerVenomZones) {
    const sx = toSX(v.x), sy = toSY(v.y);
    if (sx < -v.r - 22 || sx > viewW + v.r + 22 || sy < -v.r - 22 || sy > viewH + v.r + 22) continue;
    const age = v.age ?? 1;
    const growP = Math.min(1, age / 0.34);
    const spread = 0.22 + 0.78 * (1 - Math.pow(1 - growP, 3));
    const endShrink = v.life < 0.55 ? (0.80 + 0.20 * Math.max(0, v.life / 0.55)) : 1;
    const surge = v.surge || 0;
    const curR = Math.max(6, v.r * spread * endShrink * (1 + surge * 0.06));
    const fade = Math.min(1, v.life / 0.6) * (0.45 + 0.55 * growP) * venDensityScale;
    ctx.save(); ctx.translate(sx, sy); ctx.globalAlpha = fade;

    const drawLiquidContour = (baseRad, wobbleAmt) => {
      ctx.beginPath();
      if (wobbleAmt <= 0.004) {
        ctx.arc(0, 0, baseRad, 0, Math.PI * 2);
        return;
      }
      const segs = 24;
      for (let k = 0; k <= segs; k++) {
        const a = (k / segs) * Math.PI * 2;
        const wr = baseRad * (1 + wobbleAmt * Math.sin(k * 4 + age * 20) + wobbleAmt * 0.5 * Math.cos(k * 3 - age * 14));
        if (k === 0) ctx.moveTo(Math.cos(a) * wr, Math.sin(a) * wr);
        else ctx.lineTo(Math.cos(a) * wr, Math.sin(a) * wr);
      }
      ctx.closePath();
    };
    const splashWobble = age < 0.48 ? (1 - age / 0.48) * 0.11 : (surge > 0 ? surge * 0.06 : 0);

    const grad = ctx.createRadialGradient(0, 0, 4, 0, 0, curR);
    if (v.evolved) {
      grad.addColorStop(0, `rgba(147, 51, 234, ${(0.36 + surge * 0.16).toFixed(2)})`);
      grad.addColorStop(0.52, 'rgba(16, 185, 129, 0.23)');
      grad.addColorStop(0.88, 'rgba(88, 28, 135, 0.14)');
      grad.addColorStop(1, 'rgba(16, 185, 129, 0)');
    } else {
      grad.addColorStop(0, `rgba(52, 211, 153, ${(0.20 + surge * 0.14).toFixed(2)})`);
      grad.addColorStop(0.58, 'rgba(16, 185, 129, 0.11)');
      grad.addColorStop(1, 'rgba(16, 185, 129, 0)');
    }
    ctx.fillStyle = grad;
    drawLiquidContour(curR, splashWobble);
    ctx.fill();

    // Splash / Surge outward corrosive ripple wave
    if (age < 0.34 || surge > 0.02) {
      const rp = age < 0.34 ? growP : (1 - surge);
      ctx.strokeStyle = v.evolved ? `rgba(216, 180, 254, ${(0.72 * (1 - rp)).toFixed(2)})` : `rgba(110, 231, 183, ${(0.72 * (1 - rp)).toFixed(2)})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, Math.max(4, curR * (0.28 + 0.72 * rp)), 0, Math.PI * 2); ctx.stroke();
    }

    // Rotating Gu-Poison Rune Geometry (scales smoothly with curR)
    ctx.save(); ctx.rotate(-elapsed * (v.evolved ? 1.15 : 0.55));
    const runePulse = 1 + (v.tickPulse || 0) * 0.25;
    ctx.strokeStyle = v.evolved ? `rgba(216, 180, 254, ${Math.min(0.85, 0.56 * runePulse).toFixed(2)})` : `rgba(74, 222, 128, ${Math.min(0.68, 0.36 * runePulse).toFixed(2)})`;
    ctx.lineWidth = v.evolved ? 1.9 : 1.3;
    const sides = v.evolved ? 8 : 6;
    ctx.beginPath();
    for (let k = 0; k < sides; k++) {
      const a = (k / sides) * Math.PI * 2;
      if (k === 0) ctx.moveTo(Math.cos(a) * curR * 0.84, Math.sin(a) * curR * 0.84);
      else ctx.lineTo(Math.cos(a) * curR * 0.84, Math.sin(a) * curR * 0.84);
    }
    ctx.closePath(); ctx.stroke();
    for (let k = 0; k < 3; k++) {
      const a0 = (k * Math.PI * 2) / 3;
      ctx.beginPath(); ctx.arc(0, 0, curR * 0.62, a0, a0 + 1.35); ctx.stroke();
    }
    ctx.restore();

    if (v.evolved) {
      // 超武【幽冥万蛊天幕】专属：双层紫青鬼火阵边 + 中心幽冥毒蛊图腾印 + 4只穿梭游动的荧光灵蛊幻影！
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.68)';
      ctx.lineWidth = 2.4;
      drawLiquidContour(Math.max(3, curR - 1.5), splashWobble);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(94, 234, 212, 0.52)';
      ctx.lineWidth = 1.4; ctx.setLineDash([10, 5]);
      ctx.beginPath(); ctx.arc(0, 0, curR * 0.44, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      // Swimming spectral Gu spirits inside evolved abyss
      for (let g = 0; g < 4; g++) {
        const ga = elapsed * (1.8 + (g % 2) * 0.5) * (g % 2 === 0 ? 1 : -1) + g * 1.57 + v.x * 0.02;
        const gr = curR * (0.34 + (g % 2) * 0.28);
        const gx = Math.cos(ga) * gr, gy = Math.sin(ga) * gr;
        const tang = ga + (g % 2 === 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
        ctx.save(); ctx.translate(gx, gy); ctx.rotate(tang);
        ctx.strokeStyle = 'rgba(192, 132, 252, 0.52)'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(0, 0); ctx.stroke();
        ctx.fillStyle = '#5eead4';
        ctx.beginPath(); ctx.ellipse(2, 0, 4.2, 2.4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    } else {
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.44)';
      ctx.lineWidth = 1.6;
      if (splashWobble <= 0.004) ctx.setLineDash([8, 5]);
      drawLiquidContour(Math.max(3, curR - 1.5), splashWobble);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Translucent rising & POPPING poison bubbles (swell -> pop into surface ripple ring!)
    const bubs = v.evolved ? 7 : 4;
    for (let b = 0; b < bubs; b++) {
      const ph = (((elapsed * (v.evolved ? 1.25 : 0.9) + b * 0.37 + Math.abs(v.x || 0) * 0.01) % 1) + 1) % 1;
      const ba = b * 1.7 + v.x * 0.03;
      const br = curR * (0.22 + (b % 3) * 0.23);
      const bx = Math.cos(ba) * br;
      if (ph < 0.74) {
        const subP = ph / 0.74;
        const by = Math.sin(ba) * br - subP * 8;
        const rad = Math.max(0.8, 1.8 + Math.sin(subP * Math.PI * 0.85) * (v.evolved ? 4.2 : 3.0));
        ctx.strokeStyle = v.evolved && b % 2 === 0
          ? `rgba(216, 180, 254, ${(0.65 * (1 - subP * 0.35)).toFixed(2)})`
          : `rgba(167, 243, 208, ${(0.58 * (1 - subP * 0.35)).toFixed(2)})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.arc(bx, by, rad, 0, Math.PI * 2); ctx.stroke();
      } else {
        // Bubble pop ripple on liquid surface!
        const popP = (ph - 0.74) / 0.26;
        const by = Math.sin(ba) * br - 8;
        const ripR = (v.evolved ? 5 : 3.8) * (1 + popP * 1.35);
        ctx.strokeStyle = `rgba(167, 243, 208, ${(0.55 * (1 - popP)).toFixed(2)})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.ellipse(bx, by, ripR, ripR * 0.55, 0, 0, Math.PI * 2); ctx.stroke();
      }
    }
    ctx.restore();
  }

  // 2. PLAYER FRIENDLY GROUND LAYER: Dan Fire Zones (基础《三昧丹火阵》橙金炉火 vs 仙器超武【红莲业火海】盛放十二品赤金红莲台；带触地轰燃扩散、火脉律动、叠火催旺与余烬收拢动画！)
  const fireDensityScale = fireZones.length > 4 ? Math.max(0.48, 4 / fireZones.length) : 1;
  for (const f of fireZones) {
    const sx = toSX(f.x), sy = toSY(f.y);
    if (sx < -f.r - 22 || sx > viewW + f.r + 22 || sy < -f.r - 22 || sy > viewH + f.r + 22) continue;
    const age = f.age ?? 1;
    const growP = Math.min(1, age / 0.26);
    const over = growP < 1 ? (0.24 + 0.76 * (1 - Math.pow(1 - growP, 3)) + Math.sin(growP * Math.PI) * 0.08) : 1;
    const endShrink = f.life < 0.45 ? (0.82 + 0.18 * Math.max(0, f.life / 0.45)) : 1;
    const surge = f.surge || 0;
    const breath = 1 + Math.sin(age * 7 + f.x * 0.02) * 0.025 + surge * 0.07;
    const curR = Math.max(6, f.r * over * endShrink * breath);
    const fade = Math.min(1, f.life / 0.5) * (0.50 + 0.50 * growP) * fireDensityScale;
    ctx.save(); ctx.translate(sx, sy); ctx.globalAlpha = fade;
    const grad = ctx.createRadialGradient(0, 0, 4, 0, 0, curR);
    if (f.evolved) {
      grad.addColorStop(0, `rgba(225, 29, 72, ${(0.36 + surge * 0.18).toFixed(2)})`);
      grad.addColorStop(0.48, 'rgba(249, 115, 22, 0.23)');
      grad.addColorStop(0.85, 'rgba(250, 204, 21, 0.12)');
      grad.addColorStop(1, 'rgba(225, 29, 72, 0)');
    } else {
      grad.addColorStop(0, `rgba(249, 115, 22, ${(0.21 + surge * 0.16).toFixed(2)})`);
      grad.addColorStop(0.55, 'rgba(245, 158, 11, 0.12)');
      grad.addColorStop(1, 'rgba(245, 158, 11, 0)');
    }
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(0, 0, curR, 0, Math.PI * 2); ctx.fill();

    // Ignition Flash Core & Re-ignition Surge Wave
    if (age < 0.26) {
      const flashA = (1 - growP) * 0.75;
      ctx.fillStyle = `rgba(254, 249, 195, ${flashA.toFixed(2)})`;
      ctx.beginPath(); ctx.arc(0, 0, curR * (0.55 - growP * 0.32), 0, Math.PI * 2); ctx.fill();
    }
    if (surge > 0.02) {
      const sp = 1 - surge;
      ctx.strokeStyle = `rgba(254, 240, 138, ${(0.78 * surge).toFixed(2)})`;
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(0, 0, Math.max(4, curR * (0.24 + 0.76 * sp)), 0, Math.PI * 2); ctx.stroke();
    }

    // Rotating Xianxia Lotus Geometry (unfurls outward with curR)
    ctx.save(); ctx.rotate(elapsed * (f.evolved ? 1.05 : 0.55));
    const petals = f.evolved ? 12 : 6;
    const tickGlow = 1 + (f.tickPulse || 0) * 0.24;
    for (let k = 0; k < petals; k++) {
      ctx.rotate((Math.PI * 2) / petals);
      if (f.evolved) {
        ctx.fillStyle = 'rgba(244, 63, 94, 0.18)';
        ctx.strokeStyle = `rgba(253, 224, 71, ${Math.min(0.85, 0.55 * tickGlow).toFixed(2)})`;
        ctx.lineWidth = 1.5;
      } else {
        ctx.strokeStyle = `rgba(251, 146, 60, ${Math.min(0.68, 0.36 * tickGlow).toFixed(2)})`;
        ctx.lineWidth = 1.3;
      }
      ctx.beginPath();
      ctx.moveTo(0, -curR * 0.20);
      ctx.quadraticCurveTo(curR * 0.24, -curR * 0.58, 0, -curR * 0.88);
      ctx.quadraticCurveTo(-curR * 0.24, -curR * 0.58, 0, -curR * 0.20);
      if (f.evolved) ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    if (f.evolved) {
      // 超武【红莲业火海】中心盛放赤金莲芯台 + 反向鎏金符环
      ctx.save(); ctx.rotate(-elapsed * 1.35);
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.62)'; ctx.lineWidth = 1.6;
      for (let k = 0; k < 6; k++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, -4); ctx.quadraticCurveTo(8, -curR * 0.26, 0, -curR * 0.42); ctx.quadraticCurveTo(-8, -curR * 0.26, 0, -4);
        ctx.stroke();
      }
      ctx.restore();
      ctx.fillStyle = 'rgba(254, 240, 138, 0.68)';
      ctx.beginPath(); ctx.arc(0, 0, 5.5 + Math.sin(elapsed * 10) * 1.2 + surge * 2.5, 0, Math.PI * 2); ctx.fill();
    }

    // Double-layered crisp rim
    ctx.strokeStyle = f.evolved ? 'rgba(251, 113, 133, 0.68)' : 'rgba(251, 146, 60, 0.44)';
    ctx.lineWidth = f.evolved ? 2.4 : 1.8;
    ctx.beginPath(); ctx.arc(0, 0, Math.max(3, curR - 1.5), 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = f.evolved ? 'rgba(253, 224, 71, 0.52)' : 'rgba(254, 240, 138, 0.34)';
    ctx.lineWidth = 1.2; ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.arc(0, 0, curR * 0.72, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);

    // Sculpted dual-layer dancing flame tongues around perimeter (leap up on ignition & flare higher on surge!)
    const flames = f.evolved ? 10 : 6;
    const tongueGrow = (0.42 + 0.58 * growP) * (1 + surge * 0.45);
    for (let k = 0; k < flames; k++) {
      const a = (k / flames) * Math.PI * 2 + elapsed * (f.evolved ? 1.45 : 1.1);
      const fr = curR * 0.84;
      const fx = Math.cos(a) * fr, fy = Math.sin(a) * fr;
      const sway = Math.sin(elapsed * 9 + k * 1.7) * 2.6;
      const fh = ((f.evolved ? 16 : 10) + Math.sin(elapsed * 12 + k * 2.3) * 3.8) * tongueGrow;
      ctx.fillStyle = f.evolved ? 'rgba(225, 29, 72, 0.60)' : 'rgba(249, 115, 22, 0.48)';
      ctx.beginPath();
      ctx.moveTo(fx - 4.6, fy + 2);
      ctx.quadraticCurveTo(fx - 2 + sway * 0.4, fy - fh * 0.55, fx + sway, fy - fh);
      ctx.quadraticCurveTo(fx + 3 + sway * 0.4, fy - fh * 0.5, fx + 4.6, fy + 2);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(254, 240, 138, 0.72)';
      ctx.beginPath();
      ctx.moveTo(fx - 2.2, fy + 1);
      ctx.quadraticCurveTo(fx + sway * 0.5, fy - fh * 0.68, fx + 2.2, fy + 1);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  // 2a. FRIENDLY GROUND LAYER: Thunder Fields (精绘雷池余威：带展开动画的紫电法阵 + 内部跃动电弧)
  for (const tf of thunderFields) {
    const sx = toSX(tf.x), sy = toSY(tf.y);
    if (sx < -tf.r - 16 || sx > viewW + tf.r + 16 || sy < -tf.r - 16 || sy > viewH + tf.r + 16) continue;
    const tfGrow = Math.min(1, (tf.age ?? 1) / 0.22);
    const curTfR = Math.max(6, tf.r * (0.30 + 0.70 * (1 - Math.pow(1 - tfGrow, 3))));
    const fade = Math.min(1, tf.life / 0.5);
    ctx.save(); ctx.translate(sx, sy); ctx.globalAlpha = fade;
    const grad = ctx.createRadialGradient(0, 0, 4, 0, 0, curTfR);
    grad.addColorStop(0, 'rgba(216, 180, 254, 0.22)');
    grad.addColorStop(0.6, 'rgba(139, 92, 246, 0.11)');
    grad.addColorStop(1, 'rgba(139, 92, 246, 0.0)');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(0, 0, curTfR, 0, Math.PI * 2); ctx.fill();
    // Rotating hexagonal rune ring
    ctx.save(); ctx.rotate(-elapsed * 1.4);
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.45)'; ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      if (k === 0) ctx.moveTo(Math.cos(a) * curTfR * 0.86, Math.sin(a) * curTfR * 0.86);
      else ctx.lineTo(Math.cos(a) * curTfR * 0.86, Math.sin(a) * curTfR * 0.86);
    }
    ctx.closePath(); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = 'rgba(233, 213, 255, 0.42)';
    ctx.lineWidth = 1.6; ctx.setLineDash([7, 5]);
    ctx.beginPath(); ctx.arc(0, 0, Math.max(2, curTfR - 1.5), 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    // 3 crackling internal micro-arcs
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.62)'; ctx.lineWidth = 1.4;
    for (let k = 0; k < 3; k++) {
      const a1 = elapsed * 3.5 + k * 2.1, a2 = a1 + 1.5;
      const r1 = curTfR * 0.35, r2 = curTfR * 0.78;
      const x1 = Math.cos(a1) * r1, y1 = Math.sin(a1) * r1;
      const x2 = Math.cos(a2) * r2, y2 = Math.sin(a2) * r2;
      const mx = (x1 + x2) * 0.5 + Math.sin(elapsed * 32 + k * 7) * 8;
      const my = (y1 + y2) * 0.5 + Math.cos(elapsed * 29 + k * 5) * 8;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(mx, my); ctx.lineTo(x2, y2); ctx.stroke();
    }
    ctx.restore();
  }

  // 2b. FRIENDLY GROUND ARTS: 离火流炎环 (区分基础炎环 / 双环焚浪) & 爆炎火莲 (区分基础八瓣莲 / 漫天绯红飞莲 / 聚炎炼狱火漩涡)
  for (const fr of fireRings) {
    const sx = toSX(fr.x), sy = toSY(fr.y);
    const ratio = Math.max(0, fr.life / fr.maxLife);
    const isDbl = !!fr.doubleBranch;
    ctx.save(); ctx.translate(sx, sy); ctx.globalAlpha = ratio * (isDbl ? 0.90 : 0.78);
    ctx.strokeStyle = isDbl ? 'rgba(225, 29, 72, 0.75)' : 'rgba(234, 88, 12, 0.65)';
    ctx.lineWidth = (isDbl ? 14 : 10) * ratio + 3;
    ctx.beginPath(); ctx.arc(0, 0, fr.r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = isDbl ? '#fde047' : '#fb923c';
    ctx.lineWidth = (isDbl ? 6 : 4.5) * ratio + 1.5;
    ctx.beginPath(); ctx.arc(0, 0, fr.r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, Math.max(2, fr.r - 2), 0, Math.PI * 2); ctx.stroke();
    if (isDbl) {
      ctx.strokeStyle = 'rgba(251, 146, 60, 0.62)'; ctx.lineWidth = 2.2; ctx.setLineDash([12, 6]);
      ctx.beginPath(); ctx.arc(0, 0, Math.max(6, fr.r * 0.80), 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    }
    const crests = isDbl ? 14 : 10;
    for (let k = 0; k < crests; k++) {
      const a = (k / crests) * Math.PI * 2 + elapsed * (isDbl ? 5.2 : 3.8);
      const cx = Math.cos(a) * fr.r, cy = Math.sin(a) * fr.r;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(a + Math.PI * 0.35);
      ctx.fillStyle = isDbl && k % 2 === 0 ? '#fb7185' : '#fde047';
      const ch = isDbl ? 9 : 6;
      ctx.beginPath(); ctx.moveTo(0, -ch); ctx.quadraticCurveTo(6, 0, 0, ch + 1); ctx.quadraticCurveTo(-3.5, 0, 0, -ch); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }
  for (const fl of fireLotuses) {
    const tx = toSX(fl.tx), ty = toSY(fl.ty);
    const maxF = fl.maxFuse || 0.45;
    const charge = fl.fuse !== undefined ? Math.min(1, Math.max(0, 1 - fl.fuse / maxF)) : 0.4;
    const landed = fl.flyT >= fl.flyDur;
    ctx.save();
    if (fl.vortex && landed) {
      // 形态质变【聚炎炼狱莲】：落地化作高速向内卷入的暗红黑金炼狱火漩涡！
      const vg = ctx.createRadialGradient(tx, ty, 4, tx, ty, fl.r);
      vg.addColorStop(0, 'rgba(254, 240, 138, 0.52)');
      vg.addColorStop(0.28, 'rgba(225, 29, 72, 0.42)');
      vg.addColorStop(0.72, 'rgba(124, 45, 18, 0.24)');
      vg.addColorStop(1, 'rgba(124, 45, 18, 0)');
      ctx.fillStyle = vg; ctx.beginPath(); ctx.arc(tx, ty, fl.r, 0, Math.PI * 2); ctx.fill();
      // 6 inward-spiraling fire vortex arms
      ctx.save(); ctx.translate(tx, ty); ctx.rotate(-elapsed * 8.5);
      for (let arm = 0; arm < 6; arm++) {
        ctx.rotate(Math.PI / 3);
        ctx.strokeStyle = arm % 2 === 0 ? 'rgba(253, 224, 71, 0.82)' : 'rgba(244, 63, 94, 0.82)';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(6, 0);
        ctx.quadraticCurveTo(fl.r * 0.45, fl.r * 0.36, fl.r * 0.92, 0);
        ctx.stroke();
      }
      ctx.restore();
      // Contracting gravity fire ring
      const pullR = fl.r * (1 - ((elapsed * 2.4) % 1) * 0.78);
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.65)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(tx, ty, pullR, 0, Math.PI * 2); ctx.stroke();
    } else {
      const lg = ctx.createRadialGradient(tx, ty, 4, tx, ty, fl.r);
      lg.addColorStop(0, fl.triple ? `rgba(244, 63, 94, ${(0.12 + charge * 0.18).toFixed(3)})` : `rgba(249, 115, 22, ${(0.08 + charge * 0.16).toFixed(3)})`);
      lg.addColorStop(1, 'rgba(249, 115, 22, 0)');
      ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(tx, ty, fl.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = fl.triple ? 'rgba(251, 113, 133, 0.62)' : 'rgba(251, 146, 60, 0.52)';
      ctx.lineWidth = 1.6; ctx.setLineDash([7, 5]);
      ctx.beginPath(); ctx.arc(tx, ty, fl.r, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    }
    // Sculpted Lotus Bloom
    const sx = toSX(fl.x), sy = toSY(fl.y);
    if (!landed && fl.triple) {
      // Flight flame ribbon for 漫天莲雨
      ctx.strokeStyle = 'rgba(251, 113, 133, 0.55)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(toSX(fl.sx), toSY(fl.sy)); ctx.quadraticCurveTo((toSX(fl.sx) + sx) * 0.5, sy - 18, sx, sy); ctx.stroke();
    }
    const lvScale = 1 + (fl.lv || 1) * 0.04;
    const swell = (1 + charge * (fl.vortex ? 0.52 : 0.35) + Math.sin(elapsed * 20) * 0.06) * lvScale;
    ctx.translate(sx, sy); ctx.scale(swell, swell); ctx.rotate(fl.spin);
    const outerCnt = fl.vortex ? 10 : (fl.triple ? 10 : 8);
    for (let k = 0; k < outerCnt; k++) {
      ctx.rotate((Math.PI * 2) / outerCnt);
      ctx.fillStyle = fl.vortex ? 'rgba(190, 18, 60, 0.92)' : (fl.triple ? 'rgba(244, 63, 94, 0.90)' : 'rgba(234, 88, 12, 0.88)');
      ctx.strokeStyle = fl.vortex ? '#fde047' : '#7c2d12'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(0, -2); ctx.quadraticCurveTo(5.8, -9, 0, fl.vortex ? -19 : -16); ctx.quadraticCurveTo(-5.8, -9, 0, -2); ctx.fill(); ctx.stroke();
    }
    ctx.rotate(-fl.spin * 0.6);
    for (let k = 0; k < 6; k++) {
      ctx.rotate(Math.PI / 3);
      ctx.fillStyle = fl.triple ? 'rgba(254, 240, 138, 0.95)' : 'rgba(251, 191, 36, 0.92)';
      ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1.0;
      ctx.beginPath(); ctx.moveTo(0, -1); ctx.quadraticCurveTo(3.6, -5, 0, -10.5); ctx.quadraticCurveTo(-3.6, -5, 0, -1); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = '#fffbeb';
    ctx.beginPath(); ctx.arc(0, 0, fl.vortex ? 5.5 : 4.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // 2b-2. IN-FLIGHT GROUND ZONE CASTS (丹火灵丸/红莲火种 & 碧玉毒囊/幽冥蛊瓮抛投弧线动画！)
  for (const zc of zoneCasts) {
    const p = Math.min(1, zc.flyT / Math.max(0.05, zc.flyDur));
    const sx0 = toSX(zc.sx), sy0 = toSY(zc.sy);
    const tx = toSX(zc.tx), ty = toSY(zc.ty);
    const cx = toSX(zc.x), cy = toSY(zc.y);
    const arcH = zc.kind === 'venom' ? 38 : 30;
    ctx.save();
    // Subtle ground landing rune ring growing in anticipation
    ctx.strokeStyle = zc.kind === 'fire'
      ? (zc.evolved ? 'rgba(251, 113, 133, 0.42)' : 'rgba(251, 146, 60, 0.35)')
      : (zc.evolved ? 'rgba(192, 132, 252, 0.42)' : 'rgba(52, 211, 153, 0.35)');
    ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.arc(tx, ty, zc.r * (0.20 + 0.32 * p), 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    // Ground shadow directly beneath airborne orb
    const gx = sx0 + (tx - sx0) * p, gy = sy0 + (ty - sy0) * p;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
    ctx.beginPath(); ctx.ellipse(gx, gy + 4, 7 * (1 - 0.35 * Math.sin(p * Math.PI)), 3.2, 0, 0, Math.PI * 2); ctx.fill();

    if (zc.kind === 'fire') {
      // Curved blazing comet ribbon trail
      const pPrev = Math.max(0, p - 0.28);
      const px0 = sx0 + (tx - sx0) * pPrev;
      const py0 = sy0 + (ty - sy0) * pPrev - Math.sin(pPrev * Math.PI) * arcH;
      const pMid = (p + pPrev) * 0.5;
      const mx = sx0 + (tx - sx0) * pMid;
      const my = sy0 + (ty - sy0) * pMid - Math.sin(pMid * Math.PI) * arcH;
      ctx.strokeStyle = zc.evolved ? 'rgba(244, 63, 94, 0.65)' : 'rgba(249, 115, 22, 0.62)';
      ctx.lineWidth = zc.evolved ? 6.5 : 5.0; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(px0, py0); ctx.quadraticCurveTo(mx, my, cx, cy); ctx.stroke();
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.85)';
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(px0, py0); ctx.quadraticCurveTo(mx, my, cx, cy); ctx.stroke();

      // Blazing Fire Seed / Crimson Lotus Meteor Core
      ctx.translate(cx, cy); ctx.rotate(zc.spin);
      const fg = ctx.createRadialGradient(0, 0, 2, 0, 0, zc.evolved ? 14 : 11);
      fg.addColorStop(0, '#fffbeb');
      fg.addColorStop(0.45, zc.evolved ? '#fb7185' : '#fb923c');
      fg.addColorStop(1, 'rgba(225, 29, 72, 0)');
      ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(0, 0, zc.evolved ? 14 : 11, 0, Math.PI * 2); ctx.fill();
      if (zc.evolved) {
        for (let k = 0; k < 6; k++) {
          ctx.rotate(Math.PI / 3);
          ctx.fillStyle = '#e11d48'; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(0, -2); ctx.quadraticCurveTo(4, -7, 0, -11); ctx.quadraticCurveTo(-4, -7, 0, -2); ctx.fill(); ctx.stroke();
        }
      }
      ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill();
    } else {
      // Dripping emerald / violet liquid droplets along parabolic lob
      for (let d = 1; d <= 3; d++) {
        const dp = Math.max(0, p - d * 0.085);
        if (dp <= 0) continue;
        const dx = sx0 + (tx - sx0) * dp;
        const dy = sy0 + (ty - sy0) * dp - Math.sin(dp * Math.PI) * arcH;
        ctx.fillStyle = zc.evolved ? `rgba(192, 132, 252, ${(0.72 - d * 0.18).toFixed(2)})` : `rgba(74, 222, 128, ${(0.72 - d * 0.18).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(dx, dy, 4.2 - d * 0.9, 0, Math.PI * 2); ctx.fill();
      }
      // Tumbling Jade Venom Gourd Sac / Abyssal Gu Jar
      ctx.translate(cx, cy); ctx.rotate(zc.spin * 0.85);
      const vg = ctx.createRadialGradient(-2, -2, 1, 0, 0, zc.evolved ? 11 : 9);
      if (zc.evolved) {
        vg.addColorStop(0, '#e9d5ff'); vg.addColorStop(0.55, '#9333ea'); vg.addColorStop(1, '#065f46');
      } else {
        vg.addColorStop(0, '#bbf7d0'); vg.addColorStop(0.55, '#10b981'); vg.addColorStop(1, '#064e3b');
      }
      ctx.fillStyle = vg; ctx.strokeStyle = zc.evolved ? '#5eead4' : '#052e16'; ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, 2, zc.evolved ? 8.5 : 7.0, zc.evolved ? 7.2 : 6.0, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, -5, zc.evolved ? 5.2 : 4.2, zc.evolved ? 4.0 : 3.2, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(-4, -1.5); ctx.lineTo(4, -1.5); ctx.stroke();
    }
    ctx.restore();
  }

  // 2c. REALM BREAKTHROUGH AURA LAYER (通透灵气环 / 冲天灵光柱，绘制在敌弹与角色下方不糊屏)
  for (const rv of realmVfxList) {
    const p = 1 - Math.max(0, rv.life / rv.maxLife);
    const fade = p < 0.15 ? (p / 0.15) : Math.max(0, 1 - (p - 0.15) / 0.85);
    const px = toSX(player.x), py = toSY(player.y);
    ctx.save();
    if (rv.isMajor) {
      // 大境界突破：柔和冲天灵光柱 + 双层扩散灵环
      const beamW = 66 * (1 - p * 0.35);
      const bg = ctx.createLinearGradient(px - beamW, 0, px + beamW, 0);
      bg.addColorStop(0, 'rgba(250, 204, 21, 0)');
      bg.addColorStop(0.32, `rgba(253, 224, 71, ${(0.18 * fade).toFixed(3)})`);
      bg.addColorStop(0.5, `rgba(254, 249, 195, ${(0.28 * fade).toFixed(3)})`);
      bg.addColorStop(0.68, `rgba(232, 121, 249, ${(0.16 * fade).toFixed(3)})`);
      bg.addColorStop(1, 'rgba(232, 121, 249, 0)');
      ctx.fillStyle = bg;
      ctx.fillRect(px - beamW, 0, beamW * 2, py + 28);

      // 外层金色扩散灵环
      const r1 = 24 + 225 * (1 - Math.pow(1 - p, 2.2));
      ctx.strokeStyle = `rgba(253, 224, 71, ${(0.62 * fade).toFixed(3)})`;
      ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.arc(px, py, r1, 0, Math.PI * 2); ctx.stroke();

      // 内层紫金符文扩散环
      const p2 = Math.max(0, (p - 0.08) / 0.92);
      const r2 = 16 + 165 * (1 - Math.pow(1 - p2, 2));
      ctx.save(); ctx.translate(px, py); ctx.rotate(p * 3.2);
      ctx.strokeStyle = `rgba(232, 121, 249, ${(0.52 * fade).toFixed(3)})`;
      ctx.lineWidth = 2.2; ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.arc(0, 0, r2, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]); ctx.restore();
    } else {
      // 小境界突破：柔和青金灵气扩散光环 + 温润内晕
      const r1 = 20 + 130 * (1 - Math.pow(1 - p, 2.1));
      const g = ctx.createRadialGradient(px, py, 6, px, py, r1);
      g.addColorStop(0, `rgba(94, 234, 212, ${(0.16 * fade).toFixed(3)})`);
      g.addColorStop(0.75, `rgba(250, 204, 21, ${(0.08 * fade).toFixed(3)})`);
      g.addColorStop(1, 'rgba(94, 234, 212, 0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(px, py, r1, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = `rgba(94, 234, 212, ${(0.55 * fade).toFixed(3)})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(px, py, r1, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = `rgba(253, 224, 71, ${(0.45 * fade).toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(px, py, r1 * 0.72, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
  }

  // Friendly Shockwaves (按功法与进阶形态完全差异化渲染：狮子吼声波弧 / 太古蛙鸣法相裂空 / 震地重踏龟裂 / 泰山压顶五岳法相 / 万钧镇魂巨钟 / 天降镇岳十字剑裂)
  for (const s of shockwaves) {
    if (s.isEnemy) continue;
    const sx = toSX(s.x), sy = toSY(s.y);
    const ratio = Math.max(0, s.life / s.maxLife);
    const prog = 1 - ratio;
    const maxAlpha = s.subtle ? 0.44 : 0.90;
    const col = s.color || '#fde047';
    ctx.save(); ctx.translate(sx, sy);

    if (s.style === 'roar' || s.style === 'super_roar') {
      const isSuper = s.style === 'super_roar';
      // 圣体【狮子吼 / 太古蛙鸣】：多段扩音气浪弧 + 超武专属太古蛙尊咆哮法相 & 紫金虚空破碎裂痕！
      if (isSuper) {
        ctx.save();
        ctx.globalAlpha = Math.min(0.85, ratio * 1.15);
        const totScale = 1.05 + prog * 0.55;
        ctx.translate(0, -28 - prog * 14);
        ctx.scale(totScale, totScale);
        // Translucent Golden Primordial Frog Deity Phantom roaring!
        ctx.fillStyle = 'rgba(250, 204, 21, 0.16)';
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(0, 0, 34, Math.PI * 0.85, Math.PI * 2.15);
        ctx.quadraticCurveTo(34, 24, 0, 26); ctx.quadraticCurveTo(-34, 24, -30, 14); ctx.closePath(); ctx.fill(); ctx.stroke();
        // Glowing deity frog eyes
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(-15, -26, 7.5, 0, Math.PI * 2); ctx.arc(15, -26, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath(); ctx.arc(-15, -26, 3.2, 0, Math.PI * 2); ctx.arc(15, -26, 3.2, 0, Math.PI * 2); ctx.fill();
        // Wide roaring mouth emitting golden sound rays
        ctx.fillStyle = 'rgba(244, 63, 94, 0.42)';
        ctx.beginPath(); ctx.ellipse(0, 2, 19, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();

        // Void-shattering jagged purple-gold spatial cracks tearing outward!
        ctx.globalAlpha = ratio * 0.92;
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2 + 0.2;
          const r1 = s.r * 0.45, r2 = s.r * 0.76, r3 = s.r * 1.04;
          ctx.strokeStyle = k % 2 === 0 ? '#e879f9' : '#fde047';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
          ctx.lineTo(Math.cos(a + 0.09) * r2, Math.sin(a + 0.09) * r2);
          ctx.lineTo(Math.cos(a - 0.06) * r3, Math.sin(a - 0.06) * r3);
          ctx.stroke();
        }
      }
      // Segmented multi-arc acoustic soundwaves (distinct from solid circles!)
      const segCnt = isSuper ? 8 : 6;
      for (let ring = 0; ring < 2; ring++) {
        const rr = Math.max(8, s.r * (ring === 0 ? 1 : 0.74));
        ctx.globalAlpha = ratio * maxAlpha * (ring === 0 ? 1 : 0.62);
        ctx.strokeStyle = ring === 0 ? (isSuper ? '#fb7185' : '#fde047') : '#fef9c3';
        ctx.lineWidth = (isSuper ? 5.5 : (3.2 + (s.lv || 1) * 0.35)) * (ring === 0 ? 1 : 0.65);
        for (let k = 0; k < segCnt; k++) {
          const a0 = (k / segCnt) * Math.PI * 2 + elapsed * 1.6 * (ring === 0 ? 1 : -1);
          ctx.beginPath(); ctx.arc(0, 0, rr, a0, a0 + (Math.PI * 2) / segCnt - 0.26); ctx.stroke();
        }
      }
    } else if (s.style === 'stomp' || s.style === 'stomp_crush') {
      const isCrush = s.style === 'stomp_crush';
      // 圣体【震地重踏 / 泰山压顶震】：多边形碎裂大地 + 放射岩浆龟裂纹 + 泰山五岳镇落法相！
      ctx.globalAlpha = ratio * 0.92;
      const rays = isCrush ? 12 : 8;
      // Jagged outer polygonal crater rim (not a smooth circle!)
      ctx.strokeStyle = isCrush ? '#fb923c' : '#d97706';
      ctx.lineWidth = isCrush ? 4.2 : 3.0;
      ctx.beginPath();
      for (let k = 0; k <= rays * 2; k++) {
        const a = (k / (rays * 2)) * Math.PI * 2;
        const jr = s.r * (k % 2 === 0 ? 1.0 : 0.91);
        if (k === 0) ctx.moveTo(Math.cos(a) * jr, Math.sin(a) * jr);
        else ctx.lineTo(Math.cos(a) * jr, Math.sin(a) * jr);
      }
      ctx.stroke();
      // Radiating branching earth fissures
      for (let k = 0; k < rays; k++) {
        const a = (k / rays) * Math.PI * 2 + 0.35;
        const m1 = s.r * 0.48, m2 = s.r * 0.98;
        ctx.strokeStyle = isCrush ? '#fef08a' : '#fbbf24';
        ctx.lineWidth = isCrush ? 2.8 : 2.0;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 12, Math.sin(a) * 12);
        ctx.lineTo(Math.cos(a + 0.11) * m1, Math.sin(a + 0.11) * m1);
        ctx.lineTo(Math.cos(a - 0.05) * m2, Math.sin(a - 0.05) * m2);
        ctx.stroke();
      }
      if (isCrush) {
        // 进阶【泰山压顶震】：巍峨金色五岳山峰法相虚影轰然镇落！
        const dropY = -Math.max(0, (0.35 - prog) * 130);
        ctx.save();
        ctx.translate(0, dropY);
        ctx.globalAlpha = Math.min(0.88, ratio * 1.2);
        const mg = ctx.createLinearGradient(0, -68, 0, 14);
        mg.addColorStop(0, 'rgba(254, 240, 138, 0.72)');
        mg.addColorStop(0.55, 'rgba(217, 119, 6, 0.38)');
        mg.addColorStop(1, 'rgba(120, 53, 15, 0.08)');
        ctx.fillStyle = mg; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(-64, 14); ctx.lineTo(-42, -32); ctx.lineTo(-24, -14);
        ctx.lineTo(0, -66); ctx.lineTo(24, -14); ctx.lineTo(42, -32); ctx.lineTo(64, 14);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
    } else if (s.style === 'bell_pulse' || s.style === 'bell_break' || s.style === 'bell_drop') {
      const isDrop = s.style === 'bell_drop';
      ctx.globalAlpha = ratio * 0.92;
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = isDrop ? 4.8 : 2.8;
      ctx.beginPath(); ctx.arc(0, 0, s.r, 0, Math.PI * 2); ctx.stroke();
      // Orbiting golden Dharma chime rune nodes on wave perimeter
      const nodes = isDrop ? 8 : 6;
      for (let k = 0; k < nodes; k++) {
        const a = (k / nodes) * Math.PI * 2 + prog * 1.4;
        const nx = Math.cos(a) * s.r, ny = Math.sin(a) * s.r;
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(nx, ny, isDrop ? 4.5 : 3.2, 0, Math.PI * 2); ctx.fill();
      }
      if (isDrop || s.style === 'bell_break') {
        // 破盾 / 进阶【万钧镇魂钟】：巨型赤金古钟法相真身轰然镇落战场！
        const bScale = isDrop ? 2.25 : 1.35;
        const slamY = -Math.max(0, (0.28 - prog) * 160);
        ctx.save(); ctx.translate(0, slamY); ctx.scale(bScale, bScale);
        ctx.globalAlpha = Math.min(0.9, ratio * 1.25);
        ctx.fillStyle = 'rgba(245, 158, 11, 0.24)';
        ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-26, 18); ctx.quadraticCurveTo(-24, -22, 0, -28);
        ctx.quadraticCurveTo(24, -22, 26, 18); ctx.quadraticCurveTo(0, 25, -26, 18);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, -30, 4.5, Math.PI, 0); ctx.stroke();
        ctx.restore();
      }
    } else if (s.style === 'sword_drop') {
      // 进阶【天降镇岳剑】插地裂波：金色十字剑芒裂痕 + 八角镇岳剑印！
      ctx.globalAlpha = ratio * 0.92;
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 3.2;
      for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) / 2 + Math.PI / 4;
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * s.r * 1.12, Math.sin(a) * s.r * 1.12);
        ctx.stroke();
      }
      ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        if (k === 0) ctx.moveTo(Math.cos(a) * s.r, Math.sin(a) * s.r);
        else ctx.lineTo(Math.cos(a) * s.r, Math.sin(a) * s.r);
      }
      ctx.closePath(); ctx.stroke();
    } else if (s.style === 'plague_burst') {
      // 进阶【瘟疫毒爆蛊】：紫绿双色剧毒瘴气爆裂环
      ctx.globalAlpha = ratio * 0.88;
      ctx.strokeStyle = '#a855f7'; ctx.lineWidth = 5.5 * ratio + 2;
      ctx.beginPath(); ctx.arc(0, 0, s.r, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 2.4; ctx.setLineDash([9, 5]);
      ctx.beginPath(); ctx.arc(0, 0, s.r * 0.82, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    } else if (s.style === 'star_burst') {
      // 进阶【星爆分裂珠】：六芒金青星爆光轮
      ctx.globalAlpha = ratio * 0.92;
      ctx.strokeStyle = '#67e8f9'; ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        const rr = s.r * (k % 2 === 0 ? 1.08 : 0.48);
        if (k === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
        else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.closePath(); ctx.stroke();
    } else {
      ctx.globalAlpha = ratio * maxAlpha;
      ctx.strokeStyle = col; ctx.lineWidth = (s.subtle ? 5 : 10) * ratio + 2;
      ctx.globalAlpha = ratio * maxAlpha * 0.28;
      ctx.beginPath(); ctx.arc(0, 0, s.r, 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = ratio * maxAlpha;
      ctx.strokeStyle = col; ctx.lineWidth = (s.subtle ? 2.2 : 3.6) * ratio + 1;
      ctx.beginPath(); ctx.arc(0, 0, s.r, 0, Math.PI * 2); ctx.stroke();
      if (!s.subtle && s.r > 22) {
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(0, 0, Math.max(4, s.r - 2.5), 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = ratio * maxAlpha * 0.48;
        ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.setLineDash([12, 9]);
        ctx.beginPath(); ctx.arc(0, 0, s.r * 0.78, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
      }
    }
    ctx.restore();
  }

  // Gems (高对比度经验灵珠：柔和光晕 + 深色描边 + 明亮晶核，绘制在毒火地面之上)
  for (const g of gems) {
    const sx = toSX(g.x), sy = toSY(g.y);
    if (sx < -24 || sx > viewW + 24 || sy < -24 || sy > viewH + 24) continue;
    const pulse = g.tier >= 2 ? (1 + Math.sin(elapsed * 6 + g.x * 0.05) * 0.1) : 1;
    const sz = (g.tier === 3 ? 10 : (g.tier === 2 ? 7.8 : 6.2)) * pulse;
    const fillCol = g.tier === 3 ? '#fde047' : (g.tier === 2 ? '#d8b4fe' : '#5eead4');
    const glowCol = g.tier === 3 ? 'rgba(250, 204, 21, 0.32)' : (g.tier === 2 ? 'rgba(192, 132, 252, 0.28)' : 'rgba(45, 212, 191, 0.24)');
    ctx.fillStyle = glowCol;
    ctx.beginPath(); ctx.arc(sx, sy, sz * 1.45, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = fillCol;
    ctx.strokeStyle = '#09111f';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(sx, sy - sz); ctx.lineTo(sx + sz * 0.82, sy); ctx.lineTo(sx, sy + sz); ctx.lineTo(sx - sz * 0.82, sy); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
    ctx.beginPath(); ctx.moveTo(sx, sy - sz * 0.52); ctx.lineTo(sx + sz * 0.32, sy - sz * 0.05); ctx.lineTo(sx, sy + sz * 0.22); ctx.lineTo(sx - sz * 0.32, sy - sz * 0.05); ctx.closePath(); ctx.fill();
  }

  // Pickups (高辨识度掉落物：呼吸外光环 + 深色底托 + 彩色粗描边 + 清晰标签，绘制在毒火之上)
  for (const p of pickups) {
    const sx = toSX(p.x), sy = toSY(p.y) + Math.sin(p.bob) * 3.5;
    const isPill = p.kind.startsWith('pill_');
    const accent = p.kind === 'chest' ? '#facc15'
      : (p.kind === 'magnet' ? '#38bdf8'
        : (p.kind === 'pill_demon' ? '#f43f5e'
          : (p.kind === 'pill_fury' ? '#fb923c' : '#4ade80')));
    const icon = p.kind === 'heal' ? '🪷' : (p.kind === 'magnet' ? '💎' : (p.kind === 'chest' ? '🎁' : (p.kind === 'pill_heal' ? '💚' : (p.kind === 'pill_fury' ? '🟠' : '🩸'))));
    const label = p.kind === 'heal' ? '回血' : (p.kind === 'magnet' ? '吸星' : (p.kind === 'chest' ? '宝箱' : (p.kind === 'pill_heal' ? '回春仙丹' : (p.kind === 'pill_fury' ? '狂暴灵丹' : '血煞魔丹'))));
    const haloR = 23 + Math.sin(elapsed * 5 + p.bob) * 3;
    ctx.save();
    // Pulsing outer beacon ring
    ctx.strokeStyle = accent; ctx.globalAlpha = 0.45; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(sx, sy, haloR, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;
    // High-contrast dark obsidian backing + crisp colored rim
    ctx.fillStyle = 'rgba(9, 15, 28, 0.88)';
    ctx.strokeStyle = accent; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(sx, sy, 18.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Icon
    ctx.font = '21px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(icon, sx, sy + 1);
    // Crisp outlined label above badge
    ctx.font = '800 10.5px sans-serif';
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(9, 15, 28, 0.92)';
    ctx.strokeText(label, sx, sy - 25);
    ctx.fillStyle = isPill ? '#f8fafc' : accent;
    ctx.fillText(label, sx, sy - 25);
    ctx.restore();
  }

  // Afterimages & 疾风·神品 Taunt Decoys
  for (const a of afterimages) drawSpriteNailong(toSX(a.x), toSY(a.y), a.facing, player.animTime, true, false, false, false, a.life * 2.1);
  if (typeof dashDecoys !== 'undefined' && dashDecoys.length > 0) {
    for (const dc of dashDecoys) {
      const dsx = toSX(dc.x), dsy = toSY(dc.y);
      const ratio = Math.max(0, dc.life / Math.max(0.1, dc.maxLife));
      ctx.save();
      ctx.strokeStyle = `rgba(94, 234, 212, ${(0.42 + Math.sin(elapsed * 9) * 0.16).toFixed(2)})`;
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 5]);
      ctx.beginPath(); ctx.arc(dsx, dsy, 38, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = '#5eead4'; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.arc(dsx, dsy, 42, -Math.PI / 2, -Math.PI / 2 + ratio * Math.PI * 2); ctx.stroke();
      ctx.restore();
      drawSpriteNailong(dsx, dsy, dc.facing, elapsed * 1.4, false, true, false, false, 0.58);
    }
  }

  // Solid World Obstacles (PNG Sprites with Varied Sizes, Aspect Ratios & Flip!)
  if (scene === 'world') {
    for (const o of obstacles) {
      const sx = toSX(o.x), sy = toSY(o.y);
      if (sx < -80 || sx > viewW + 80 || sy < -80 || sy > viewH + 80) continue;
      const sp = terrainSprites[o.kind];
      ctx.save(); ctx.translate(sx, sy);
      ctx.fillStyle = 'rgba(0,0,0,0.36)';
      ctx.beginPath(); ctx.ellipse(0, o.r * 0.72, o.r * 1.08 * (o.aspectX || 1), o.r * 0.44, 0, 0, Math.PI * 2); ctx.fill();
      if (sp && sp.ready && sp.img) {
        ctx.scale((o.flip || 1) * (o.aspectX || 1), 1);
        const drawSz = o.r * (o.kind === 'pine' ? 3.2 : (o.kind === 'stele' ? 3.0 : 2.55));
        ctx.drawImage(sp.img, -drawSz / 2, -drawSz * (o.kind === 'rock' ? 0.56 : 0.68), drawSz, drawSz);
      } else {
        ctx.fillStyle = o.kind === 'pine' ? '#065f46' : '#475569';
        ctx.beginPath(); ctx.arc(0, 0, o.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
  }

  // Enemies
  for (const e of enemies) {
    const sx = toSX(e.x), sy = toSY(e.y);
    if (sx < -90 || sx > viewW + 90 || sy < -90 || sy > viewH + 90) continue;
    drawEnemy(e, sx, sy);
  }

  // 九霄劫云压境 · 渐进遮怪迷雾层（绘制在怪物与障碍物之上、奶蛙与红色落雷预警圈之下：真正遮挡远处来袭怪物，同时保留落雷红圈公平可躲！）
  if (scene === 'world' && tribReadyTier && !player.endlessMode && (tribWrathTimer > 2.5 || tribWrathRatio > 0)) {
    const hx = toSX(player.x), hy = toSY(player.y);
    const maxDiag = Math.hypot(viewW * 0.5, viewH * 0.5) + Math.hypot(hx - viewW * 0.5, hy - viewH * 0.5);
    const preChill = Math.min(1, Math.max(0, (tribWrathTimer - 2.5) / 9.5));
    const w = tribWrathRatio;

    ctx.save();
    // 1. 天色渐沉压暗（宽限期后半段即开始浮现劫云压顶氛围）
    const skyDark = 0.08 * preChill + w * 0.34;
    if (skyDark > 0.005) {
      ctx.fillStyle = `rgba(8, 5, 20, ${skyDark.toFixed(3)})`;
      ctx.fillRect(0, 0, viewW, viewH);
    }

    // 2. 四周向内合拢的【九霄灰紫劫雾】遮罩（随劫压把清晰视野从全屏收窄至约 8.8 米半径，浓雾彻底遮挡外围妖兽！）
    if (w > 0.01) {
      const minClear = Math.min(176, Math.min(viewW, viewH) * 0.27);
      const startClear = maxDiag * 0.76;
      const clearR = startClear - (startClear - minClear) * Math.pow(w, 0.78);
      const denseR = clearR + Math.max(95, 240 * (1 - w * 0.52));
      const outerAlpha = Math.min(0.96, 0.42 + w * 0.54);

      const fg = ctx.createRadialGradient(hx, hy, Math.max(24, clearR * 0.78), hx, hy, Math.max(clearR + 40, denseR));
      fg.addColorStop(0, 'rgba(13, 9, 28, 0)');
      fg.addColorStop(0.32, `rgba(22, 14, 44, ${(outerAlpha * 0.42).toFixed(3)})`);
      fg.addColorStop(0.70, `rgba(17, 11, 35, ${(outerAlpha * 0.86).toFixed(3)})`);
      fg.addColorStop(1, `rgba(9, 6, 20, ${outerAlpha.toFixed(3)})`);
      ctx.fillStyle = fg;
      ctx.fillRect(0, 0, viewW, viewH);

      // 3. 视野边缘翻涌流动的立体劫云团（遮挡雾边蠢蠢欲动的妖兽轮廓）
      const puffCnt = 10;
      const puffAlpha = Math.min(0.82, 0.22 + w * 0.60);
      for (let i = 0; i < puffCnt; i++) {
        const dir = i % 2 === 0 ? 1 : -1;
        const a = (i / puffCnt) * Math.PI * 2 + elapsed * (0.14 + (i % 3) * 0.04) * dir;
        const pr = clearR * (0.98 + 0.08 * Math.sin(elapsed * 1.3 + i * 2.1)) + 34;
        const px = hx + Math.cos(a) * pr;
        const py = hy + Math.sin(a) * pr;
        const rad = 74 + (i % 3) * 26 + w * 38;
        const pg = ctx.createRadialGradient(px, py, 6, px, py, rad);
        pg.addColorStop(0, `rgba(36, 22, 68, ${puffAlpha.toFixed(3)})`);
        pg.addColorStop(0.55, `rgba(20, 12, 40, ${(puffAlpha * 0.62).toFixed(3)})`);
        pg.addColorStop(1, 'rgba(13, 9, 28, 0)');
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. 劫云深处游走爆闪的苍紫裂空电蛇（锐利分叉雷纹，天威危机感拉满，绝不糊中心视野）
      const flashBoost = Math.max(tribWrathFlash || 0, (w > 0.35 && Math.sin(elapsed * 6.3) > 0.92) ? 0.65 : 0);
      if (flashBoost > 0.05) {
        const boltSeed = Math.floor(elapsed * 10);
        for (let b = 0; b < 2; b++) {
          const ba = ((boltSeed * 2.39 + b * 3.14) % (Math.PI * 2));
          const br0 = clearR + 42;
          const pts = [];
          for (let s = 0; s <= 6; s++) {
            const jitter = s === 0 ? 0 : (Math.sin(boltSeed * 5.1 + s * 3.7 + b * 1.9) * 0.11);
            const rr = br0 + s * 22;
            pts.push([hx + Math.cos(ba + jitter) * rr, hy + Math.sin(ba + jitter) * rr]);
          }
          ctx.strokeStyle = `rgba(168, 85, 247, ${(flashBoost * 0.32).toFixed(3)})`;
          ctx.lineWidth = 5.0;
          ctx.beginPath();
          ctx.moveTo(pts[0][0], pts[0][1]);
          for (let s = 1; s < pts.length; s++) ctx.lineTo(pts[s][0], pts[s][1]);
          ctx.stroke();

          ctx.strokeStyle = `rgba(243, 232, 255, ${(flashBoost * 0.72).toFixed(3)})`;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(pts[0][0], pts[0][1]);
          for (let s = 1; s < pts.length; s++) ctx.lineTo(pts[s][0], pts[s][1]);
          // 分叉细雷枝
          const fk = pts[3];
          const fa = ba + (b % 2 === 0 ? 0.22 : -0.22);
          ctx.moveTo(fk[0], fk[1]);
          ctx.lineTo(fk[0] + Math.cos(fa) * 34, fk[1] + Math.sin(fa) * 34);
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  }

  // Summoned Puppets (+ 机关巡卫光环 & 万剑归傀环绕小剑)
  const activeStance = (player.sect === 'summon' && player.sigState.puppetStanceTimer > 0) ? player.sigState.puppetStance : '';
  const stanceCol = activeStance === 'blade' ? '#fb7185' : (activeStance === 'thunder' ? '#c084fc' : '#38bdf8');
  for (const pp of puppets) {
    const px = toSX(pp.x), py = toSY(pp.y);
    if (activeStance) {
      ctx.save(); ctx.strokeStyle = stanceCol; ctx.lineWidth = 2; ctx.globalAlpha = 0.72;
      ctx.beginPath(); ctx.arc(px, py, activeStance === 'shield' ? 24 : 18, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }
    drawPuppet(pp, px, py);
    if (hasDual('summon+sword')) {
      for (let s = 0; s < 2; s++) {
        const sa = elapsed * 5.2 + pp.animPhase + s * Math.PI;
        const sx = px + Math.cos(sa) * 26, sy = py + Math.sin(sa) * 26;
        ctx.save(); ctx.translate(sx, sy); ctx.rotate(sa + Math.PI / 2);
        ctx.fillStyle = '#67e8f9'; ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(3, 3); ctx.lineTo(0, 6); ctx.lineTo(-3, 3); ctx.closePath(); ctx.fill(); ctx.restore();
      }
    }
  }

  // 机关连弩台 (三形态彻底区分：基础青铜连弩 vs 进阶【重炮穿透台】赤金灵能巨炮 vs 进阶【八方机弩台】八门旋转天机轮盘)
  const isHeavyTurRender = hasBranch('crossbow_turret', 'tur_heavy');
  const isBurstTurRender = hasBranch('crossbow_turret', 'tur_burst');
  for (const tu of turrets) {
    const tx = toSX(tu.x), ty = toSY(tu.y);
    const tScale = 1 + (tu.lv || 1) * 0.03;
    ctx.save(); ctx.translate(tx, ty); ctx.scale(tScale, tScale);
    ctx.fillStyle = 'rgba(0,0,0,0.38)'; ctx.beginPath(); ctx.ellipse(0, 13, isHeavyTurRender ? 19 : 16, 6.5, 0, 0, Math.PI * 2); ctx.fill();
    if (isBurstTurRender) {
      // 形态质变【八方机弩台】：360°高速自转八门鎏金天机轮盘！
      ctx.save(); ctx.rotate(tu.spinOff || elapsed * 3.2);
      ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, 0, 15.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      for (let k = 0; k < 8; k++) {
        ctx.save(); ctx.rotate((k * Math.PI) / 4);
        ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1.1;
        ctx.fillRect(9, -2.4, 10, 4.8); ctx.strokeRect(9, -2.4, 10, 4.8);
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(17, -2.6); ctx.lineTo(17, 2.6); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = '#67e8f9'; ctx.beginPath(); ctx.arc(0, 0, 5.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (isHeavyTurRender) {
      // 形态质变【重炮穿透台】：重装玄铁鎏金炮座 + 粗口径赤金充能灵能巨炮管！
      ctx.save(); ctx.rotate(-elapsed * 1.5);
      ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 3; ctx.setLineDash([6, 3]);
      ctx.beginPath(); ctx.arc(0, 0, 17, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();
      ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
        if (k === 0) ctx.moveTo(Math.cos(a) * 14.5, Math.sin(a) * 14.5);
        else ctx.lineTo(Math.cos(a) * 14.5, Math.sin(a) * 14.5);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.rotate(tu.angle);
      const kick = (tu.recoil || 0) * 4.5;
      ctx.translate(-kick, 0);
      // Heavy twin gold rail-cannon barrel
      ctx.fillStyle = '#78350f'; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1.8;
      ctx.fillRect(-10, -6.5, 28, 13); ctx.strokeRect(-10, -6.5, 28, 13);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(-5, -2, 22, 4);
      ctx.fillStyle = '#b45309'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1.5;
      ctx.fillRect(16, -8, 6, 16); ctx.strokeRect(16, -8, 6, 16);
      if ((tu.recoil || 0) > 0.35) {
        ctx.fillStyle = 'rgba(254, 240, 138, 0.88)';
        ctx.beginPath(); ctx.arc(25, 0, 7 * (tu.recoil || 0), 0, Math.PI * 2); ctx.fill();
      }
    } else {
      // 基础《机关连弩台》
      ctx.save(); ctx.rotate(elapsed * 2.2);
      ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2.6; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.arc(0, 0, 14.5, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]); ctx.restore();
      ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
        if (k === 0) ctx.moveTo(Math.cos(a) * 12.5, Math.sin(a) * 12.5);
        else ctx.lineTo(Math.cos(a) * 12.5, Math.sin(a) * 12.5);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.rotate(tu.angle);
      ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(9, -13); ctx.quadraticCurveTo(15, 0, 9, 13); ctx.stroke();
      ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(9, -12); ctx.quadraticCurveTo(14, 0, 9, 12); ctx.stroke();
      ctx.strokeStyle = '#67e8f9'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(9, -12); ctx.lineTo(-4, 0); ctx.lineTo(9, 12); ctx.stroke();
      ctx.fillStyle = '#334155'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.2;
      ctx.fillRect(-7, -3.5, 22, 7); ctx.strokeRect(-7, -3.5, 22, 7);
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.moveTo(19, 0); ctx.lineTo(11, -3.2); ctx.lineTo(11, 3.2); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    ctx.fillStyle = 'rgba(15,23,42,0.85)'; ctx.fillRect(tx - 15, ty - 24, 30, 3.8);
    ctx.fillStyle = isHeavyTurRender ? '#fde047' : (isBurstTurRender ? '#67e8f9' : '#38bdf8');
    ctx.fillRect(tx - 15, ty - 24, 30 * Math.max(0, tu.life / tu.maxLife), 3.8);
  }

  // 自爆灵傀 (四形态区分：基础赤铜爆傀 / 子母双舱母傀 / 分裂迷你火星精灵 / 嘲讽熔炉核爆巨傀 + 超频雷光)
  for (const bp of bombPuppets) {
    const bx = toSX(bp.x), by = toSY(bp.y) - Math.abs(Math.sin(bp.anim)) * (bp.isMini ? 6 : 4.5);
    ctx.save(); ctx.translate(bx, by);
    if (bp.isMini) {
      // 子母分裂迷你火星傀：灵动橙金流火小精灵
      ctx.fillStyle = 'rgba(251, 146, 60, 0.35)'; ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#ea580c'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(0, 0, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath(); ctx.arc(1.5, -1, 1.3, 0, Math.PI * 2); ctx.arc(-1.5, -1, 1.3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      continue;
    }
    // 进阶【嘲讽核爆傀】聚怪嘲讽引力法阵圈！
    if (bp.tauntTimer > 0) {
      const pullR = (bp.r + 45) * (0.35 + 0.65 * ((bp.tauntTimer / 0.65) % 1));
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.85)'; ctx.lineWidth = 2.6; ctx.setLineDash([8, 5]);
      ctx.beginPath(); ctx.arc(0, 0, bp.r + 40, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, 0, pullR, 0, Math.PI * 2); ctx.stroke();
    }
    const bScale = bp.megaFire ? 1.38 : (bp.swarm ? 0.94 : 1.0);
    ctx.fillStyle = 'rgba(0,0,0,0.36)'; ctx.beginPath(); ctx.ellipse(0, 12 * bScale, 10 * bScale, 4 * bScale, 0, 0, Math.PI * 2); ctx.fill();
    ctx.scale(bp.facing * bScale, bScale);
    const pulse = 0.5 + 0.5 * Math.sin(elapsed * (bp.megaFire ? 32 : 24));
    ctx.fillStyle = bp.swarm ? `rgba(56, 189, 248, ${(0.18 + pulse * 0.2).toFixed(2)})` : `rgba(244, 63, 94, ${(0.18 + pulse * 0.24).toFixed(2)})`;
    ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();
    if (bp.overclocked) {
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, 0, 14 + pulse * 2, 0, Math.PI * 2); ctx.stroke();
    }
    const legS = Math.sin(bp.anim * 2) * 3;
    ctx.strokeStyle = bp.megaFire ? '#1e293b' : '#78350f'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-4, 8); ctx.lineTo(-5 - legS, 13); ctx.moveTo(4, 8); ctx.lineTo(5 + legS, 13); ctx.stroke();
    const bg = ctx.createRadialGradient(-3, -3, 2, 0, 0, 11.5);
    if (bp.megaFire) {
      bg.addColorStop(0, '#fde047'); bg.addColorStop(0.45, '#be123c'); bg.addColorStop(1, '#18181b');
    } else if (bp.swarm) {
      bg.addColorStop(0, '#7dd3fc'); bg.addColorStop(0.6, '#0284c7'); bg.addColorStop(1, '#1e3a8a');
    } else {
      bg.addColorStop(0, '#fb923c'); bg.addColorStop(0.65, '#9a3412'); bg.addColorStop(1, '#431407');
    }
    ctx.fillStyle = bg; ctx.strokeStyle = bp.megaFire ? '#fde047' : '#1a1426'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (bp.swarm) {
      // 子母连环傀背负两枚橙金子火星弹舱
      ctx.fillStyle = '#fb923c'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.arc(-9, -4, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(-9, 4, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (bp.megaFire) {
      // 嘲讽核爆傀胸口敞开炽白聚变熔炉核
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(1, 2, 4.2 + pulse * 1.2, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.strokeStyle = pulse > 0.5 ? '#fef08a' : '#f43f5e'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(-7, 2); ctx.lineTo(-2, 4); ctx.lineTo(3, 1); ctx.lineTo(7, 4); ctx.stroke();
    }
    ctx.fillStyle = '#0f172a'; ctx.fillRect(-2, -5.5, 10, 4.5);
    ctx.fillStyle = bp.swarm ? '#67e8f9' : '#fde047'; ctx.fillRect(0, -4.5, 3, 2.5); ctx.fillRect(4.5, -4.5, 3, 2.5);
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -11); ctx.quadraticCurveTo(4, -17, 9, -15); ctx.stroke();
    ctx.fillStyle = '#fef08a';
    const sr = 3.8 + pulse * 2.4;
    ctx.beginPath(); ctx.arc(9, -15, sr, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f43f5e'; ctx.beginPath(); ctx.arc(9, -15, sr * 0.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // 噬魂毒蛊 (三形态区分：基础碧玉毒甲蛊 vs 进阶【蛊母分巢】金冠四翼翡翠皇蛊母 vs 进阶【瘟疫毒爆蛊】紫黑赤脓囊爆蛊)
  for (const gu of soulGus) {
    const gx = toSX(gu.x), gy = toSY(gu.y) - Math.sin(gu.anim) * 3.5;
    const wingFlap = Math.sin(elapsed * 42 + gu.x) * 4;
    const isQueen = gu.branch === 'gu_twin';
    const isPlague = gu.branch === 'gu_burst';
    const gScale = isQueen ? 1.28 : (isPlague ? 1.18 : 1.0);
    ctx.save(); ctx.translate(gx, gy); ctx.scale(gScale, gScale);
    ctx.fillStyle = isPlague ? 'rgba(168, 85, 247, 0.30)' : 'rgba(52, 211, 153, 0.24)';
    ctx.beginPath(); ctx.arc(0, 0, 12.5, 0, Math.PI * 2); ctx.fill();
    // Wings (4 royal wings for Queen Gu, 2 wings for others)
    ctx.fillStyle = isPlague ? 'rgba(216, 180, 254, 0.55)' : 'rgba(167, 243, 208, 0.62)';
    ctx.strokeStyle = isPlague ? '#c084fc' : '#34d399'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(-7.5, -3 + wingFlap * 0.3, 7, 3.2, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(7.5, -3 + wingFlap * 0.3, 7, 3.2, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (isQueen) {
      ctx.beginPath(); ctx.ellipse(-6.5, 3 - wingFlap * 0.25, 5.5, 2.5, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(6.5, 3 - wingFlap * 0.25, 5.5, 2.5, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    const cg = ctx.createLinearGradient(0, -8, 0, 8);
    if (isPlague) {
      cg.addColorStop(0, '#e879f9'); cg.addColorStop(0.55, '#6b21a8'); cg.addColorStop(1, '#1e1b4b');
    } else if (isQueen) {
      cg.addColorStop(0, '#fef08a'); cg.addColorStop(0.45, '#10b981'); cg.addColorStop(1, '#064e3b');
    } else {
      cg.addColorStop(0, '#6ee7b7'); cg.addColorStop(0.6, '#059669'); cg.addColorStop(1, '#4c1d95');
    }
    ctx.fillStyle = cg; ctx.strokeStyle = '#052e16'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(0, 0, 6.8, 8.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (isPlague) {
      // Throbbing volatile plague pustules on abdomen
      const bSac = 2.4 + Math.sin(elapsed * 18 + gu.anim) * 0.8;
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath(); ctx.arc(-2.5, 2.5, bSac, 0, Math.PI * 2); ctx.arc(2.5, 3, bSac * 0.85, 0, Math.PI * 2); ctx.fill();
    } else if (isQueen) {
      // Golden Queen Crown
      ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(-3.5, -8); ctx.lineTo(-4, -13); ctx.lineTo(0, -10.5); ctx.lineTo(0, -14.5); ctx.lineTo(0, -10.5); ctx.lineTo(4, -13); ctx.lineTo(3.5, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.strokeStyle = isQueen ? '#fde047' : '#c084fc'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-2, -8); ctx.lineTo(-5, -12); ctx.moveTo(2, -8); ctx.lineTo(5, -12); ctx.stroke();
    ctx.fillStyle = isPlague ? '#fda4af' : '#fef08a';
    ctx.beginPath(); ctx.arc(-2.5, -3, 1.8, 0, Math.PI * 2); ctx.arc(2.5, -3, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // 五毒幽谷本命【毒王小蟾】(精绘金冠碧玉毒蟾：鼓动毒囊 + 背部紫毒斑 + 金冠灵珠)
  if (player.sigState && player.sigState.venomToad) {
    const vt = player.sigState.venomToad;
    const hop = Math.abs(Math.sin(vt.anim));
    const vx = toSX(vt.x), vy = toSY(vt.y) - hop * 8;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.36)'; ctx.beginPath(); ctx.ellipse(vx, toSY(vt.y) + 9, 14 - hop * 2, 5.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.translate(vx, vy); ctx.scale(vt.facing, 1);
    // Soft emerald poison aura
    ctx.fillStyle = 'rgba(34, 197, 94, 0.22)'; ctx.beginPath(); ctx.arc(0, 0, 19, 0, Math.PI * 2); ctx.fill();
    // Hind legs
    ctx.fillStyle = '#15803d'; ctx.strokeStyle = '#052e16'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(-9, 6, 5.5, 4, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Plump emerald toad body
    const tg = ctx.createRadialGradient(-3, -4, 2, 0, 0, 15);
    tg.addColorStop(0, '#86efac'); tg.addColorStop(0.55, '#16a34a'); tg.addColorStop(1, '#14532d');
    ctx.fillStyle = tg;
    ctx.beginPath(); ctx.ellipse(0, 0, 14, 10.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Glowing venomous throat sac
    const sac = 4.5 + Math.sin(elapsed * 12) * 1.3;
    ctx.fillStyle = '#a855f7'; ctx.beginPath(); ctx.arc(9, 4, sac, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Dorsal violet poison spots
    ctx.fillStyle = '#c084fc';
    ctx.beginPath(); ctx.arc(-4, -2, 2.4, 0, Math.PI * 2); ctx.arc(-8, 1, 1.8, 0, Math.PI * 2); ctx.arc(1, 2, 1.7, 0, Math.PI * 2); ctx.fill();
    // Golden crown jewel on forehead
    ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(2, -13); ctx.lineTo(5, -8); ctx.lineTo(-1, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Big golden-red toad eyes
    ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#052e16'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(6, -6, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(7, -6, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // Player Hero (+ 精绘本命绝活光环 + 超武【诛仙剑阵】赤金脚底阵盘 + 立体三形态金钟护体罡)
  const blink = player.invuln > 0 && Math.floor(elapsed * 20) % 2 === 0;
  const heroSX = toSX(player.x), heroSY = toSY(player.y);
  if (player.evolved && player.evolved.sword) {
    // 超武【诛仙剑阵】常驻脚下赤金四剑门阵盘，肉眼可见仙器威仪！
    ctx.save(); ctx.translate(heroSX, heroSY + 12); ctx.scale(1, 0.52); ctx.rotate(elapsed * 0.9);
    ctx.strokeStyle = 'rgba(244, 63, 94, 0.55)'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(0, 0, 42, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.65)'; ctx.lineWidth = 1.8;
    ctx.strokeRect(-29, -29, 58, 58);
    ctx.rotate(Math.PI / 4); ctx.strokeRect(-29, -29, 58, 58);
    ctx.restore();
  }
  if (player.sect === 'thunder' && player.sigState.thunderOverload > 0) {
    ctx.save(); ctx.translate(heroSX, heroSY);
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.72)'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(0, 0, 29 + Math.sin(elapsed * 16) * 2.5, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1.6;
    for (let k = 0; k < 4; k++) {
      const a = elapsed * 5 + (k * Math.PI) / 2;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * 22, Math.sin(a) * 22);
      ctx.lineTo(Math.cos(a + 0.25) * 32, Math.sin(a + 0.25) * 32);
      ctx.lineTo(Math.cos(a + 0.5) * 24, Math.sin(a + 0.5) * 24); ctx.stroke();
    }
    ctx.restore();
  }
  if (player.inOwnFire) {
    ctx.save(); ctx.translate(heroSX, heroSY); ctx.rotate(elapsed * 2.6);
    ctx.strokeStyle = 'rgba(251, 146, 60, 0.85)'; ctx.lineWidth = 2.6; ctx.setLineDash([10, 6]);
    ctx.beginPath(); ctx.arc(0, 0, 27, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
  }
  if (player.sect === 'body' && player.hp < player.maxHp * 0.85) {
    const rageAlpha = Math.min(0.85, (1 - player.hp / player.maxHp) * 1.45);
    ctx.save(); ctx.translate(heroSX, heroSY);
    const rg = ctx.createRadialGradient(0, 0, 12, 0, 0, 34);
    rg.addColorStop(0, 'rgba(249, 115, 22, 0)');
    rg.addColorStop(0.7, `rgba(249, 115, 22, ${(rageAlpha * 0.32).toFixed(2)})`);
    rg.addColorStop(1, 'rgba(244, 63, 94, 0)');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = `rgba(251, 146, 60, ${rageAlpha.toFixed(2)})`; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(0, 0, 26 + Math.sin(elapsed * 12) * 2.5, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  drawSpriteNailong(heroSX, heroSY, player.facing, player.animTime, player.isMoving, player.laughTimer > 0, player.hurtAnim > 0, player.slowTimer > 0, blink ? 0.42 : 1);
  // Clear I-frame protection ring + brief red/white Hit-Flash ring on impact!
  if (player.hurtFlash > 0) {
    ctx.save();
    ctx.fillStyle = `rgba(255, 46, 59, ${(player.hurtFlash * 1.6).toFixed(2)})`;
    ctx.beginPath(); ctx.arc(heroSX, heroSY, 24, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  } else if (player.invuln > 0) {
    ctx.save();
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.78)'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.arc(heroSX, heroSY, 24, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]); ctx.restore();
  }
  // 长生·神品【长生灵盾】青玉莲华护罩
  if ((player.divineShield || 0) > 0) {
    const dp = 0.85 + Math.sin(elapsed * 6) * 0.15;
    ctx.save(); ctx.translate(heroSX, heroSY);
    ctx.strokeStyle = `rgba(110, 231, 183, ${(0.82 * dp).toFixed(2)})`;
    ctx.fillStyle = `rgba(16, 185, 129, ${(0.12 * dp).toFixed(2)})`;
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(0, 0, 29, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  // Sculpted Translucent Golden Ancient Bell Dome (金钟护体罡三形态：基础古铜钟 / 雷音反震梵杵钟 / 万钧镇魂赤金盘龙巨钟)
  if (player.bellShield > 0) {
    const pulse = 0.86 + Math.sin(elapsed * 7) * 0.14;
    const isThornsBell = hasBranch('golden_bell', 'bell_thorns');
    const isNovaBell = hasBranch('golden_bell', 'bell_nova');
    const bScale = isNovaBell ? 1.16 : 1.0;
    ctx.save(); ctx.translate(heroSX, heroSY); ctx.scale(bScale, bScale);
    const bg = ctx.createRadialGradient(0, -8, 6, 0, 0, 35);
    bg.addColorStop(0, isNovaBell ? `rgba(251, 113, 133, ${(0.24 * pulse).toFixed(3)})` : `rgba(254, 240, 138, ${(0.22 * pulse).toFixed(3)})`);
    bg.addColorStop(0.7, `rgba(245, 158, 11, ${(0.14 * pulse).toFixed(3)})`);
    bg.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(0, 0, 35, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = isNovaBell ? `rgba(251, 191, 36, ${(0.94 * pulse).toFixed(2)})` : `rgba(253, 224, 71, ${(0.82 * pulse).toFixed(2)})`;
    ctx.lineWidth = isNovaBell ? 3.2 : 2.4;
    ctx.beginPath();
    ctx.moveTo(-26, 20);
    ctx.quadraticCurveTo(-24, -22, 0, -28);
    ctx.quadraticCurveTo(24, -22, 26, 20);
    ctx.quadraticCurveTo(0, 27, -26, 20);
    ctx.closePath(); ctx.stroke();
    if (isNovaBell) {
      // 万钧镇魂钟：赤金重装双层钟裙与镇魂横梁
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.72)'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-23, 16); ctx.quadraticCurveTo(0, 22, 23, 16); ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(0, -30, 4.5, Math.PI, 0); ctx.stroke();
    ctx.strokeStyle = 'rgba(254, 249, 195, 0.58)'; ctx.lineWidth = 1.4; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(-21, 7); ctx.quadraticCurveTo(0, 13, 21, 7); ctx.stroke();
    ctx.setLineDash([]);
    if (isThornsBell) {
      // 雷音反震钟：4枚环绕高速公转的梵音雷杵与声波微澜
      for (let k = 0; k < 4; k++) {
        const va = elapsed * 3.6 + (k * Math.PI) / 2;
        const vx = Math.cos(va) * 32, vy = Math.sin(va) * 24;
        ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.moveTo(vx, vy - 5); ctx.lineTo(vx + 3.5, vy); ctx.lineTo(vx, vy + 5); ctx.lineTo(vx - 3.5, vy); ctx.closePath();
        ctx.fill(); ctx.stroke();
      }
    }
    ctx.restore();
  }

  // Orbiting Swords (八卦太极剑阵三形态：基础八卦青剑 vs 进阶【天罡剑域】鎏金双环巨域 vs 进阶【太极双轨轮】阴阳太极阵+冰青赤金双轨剑流)
  const orbLv = player.skills.orbit || 0;
  if (orbLv > 0) {
    const isOrbWide = hasBranch('orbit', 'orb_wide');
    const isOrbTurbo = hasBranch('orbit', 'orb_turbo');
    const orbCount = 1 + orbLv + (isOrbWide ? 2 : 0);
    const orbRad = Math.round((70 + orbLv * 7) * (isOrbWide ? 1.26 : 1));
    ctx.save();
    if (isOrbTurbo) {
      // 进阶【太极双轨轮】：脚下浮现缓缓旋转的阴阳太极阵图！
      ctx.save(); ctx.translate(heroSX, heroSY); ctx.rotate(player.orbitAngle * 0.35);
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.32)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 0, 38, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -19, 19, -Math.PI / 2, Math.PI / 2); ctx.arc(0, 19, 19, -Math.PI / 2, Math.PI / 2, true); ctx.stroke();
      ctx.fillStyle = 'rgba(56, 189, 248, 0.45)'; ctx.beginPath(); ctx.arc(0, -19, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(253, 224, 71, 0.55)'; ctx.beginPath(); ctx.arc(0, 19, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    if (isOrbWide) {
      // 进阶【天罡剑域】：外扩鎏金青罡双阵环 + 八方星芒刻度
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.34)'; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.arc(heroSX, heroSY, orbRad + 5, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.34)'; ctx.lineWidth = 1.5; ctx.setLineDash([12, 6]);
      ctx.beginPath(); ctx.arc(heroSX, heroSY, orbRad - 5, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    } else {
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.24)'; ctx.lineWidth = 1.4; ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.arc(heroSX, heroSY, orbRad, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    }
    const swScale = (isOrbWide ? 1.18 : 1.0) * (0.94 + orbLv * 0.04);
    for (let i = 0; i < orbCount; i++) {
      const a = player.orbitAngle + (i * Math.PI * 2) / orbCount;
      ctx.strokeStyle = isOrbWide ? 'rgba(253, 224, 71, 0.38)' : 'rgba(103, 232, 249, 0.38)';
      ctx.lineWidth = isOrbWide ? 6 : 4.5;
      ctx.beginPath(); ctx.arc(heroSX, heroSY, orbRad, a - (isOrbTurbo ? 0.72 : 0.55), a); ctx.stroke();
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.72)'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(heroSX, heroSY, orbRad, a - 0.34, a); ctx.stroke();
      const ox = toSX(player.x + Math.cos(a) * orbRad), oy = toSY(player.y + Math.sin(a) * orbRad);
      ctx.save(); ctx.translate(ox, oy); ctx.rotate(a + Math.PI / 2); ctx.scale(swScale, swScale);
      ctx.fillStyle = isOrbWide ? 'rgba(253, 224, 71, 0.26)' : 'rgba(56, 189, 248, 0.25)';
      ctx.beginPath(); ctx.ellipse(0, -3, 6.5, 16, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = isOrbWide ? '#7dd3fc' : '#38bdf8';
      ctx.strokeStyle = isOrbWide ? '#fde047' : '#0c4a6e'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(0, -17); ctx.lineTo(4.4, -2); ctx.lineTo(2.8, 6); ctx.lineTo(-2.8, 6); ctx.lineTo(-4.4, -2); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#f0f9ff'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(0, -15); ctx.lineTo(0, 5); ctx.stroke();
      ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(-6.5, 5.5); ctx.lineTo(0, 3.5); ctx.lineTo(6.5, 5.5); ctx.lineTo(4.5, 8); ctx.lineTo(-4.5, 8); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1e293b'; ctx.fillRect(-1.5, 8, 3, 5);
      ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(0, 14, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    // Render 形态质变【太极双轨轮】内环反向高速赤金流光剑轮！
    if (isOrbTurbo) {
      const innerCount = Math.max(2, Math.floor(orbCount * 0.65));
      const innerRad = Math.round(orbRad * 0.56);
      ctx.strokeStyle = 'rgba(251, 146, 60, 0.36)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(heroSX, heroSY, innerRad, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < innerCount; i++) {
        const a = -player.orbitAngle * 1.45 + (i * Math.PI * 2) / innerCount;
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.48)'; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.arc(heroSX, heroSY, innerRad, a, a + 0.68); ctx.stroke();
        ctx.strokeStyle = 'rgba(254, 249, 195, 0.78)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(heroSX, heroSY, innerRad, a, a + 0.36); ctx.stroke();
        const ox = toSX(player.x + Math.cos(a) * innerRad), oy = toSY(player.y + Math.sin(a) * innerRad);
        ctx.save(); ctx.translate(ox, oy); ctx.rotate(a - Math.PI / 2);
        ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(4, -1); ctx.lineTo(2.4, 6); ctx.lineTo(-2.4, 6); ctx.lineTo(-4, -1); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#f43f5e'; ctx.fillRect(-5, 5.5, 10, 2.2);
        ctx.restore();
      }
    }
    ctx.restore();
  }

  // 形态质变【烈焰旋风环】：3座立体多层螺旋赤金火龙卷柱！
  if (player.fireCycloneTimer > 0) {
    for (let k = 0; k < 3; k++) {
      const ca = elapsed * 4.4 + (k * Math.PI * 2) / 3;
      const cx = toSX(player.x + Math.cos(ca) * 78), cy = toSY(player.y + Math.sin(ca) * 78);
      ctx.save(); ctx.translate(cx, cy);
      const cg = ctx.createRadialGradient(0, -4, 4, 0, 0, 30);
      cg.addColorStop(0, 'rgba(254, 240, 138, 0.78)');
      cg.addColorStop(0.5, 'rgba(249, 115, 22, 0.52)');
      cg.addColorStop(1, 'rgba(225, 29, 72, 0)');
      ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, -4, 30, 0, Math.PI * 2); ctx.fill();
      // 4 stacked ascending spiral flame rings forming a 3D tornado funnel
      for (let tier = 0; tier < 4; tier++) {
        const tr = 9 + tier * 4.5;
        const ty = 8 - tier * 6.5;
        ctx.save(); ctx.translate(0, ty); ctx.scale(1, 0.55); ctx.rotate(elapsed * (14 + tier * 2) + k);
        ctx.strokeStyle = tier % 2 === 0 ? '#fde047' : '#fb7185';
        ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(0, 0, tr, 0, Math.PI * 1.45); ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }
  }

  // 玄重巨剑斩 (三形态：基础破浪重剑 / 进阶【旋风回旋剑】悬停金色剑刃风暴 / 进阶【天降镇岳剑】从天垂直坠落插地神剑！)
  for (const hs of heavySwords) {
    if (hs.skyDrop) {
      const tx = toSX(hs.tx), ty = toSY(hs.ty);
      const p = Math.min(1, (hs.dropT || 0) / Math.max(0.05, hs.dropDur || 0.3));
      const fade = Math.min(1, hs.life / 0.28);
      ctx.save(); ctx.globalAlpha = fade;
      // Ground golden sword-seal crater / lock-on glyph
      ctx.save(); ctx.translate(tx, ty); ctx.scale(1, 0.52);
      ctx.fillStyle = hs.impacted ? 'rgba(250, 204, 21, 0.24)' : `rgba(250, 204, 21, ${(0.12 + p * 0.22).toFixed(2)})`;
      ctx.beginPath(); ctx.arc(0, 0, hs.r * 1.25, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, hs.r * (hs.impacted ? 1.25 : p * 1.25), 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      // Vertical Sky-Cleaving Greatsword (falling from -230px skyward -> planted deep into ground!)
      const dropOffset = hs.impacted ? 0 : -(1 - p * p) * 230;
      const vibX = hs.impacted && hs.life > 0.7 ? Math.sin(elapsed * 55 + hs.tx) * 2 : 0;
      ctx.translate(tx + vibX, ty + dropOffset);
      const L = hs.r * 1.55, W = hs.r * 0.42;
      if (!hs.impacted) {
        // Vertical golden sky-fall speed beam
        const sg = ctx.createLinearGradient(0, -L * 2.6, 0, 0);
        sg.addColorStop(0, 'rgba(253, 224, 71, 0)');
        sg.addColorStop(1, 'rgba(253, 224, 71, 0.55)');
        ctx.fillStyle = sg; ctx.fillRect(-W * 0.85, -L * 2.6, W * 1.7, L * 2.4);
      }
      // Blade pointing straight DOWN (tip buried in ground at y = +8 when impacted!)
      const bg = ctx.createLinearGradient(-W, 0, W, 0);
      bg.addColorStop(0, '#fef08a'); bg.addColorStop(0.5, '#d97706'); bg.addColorStop(1, '#fef08a');
      ctx.fillStyle = bg; ctx.strokeStyle = '#451a03'; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, hs.impacted ? 8 : 16);
      ctx.lineTo(-W, -L * 0.25); ctx.lineTo(-W * 0.85, -L * 1.15);
      ctx.lineTo(W * 0.85, -L * 1.15); ctx.lineTo(W, -L * 0.25);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(0, -L * 1.08); ctx.stroke();
      // Imperial winged crossguard & pommel high above ground
      ctx.fillStyle = '#b45309'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-W * 1.75, -L * 1.22); ctx.lineTo(0, -L * 1.08); ctx.lineTo(W * 1.75, -L * 1.22);
      ctx.lineTo(W * 1.35, -L * 1.34); ctx.lineTo(-W * 1.35, -L * 1.34); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1e293b'; ctx.fillRect(-4, -L * 1.62, 8, L * 0.28);
      ctx.fillStyle = '#f43f5e'; ctx.beginPath(); ctx.arc(0, -L * 1.68, 5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      continue;
    }

    const sx = toSX(hs.x), sy = toSY(hs.y);
    const a = Math.min(1, hs.life / 0.25);
    ctx.save(); ctx.translate(sx, sy);
    // 进阶【旋风回旋剑】：悬停自转 1.1s 时爆开多层 360° 金色剑刃风暴漩涡！
    if (hs.spinHold > 0) {
      const stormR = hs.r * 1.38;
      const sg = ctx.createRadialGradient(0, 0, 6, 0, 0, stormR);
      sg.addColorStop(0, 'rgba(254, 240, 138, 0.36)');
      sg.addColorStop(0.7, 'rgba(56, 189, 248, 0.22)');
      sg.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(0, 0, stormR, 0, Math.PI * 2); ctx.fill();
      for (let k = 0; k < 4; k++) {
        const sa = elapsed * 18 + (k * Math.PI) / 2;
        ctx.strokeStyle = k % 2 === 0 ? '#fde047' : '#67e8f9';
        ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.arc(0, 0, stormR * (0.76 + (k % 2) * 0.2), sa, sa + 1.15); ctx.stroke();
      }
    }
    ctx.rotate(hs.ang); ctx.globalAlpha = a * 0.94;
    const L = hs.r * 1.32, W = hs.r * 0.38;
    const wg = ctx.createLinearGradient(-L * 1.6, 0, L * 0.4, 0);
    wg.addColorStop(0, 'rgba(56, 189, 248, 0)');
    wg.addColorStop(0.65, hs.boomerang ? 'rgba(250, 204, 21, 0.28)' : 'rgba(56, 189, 248, 0.22)');
    wg.addColorStop(1, 'rgba(253, 224, 71, 0.36)');
    ctx.fillStyle = wg;
    ctx.beginPath(); ctx.moveTo(L * 0.5, -W * 1.45); ctx.lineTo(-L * 1.65, -W * 0.5); ctx.lineTo(-L * 1.65, W * 0.5); ctx.lineTo(L * 0.5, W * 1.45); ctx.closePath(); ctx.fill();
    if (!hs.spinHold) {
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.85)'; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.arc(L * 0.35, 0, L * 0.82, -0.78, 0.78); ctx.stroke();
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.58)'; ctx.lineWidth = 6.5;
      ctx.beginPath(); ctx.arc(L * 0.28, 0, L * 0.82, -0.68, 0.68); ctx.stroke();
    }
    const bg = ctx.createLinearGradient(0, -W, 0, W);
    bg.addColorStop(0, '#fef08a'); bg.addColorStop(0.45, hs.boomerang ? '#eab308' : '#f59e0b'); bg.addColorStop(0.55, '#d97706'); bg.addColorStop(1, '#fef08a');
    ctx.fillStyle = bg; ctx.strokeStyle = '#451a03'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(L, 0); ctx.lineTo(L * 0.52, -W); ctx.lineTo(-L * 0.64, -W * 0.86); ctx.lineTo(-L * 0.64, W * 0.86); ctx.lineTo(L * 0.52, W); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(L * 0.72, 0); ctx.lineTo(-L * 0.52, 0); ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    for (let r = -0.35; r <= 0.35; r += 0.23) {
      ctx.beginPath(); ctx.moveTo(L * r + 4, 0); ctx.lineTo(L * r, -3.5); ctx.lineTo(L * r - 4, 0); ctx.lineTo(L * r, 3.5); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = hs.boomerang ? '#d97706' : '#0284c7'; ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-L * 0.56, -W * 1.55); ctx.lineTo(-L * 0.76, -W * 1.15); ctx.lineTo(-L * 0.76, W * 1.15); ctx.lineTo(-L * 0.56, W * 1.55); ctx.lineTo(-L * 0.48, 0); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.2;
    ctx.fillRect(-L * 1.08, -4, L * 0.34, 8); ctx.strokeRect(-L * 1.08, -4, L * 0.34, 8);
    ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(-L * 1.12, 0, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // 紫霄雷球 (三形态彻底区分：基础三轨紫白雷球 vs 进阶【星爆分裂珠】金青星核+6子星公转 vs 进阶【雷电黑洞核】暗紫奇点+引力吸积盘！)
  for (const ob of thunderOrbs) {
    const sx = toSX(ob.x), sy = toSY(ob.y);
    const fade = Math.min(1, ob.life / 0.4);
    ctx.save(); ctx.translate(sx, sy); ctx.globalAlpha = fade;
    if (ob.gravity) {
      // 形态质变【雷电黑洞核】：纯黑紫事件视界奇点 + 4道向内卷入的暗紫鎏金吸积旋臂 + 坍缩引力波！
      const g = ctx.createRadialGradient(0, 0, 8, 0, 0, ob.r + 14);
      g.addColorStop(0, 'rgba(15, 7, 32, 0.92)');
      g.addColorStop(0.28, 'rgba(126, 34, 206, 0.55)');
      g.addColorStop(0.68, 'rgba(88, 28, 135, 0.22)');
      g.addColorStop(1, 'rgba(88, 28, 135, 0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, ob.r + 14, 0, Math.PI * 2); ctx.fill();
      ctx.save(); ctx.rotate(-elapsed * 6.5);
      for (let arm = 0; arm < 4; arm++) {
        ctx.rotate(Math.PI / 2);
        ctx.strokeStyle = arm % 2 === 0 ? 'rgba(216, 180, 254, 0.78)' : 'rgba(253, 224, 71, 0.65)';
        ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(12, 0); ctx.quadraticCurveTo(ob.r * 0.48, ob.r * 0.42, ob.r * 0.95, 0); ctx.stroke();
      }
      ctx.restore();
      const pullR = ob.r * (1 - ((elapsed * 1.9) % 1) * 0.75);
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.55)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 0, pullR, 0, Math.PI * 2); ctx.stroke();
      // Pitch-black singularity core + bright photon ring
      ctx.fillStyle = '#070312'; ctx.strokeStyle = '#e879f9'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(0, 0, 16.5, 0, Math.PI * 2); ctx.stroke();
    } else if (ob.split) {
      // 形态质变【星爆分裂珠】：璀璨金青星芒雷核 + 6颗高速公转的蓄势子星雷珠！
      const g = ctx.createRadialGradient(0, 0, 4, 0, 0, ob.r);
      g.addColorStop(0, 'rgba(254, 240, 138, 0.55)');
      g.addColorStop(0.48, 'rgba(56, 189, 248, 0.24)');
      g.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, ob.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(103, 232, 249, 0.55)'; ctx.lineWidth = 1.6; ctx.setLineDash([7, 5]);
      ctx.beginPath(); ctx.arc(0, 0, ob.r, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      for (let k = 0; k < 6; k++) {
        const sa = elapsed * 5.2 + (k * Math.PI) / 3;
        const sr = 24 + Math.sin(elapsed * 10 + k) * 3;
        const sx2 = Math.cos(sa) * sr, sy2 = Math.sin(sa) * sr;
        ctx.strokeStyle = 'rgba(103, 232, 249, 0.65)'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(sx2, sy2); ctx.stroke();
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(sx2, sy2, 4.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(sx2, sy2, 1.8, 0, Math.PI * 2); ctx.fill();
      }
      const coreR = 11 + Math.sin(elapsed * 26) * 2.2;
      ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(0, 0, coreR + 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fef9c3'; ctx.beginPath(); ctx.arc(0, 0, coreR * 0.72, 0, Math.PI * 2); ctx.fill();
    } else {
      // 基础《紫霄雷球》
      const g = ctx.createRadialGradient(0, 0, 4, 0, 0, ob.r);
      g.addColorStop(0, 'rgba(233, 213, 255, 0.48)');
      g.addColorStop(0.45, 'rgba(168, 85, 247, 0.22)');
      g.addColorStop(1, 'rgba(139, 92, 246, 0.0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, ob.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(216, 180, 254, 0.48)'; ctx.lineWidth = 1.5; ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.arc(0, 0, ob.r, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      for (let r = 0; r < 3; r++) {
        ctx.save(); ctx.rotate(elapsed * (2.6 + r * 0.9) * (r % 2 === 0 ? 1 : -1) + r);
        ctx.scale(1, 0.42);
        ctx.strokeStyle = r === 0 ? 'rgba(253, 224, 71, 0.72)' : 'rgba(216, 180, 254, 0.65)';
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(0, 0, 19 + r * 4, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1.5;
      for (let k = 0; k < 5; k++) {
        const a = elapsed * 4.5 + (k * Math.PI * 2) / 5;
        const rMid = ob.r * 0.48, rEnd = ob.r * (0.72 + Math.sin(elapsed * 24 + k * 3) * 0.18);
        const mx = Math.cos(a + 0.22) * rMid, my = Math.sin(a + 0.22) * rMid;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(mx, my); ctx.lineTo(Math.cos(a) * rEnd, Math.sin(a) * rEnd); ctx.stroke();
      }
      const coreR = 11 + Math.sin(elapsed * 22) * 1.8;
      ctx.fillStyle = '#c084fc'; ctx.beginPath(); ctx.arc(0, 0, coreR + 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, coreR * 0.68, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  // Projectiles (全弹道差异化：回旋毒镰 / 天罡弯月剑气 / 漫天莲雨火莲瓣 / 双环焚浪弯月火墙 / 裂地熔岩刺波 / 重炮金光弹 / 暴雨激光毒针 / 蛊母骨刺 / 诛仙赤金巨剑 / 青霜飞剑)
  for (const p of projectiles) {
    const sx = toSX(p.x), sy = toSY(p.y);
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(p.ang);
    if (p.isScythe) {
      // 形态质变【回旋毒镰】：双刃幽冥翡翠巨镰 + 360°碧紫旋转刀轮残影！
      ctx.rotate((p.spinAng || 0) - p.ang);
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.36)'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(0, 0, 19, 0, Math.PI * 2); ctx.stroke();
      for (let side = 0; side < 2; side++) {
        ctx.rotate(Math.PI);
        ctx.fillStyle = '#22c55e'; ctx.strokeStyle = '#052e16'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(0, 0, 18.5, -0.35, 1.55); ctx.arc(3, 2, 11.5, 1.45, -0.25, true); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#dcfce7'; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.arc(0, 0, 16.5, -0.15, 1.30); ctx.stroke();
      }
      ctx.fillStyle = '#c084fc'; ctx.beginPath(); ctx.arc(0, 0, 3.8, 0, Math.PI * 2); ctx.fill();
    } else if (p.isCrescentSlash) {
      // 形态质变【天罡剑域】飞刃：宽幅青金弯月剑气斩（彻底区别于青霜直线飞剑！）
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.52)'; ctx.lineWidth = 7.5;
      ctx.beginPath(); ctx.arc(-6, 0, 18, -0.88, 0.88); ctx.stroke();
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.arc(-4, 0, 18.5, -0.78, 0.78); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(-3, 0, 19, -0.62, 0.62); ctx.stroke();
    } else if (p.isLotusPetal) {
      // 形态质变【漫天莲雨】二次弹：带赤金火尾的旋转绯红火莲花瓣弹！
      const pg = ctx.createLinearGradient(-22, 0, 10, 0);
      pg.addColorStop(0, 'rgba(244, 63, 94, 0)'); pg.addColorStop(1, 'rgba(251, 146, 60, 0.65)');
      ctx.fillStyle = pg; ctx.beginPath(); ctx.moveTo(6, -3.5); ctx.lineTo(-22, 0); ctx.lineTo(6, 3.5); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#f43f5e'; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(12, 0); ctx.quadraticCurveTo(2, -7, -7, 0); ctx.quadraticCurveTo(2, 7, 12, 0); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fef9c3'; ctx.beginPath(); ctx.arc(2, 0, 2.5, 0, Math.PI * 2); ctx.fill();
    } else if (p.isFireWave) {
      // 形态质变【双环焚浪】：向前推进的宽幅多层弯月烈焰火墙！
      const fg = ctx.createLinearGradient(-18, 0, 12, 0);
      fg.addColorStop(0, 'rgba(234, 88, 12, 0)'); fg.addColorStop(1, 'rgba(249, 115, 22, 0.55)');
      ctx.fillStyle = fg; ctx.fillRect(-18, -12, 22, 24);
      ctx.strokeStyle = 'rgba(225, 29, 72, 0.85)'; ctx.lineWidth = 7.5;
      ctx.beginPath(); ctx.arc(-6, 0, 19, -0.92, 0.92); ctx.stroke();
      ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.arc(-4, 0, 19.5, -0.82, 0.82); ctx.stroke();
      ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(-3, 0, 20, -0.66, 0.66); ctx.stroke();
    } else if (p.isQuake) {
      // 形态质变【裂地连震波】：沿地面翻涌突进的锯齿岩浆地刺裂谷波！
      ctx.fillStyle = 'rgba(245, 158, 11, 0.28)';
      ctx.beginPath(); ctx.ellipse(-2, 0, 18, 11, 0, 0, Math.PI * 2); ctx.fill();
      const spikes = [[-12, -5, 7], [-5, 4, 8.5], [3, -3, 10], [11, 1, 12]];
      for (const [ox, oy, sh] of spikes) {
        ctx.fillStyle = '#b45309'; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(ox + sh, oy); ctx.lineTo(ox - 3, oy - 5.5); ctx.lineTo(ox - 3, oy + 5.5); ctx.closePath();
        ctx.fill(); ctx.stroke();
      }
    } else if (p.isCannon) {
      // 形态质变【重炮穿透台】：带金色破风冲击环的重型灵能金光炮弹！
      const cg = ctx.createLinearGradient(-42, 0, 16, 0);
      cg.addColorStop(0, 'rgba(250, 204, 21, 0)'); cg.addColorStop(1, 'rgba(254, 240, 138, 0.85)');
      ctx.fillStyle = cg; ctx.fillRect(-42, -5.5, 54, 11);
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.82)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(-4, 0, 4, 10.5, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(5, 0, 15, 6.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(7, 0, 8, 3, 0, 0, Math.PI * 2); ctx.fill();
    } else if (p.isGuSpike) {
      // 形态质变【蛊母分巢】迸射毒刺：凌厉翠紫骨刺飞针
      ctx.strokeStyle = 'rgba(74, 222, 128, 0.55)'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(10, 0); ctx.stroke();
      ctx.fillStyle = '#a7f3d0'; ctx.strokeStyle = '#064e3b'; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(-2, -3); ctx.lineTo(-5, 0); ctx.lineTo(-2, 3); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (p.isDart && p.isNeedle) {
      // 形态质变【暴雨毒针幕】：超长流光银紫翠破甲毫针束（如暴雨梨花激光针！）
      const ng = ctx.createLinearGradient(-44, 0, 18, 0);
      ng.addColorStop(0, 'rgba(168, 85, 247, 0)');
      ng.addColorStop(0.55, 'rgba(192, 132, 252, 0.58)');
      ng.addColorStop(1, 'rgba(110, 231, 183, 0.92)');
      ctx.fillStyle = ng; ctx.fillRect(-44, -2.0, 60, 4.0);
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(20, 0); ctx.stroke();
      ctx.fillStyle = '#5eead4';
      ctx.beginPath(); ctx.moveTo(23, 0); ctx.lineTo(13, -2.6); ctx.lineTo(13, 2.6); ctx.closePath(); ctx.fill();
    } else if (p.isDart) {
      // 基础《蚀骨毒镖》（随等级拉长毒雾尾迹）
      const dScale = 0.94 + (p.lv || 1) * 0.04;
      ctx.scale(dScale, dScale);
      const dg = ctx.createLinearGradient(-26, 0, 10, 0);
      dg.addColorStop(0, 'rgba(34, 197, 94, 0)'); dg.addColorStop(1, 'rgba(74, 222, 128, 0.52)');
      ctx.fillStyle = dg; ctx.beginPath(); ctx.moveTo(8, -2.5); ctx.lineTo(-26, 0); ctx.lineTo(8, 2.5); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#22c55e'; ctx.strokeStyle = '#052e16'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(15, 0); ctx.lineTo(1, -4.2); ctx.lineTo(-7, 0); ctx.lineTo(1, 4.2); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#dcfce7'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(-4, 0); ctx.stroke();
      ctx.strokeStyle = '#86efac'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.arc(-9.5, 0, 2.3, 0, Math.PI * 2); ctx.stroke();
    } else if (p.isBolt) {
      const bg = ctx.createLinearGradient(-24, 0, 10, 0);
      bg.addColorStop(0, 'rgba(251, 191, 36, 0)'); bg.addColorStop(1, 'rgba(253, 224, 71, 0.55)');
      ctx.fillStyle = bg; ctx.fillRect(-24, -1.6, 30, 3.2);
      ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(15, 0); ctx.lineTo(5, -4); ctx.lineTo(7, 0); ctx.lineTo(5, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(-10, 0); ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(-12, -4.5); ctx.lineTo(-9, 0); ctx.lineTo(-12, 4.5); ctx.closePath(); ctx.fill();
    } else if (p.superSword) {
      // 仙器超武【诛仙剑阵】：赤金血纹宽刃诛仙巨剑 + 宽幅赤金剑虹 + 破空十字金芒 + 飘飞血红剑穗！
      const len = 27, hw = 6.6;
      const tg = ctx.createLinearGradient(-len * 2.3, 0, len * 0.5, 0);
      tg.addColorStop(0, 'rgba(225, 29, 72, 0)');
      tg.addColorStop(0.55, 'rgba(244, 63, 94, 0.38)');
      tg.addColorStop(1, 'rgba(253, 224, 71, 0.78)');
      ctx.fillStyle = tg;
      ctx.beginPath(); ctx.moveTo(len * 0.45, -hw * 1.35); ctx.lineTo(-len * 2.3, 0); ctx.lineTo(len * 0.45, hw * 1.35); ctx.closePath(); ctx.fill();
      // Broad crimson-rimmed gold immortal blade
      ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#be123c'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(len, 0); ctx.lineTo(len * 0.38, -hw); ctx.lineTo(-len * 0.44, -hw * 0.78); ctx.lineTo(-len * 0.44, hw * 0.78); ctx.lineTo(len * 0.38, hw); ctx.closePath();
      ctx.fill(); ctx.stroke();
      // Crimson blood-groove rune & white-hot tip star
      ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(len * 0.72, 0); ctx.lineTo(-len * 0.36, 0); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(len + 4, 0); ctx.lineTo(len - 5, 0); ctx.moveTo(len - 1, -4.5); ctx.lineTo(len - 1, 4.5); ctx.stroke();
      // Winged guard & fluttering crimson tassel
      ctx.fillStyle = '#e11d48'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(-len * 0.42, -hw * 1.55); ctx.lineTo(-len * 0.62, 0); ctx.lineTo(-len * 0.42, hw * 1.55); ctx.lineTo(-len * 0.32, 0); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 1.8;
      const tw = Math.sin(elapsed * 28 + p.x * 0.05) * 3.5;
      ctx.beginPath(); ctx.moveTo(-len * 0.78, 0); ctx.quadraticCurveTo(-len * 1.05, tw, -len * 1.28, -tw * 0.7); ctx.stroke();
    } else {
      // 基础《青霜御剑术》（Lv.1->5 剑体与剑尾流光逐级变长，【剑心共振】附带青翠螺旋共鸣光环，不再冒充金色超武！）
      const isGold = !!p.gold;
      const lvGrow = 1 + Math.min(4, Math.max(0, (p.lv || 1) - 1)) * 0.065;
      const len = (isGold ? 21 : 15.5) * lvGrow, hw = (isGold ? 4.8 : 3.9) * lvGrow;
      const tg = ctx.createLinearGradient(-len * (1.8 + lvGrow * 0.25), 0, len * 0.5, 0);
      tg.addColorStop(0, isGold ? 'rgba(250, 204, 21, 0)' : 'rgba(56, 189, 248, 0)');
      tg.addColorStop(0.65, isGold ? 'rgba(251, 146, 60, 0.28)' : (p.resBoost ? 'rgba(52, 211, 153, 0.36)' : 'rgba(56, 189, 248, 0.26)'));
      tg.addColorStop(1, isGold ? 'rgba(254, 240, 138, 0.62)' : 'rgba(224, 242, 254, 0.62)');
      ctx.fillStyle = tg;
      ctx.beginPath(); ctx.moveTo(len * 0.4, -hw * 1.2); ctx.lineTo(-len * (1.8 + lvGrow * 0.25), 0); ctx.lineTo(len * 0.4, hw * 1.2); ctx.closePath(); ctx.fill();
      if (p.resBoost) {
        ctx.strokeStyle = 'rgba(110, 231, 183, 0.85)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.ellipse(0, 0, len * 0.7, hw * 1.7, 0, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = isGold ? '#fde047' : (p.resBoost ? '#5eead4' : '#67e8f9');
      ctx.strokeStyle = isGold ? '#92400e' : '#0c4a6e'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(len, 0); ctx.lineTo(len * 0.35, -hw); ctx.lineTo(-len * 0.42, -hw * 0.72); ctx.lineTo(-len * 0.42, hw * 0.72); ctx.lineTo(len * 0.35, hw); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = isGold ? 1.7 : 1.3;
      ctx.beginPath(); ctx.moveTo(len * 0.85, 0); ctx.lineTo(-len * 0.35, 0); ctx.stroke();
      ctx.fillStyle = isGold ? '#f43f5e' : '#facc15';
      ctx.fillRect(-len * 0.52, -hw * 1.35, 3.2, hw * 2.7);
      ctx.fillStyle = '#334155';
      ctx.fillRect(-len * 0.82, -1.6, len * 0.32, 3.2);
    }
    ctx.restore();
  }

  // =========================================================================
  // HIGH-PRIORITY ENEMY DANGER LAYER (统一高对比鲜红边线 #ff2e3b，始终位于友方毒/火/掉落物/角色之上)
  // =========================================================================

  // E1. 敌方地面毒池/伤害区 (poisonPools): 0.85s 倒计时蓄力填充圈 -> 爆发后呈有机冒泡深红毒沼，贴合地面且高辨识
  for (const p of poisonPools) {
    const sx = toSX(p.x), sy = toSY(p.y);
    if (sx < -p.r - 16 || sx > viewW + p.r + 16 || sy < -p.r - 16 || sy > viewH + p.r + 16) continue;
    ctx.save(); ctx.translate(sx, sy);
    if (!p.active) {
      const prog = Math.min(1, Math.max(0, 1 - p.delay / (p.maxDelay || 0.85)));
      ctx.fillStyle = 'rgba(255, 46, 59, 0.12)';
      ctx.beginPath(); ctx.arc(0, 0, p.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255, 46, 59, 0.34)';
      ctx.beginPath(); ctx.arc(0, 0, p.r * prog, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(15, 4, 8, 0.88)'; ctx.lineWidth = 4.6;
      ctx.beginPath(); ctx.arc(0, 0, p.r, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#ff2e3b'; ctx.lineWidth = 2.4; ctx.setLineDash([7, 5]);
      ctx.beginPath(); ctx.arc(0, 0, p.r, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = prog > 0.78 ? '#ffffff' : '#fda4af'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, 0, Math.max(3, p.r * prog), 0, Math.PI * 2); ctx.stroke();
    } else {
      const eGrow = Math.min(1, (p.activeAge ?? 1) / 0.26);
      const eSpread = 0.36 + 0.64 * (1 - Math.pow(1 - eGrow, 3));
      const eShrink = p.life < 0.55 ? (0.82 + 0.18 * Math.max(0, p.life / 0.55)) : 1;
      const curPR = Math.max(6, p.r * eSpread * eShrink);
      const fade = Math.min(1, p.life / 0.6);
      ctx.globalAlpha = fade;
      const grad = ctx.createRadialGradient(0, 0, 4, 0, 0, curPR);
      grad.addColorStop(0, 'rgba(136, 19, 55, 0.58)');
      grad.addColorStop(0.68, 'rgba(159, 18, 57, 0.36)');
      grad.addColorStop(1, 'rgba(255, 46, 59, 0.12)');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(0, 0, curPR, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(15, 4, 8, 0.85)'; ctx.lineWidth = 4.4;
      ctx.beginPath(); ctx.arc(0, 0, curPR, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#ff2e3b'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, curPR, 0, Math.PI * 2); ctx.stroke();
      for (let b = 0; b < 4; b++) {
        const ph = (((elapsed * 1.4 + b * 0.29 + p.x * 0.02) % 1) + 1) % 1;
        const ba = b * 1.6 + p.y * 0.03, br = curPR * (0.22 + (b % 2) * 0.32);
        ctx.strokeStyle = `rgba(255, 160, 175, ${(0.72 * (1 - ph)).toFixed(2)})`; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(Math.cos(ba) * br, Math.sin(ba) * br, Math.max(0.8, 2 + ph * 6.5), 0, Math.PI * 2); ctx.stroke();
      }
    }
    ctx.restore();
  }

  // E2. 敌方冲锋走廊预警 (lancer / Trib Boss / World Boss) 与 自爆火灵范围预警 (bomber): 鲜红实线警戒边界
  for (const e of enemies) {
    if (e.dead) continue;
    const sx = toSX(e.x), sy = toSY(e.y);
    if ((e.kind === 'lancer' && e.chargeState === 1) || ((e.isTribBoss || e.kind === 'world_boss') && e.chargeTelegraph > 0)) {
      const isBossLine = !!(e.isTribBoss || e.kind === 'world_boss');
      const len = e.isTribBoss ? ((e.archetype === 'dragon' || e.archetype === 'heaven') ? 410 : 340) : (isBossLine ? 290 : 240);
      const halfW = isBossLine ? 26 : 15;
      const ang = Math.atan2(e.chargeDirY, e.chargeDirX);
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(ang);
      ctx.fillStyle = 'rgba(255, 46, 59, 0.16)';
      ctx.fillRect(0, -halfW, len, halfW * 2);
      // Dark contrast edge + vivid solid red corridor border
      ctx.strokeStyle = 'rgba(15, 4, 8, 0.85)'; ctx.lineWidth = 4.6;
      ctx.strokeRect(0, -halfW, len, halfW * 2);
      ctx.strokeStyle = '#ff2e3b'; ctx.lineWidth = 2.6;
      ctx.strokeRect(0, -halfW, len, halfW * 2);
      // Forward warning chevrons inside corridor
      ctx.strokeStyle = 'rgba(255, 180, 186, 0.88)'; ctx.lineWidth = 2;
      const step = 56, shift = (elapsed * 160) % step;
      for (let cx = shift + 20; cx < len - 14; cx += step) {
        ctx.beginPath(); ctx.moveTo(cx - 8, -halfW * 0.55); ctx.lineTo(cx + 4, 0); ctx.lineTo(cx - 8, halfW * 0.55); ctx.stroke();
      }
      ctx.restore();
    }
    if (e.kind === 'bomber' && e.fuseTimer > 0) {
      const bProg = Math.min(1, Math.max(0, 1 - e.fuseTimer / 0.55));
      const br = 78;
      ctx.save(); ctx.translate(sx, sy);
      ctx.fillStyle = 'rgba(255, 46, 59, 0.14)';
      ctx.beginPath(); ctx.arc(0, 0, br, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255, 46, 59, 0.34)';
      ctx.beginPath(); ctx.arc(0, 0, br * bProg, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(15, 4, 8, 0.90)'; ctx.lineWidth = 5.2;
      ctx.beginPath(); ctx.arc(0, 0, br, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#ff2e3b'; ctx.lineWidth = 3.0;
      ctx.beginPath(); ctx.arc(0, 0, br, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#ffe4e6'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 0, br * bProg, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
  }

  // E3. 天劫落雷 & 心魔专属技能预警层 (三级伤害视觉分层：🔴重伤金红双危框+⚠重击 / 🟡中伤常规红圈⚡)
  for (const tg of telegraphs) {
    const sx = toSX(tg.x), sy = toSY(tg.y);
    const prog = Math.min(1, Math.max(0, 1 - tg.delay / Math.max(0.05, tg.maxDelay)));
    const heavyPulse = 0.65 + 0.35 * Math.sin(prog * Math.PI * 6);
    ctx.save(); ctx.translate(sx, sy);
    if (tg.kind === 'donut') {
      // 🔴 重伤：内圈安全 · 外环毁灭（甜甜圈阴阳劫环）
      ctx.fillStyle = 'rgba(255, 46, 59, 0.19)';
      ctx.beginPath();
      ctx.arc(0, 0, tg.outerR, 0, Math.PI * 2, false);
      ctx.arc(0, 0, tg.innerR, 0, Math.PI * 2, true);
      ctx.fill();
      const fillOuter = tg.innerR + (tg.outerR - tg.innerR) * prog;
      ctx.fillStyle = 'rgba(255, 46, 59, 0.34)';
      ctx.beginPath();
      ctx.arc(0, 0, fillOuter, 0, Math.PI * 2, false);
      ctx.arc(0, 0, tg.innerR, 0, Math.PI * 2, true);
      ctx.fill();
      // Outer crimson-gold heavy danger double ring
      ctx.strokeStyle = 'rgba(15, 4, 8, 0.94)'; ctx.lineWidth = 6.2;
      ctx.beginPath(); ctx.arc(0, 0, tg.outerR, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#ff2e3b'; ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.arc(0, 0, tg.outerR, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = `rgba(253, 224, 71, ${(0.72 * heavyPulse).toFixed(2)})`;
      ctx.lineWidth = 2.0; ctx.setLineDash([14, 8]);
      ctx.beginPath(); ctx.arc(0, 0, tg.outerR + 5, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      // Expanding wave ring
      ctx.strokeStyle = prog > 0.78 ? '#fef08a' : '#ff7b89'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, 0, fillOuter, 0, Math.PI * 2); ctx.stroke();
      // Inner safe emerald ring
      ctx.strokeStyle = 'rgba(9, 20, 14, 0.92)'; ctx.lineWidth = 5.0;
      ctx.beginPath(); ctx.arc(0, 0, tg.innerR, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 2.8; ctx.setLineDash([10, 6]);
      ctx.beginPath(); ctx.arc(0, 0, tg.innerR, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = '800 12px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = 3.2; ctx.strokeStyle = 'rgba(9, 14, 22, 0.94)';
      ctx.strokeText('内圈安全', 0, -tg.innerR + 16);
      ctx.fillStyle = '#86efac';
      ctx.fillText('内圈安全', 0, -tg.innerR + 16);
      const midDangerR = (tg.innerR + tg.outerR) * 0.5;
      ctx.font = '900 12.5px sans-serif';
      ctx.strokeText('⚠外环重击', 0, -midDangerR);
      ctx.strokeText('⚠外环重击', 0, midDangerR);
      ctx.fillStyle = '#fde047';
      ctx.fillText('⚠外环重击', 0, -midDangerR);
      ctx.fillText('⚠外环重击', 0, midDangerR);
    } else if (tg.kind === 'laser_beams') {
      // 🔴 重伤：十字 / 米字贯穿裁决激光预警走廊
      const len = tg.len || 600, hw = tg.halfW || 21;
      for (const ang of (tg.angles || [])) {
        ctx.save(); ctx.rotate(ang);
        ctx.fillStyle = 'rgba(255, 46, 59, 0.20)';
        ctx.fillRect(-len, -hw, len * 2, hw * 2);
        const coreH = Math.max(1.8, hw * prog);
        ctx.fillStyle = prog > 0.80 ? 'rgba(254, 240, 138, 0.58)' : 'rgba(255, 46, 59, 0.38)';
        ctx.fillRect(-len, -coreH, len * 2, coreH * 2);
        ctx.strokeStyle = 'rgba(15, 4, 8, 0.92)'; ctx.lineWidth = 5.0;
        ctx.beginPath();
        ctx.moveTo(-len, -hw); ctx.lineTo(len, -hw);
        ctx.moveTo(-len, hw); ctx.lineTo(len, hw);
        ctx.stroke();
        ctx.strokeStyle = '#ff2e3b'; ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(-len, -hw); ctx.lineTo(len, -hw);
        ctx.moveTo(-len, hw); ctx.lineTo(len, hw);
        ctx.stroke();
        ctx.strokeStyle = `rgba(253, 224, 71, ${(0.75 * heavyPulse).toFixed(2)})`;
        ctx.lineWidth = 1.6; ctx.setLineDash([12, 8]);
        ctx.beginPath();
        ctx.moveTo(-len, -hw - 3.5); ctx.lineTo(len, -hw - 3.5);
        ctx.moveTo(-len, hw + 3.5); ctx.lineTo(len, hw + 3.5);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
      ctx.fillStyle = '#ff2e3b';
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(0, 0, 11 + prog * 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.font = '900 12px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = 3.2; ctx.strokeStyle = 'rgba(12, 6, 12, 0.95)';
      ctx.strokeText('⚠重击神光', 0, -24);
      ctx.fillStyle = '#fde047';
      ctx.fillText('⚠重击神光', 0, -24);
    } else if (tg.kind === 'boss_slam') {
      // 🔴 重伤：心魔裂地跳劈巨型陨坑预警圈（金红双环高危标识）
      ctx.fillStyle = 'rgba(255, 46, 59, 0.20)'; ctx.beginPath(); ctx.arc(0, 0, tg.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255, 46, 59, 0.38)'; ctx.beginPath(); ctx.arc(0, 0, tg.r * prog, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(15, 4, 8, 0.94)'; ctx.lineWidth = 6.6;
      ctx.beginPath(); ctx.arc(0, 0, tg.r, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#ff2e3b'; ctx.lineWidth = 3.8;
      ctx.beginPath(); ctx.arc(0, 0, tg.r, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = `rgba(253, 224, 71, ${(0.82 * heavyPulse).toFixed(2)})`;
      ctx.lineWidth = 2.2; ctx.setLineDash([12, 7]);
      ctx.beginPath(); ctx.arc(0, 0, tg.r + 5, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.88)'; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-24, 0); ctx.lineTo(24, 0);
      ctx.moveTo(0, -24); ctx.lineTo(0, 24);
      ctx.stroke();
      ctx.strokeStyle = prog > 0.78 ? '#fef08a' : '#ff7b89'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, Math.max(4, tg.r * prog), 0, Math.PI * 2); ctx.stroke();
      ctx.font = '900 13px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = 3.4; ctx.strokeStyle = 'rgba(15, 4, 8, 0.95)';
      ctx.strokeText('💥⚠重击', 0, 0);
      ctx.fillStyle = '#fde047';
      ctx.fillText('💥⚠重击', 0, 0);
    } else if (tg.heavy) {
      // 🔴 重伤天雷（如万雷归墟中心裁决追雷）
      ctx.fillStyle = 'rgba(255, 46, 59, 0.19)'; ctx.beginPath(); ctx.arc(0, 0, tg.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255, 46, 59, 0.37)'; ctx.beginPath(); ctx.arc(0, 0, tg.r * prog, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(15, 4, 8, 0.94)'; ctx.lineWidth = 6.2;
      ctx.beginPath(); ctx.arc(0, 0, tg.r, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#ff2e3b'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(0, 0, tg.r, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = `rgba(253, 224, 71, ${(0.80 * heavyPulse).toFixed(2)})`;
      ctx.lineWidth = 2.0; ctx.setLineDash([10, 6]);
      ctx.beginPath(); ctx.arc(0, 0, tg.r + 4.5, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = prog > 0.78 ? '#fef08a' : '#ff7b89'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, 0, Math.max(2, tg.r * prog), 0, Math.PI * 2); ctx.stroke();
      ctx.font = '900 12.5px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = 3.2; ctx.strokeStyle = 'rgba(15, 4, 8, 0.95)';
      ctx.strokeText('⚡重击', 0, 0);
      ctx.fillStyle = '#fde047';
      ctx.fillText('⚡重击', 0, 0);
    } else {
      // 🟡 中伤常规天雷
      ctx.fillStyle = 'rgba(255, 46, 59, 0.14)'; ctx.beginPath(); ctx.arc(0, 0, tg.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255, 46, 59, 0.32)'; ctx.beginPath(); ctx.arc(0, 0, tg.r * prog, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(15, 4, 8, 0.92)'; ctx.lineWidth = 5.6;
      ctx.beginPath(); ctx.arc(0, 0, tg.r, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#ff2e3b'; ctx.lineWidth = 3.0;
      ctx.beginPath(); ctx.arc(0, 0, tg.r, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = prog > 0.78 ? '#ffffff' : '#ff7b89'; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.arc(0, 0, Math.max(2, tg.r * prog), 0, Math.PI * 2); ctx.stroke();
      ctx.font = '900 16px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(15, 4, 8, 0.92)'; ctx.strokeText('⚡', 0, 0);
      ctx.fillStyle = '#ffffff'; ctx.fillText('⚡', 0, 0);
    }
    ctx.restore();
  }

  // E3b. 心魔裁决激光爆发光束 (enemyLasers)
  if (typeof enemyLasers !== 'undefined' && enemyLasers.length > 0) {
    for (const ls of enemyLasers) {
      const sx = toSX(ls.x), sy = toSY(ls.y);
      const alpha = Math.min(1, Math.max(0, ls.life / Math.max(0.05, ls.maxLife)));
      const hw = (ls.halfW || 21) * (0.65 + 0.45 * alpha);
      const len = ls.len || 600;
      ctx.save(); ctx.translate(sx, sy); ctx.globalAlpha = alpha;
      for (const ang of (ls.angles || [])) {
        ctx.save(); ctx.rotate(ang);
        ctx.fillStyle = 'rgba(255, 46, 59, 0.78)';
        ctx.fillRect(-len, -hw, len * 2, hw * 2);
        ctx.fillStyle = '#fff1f2';
        ctx.fillRect(-len, -hw * 0.45, len * 2, hw * 0.90);
        ctx.restore();
      }
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(0, 0, hw * 1.15, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  // E4. 敌方爆炸震波 (bomber detonation shockwave)
  for (const s of shockwaves) {
    if (!s.isEnemy) continue;
    ctx.save(); ctx.globalAlpha = Math.max(0, s.life / s.maxLife);
    ctx.strokeStyle = 'rgba(15, 4, 8, 0.85)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(toSX(s.x), toSY(s.y), s.r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#ff2e3b'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.arc(toSX(s.x), toSY(s.y), s.r, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  // E5. 全种类敌方弹幕 (精绘定向妖法弹/冰晶棱锥/烈焰火球 + 高反差鲜红危框 #ff2e3b，一眼区别友方弹道！)
  for (const b of enemyBullets) {
    const sx = toSX(b.x), sy = toSY(b.y);
    if (sx < -28 || sx > viewW + 28 || sy < -28 || sy > viewH + 28) continue;
    const br = b.r + 0.8;
    const ang = Math.atan2(b.vy, b.vx);
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(ang);
    // Directional red danger comet tail
    const tailG = ctx.createLinearGradient(-br * 3.2, 0, br, 0);
    tailG.addColorStop(0, 'rgba(255, 46, 59, 0)');
    tailG.addColorStop(1, 'rgba(255, 46, 59, 0.52)');
    ctx.fillStyle = tailG;
    ctx.beginPath(); ctx.moveTo(0, -br * 0.85); ctx.lineTo(-br * 3.2, 0); ctx.lineTo(0, br * 0.85); ctx.closePath(); ctx.fill();
    if (b.frost) {
      // Sculpted Frost Ice-Shard with vivid red danger outline
      ctx.fillStyle = 'rgba(15, 4, 8, 0.88)';
      ctx.beginPath(); ctx.moveTo(br + 4.5, 0); ctx.lineTo(-br * 0.7, -br - 2); ctx.lineTo(-br - 3, 0); ctx.lineTo(-br * 0.7, br + 2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ff2e3b';
      ctx.beginPath(); ctx.moveTo(br + 3, 0); ctx.lineTo(-br * 0.6, -br - 0.8); ctx.lineTo(-br - 1.5, 0); ctx.lineTo(-br * 0.6, br + 0.8); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#67e8f9';
      ctx.beginPath(); ctx.moveTo(br + 0.6, 0); ctx.lineTo(-br * 0.45, -br * 0.65); ctx.lineTo(-br * 0.8, 0); ctx.lineTo(-br * 0.45, br * 0.65); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(1, 0, Math.max(1.6, br * 0.34), 0, Math.PI * 2); ctx.fill();
    } else {
      // Sculpted Demon Energy Orb with dark backing + vivid red outer rim + glowing inner core
      ctx.fillStyle = 'rgba(15, 4, 8, 0.86)';
      ctx.beginPath(); ctx.arc(0, 0, br + 3.0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ff2e3b';
      ctx.beginPath(); ctx.arc(0, 0, br + 1.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = b.color || '#ff6b7a';
      ctx.beginPath(); ctx.arc(0, 0, Math.max(2.5, br - 1.2), 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff5f5';
      ctx.beginPath(); ctx.arc(br * 0.2, 0, Math.max(1.8, br * 0.45), 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  // Lightnings (区分：敌方红雷 / 基础九霄紫雷[随等级增粗] / 九霄引雷链苍青轰雷 / 超武【九天应元雷劫】紫金双股擎天神雷柱+八卦雷印) & Chain Arcs (区分微电丝/普通电弧/超载雷链/星爆雷矛/聚雷死光束)
  for (const l of lightnings) {
    const sx = toSX(l.x), sy = toSY(l.y);
    const ratio = Math.max(0, l.life / l.maxLife);
    const seed = Math.floor(l.x * 13 + l.y * 7) + Math.floor(elapsed * 30);
    const isSup = !!l.isSuper && !l.isEnemy;
    const isOv = !!l.isOverload && !l.isEnemy;
    const lvScale = l.isEnemy ? 1 : (0.90 + Math.min(5, l.lv || 1) * 0.11);
    const segs = isSup ? 9 : 7;
    const pts = [{ x: sx + (((seed % 11) - 5) * 4), y: 0 }];
    for (let k = 1; k < segs; k++) {
      const t = k / segs;
      const jit = Math.sin(seed * 1.7 + k * 4.3) * (isSup ? 28 : 22);
      pts.push({ x: sx + jit * (1 - t * 0.45), y: sy * t });
    }
    pts.push({ x: sx, y: sy });

    ctx.save(); ctx.globalAlpha = ratio; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (isSup) {
      // 超武【九天应元雷劫】：天顶紫金雷云漩涡 + 垂直神罚光柱衬底 + 落地八方金雷神印！
      const pg = ctx.createLinearGradient(sx - 28, 0, sx + 28, 0);
      pg.addColorStop(0, 'rgba(168, 85, 247, 0)');
      pg.addColorStop(0.5, 'rgba(253, 224, 71, 0.24)');
      pg.addColorStop(1, 'rgba(168, 85, 247, 0)');
      ctx.fillStyle = pg; ctx.fillRect(sx - 28, 0, 56, sy);
      // Ground 8-spoke golden thunder seal
      ctx.save(); ctx.translate(sx, sy); ctx.scale(1, 0.48);
      const sr = 58 * (1.25 - ratio * 0.45);
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.arc(0, 0, sr, 0, Math.PI * 2); ctx.stroke();
      for (let k = 0; k < 8; k++) {
        const a = (k * Math.PI) / 4 + elapsed * 2;
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * sr * 0.55, Math.sin(a) * sr * 0.55); ctx.lineTo(Math.cos(a) * sr * 1.18, Math.sin(a) * sr * 1.18); ctx.stroke();
      }
      ctx.restore();
    }

    const traceMain = () => {
      ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
      for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y);
    };
    // Pass 1: Wide outer plasma corona
    traceMain();
    ctx.strokeStyle = l.isEnemy ? 'rgba(255, 46, 59, 0.42)' : (isSup ? 'rgba(250, 204, 21, 0.46)' : (isOv ? 'rgba(56, 189, 248, 0.44)' : 'rgba(192, 132, 252, 0.38)'));
    ctx.lineWidth = l.isEnemy ? 16 : (isSup ? 24 : 12 * lvScale); ctx.stroke();
    // Pass 2: Vivid mid bolt
    traceMain();
    ctx.strokeStyle = l.isEnemy ? '#ff2e3b' : (isSup ? '#e879f9' : (isOv ? '#38bdf8' : (l.color || '#c084fc')));
    ctx.lineWidth = l.isEnemy ? 7.2 : (isSup ? 10.5 : 4.8 * lvScale); ctx.stroke();
    // Pass 3: White-hot / Gold core (+ intertwined twin gold bolt for Super-Weapon!)
    traceMain();
    ctx.strokeStyle = l.isEnemy ? '#fff1f2' : (isSup ? '#fef08a' : '#fef9c3');
    ctx.lineWidth = isSup ? 4.0 : 2.2; ctx.stroke();
    if (isSup) {
      ctx.beginPath(); ctx.moveTo(pts[0].x + 8, 0);
      for (let k = 1; k < pts.length - 1; k++) {
        ctx.lineTo(sx - (pts[k].x - sx) * 0.85, pts[k].y);
      }
      ctx.lineTo(sx, sy);
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 3.2; ctx.stroke();
    }

    const branchIdxs = isSup ? [2, 4, 6] : ((l.lv || 1) >= 4 ? [2, 4, 5] : [2, 4]);
    ctx.strokeStyle = l.isEnemy ? '#ff6b7a' : (isSup ? '#fde047' : (isOv ? '#7dd3fc' : '#e9d5ff'));
    ctx.lineWidth = isSup ? 2.6 : 1.9;
    for (const bIdx of branchIdxs) {
      if (!pts[bIdx]) continue;
      const bp = pts[bIdx];
      const dir = bIdx % 2 === 0 ? -1 : 1;
      ctx.beginPath(); ctx.moveTo(bp.x, bp.y);
      ctx.lineTo(bp.x + dir * 22, bp.y + 24);
      ctx.lineTo(bp.x + dir * 36, bp.y + 48);
      ctx.stroke();
    }
    ctx.fillStyle = l.isEnemy ? 'rgba(255, 241, 242, 0.72)' : 'rgba(254, 249, 195, 0.80)';
    ctx.beginPath(); ctx.ellipse(sx, sy, (isSup ? 32 : 20 * lvScale) * ratio + 6, (isSup ? 14 : 8.5 * lvScale) * ratio + 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = l.isEnemy ? '#ff2e3b' : (isOv ? '#38bdf8' : '#fde047'); ctx.lineWidth = isSup ? 3.0 : 2.2;
    ctx.beginPath(); ctx.ellipse(sx, sy, (isSup ? 48 : 34 * lvScale) * (1.2 - ratio * 0.6), (isSup ? 19 : 13 * lvScale) * (1.2 - ratio * 0.6), 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  for (const c of chainArcs) {
    const ratio = Math.max(0, c.life / c.maxLife);
    const x1 = toSX(c.x1), y1 = toSY(c.y1), x2 = toSX(c.x2), y2 = toSY(c.y2);
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    ctx.save(); ctx.globalAlpha = ratio; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (c.kind === 'beam') {
      // 形态质变【聚雷死光束】：聚焦锁定高能紫金雷霆死光主束 + 双螺旋缠绕电弧 + 目标十字焦灼锁定环！
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.42)'; ctx.lineWidth = 20 * ratio + 4;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.strokeStyle = '#c084fc'; ctx.lineWidth = 8.5 * ratio + 2;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.strokeStyle = '#fef9c3'; ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      // Helical golden plasma coil wrapping around laser beam
      for (const sign of [-1, 1]) {
        ctx.strokeStyle = sign > 0 ? '#fde047' : '#38bdf8'; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(x1, y1);
        const steps = 10;
        for (let k = 1; k <= steps; k++) {
          const t = k / steps;
          const wave = Math.sin(t * Math.PI * 4 - elapsed * 36) * 11 * sign * Math.sin(t * Math.PI);
          ctx.lineTo(x1 + dx * t + nx * wave, y1 + dy * t + ny * wave);
        }
        ctx.stroke();
      }
      // Target lock-on cross burst
      const cr = 18 + (1 - ratio) * 10;
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(x2, y2, cr, 0, Math.PI * 2);
      ctx.moveTo(x2 - cr - 6, y2); ctx.lineTo(x2 + cr + 6, y2);
      ctx.moveTo(x2, y2 - cr - 6); ctx.lineTo(x2, y2 + cr + 6);
      ctx.stroke();
    } else {
      const isMini = c.kind === 'mini';
      const isOv = c.kind === 'overload';
      const isStar = c.kind === 'star_split';
      const isSup = c.kind === 'super';
      const segs = isMini ? 3 : 6;
      const amp = isMini ? 6 : (isOv ? 16 : 12);
      const traceArc = () => {
        ctx.beginPath(); ctx.moveTo(x1, y1);
        for (let k = 1; k < segs; k++) {
          const t = k / segs;
          const off = Math.sin(elapsed * 55 + k * 7 + x1 * 0.1) * amp;
          ctx.lineTo(x1 + dx * t + nx * off, y1 + dy * t + ny * off);
        }
        ctx.lineTo(x2, y2);
      };
      traceArc();
      ctx.strokeStyle = isOv ? 'rgba(56, 189, 248, 0.50)' : (isStar ? 'rgba(103, 232, 249, 0.48)' : (isSup ? 'rgba(250, 204, 21, 0.48)' : 'rgba(192, 132, 252, 0.44)'));
      ctx.lineWidth = isMini ? 4.2 : (isOv || isSup ? 11 : 7.5); ctx.stroke();
      traceArc();
      ctx.strokeStyle = isOv ? '#38bdf8' : (isStar ? '#fde047' : (isSup ? '#facc15' : '#e879f9'));
      ctx.lineWidth = isMini ? 1.8 : (isOv || isSup ? 4.6 : 3.2); ctx.stroke();
      traceArc();
      ctx.strokeStyle = '#fef9c3'; ctx.lineWidth = isMini ? 0.9 : 1.6; ctx.stroke();
      ctx.fillStyle = isOv ? '#7dd3fc' : '#fef08a';
      ctx.beginPath(); ctx.arc(x2, y2, (isOv ? 6.5 : (isMini ? 2.5 : 4.2)) * ratio, 0, Math.PI * 2); ctx.fill();
      if (isOv) {
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(x2, y2, 14 * (1.2 - ratio * 0.5), 0, Math.PI * 2); ctx.stroke();
      }
    }
    ctx.restore();
  }

  // Particles (定向流光火花 + 棱晶碎片 + 柔和灵尘) & Float Texts
  for (const p of particles) {
    const ratio = Math.max(0, p.life / p.maxLife);
    const sx = toSX(p.x), sy = toSY(p.y);
    const spd = Math.hypot(p.vx, p.vy);
    ctx.globalAlpha = ratio;
    if (spd > 52) {
      const ang = Math.atan2(p.vy, p.vx);
      const streak = Math.min(18, spd * 0.065 + p.r * 2);
      ctx.strokeStyle = p.color; ctx.lineWidth = Math.max(1.2, p.r * 0.72 * ratio + 0.6); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - Math.cos(ang) * streak, sy - Math.sin(ang) * streak); ctx.stroke();
    } else {
      const rad = Math.max(1, p.r * (0.55 + ratio * 0.55));
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.moveTo(sx, sy - rad); ctx.lineTo(sx + rad * 0.85, sy); ctx.lineTo(sx, sy + rad); ctx.lineTo(sx - rad * 0.85, sy); ctx.closePath(); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  // Always-On Under-Nailong HP (+ Shield) Bar (PC & 移动端全程常驻显示在奶龙脚下前景层，不被金钟/技能/弹幕遮挡！)
  if (player && state !== 'start') {
    const hpPct = Math.max(0, Math.min(1, player.hp / Math.max(1, player.maxHp)));
    const trailPct = Math.max(hpPct, Math.min(1, player.hpBarTrail ?? hpPct));
    const totalSh = (player.bellShield || 0) + (player.divineShield || 0);
    const totalMaxSh = (player.bellShield > 0 ? (player.bellMaxShield || player.maxHp * 0.3) : 0)
      + ((player.divineShield || 0) > 0 ? (player.divineMaxShield || player.maxHp * 0.18) : 0);
    const shieldPct = totalSh > 0
      ? Math.max(0, Math.min(1, totalSh / Math.max(1, totalMaxSh)))
      : 0;
    const isDesktop = viewW >= 720;
    const bw = isDesktop ? 54 : 46;
    const bh = isDesktop ? 6.5 : 5.5;
    const bx = heroSX - bw * 0.5;
    const by = heroSY + 27;
    const lowCrit = hpPct <= 0.30;
    const rCap = bh * 0.5;

    ctx.save();
    // Dark obsidian capsule backing + crisp contrast border
    ctx.fillStyle = 'rgba(7, 11, 20, 0.90)';
    ctx.strokeStyle = lowCrit
      ? (Math.floor(elapsed * 10) % 2 === 0 ? '#ff2e3b' : 'rgba(253, 164, 175, 0.92)')
      : (shieldPct > 0 ? 'rgba(253, 224, 71, 0.88)' : 'rgba(148, 163, 184, 0.55)');
    ctx.lineWidth = lowCrit || shieldPct > 0 ? 1.6 : 1.2;
    ctx.beginPath();
    ctx.roundRect(bx - 1.5, by - 1.5, bw + 3, bh + 3, rCap + 1.5);
    ctx.fill();
    ctx.stroke();

    // Clip inner track to capsule
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, rCap);
    ctx.clip();

    // Delayed white-amber hit-loss trail
    if (trailPct > hpPct + 0.005) {
      ctx.fillStyle = 'rgba(254, 240, 138, 0.88)';
      ctx.fillRect(bx, by, bw * trailPct, bh);
    }

    // Current HP fill gradient (Emerald -> Amber -> Pulsing Crimson)
    if (hpPct > 0) {
      const hg = ctx.createLinearGradient(bx, by, bx + bw, by);
      if (lowCrit) {
        const hot = Math.floor(elapsed * 10) % 2 === 0;
        hg.addColorStop(0, hot ? '#ef4444' : '#fb7185');
        hg.addColorStop(1, hot ? '#ff2e3b' : '#fda4af');
      } else if (hpPct < 0.55) {
        hg.addColorStop(0, '#f59e0b');
        hg.addColorStop(1, '#fde047');
      } else {
        hg.addColorStop(0, '#16a34a');
        hg.addColorStop(1, '#4ade80');
      }
      ctx.fillStyle = hg;
      ctx.fillRect(bx, by, Math.max(2, bw * hpPct), bh);

      // Subtle top gloss strip for crisp readability
      ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.fillRect(bx, by, bw * hpPct, bh * 0.36);
    }

    // 25% / 50% / 75% subtle tick marks
    ctx.fillStyle = 'rgba(7, 11, 20, 0.55)';
    for (let q = 1; q <= 3; q++) {
      ctx.fillRect(bx + (bw * q) / 4 - 0.5, by, 1, bh * 0.65);
    }
    ctx.restore();

    // Golden Bell Shield sub-bar right beneath HP track when active
    if (shieldPct > 0) {
      const sy2 = by + bh + 2.5;
      ctx.fillStyle = 'rgba(7, 11, 20, 0.85)';
      ctx.fillRect(bx, sy2 - 0.5, bw, 3.2);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(bx, sy2, Math.max(2, bw * shieldPct), 2.2);
    }
    ctx.restore();
  }

  for (const f of floatTexts) {
    ctx.globalAlpha = Math.max(0, f.life / f.maxLife);
    ctx.font = `900 ${f.size}px ui-monospace, sans-serif`; ctx.textAlign = 'center';
    ctx.lineJoin = 'round'; ctx.lineWidth = 3.2; ctx.strokeStyle = 'rgba(7, 10, 18, 0.92)';
    ctx.strokeText(f.text, toSX(f.x), toSY(f.y));
    ctx.fillStyle = f.color; ctx.fillText(f.text, toSX(f.x), toSY(f.y));
  }
  ctx.globalAlpha = 1;

  // Hit-Flash & Low-HP Crimson Vignette Pulse (<=30% HP, keeps center 65% crystal clear!)
  if (state === 'playing' && player) {
    const lowRatio = player.hp / Math.max(1, player.maxHp);
    let vigAlpha = 0;
    if (player.hurtFlash > 0) vigAlpha = Math.max(vigAlpha, (player.hurtFlash / 0.24) * 0.42);
    if (lowRatio <= 0.30) {
      const urgency = 1 - lowRatio / 0.30;
      const speed = 5.5 + urgency * 7.5;
      vigAlpha = Math.max(vigAlpha, (0.20 + urgency * 0.26) * (0.55 + 0.45 * Math.sin(elapsed * speed)));
    }
    if (vigAlpha > 0.01) {
      const vg = ctx.createRadialGradient(viewW * 0.5, viewH * 0.5, Math.min(viewW, viewH) * 0.34, viewW * 0.5, viewH * 0.5, Math.max(viewW, viewH) * 0.72);
      vg.addColorStop(0, 'rgba(220, 38, 38, 0)');
      vg.addColorStop(0.7, `rgba(220, 38, 38, ${(vigAlpha * 0.38).toFixed(3)})`);
      vg.addColorStop(1, `rgba(255, 30, 50, ${vigAlpha.toFixed(3)})`);
      ctx.fillStyle = vg; ctx.fillRect(0, 0, viewW, viewH);
    }
  }

  if (pointerDrag.active && state === 'playing') {
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(pointerDrag.startX, pointerDrag.startY, 34, 0, Math.PI * 2); ctx.stroke();
    const dx = pointerDrag.curX - pointerDrag.startX, dy = pointerDrag.curY - pointerDrag.startY, d = Math.hypot(dx, dy), cl = Math.min(d, 30);
    ctx.fillStyle = 'rgba(250, 204, 21, 0.55)';
    ctx.beginPath(); ctx.arc(pointerDrag.startX + (d > 0 ? (dx / d) * cl : 0), pointerDrag.startY + (d > 0 ? (dy / d) * cl : 0), 13, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }

  // 渡劫离屏方位指示器（未击破的镇魔雷柱 / 未点亮的五行阵眼超出视野时显示醒目方向箭头与剩余血量/进度）
  if (scene === 'tribulation' && state === 'playing') {
    const indicators = [];
    for (const e of enemies) {
      if (!e.dead && e.isPillar) {
        indicators.push({ x: e.x, y: e.y, color: '#facc15', label: `⚡雷柱 ${Math.max(1, Math.ceil((e.hp / Math.max(1, e.maxHp)) * 100))}%` });
      } else if (!e.dead && e.isTribBoss && !e.isClone) {
        indicators.push({ x: e.x, y: e.y, color: '#fb7185', label: `☠️心魔 ${Math.max(1, Math.ceil((e.hp / Math.max(1, e.maxHp)) * 100))}%` });
      }
    }
    if (tribMode === 'capture5') {
      for (const nd of tribNodes) {
        if (!nd.done) indicators.push({ x: nd.x, y: nd.y, color: nd.color, label: `${nd.label}阵 ${Math.round(nd.progress * 100)}%` });
      }
    }
    if (indicators.length > 0) {
      const cx = viewW * 0.5, cy = viewH * 0.5;
      const padX = 64, padTop = 82, padBot = 96;
      const halfW = Math.max(80, cx - padX), halfHTop = Math.max(60, cy - padTop), halfHBot = Math.max(60, viewH - padBot - cy);
      for (const ind of indicators) {
        const sx = toSX(ind.x), sy = toSY(ind.y);
        if (sx >= 36 && sx <= viewW - 36 && sy >= 52 && sy <= viewH - 60) continue;
        const dx = sx - cx, dy = sy - cy;
        const ang = Math.atan2(dy, dx);
        const absCos = Math.max(0.0001, Math.abs(Math.cos(ang))), absSin = Math.max(0.0001, Math.abs(Math.sin(ang)));
        const halfH = dy < 0 ? halfHTop : halfHBot;
        const tRay = Math.min(halfW / absCos, halfH / absSin);
        const pulse = Math.sin(elapsed * 8) * 3.5;
        const ax = cx + Math.cos(ang) * (tRay + pulse);
        const ay = cy + Math.sin(ang) * (tRay + pulse);
        ctx.save();
        ctx.translate(ax, ay);
        ctx.save();
        ctx.rotate(ang);
        ctx.fillStyle = ind.color;
        ctx.strokeStyle = '#09111f';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(12, 0); ctx.lineTo(-7, -8.5); ctx.lineTo(-3.5, 0); ctx.lineTo(-7, 8.5);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
        const lx = -Math.cos(ang) * 36, ly = -Math.sin(ang) * 20;
        ctx.font = '800 11px sans-serif';
        const tw = ctx.measureText(ind.label).width + 12;
        ctx.fillStyle = 'rgba(9, 14, 26, 0.90)';
        ctx.strokeStyle = ind.color;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(lx - tw * 0.5, ly - 10, tw, 20, 6); ctx.fill(); ctx.stroke();
        ctx.fillStyle = ind.color;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(ind.label, lx, ly + 0.5);
        ctx.restore();
      }
    }
  }

  // 灵识罗盘 (Mini-Map Radar in World Scene, bottom-left)
  if (scene === 'world' && state === 'playing') {
    const mr = 52, mx0 = 66, my0 = viewH - 66, scale = 0.042;
    ctx.save();
    ctx.translate(mx0, my0);
    ctx.fillStyle = 'rgba(7, 12, 22, 0.94)';
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.72)';
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(0, 0, mr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, mr - 2, 0, Math.PI * 2); ctx.clip();
    const plot = (wx, wy, col, sz) => {
      const dx = (wx - player.x) * scale, dy = (wy - player.y) * scale;
      if (dx * dx + dy * dy > (mr - 3) * (mr - 3)) return;
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(dx, dy, sz, 0, Math.PI * 2); ctx.fill();
    };
    for (const o of obstacles) plot(o.x, o.y, 'rgba(148,163,184,0.45)', 1.6);
    for (const sa of spiritArrays) if (!sa.spent) plot(sa.x, sa.y, '#34d399', 3.2);
    for (const pt of portals) plot(pt.x, pt.y, '#38bdf8', 2.8);
    for (const sh of shrines) if (sh.state !== 'done') plot(sh.x, sh.y, '#facc15', 3.8);
    for (const p of pickups) plot(p.x, p.y, '#fef08a', 2.6);
    for (const e of enemies) plot(e.x, e.y, e.isBoss ? '#f43f5e' : 'rgba(248,113,113,0.7)', e.isBoss ? 4.5 : 1.5);
    // 压境天道蒙蔽：劫雾浓重时灵识罗盘外圈同步泛起紫雾遮蔽，防止看小地图透视绕开惩罚
    if (tribReadyTier && !player.endlessMode && tribWrathRatio > 0.25) {
      const clearRadarR = Math.max(14, (mr - 2) * (1 - tribWrathRatio * 0.62));
      const mg = ctx.createRadialGradient(0, 0, clearRadarR * 0.65, 0, 0, mr);
      mg.addColorStop(0, 'rgba(18, 10, 38, 0)');
      mg.addColorStop(0.55, `rgba(28, 14, 56, ${Math.min(0.88, tribWrathRatio * 0.85).toFixed(2)})`);
      mg.addColorStop(1, 'rgba(12, 7, 26, 0.96)');
      ctx.fillStyle = mg;
      ctx.beginPath(); ctx.arc(0, 0, mr, 0, Math.PI * 2); ctx.fill();
    }
    // Player center dot
    ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(0, 0, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}

// Live 60fps Sect Mini-Arena Preview on Start Screen
function drawSectPreview(dt) {
  if (!pCtx || state !== 'start') return;
  previewTime = Math.max(0, (previewTime || 0) + Math.max(0, dt || 0));
  const t = previewTime;
  const W = sectPreviewCanvas.width, H = sectPreviewCanvas.height;
  const cx = 86, cy = H * 0.54;
  const dummies = [
    { x: 245, y: 46, r: 13 },
    { x: 288, y: 92, r: 14 },
    { x: 245, y: 138, r: 13 },
    { x: 196, y: 92, r: 12 }
  ];

  pCtx.clearRect(0, 0, W, H);
  // Arena floor
  const bg = pCtx.createRadialGradient(W * 0.5, H * 0.5, 16, W * 0.5, H * 0.5, W * 0.6);
  bg.addColorStop(0, '#132a36'); bg.addColorStop(1, '#08111a');
  pCtx.fillStyle = bg; pCtx.fillRect(0, 0, W, H);
  pCtx.strokeStyle = 'rgba(148,163,184,0.12)'; pCtx.lineWidth = 1;
  for (let x = 24; x < W; x += 36) { pCtx.beginPath(); pCtx.moveTo(x, 0); pCtx.lineTo(x, H); pCtx.stroke(); }
  for (let y = 24; y < H; y += 36) { pCtx.beginPath(); pCtx.moveTo(0, y); pCtx.lineTo(W, y); pCtx.stroke(); }

  // Draw target dummies
  dummies.forEach((d, i) => {
    const wobble = Math.sin(t * 5 + i) * 1.5;
    pCtx.fillStyle = 'rgba(0,0,0,0.35)';
    pCtx.beginPath(); pCtx.ellipse(d.x, d.y + d.r + 2, d.r * 0.9, 4.5, 0, 0, Math.PI * 2); pCtx.fill();
    pCtx.fillStyle = '#334155'; pCtx.strokeStyle = '#94a3b8'; pCtx.lineWidth = 1.6;
    pCtx.beginPath(); pCtx.arc(d.x + wobble, d.y, d.r, 0, Math.PI * 2); pCtx.fill(); pCtx.stroke();
    pCtx.fillStyle = '#f87171';
    pCtx.beginPath(); pCtx.arc(d.x + wobble - 4, d.y - 2, 2, 0, Math.PI * 2); pCtx.arc(d.x + wobble + 4, d.y - 2, 2, 0, Math.PI * 2); pCtx.fill();
  });

  const sid = selectedSect;
  let heroScale = 1, heroGlow = null;

  if (previewMode === 'sig') {
    if (sid === 'sword') {
      // 剑意连斩: rapid swords fill 20/20 bar -> 10-sword gold rain
      const cycle = t % 3.2;
      const stacks = cycle < 2.2 ? Math.min(20, Math.floor((cycle / 2.2) * 20)) : 20;
      const flyP = (t * 2.8) % 1;
      for (let k = 0; k < 2; k++) {
        const d = dummies[k % dummies.length];
        const sx = cx + (d.x - cx) * flyP, sy = cy + (d.y - cy) * flyP;
        pCtx.save(); pCtx.translate(sx, sy); pCtx.rotate(Math.atan2(d.y - cy, d.x - cx));
        pCtx.fillStyle = '#67e8f9'; pCtx.beginPath(); pCtx.moveTo(12, 0); pCtx.lineTo(-5, -3.5); pCtx.lineTo(-8, 0); pCtx.lineTo(-5, 3.5); pCtx.closePath(); pCtx.fill(); pCtx.restore();
      }
      if (cycle >= 2.2) {
        const bp = (cycle - 2.2) / 1.0;
        heroGlow = '#fde047';
        for (let k = 0; k < 10; k++) {
          const a = (k / 10) * Math.PI * 2;
          const bx = cx + Math.cos(a) * (18 + bp * 155), by = cy + Math.sin(a) * (18 + bp * 110);
          pCtx.save(); pCtx.translate(bx, by); pCtx.rotate(a);
          pCtx.fillStyle = '#fde047'; pCtx.beginPath(); pCtx.moveTo(13, 0); pCtx.lineTo(-4, -4); pCtx.lineTo(-8, 0); pCtx.lineTo(-4, 4); pCtx.closePath(); pCtx.fill(); pCtx.restore();
        }
      }
      pCtx.fillStyle = 'rgba(15,23,42,0.85)'; pCtx.fillRect(cx - 28, cy - 36, 56, 7);
      pCtx.fillStyle = stacks >= 20 ? '#fde047' : '#38bdf8'; pCtx.fillRect(cx - 27, cy - 35, 54 * (stacks / 20), 5);
      pCtx.fillStyle = '#fef08a'; pCtx.font = '700 10px sans-serif'; pCtx.textAlign = 'center';
      pCtx.fillText(cycle >= 2.2 ? '⚔️ 剑意爆发!' : `剑意 ${stacks}/20`, cx, cy - 40);
    } else if (sid === 'thunder') {
      // 引雷擦弹: bullet grazes near hero -> cyan overload ring -> rapid purple lightning
      const cycle = t % 2.8;
      const bx = 260 - cycle * 115, by = cy - 26;
      if (cycle < 1.8) {
        pCtx.fillStyle = '#fb7185'; pCtx.beginPath(); pCtx.arc(bx, by, 5, 0, Math.PI * 2); pCtx.fill();
        pCtx.strokeStyle = '#fff'; pCtx.lineWidth = 1.2; pCtx.stroke();
      }
      if (cycle > 1.25) {
        heroGlow = '#c084fc';
        pCtx.strokeStyle = 'rgba(192,132,252,0.85)'; pCtx.lineWidth = 2;
        pCtx.beginPath(); pCtx.arc(cx, cy, 28 + Math.sin(t * 16) * 3, 0, Math.PI * 2); pCtx.stroke();
        pCtx.fillStyle = '#e9d5ff'; pCtx.font = '700 10px sans-serif'; pCtx.textAlign = 'center';
        pCtx.fillText('⚡ 擦弹充能 CD-35%', cx, cy - 36);
        const idx = ((Math.floor(t * 7) % dummies.length) + dummies.length) % dummies.length;
        const d = dummies[idx];
        pCtx.strokeStyle = '#d8b4fe'; pCtx.lineWidth = 3.5;
        pCtx.beginPath(); pCtx.moveTo(d.x - 8, 0); pCtx.lineTo(d.x + 8, d.y * 0.5); pCtx.lineTo(d.x, d.y); pCtx.stroke();
      }
    } else if (sid === 'fire') {
      // 随身炼丹炉: glowing pill drops next to hero with rotating labels
      const pillIdx = ((Math.floor(t / 2.2) % 3) + 3) % 3;
      const pills = [
        { name: '回春仙丹 (+25%血)', col: '#4ade80' },
        { name: '狂暴灵丹 (+35%伤)', col: '#facc15' },
        { name: '血煞魔丹 (高危高爆)', col: '#f43f5e' }
      ];
      const pl = pills[pillIdx];
      const px = cx + 62, py = cy + Math.sin(t * 5) * 5;
      pCtx.fillStyle = 'rgba(251,146,60,0.22)';
      pCtx.beginPath(); pCtx.arc(dummies[1].x, dummies[1].y, 34, 0, Math.PI * 2); pCtx.fill();
      pCtx.strokeStyle = pl.col; pCtx.lineWidth = 2;
      pCtx.beginPath(); pCtx.arc(px, py, 12 + Math.sin(t * 8) * 2, 0, Math.PI * 2); pCtx.stroke();
      pCtx.fillStyle = pl.col; pCtx.beginPath(); pCtx.arc(px, py, 7, 0, Math.PI * 2); pCtx.fill();
      pCtx.fillStyle = '#fff'; pCtx.font = '700 10px sans-serif'; pCtx.textAlign = 'center';
      pCtx.fillText(pl.name, px, py - 18);
    } else if (sid === 'body') {
      // 不灭血怒: HP dips -> hero grows & pulses crimson-gold rage
      const hpRatio = 0.5 + 0.45 * Math.cos(t * 1.8);
      const rage = Math.max(0, Math.min(5, Math.floor((1 - hpRatio) * 10)));
      heroScale = 1 + rage * 0.04;
      if (rage >= 2) heroGlow = '#f97316';
      pCtx.fillStyle = 'rgba(15,23,42,0.85)'; pCtx.fillRect(cx - 28, cy - 38, 56, 7);
      pCtx.fillStyle = hpRatio < 0.6 ? '#f97316' : '#4ade80'; pCtx.fillRect(cx - 27, cy - 37, 54 * hpRatio, 5);
      pCtx.fillStyle = '#fed7aa'; pCtx.font = '700 10px sans-serif'; pCtx.textAlign = 'center';
      pCtx.fillText(`血怒 +${rage * 5}%伤 / +${rage * 4}%减伤`, cx + 10, cy - 43);
      const wr = ((t * 95) % 88) + 14;
      pCtx.strokeStyle = 'rgba(253,224,71,0.75)'; pCtx.lineWidth = 2.5;
      pCtx.beginPath(); pCtx.arc(cx, cy, wr, 0, Math.PI * 2); pCtx.stroke();
    } else if (sid === 'poison') {
      // 万蛊养毒王: emerald venom toad hops between dummies leaving green rings
      const idx = ((Math.floor(t * 1.1) % dummies.length) + dummies.length) % dummies.length;
      const nxt = dummies[(idx + 1) % dummies.length];
      const cur = dummies[idx];
      const p = (t * 1.1) % 1;
      const tx = cur.x + (nxt.x - cur.x) * p, ty = cur.y + (nxt.y - cur.y) * p - Math.sin(p * Math.PI) * 18;
      pCtx.fillStyle = 'rgba(34,197,94,0.22)';
      pCtx.beginPath(); pCtx.arc(cur.x, cur.y, 28, 0, Math.PI * 2); pCtx.fill();
      pCtx.strokeStyle = 'rgba(74,222,128,0.8)'; pCtx.lineWidth = 1.6; pCtx.stroke();
      // Cute emerald toad
      pCtx.fillStyle = '#22c55e'; pCtx.strokeStyle = '#052e16'; pCtx.lineWidth = 1.8;
      pCtx.beginPath(); pCtx.ellipse(tx, ty, 11, 8.5, 0, 0, Math.PI * 2); pCtx.fill(); pCtx.stroke();
      pCtx.fillStyle = '#fde047';
      pCtx.beginPath(); pCtx.arc(tx - 4, ty - 4, 2.2, 0, Math.PI * 2); pCtx.arc(tx + 4, ty - 4, 2.2, 0, Math.PI * 2); pCtx.fill();
      pCtx.fillStyle = '#86efac'; pCtx.font = '700 10px sans-serif'; pCtx.textAlign = 'center';
      pCtx.fillText('🐸 毒王小蟾追咬', tx, ty - 14);
    } else if (sid === 'summon') {
      // 机关巡卫: 3 puppets rotating 3 stances
      const stanceIdx = ((Math.floor(t / 1.8) % 3) + 3) % 3;
      const stances = [
        { name: '利刃阵 (+25%伤)', col: '#fb7185' },
        { name: '雷核阵 (攻击麻痹)', col: '#c084fc' },
        { name: '护主阵 (挡弹+40%)', col: '#38bdf8' }
      ];
      const st = stances[stanceIdx];
      for (let k = 0; k < 3; k++) {
        const a = t * 2.2 + (k * Math.PI * 2) / 3;
        const px = 225 + Math.cos(a) * 44, py = cy + Math.sin(a) * 34;
        pCtx.strokeStyle = st.col; pCtx.lineWidth = 2;
        pCtx.beginPath(); pCtx.arc(px, py, 14, 0, Math.PI * 2); pCtx.stroke();
        pCtx.fillStyle = '#38bdf8'; pCtx.beginPath(); pCtx.arc(px, py, 7, 0, Math.PI * 2); pCtx.fill();
      }
      pCtx.fillStyle = st.col; pCtx.font = '700 10.5px sans-serif'; pCtx.textAlign = 'center';
      pCtx.fillText(`⚙️ ${st.name}`, 225, 22);
    }
  } else {
    // 正道仙器演示 (Evolved Super-Weapons)
    heroGlow = '#f43f5e';
    if (sid === 'sword') {
      const p = (t * 2.1) % 1;
      for (let i = 0; i < 6; i++) {
        const a = (i - 2.5) * 0.14;
        const sx = cx + Math.cos(a) * (16 + p * 230), sy = cy + Math.sin(a) * (16 + p * 230);
        pCtx.save(); pCtx.translate(sx, sy); pCtx.rotate(a);
        pCtx.fillStyle = '#fde047'; pCtx.strokeStyle = '#b45309'; pCtx.lineWidth = 1.2;
        pCtx.beginPath(); pCtx.moveTo(16, 0); pCtx.lineTo(-6, -5); pCtx.lineTo(-10, 0); pCtx.lineTo(-6, 5); pCtx.closePath(); pCtx.fill(); pCtx.stroke(); pCtx.restore();
      }
    } else if (sid === 'thunder') {
      dummies.forEach((d, idx) => {
        if (Math.floor(t * 6 + idx) % 2 === 0) {
          pCtx.strokeStyle = '#e879f9'; pCtx.lineWidth = 4;
          pCtx.beginPath(); pCtx.moveTo(d.x - 10, 0); pCtx.lineTo(d.x + 10, d.y * 0.45); pCtx.lineTo(d.x, d.y); pCtx.stroke();
        }
        const nxt = dummies[(idx + 1) % dummies.length];
        pCtx.strokeStyle = 'rgba(250,204,21,0.75)'; pCtx.lineWidth = 2;
        pCtx.beginPath(); pCtx.moveTo(d.x, d.y); pCtx.lineTo((d.x + nxt.x) / 2, (d.y + nxt.y) / 2 + Math.sin(t * 20) * 8); pCtx.lineTo(nxt.x, nxt.y); pCtx.stroke();
      });
    } else if (sid === 'fire') {
      const cyc = (t * 0.72) % 1;
      if (cyc < 0.22) {
        // 弧线抛射红莲火种
        const fp = cyc / 0.22;
        const fx = cx + (242 - cx) * fp, fy = cy + (cy - cy) * fp - Math.sin(fp * Math.PI) * 32;
        pCtx.strokeStyle = 'rgba(244, 63, 94, 0.75)'; pCtx.lineWidth = 5;
        pCtx.beginPath(); pCtx.moveTo(cx, cy); pCtx.quadraticCurveTo((cx + fx) * 0.5, fy - 12, fx, fy); pCtx.stroke();
        pCtx.fillStyle = '#fef08a'; pCtx.beginPath(); pCtx.arc(fx, fy, 6, 0, Math.PI * 2); pCtx.fill();
      } else {
        const gp = Math.min(1, (cyc - 0.22) / 0.16);
        const endS = cyc > 0.86 ? (1 - (cyc - 0.86) / 0.14 * 0.25) : 1;
        const r = 62 * (0.25 + 0.75 * (1 - Math.pow(1 - gp, 3))) * endS;
        pCtx.fillStyle = 'rgba(249,115,22,0.32)';
        pCtx.beginPath(); pCtx.arc(242, cy, r, 0, Math.PI * 2); pCtx.fill();
        pCtx.strokeStyle = '#fde047'; pCtx.lineWidth = 2.5; pCtx.stroke();
        const boom = ((cyc - 0.22) / 0.78);
        pCtx.strokeStyle = `rgba(251,146,60,${1 - boom})`; pCtx.lineWidth = 3;
        pCtx.beginPath(); pCtx.arc(242, cy, 14 + boom * 66, 0, Math.PI * 2); pCtx.stroke();
      }
    } else if (sid === 'body') {
      const r1 = ((t * 130) % 160) + 14;
      const r2 = (((t * 130) + 70) % 160) + 14;
      pCtx.strokeStyle = 'rgba(244,63,94,0.85)'; pCtx.lineWidth = 4;
      pCtx.beginPath(); pCtx.arc(cx, cy, r1, 0, Math.PI * 2); pCtx.stroke();
      pCtx.strokeStyle = 'rgba(253,224,71,0.9)'; pCtx.lineWidth = 2.5;
      pCtx.beginPath(); pCtx.arc(cx, cy, r2, 0, Math.PI * 2); pCtx.stroke();
    } else if (sid === 'poison') {
      const cyc = (t * 0.68) % 1;
      if (cyc < 0.24) {
        // 抛砸紫晶万蛊瓮
        const vp = cyc / 0.24;
        const vx = cx + (242 - cx) * vp, vy = cy - Math.sin(vp * Math.PI) * 36;
        pCtx.fillStyle = '#c084fc'; pCtx.strokeStyle = '#5eead4'; pCtx.lineWidth = 1.6;
        pCtx.beginPath(); pCtx.arc(vx, vy, 7, 0, Math.PI * 2); pCtx.fill(); pCtx.stroke();
      } else {
        const gp = Math.min(1, (cyc - 0.24) / 0.20);
        const endS = cyc > 0.86 ? (1 - (cyc - 0.86) / 0.14 * 0.25) : 1;
        const r = 68 * (0.22 + 0.78 * (1 - Math.pow(1 - gp, 3))) * endS;
        pCtx.fillStyle = 'rgba(16,185,129,0.28)';
        pCtx.beginPath(); pCtx.arc(242, cy, r, 0, Math.PI * 2); pCtx.fill();
        pCtx.strokeStyle = '#c084fc'; pCtx.lineWidth = 2.4; pCtx.stroke();
        if (gp < 1) {
          pCtx.strokeStyle = `rgba(110,231,183,${1 - gp})`; pCtx.lineWidth = 2.2;
          pCtx.beginPath(); pCtx.arc(242, cy, r * (0.4 + 0.6 * gp), 0, Math.PI * 2); pCtx.stroke();
        }
        for (let b = 0; b < 6; b++) {
          const bx = 242 + Math.cos(t * 2 + b * 1.1) * (r * 0.62);
          const by = cy + Math.sin(t * 2.5 + b * 1.5) * (r * 0.48);
          pCtx.fillStyle = '#86efac'; pCtx.beginPath(); pCtx.arc(bx, by, 3.2, 0, Math.PI * 2); pCtx.fill();
        }
      }
    } else if (sid === 'summon') {
      for (let k = 0; k < 6; k++) {
        const a = t * 2.6 + (k * Math.PI * 2) / 6;
        const px = 232 + Math.cos(a) * 52, py = cy + Math.sin(a) * 42;
        pCtx.fillStyle = '#fde047'; pCtx.strokeStyle = '#92400e'; pCtx.lineWidth = 1.8;
        pCtx.beginPath(); pCtx.arc(px, py, 8.5, 0, Math.PI * 2); pCtx.fill(); pCtx.stroke();
      }
    }
  }

  // Draw Nailong hero on preview canvas
  if (heroGlow) {
    pCtx.save(); pCtx.strokeStyle = heroGlow; pCtx.lineWidth = 2.5; pCtx.globalAlpha = 0.72;
    pCtx.beginPath(); pCtx.arc(cx, cy, 23 * heroScale, 0, Math.PI * 2); pCtx.stroke(); pCtx.restore();
  }
  if (spriteReady && spriteSheet) {
    const col = ((Math.floor(t * 8) % 6) + 6) % 6;
    const sz = 46 * heroScale;
    pCtx.drawImage(spriteSheet, col * FRAME_W, 0, FRAME_W, FRAME_H, cx - sz / 2, cy - sz / 2 - 2, sz, sz);
  } else {
    pCtx.fillStyle = '#facc15'; pCtx.beginPath(); pCtx.arc(cx, cy, 16 * heroScale, 0, Math.PI * 2); pCtx.fill();
  }
}

