// ============================================================================
// Canvas 2D 战场与全流派差异化仙法特效渲染引擎 (Renderer, Offscreen Caches & VFX v4.7.0)
// ============================================================================

const RENDER_CACHE = {
  ready: false,
  bgW: 0, bgH: 0,
  worldBgGrad: null,
  tribBgGrad: null,
  meadowTile: null,
  meadowPattern: null,
  pickupIcons: {},
  mobSprites: {},
  enemyBullets: {},
  playerProjs: {},
  groundDiscs: {},
  wrathCloud: null
};

function makeOffscreen(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return { c, g: c.getContext('2d') };
}

function makeFlashCopy(srcCanvas) {
  const { c, g } = makeOffscreen(srcCanvas.width, srcCanvas.height);
  g.drawImage(srcCanvas, 0, 0);
  g.globalCompositeOperation = 'source-in';
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, c.width, c.height);
  return c;
}

function ensureRenderCaches() {
  if (RENDER_CACHE.ready) return;
  RENDER_CACHE.ready = true;

  // 1. Seamless 512x512 Jade-Moss Meadow & Ancient Stone Tile
  {
    const { c, g } = makeOffscreen(512, 512);
    const step = 64;
    for (let gx = 0; gx < 8; gx++) {
      for (let gy = 0; gy < 8; gy++) {
        const h = hash2D(gx * 13 + 7, gy * 19 + 3);
        const h2 = hash2D(gx * 29 + 5, gy * 11 + 17);
        const cx = gx * step + step * 0.5;
        const cy = gy * step + step * 0.5;
        if (h < 0.30) {
          g.fillStyle = h < 0.15 ? 'rgba(20, 66, 50, 0.34)' : 'rgba(10, 40, 31, 0.32)';
          g.beginPath();
          g.ellipse(cx + (h2 - 0.5) * 18, cy + (h - 0.15) * 24, 22 + h2 * 16, 14 + h * 12, h2 * 3.14, 0, Math.PI * 2);
          g.fill();
        } else if (h < 0.44) {
          g.fillStyle = 'rgba(30, 56, 48, 0.22)';
          g.strokeStyle = 'rgba(110, 231, 183, 0.065)';
          g.lineWidth = 1;
          g.beginPath();
          g.roundRect(cx - 17, cy - 11, 34, 22, 5);
          g.fill(); g.stroke();
        } else if (h < 0.58) {
          g.strokeStyle = 'rgba(52, 211, 153, 0.16)';
          g.lineWidth = 1.3; g.lineCap = 'round';
          g.beginPath();
          g.moveTo(cx, cy + 4); g.lineTo(cx - 4, cy - 4);
          g.moveTo(cx, cy + 4); g.lineTo(cx + 1, cy - 6);
          g.moveTo(cx, cy + 4); g.lineTo(cx + 5, cy - 3);
          g.stroke();
        }
      }
    }
    RENDER_CACHE.meadowTile = c;
    RENDER_CACHE.meadowPattern = ctx.createPattern(c, 'repeat');
  }

  // 2. 64x64 Offscreen Pre-Rendered Xianxia Pickup Icons (100% replaces Emoji!)
  const makeIcon = (drawFn) => {
    const { c, g } = makeOffscreen(64, 64);
    g.save();
    g.translate(32, 32);
    drawFn(g);
    g.restore();
    return c;
  };

  // 鎏金灵宝匣 (chest)
  RENDER_CACHE.pickupIcons.chest = makeIcon((g) => {
    const bodyG = g.createLinearGradient(0, -14, 0, 16);
    bodyG.addColorStop(0, '#b45309'); bodyG.addColorStop(0.5, '#78350f'); bodyG.addColorStop(1, '#451a03');
    g.fillStyle = bodyG; g.strokeStyle = '#fde047'; g.lineWidth = 2.6;
    g.beginPath(); g.roundRect(-20, -10, 40, 26, 5); g.fill(); g.stroke();
    // Lid
    const lidG = g.createLinearGradient(0, -21, 0, -6);
    lidG.addColorStop(0, '#fef08a'); lidG.addColorStop(0.5, '#f59e0b'); lidG.addColorStop(1, '#b45309');
    g.fillStyle = lidG;
    g.beginPath(); g.moveTo(-21, -8); g.quadraticCurveTo(0, -23, 21, -8); g.lineTo(20, -3); g.lineTo(-20, -3); g.closePath();
    g.fill(); g.stroke();
    // Gold vertical straps
    g.fillStyle = '#fde047';
    g.fillRect(-13, -14, 4, 29); g.fillRect(9, -14, 4, 29);
    // Jade centerpiece lock
    g.fillStyle = '#34d399'; g.strokeStyle = '#fef08a'; g.lineWidth = 1.8;
    g.beginPath(); g.moveTo(0, -9); g.lineTo(6, -3); g.lineTo(0, 4); g.lineTo(-6, -3); g.closePath();
    g.fill(); g.stroke();
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(-1.5, -4, 1.5, 0, Math.PI * 2); g.fill();
  });

  // 青玉回春莲 (heal)
  RENDER_CACHE.pickupIcons.heal = makeIcon((g) => {
    // Jade lotus leaf base
    g.fillStyle = '#047857'; g.strokeStyle = '#34d399'; g.lineWidth = 1.8;
    g.beginPath(); g.ellipse(0, 11, 21, 8, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    // Outer jade petals
    for (let k = -2; k <= 2; k++) {
      g.save(); g.rotate(k * 0.42);
      const pg = g.createLinearGradient(0, -22, 0, 6);
      pg.addColorStop(0, '#ecfdf5'); pg.addColorStop(0.45, '#6ee7b7'); pg.addColorStop(1, '#059669');
      g.fillStyle = pg; g.strokeStyle = '#064e3b'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(0, 8); g.quadraticCurveTo(9, -6, 0, -22); g.quadraticCurveTo(-9, -6, 0, 8); g.fill(); g.stroke();
      g.restore();
    }
    // Luminous golden-jade stamen core
    g.fillStyle = '#fef08a'; g.beginPath(); g.arc(0, 2, 5.5, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(-1.5, 0.5, 2, 0, Math.PI * 2); g.fill();
  });

  // 聚灵磁珠 (magnet)
  RENDER_CACHE.pickupIcons.magnet = makeIcon((g) => {
    // Orbiting celestial azure-gold rings
    g.save(); g.rotate(-0.45); g.scale(1, 0.45);
    g.strokeStyle = '#fde047'; g.lineWidth = 2.6;
    g.beginPath(); g.arc(0, 0, 24, 0, Math.PI * 2); g.stroke();
    g.restore();
    g.save(); g.rotate(0.45); g.scale(1, 0.45);
    g.strokeStyle = '#7dd3fc'; g.lineWidth = 2.4;
    g.beginPath(); g.arc(0, 0, 24, 0, Math.PI * 2); g.stroke();
    g.restore();
    // Glowing pearl core
    const mg = g.createRadialGradient(-5, -5, 2, 0, 0, 14);
    mg.addColorStop(0, '#ffffff'); mg.addColorStop(0.35, '#7dd3fc'); mg.addColorStop(0.75, '#0284c7'); mg.addColorStop(1, '#1e3a8a');
    g.fillStyle = mg; g.strokeStyle = '#bae6fd'; g.lineWidth = 1.8;
    g.beginPath(); g.arc(0, 0, 13.5, 0, Math.PI * 2); g.fill(); g.stroke();
    // Tiny orbiting spark dots
    g.fillStyle = '#fef08a';
    g.beginPath(); g.arc(-19, -9, 3, 0, Math.PI * 2); g.arc(19, 9, 3, 0, Math.PI * 2); g.fill();
  });

  // 三色丹丸通用绘制器 (pill_heal 碧玉 / pill_fury 赤阳 / pill_demon 血煞)
  const makePillIcon = (c0, c1, c2, rim, swirl) => makeIcon((g) => {
    // Faint aura ring
    g.strokeStyle = rim; g.globalAlpha = 0.55; g.lineWidth = 2;
    g.beginPath(); g.arc(0, 0, 22, 0, Math.PI * 2); g.stroke();
    g.globalAlpha = 1;
    const pg = g.createRadialGradient(-6, -7, 2, 0, 0, 18);
    pg.addColorStop(0, c0); pg.addColorStop(0.48, c1); pg.addColorStop(1, c2);
    g.fillStyle = pg; g.strokeStyle = rim; g.lineWidth = 2.2;
    g.beginPath(); g.arc(0, 0, 17, 0, Math.PI * 2); g.fill(); g.stroke();
    // Cloud Dan-pattern swirl
    g.strokeStyle = swirl; g.lineWidth = 2.2; g.lineCap = 'round';
    g.beginPath(); g.arc(0, 0, 10, -0.6, 2.1); g.stroke();
    g.beginPath(); g.arc(0, 0, 5.5, 2.4, 5.2); g.stroke();
    // Specular highlight
    g.fillStyle = 'rgba(255,255,255,0.82)';
    g.beginPath(); g.ellipse(-6, -7, 4.5, 2.6, -0.6, 0, Math.PI * 2); g.fill();
  });
  RENDER_CACHE.pickupIcons.pill_heal  = makePillIcon('#ecfdf5', '#34d399', '#065f46', '#6ee7b7', '#fef08a');
  RENDER_CACHE.pickupIcons.pill_fury  = makePillIcon('#fffbeb', '#fb923c', '#9a3412', '#fde047', '#fef08a');
  RENDER_CACHE.pickupIcons.pill_demon = makePillIcon('#ffe4e6', '#e11d48', '#3b0764', '#f43f5e', '#fde047');

  // 3. Multi-Frame Offscreen Sprites for bomber (燃火丹炉炎鬼) & golem (符文裂岩巨灵)
  const buildBomberFrame = (frameIdx) => {
    const { c, g } = makeOffscreen(72, 72);
    g.save();
    g.translate(36, 40);
    const hot = frameIdx === 2;
    const flameShift = frameIdx === 1 ? 3 : (hot ? -2 : 0);
    const OL = '#18101c';
    // Tripod bronze furnace legs
    g.fillStyle = '#44403c'; g.strokeStyle = OL; g.lineWidth = 2;
    for (const lx of [-11, 0, 11]) {
      g.beginPath(); g.roundRect(lx - 3.2, 11, 6.4, 9, 2.5); g.fill(); g.stroke();
    }
    // Side dragon-ring handles
    g.strokeStyle = '#d97706'; g.lineWidth = 2.6;
    g.beginPath(); g.arc(-18, -1, 5.2, 0, Math.PI * 2); g.arc(18, -1, 5.2, 0, Math.PI * 2); g.stroke();
    // Main cast-bronze alchemy cauldron belly
    const bg = g.createRadialGradient(-5, -4, 3, 0, 2, 19);
    if (hot) {
      bg.addColorStop(0, '#fef08a'); bg.addColorStop(0.55, '#ea580c'); bg.addColorStop(1, '#7c2d12');
    } else {
      bg.addColorStop(0, '#57534e'); bg.addColorStop(0.6, '#292524'); bg.addColorStop(1, '#1c1917');
    }
    g.fillStyle = bg; g.strokeStyle = OL; g.lineWidth = 2.2;
    g.beginPath(); g.ellipse(0, 1, 17.5, 15.5, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    // Bronze rim collar
    g.fillStyle = '#b45309'; g.strokeStyle = OL; g.lineWidth = 1.8;
    g.beginPath(); g.roundRect(-15, -14, 30, 6, 3); g.fill(); g.stroke();
    // Glowing molten magma crack ribs on furnace belly
    g.strokeStyle = hot ? '#fffbeb' : '#fb923c'; g.lineWidth = 2.2; g.lineCap = 'round';
    g.beginPath();
    g.moveTo(-10, -4); g.lineTo(-4, 2); g.lineTo(-8, 10);
    g.moveTo(10, -4); g.lineTo(4, 2); g.lineTo(8, 10);
    g.moveTo(-4, 2); g.lineTo(4, 2);
    g.stroke();
    // Fierce glowing furnace spirit eyes + grinning vent mouth
    g.fillStyle = hot ? '#ffffff' : '#fde047';
    g.beginPath();
    g.moveTo(-9, -4); g.lineTo(-3, -1.5); g.lineTo(-8, 0.5); g.closePath();
    g.moveTo(9, -4); g.lineTo(3, -1.5); g.lineTo(8, 0.5); g.closePath();
    g.fill();
    g.fillStyle = '#f97316';
    g.beginPath(); g.ellipse(0, 7, 6.5, 3, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fef08a';
    g.beginPath(); g.ellipse(0, 7, 3.6, 1.5, 0, 0, Math.PI * 2); g.fill();
    // Roaring spirit flame plume shooting out the open furnace top
    const fh = hot ? 22 : 16;
    g.fillStyle = hot ? '#ef4444' : '#f97316';
    g.beginPath();
    g.moveTo(-10, -14);
    g.quadraticCurveTo(-8 + flameShift, -14 - fh * 0.65, flameShift, -14 - fh);
    g.quadraticCurveTo(8 + flameShift, -14 - fh * 0.65, 10, -14);
    g.closePath(); g.fill();
    g.fillStyle = '#fde047';
    g.beginPath();
    g.moveTo(-6, -14);
    g.quadraticCurveTo(-3 + flameShift * 0.6, -14 - fh * 0.45, flameShift * 0.5, -14 - fh * 0.72);
    g.quadraticCurveTo(4 + flameShift * 0.6, -14 - fh * 0.45, 6, -14);
    g.closePath(); g.fill();
    g.restore();
    return { img: c, flash: makeFlashCopy(c) };
  };
  RENDER_CACHE.mobSprites.bomber = [buildBomberFrame(0), buildBomberFrame(1), buildBomberFrame(2)];

  const buildGolemFrame = (stepSign) => {
    const { c, g } = makeOffscreen(88, 88);
    g.save();
    g.translate(44, 46);
    const OL = '#131622';
    // Heavy stone legs (alternating stride)
    g.fillStyle = '#334155'; g.strokeStyle = OL; g.lineWidth = 2.2;
    g.beginPath(); g.roundRect(-14, 14 + stepSign * 2, 11, 13, 4); g.fill(); g.stroke();
    g.beginPath(); g.roundRect(3, 14 - stepSign * 2, 11, 13, 4); g.fill(); g.stroke();
    // Sculpted jagged basalt torso
    const tg = g.createLinearGradient(-20, -20, 20, 18);
    tg.addColorStop(0, '#64748b'); tg.addColorStop(0.55, '#475569'); tg.addColorStop(1, '#1e293b');
    g.fillStyle = tg; g.strokeStyle = OL; g.lineWidth = 2.4;
    g.beginPath();
    g.moveTo(-18, -16); g.lineTo(-8, -24); g.lineTo(9, -24); g.lineTo(19, -15);
    g.lineTo(22, 4); g.lineTo(14, 17); g.lineTo(-14, 17); g.lineTo(-22, 4);
    g.closePath(); g.fill(); g.stroke();
    // Mossy top ridge accent
    g.fillStyle = 'rgba(52, 211, 153, 0.35)';
    g.beginPath(); g.moveTo(-14, -18); g.lineTo(-6, -23); g.lineTo(7, -23); g.lineTo(12, -17); g.closePath(); g.fill();
    // Floating levitating shoulder boulders
    for (const s of [-1, 1]) {
      const sy = -12 + s * stepSign * 2;
      g.fillStyle = '#475569'; g.strokeStyle = OL; g.lineWidth = 2.1;
      g.beginPath();
      g.moveTo(s * 20, sy - 9); g.lineTo(s * 30, sy - 4); g.lineTo(s * 29, sy + 7); g.lineTo(s * 19, sy + 9);
      g.closePath(); g.fill(); g.stroke();
      g.strokeStyle = '#f59e0b'; g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(s * 22, sy - 2); g.lineTo(s * 27, sy + 2); g.stroke();
    }
    // Glowing amber ancient rune cracks & diamond core
    g.strokeStyle = '#f59e0b'; g.lineWidth = 2.3; g.lineCap = 'round';
    g.beginPath();
    g.moveTo(0, -10); g.lineTo(-9, 1); g.lineTo(-13, 10);
    g.moveTo(0, -10); g.lineTo(9, 1); g.lineTo(13, 10);
    g.moveTo(0, 4); g.lineTo(0, 15);
    g.stroke();
    g.fillStyle = '#fde047'; g.strokeStyle = '#b45309'; g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(0, -7); g.lineTo(6.5, 1); g.lineTo(0, 9); g.lineTo(-6.5, 1); g.closePath();
    g.fill(); g.stroke();
    g.fillStyle = '#fffbeb'; g.beginPath(); g.arc(0, 1, 2.4, 0, Math.PI * 2); g.fill();
    // Recessed craggy brow & glowing amber rune eyes
    g.fillStyle = '#0f172a';
    g.beginPath(); g.roundRect(-12, -18, 24, 6.5, 3); g.fill();
    g.fillStyle = '#fbbf24';
    g.fillRect(-9, -16.5, 6, 3.2); g.fillRect(3, -16.5, 6, 3.2);
    g.restore();
    return { img: c, flash: makeFlashCopy(c) };
  };
  RENDER_CACHE.mobSprites.golem = [buildGolemFrame(1), buildGolemFrame(-1)];

  // 4. Offscreen Enemy Bullet Sprites (eliminates up to 135 createLinearGradient/frame!)
  const makeEnemyBulletSprite = (frost) => {
    const { c, g } = makeOffscreen(44, 24);
    const cx = 29, cy = 12, br = 6.2;
    g.save(); g.translate(cx, cy);
    const tailG = g.createLinearGradient(-br * 3.4, 0, br, 0);
    tailG.addColorStop(0, 'rgba(255, 46, 59, 0)');
    tailG.addColorStop(1, 'rgba(255, 46, 59, 0.56)');
    g.fillStyle = tailG;
    g.beginPath(); g.moveTo(0, -br * 0.85); g.lineTo(-br * 3.4, 0); g.lineTo(0, br * 0.85); g.closePath(); g.fill();
    if (frost) {
      g.fillStyle = 'rgba(15, 4, 8, 0.88)';
      g.beginPath(); g.moveTo(br + 4.5, 0); g.lineTo(-br * 0.7, -br - 2); g.lineTo(-br - 3, 0); g.lineTo(-br * 0.7, br + 2); g.closePath(); g.fill();
      g.fillStyle = '#ff2e3b';
      g.beginPath(); g.moveTo(br + 3, 0); g.lineTo(-br * 0.6, -br - 0.8); g.lineTo(-br - 1.5, 0); g.lineTo(-br * 0.6, br + 0.8); g.closePath(); g.fill();
      g.fillStyle = '#67e8f9';
      g.beginPath(); g.moveTo(br + 0.6, 0); g.lineTo(-br * 0.45, -br * 0.65); g.lineTo(-br * 0.8, 0); g.lineTo(-br * 0.45, br * 0.65); g.closePath(); g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(1, 0, 2.2, 0, Math.PI * 2); g.fill();
    } else {
      g.fillStyle = 'rgba(15, 4, 8, 0.88)';
      g.beginPath(); g.arc(0, 0, br + 2.8, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ff2e3b';
      g.beginPath(); g.arc(0, 0, br + 1.3, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ff6b7a';
      g.beginPath(); g.arc(0, 0, br - 1.2, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fff5f5';
      g.beginPath(); g.arc(br * 0.2, 0, 2.7, 0, Math.PI * 2); g.fill();
    }
    g.restore();
    return { img: c, ax: cx, ay: cy, baseR: br };
  };
  RENDER_CACHE.enemyBullets.orb = makeEnemyBulletSprite(false);
  RENDER_CACHE.enemyBullets.frost = makeEnemyBulletSprite(true);

  // 5. Offscreen Common Player Projectile Sprites (warm amber-gold superSword for friend-foe separation!)
  const makeProjSprite = (w, h, ax, ay, drawFn) => {
    const { c, g } = makeOffscreen(w, h);
    g.save(); g.translate(ax, ay); drawFn(g); g.restore();
    return { img: c, ax, ay };
  };
  RENDER_CACHE.playerProjs.sword = makeProjSprite(74, 24, 48, 12, (g) => {
    const len = 17, hw = 4.2;
    const tg = g.createLinearGradient(-len * 2.1, 0, len * 0.5, 0);
    tg.addColorStop(0, 'rgba(56, 189, 248, 0)');
    tg.addColorStop(0.65, 'rgba(56, 189, 248, 0.28)');
    tg.addColorStop(1, 'rgba(224, 242, 254, 0.65)');
    g.fillStyle = tg;
    g.beginPath(); g.moveTo(len * 0.4, -hw * 1.2); g.lineTo(-len * 2.1, 0); g.lineTo(len * 0.4, hw * 1.2); g.closePath(); g.fill();
    g.fillStyle = '#67e8f9'; g.strokeStyle = '#0c4a6e'; g.lineWidth = 1.3;
    g.beginPath(); g.moveTo(len, 0); g.lineTo(len * 0.35, -hw); g.lineTo(-len * 0.42, -hw * 0.72); g.lineTo(-len * 0.42, hw * 0.72); g.lineTo(len * 0.35, hw); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#ffffff'; g.lineWidth = 1.3;
    g.beginPath(); g.moveTo(len * 0.85, 0); g.lineTo(-len * 0.35, 0); g.stroke();
    g.fillStyle = '#facc15'; g.fillRect(-len * 0.52, -hw * 1.35, 3.2, hw * 2.7);
    g.fillStyle = '#334155'; g.fillRect(-len * 0.82, -1.6, len * 0.32, 3.2);
  });
  RENDER_CACHE.playerProjs.swordGold = makeProjSprite(84, 28, 54, 14, (g) => {
    const len = 21, hw = 4.8;
    const tg = g.createLinearGradient(-len * 2.1, 0, len * 0.5, 0);
    tg.addColorStop(0, 'rgba(250, 204, 21, 0)');
    tg.addColorStop(0.65, 'rgba(251, 146, 60, 0.30)');
    tg.addColorStop(1, 'rgba(254, 240, 138, 0.65)');
    g.fillStyle = tg;
    g.beginPath(); g.moveTo(len * 0.4, -hw * 1.2); g.lineTo(-len * 2.1, 0); g.lineTo(len * 0.4, hw * 1.2); g.closePath(); g.fill();
    g.fillStyle = '#fde047'; g.strokeStyle = '#92400e'; g.lineWidth = 1.3;
    g.beginPath(); g.moveTo(len, 0); g.lineTo(len * 0.35, -hw); g.lineTo(-len * 0.42, -hw * 0.72); g.lineTo(-len * 0.42, hw * 0.72); g.lineTo(len * 0.35, hw); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#ffffff'; g.lineWidth = 1.7;
    g.beginPath(); g.moveTo(len * 0.85, 0); g.lineTo(-len * 0.35, 0); g.stroke();
    g.fillStyle = '#fb923c'; g.fillRect(-len * 0.52, -hw * 1.35, 3.2, hw * 2.7);
    g.fillStyle = '#334155'; g.fillRect(-len * 0.82, -1.6, len * 0.32, 3.2);
  });
  RENDER_CACHE.playerProjs.swordRes = makeProjSprite(78, 28, 50, 14, (g) => {
    const len = 18, hw = 4.3;
    const tg = g.createLinearGradient(-len * 2.0, 0, len * 0.5, 0);
    tg.addColorStop(0, 'rgba(52, 211, 153, 0)');
    tg.addColorStop(1, 'rgba(110, 231, 183, 0.60)');
    g.fillStyle = tg;
    g.beginPath(); g.moveTo(len * 0.4, -hw * 1.2); g.lineTo(-len * 2.0, 0); g.lineTo(len * 0.4, hw * 1.2); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(110, 231, 183, 0.85)'; g.lineWidth = 1.6;
    g.beginPath(); g.ellipse(0, 0, len * 0.7, hw * 1.7, 0, 0, Math.PI * 2); g.stroke();
    g.fillStyle = '#5eead4'; g.strokeStyle = '#0c4a6e'; g.lineWidth = 1.3;
    g.beginPath(); g.moveTo(len, 0); g.lineTo(len * 0.35, -hw); g.lineTo(-len * 0.42, -hw * 0.72); g.lineTo(-len * 0.42, hw * 0.72); g.lineTo(len * 0.35, hw); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#ffffff'; g.lineWidth = 1.4;
    g.beginPath(); g.moveTo(len * 0.85, 0); g.lineTo(-len * 0.35, 0); g.stroke();
    g.fillStyle = '#facc15'; g.fillRect(-len * 0.52, -hw * 1.35, 3.2, hw * 2.7);
  });
  // 诛仙剑阵：暖琥珀金 + 炽白神锋（彻底与敌方 #ff2e3b 鲜红隔离）
  RENDER_CACHE.playerProjs.superSword = makeProjSprite(110, 34, 72, 17, (g) => {
    const len = 27, hw = 6.4;
    const tg = g.createLinearGradient(-len * 2.3, 0, len * 0.5, 0);
    tg.addColorStop(0, 'rgba(245, 158, 11, 0)');
    tg.addColorStop(0.55, 'rgba(251, 146, 60, 0.38)');
    tg.addColorStop(1, 'rgba(253, 224, 71, 0.78)');
    g.fillStyle = tg;
    g.beginPath(); g.moveTo(len * 0.45, -hw * 1.3); g.lineTo(-len * 2.3, 0); g.lineTo(len * 0.45, hw * 1.3); g.closePath(); g.fill();
    g.fillStyle = '#fde047'; g.strokeStyle = '#b45309'; g.lineWidth = 1.8;
    g.beginPath(); g.moveTo(len, 0); g.lineTo(len * 0.38, -hw); g.lineTo(-len * 0.44, -hw * 0.78); g.lineTo(-len * 0.44, hw * 0.78); g.lineTo(len * 0.38, hw); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#fb923c'; g.lineWidth = 2.2;
    g.beginPath(); g.moveTo(len * 0.72, 0); g.lineTo(-len * 0.36, 0); g.stroke();
    g.strokeStyle = '#ffffff'; g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(len + 4, 0); g.lineTo(len - 5, 0); g.moveTo(len - 1, -4.5); g.lineTo(len - 1, 4.5); g.stroke();
    g.fillStyle = '#f59e0b'; g.strokeStyle = '#fef9c3'; g.lineWidth = 1.2;
    g.beginPath(); g.moveTo(-len * 0.42, -hw * 1.55); g.lineTo(-len * 0.62, 0); g.lineTo(-len * 0.42, hw * 1.55); g.lineTo(-len * 0.32, 0); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#fde047'; g.lineWidth = 1.8;
    g.beginPath(); g.moveTo(-len * 0.75, 0); g.lineTo(-len * 1.25, 0); g.stroke();
  });
  RENDER_CACHE.playerProjs.dart = makeProjSprite(56, 18, 34, 9, (g) => {
    const dg = g.createLinearGradient(-26, 0, 10, 0);
    dg.addColorStop(0, 'rgba(34, 197, 94, 0)'); dg.addColorStop(1, 'rgba(74, 222, 128, 0.54)');
    g.fillStyle = dg; g.beginPath(); g.moveTo(8, -2.5); g.lineTo(-26, 0); g.lineTo(8, 2.5); g.closePath(); g.fill();
    g.fillStyle = '#22c55e'; g.strokeStyle = '#052e16'; g.lineWidth = 1.3;
    g.beginPath(); g.moveTo(15, 0); g.lineTo(1, -4.2); g.lineTo(-7, 0); g.lineTo(1, 4.2); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#dcfce7'; g.lineWidth = 1.2;
    g.beginPath(); g.moveTo(12, 0); g.lineTo(-4, 0); g.stroke();
  });
  RENDER_CACHE.playerProjs.needle = makeProjSprite(74, 12, 48, 6, (g) => {
    const ng = g.createLinearGradient(-44, 0, 18, 0);
    ng.addColorStop(0, 'rgba(168, 85, 247, 0)');
    ng.addColorStop(0.55, 'rgba(192, 132, 252, 0.58)');
    ng.addColorStop(1, 'rgba(110, 231, 183, 0.92)');
    g.fillStyle = ng; g.fillRect(-44, -2.0, 60, 4.0);
    g.strokeStyle = '#ffffff'; g.lineWidth = 1.8;
    g.beginPath(); g.moveTo(-12, 0); g.lineTo(20, 0); g.stroke();
    g.fillStyle = '#5eead4';
    g.beginPath(); g.moveTo(23, 0); g.lineTo(13, -2.6); g.lineTo(13, 2.6); g.closePath(); g.fill();
  });
  RENDER_CACHE.playerProjs.bolt = makeProjSprite(48, 16, 28, 8, (g) => {
    const bg = g.createLinearGradient(-24, 0, 10, 0);
    bg.addColorStop(0, 'rgba(251, 191, 36, 0)'); bg.addColorStop(1, 'rgba(253, 224, 71, 0.55)');
    g.fillStyle = bg; g.fillRect(-24, -1.6, 30, 3.2);
    g.fillStyle = '#fef08a'; g.strokeStyle = '#78350f'; g.lineWidth = 1.2;
    g.beginPath(); g.moveTo(15, 0); g.lineTo(5, -4); g.lineTo(7, 0); g.lineTo(5, 4); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#f59e0b'; g.lineWidth = 2.2;
    g.beginPath(); g.moveTo(6, 0); g.lineTo(-10, 0); g.stroke();
    g.fillStyle = '#38bdf8';
    g.beginPath(); g.moveTo(-6, 0); g.lineTo(-12, -4.5); g.lineTo(-9, 0); g.lineTo(-12, 4.5); g.closePath(); g.fill();
  });

  // 6. Offscreen Soft Glow Ground Discs (128x128; friendly center alpha <= 0.14 for crisp readability!)
  const makeGlowDisc = (stops) => {
    const { c, g } = makeOffscreen(128, 128);
    const rg = g.createRadialGradient(64, 64, 3, 64, 64, 62);
    for (const [pos, col] of stops) rg.addColorStop(pos, col);
    g.fillStyle = rg;
    g.fillRect(0, 0, 128, 128);
    return c;
  };
  RENDER_CACHE.groundDiscs.fire = makeGlowDisc([
    [0, 'rgba(245, 158, 11, 0.13)'],
    [0.62, 'rgba(251, 146, 60, 0.08)'],
    [1, 'rgba(245, 158, 11, 0)']
  ]);
  RENDER_CACHE.groundDiscs.fireEvolved = makeGlowDisc([
    [0, 'rgba(251, 146, 60, 0.14)'],
    [0.54, 'rgba(245, 158, 11, 0.10)'],
    [0.86, 'rgba(253, 224, 71, 0.07)'],
    [1, 'rgba(245, 158, 11, 0)']
  ]);
  RENDER_CACHE.groundDiscs.venom = makeGlowDisc([
    [0, 'rgba(52, 211, 153, 0.13)'],
    [0.60, 'rgba(16, 185, 129, 0.08)'],
    [1, 'rgba(16, 185, 129, 0)']
  ]);
  RENDER_CACHE.groundDiscs.venomEvolved = makeGlowDisc([
    [0, 'rgba(147, 51, 234, 0.14)'],
    [0.55, 'rgba(16, 185, 129, 0.10)'],
    [0.88, 'rgba(88, 28, 135, 0.07)'],
    [1, 'rgba(16, 185, 129, 0)']
  ]);
  RENDER_CACHE.groundDiscs.thunder = makeGlowDisc([
    [0, 'rgba(216, 180, 254, 0.14)'],
    [0.62, 'rgba(139, 92, 246, 0.08)'],
    [1, 'rgba(139, 92, 246, 0)']
  ]);
  RENDER_CACHE.groundDiscs.enemyPoison = makeGlowDisc([
    [0, 'rgba(136, 19, 55, 0.54)'],
    [0.68, 'rgba(159, 18, 57, 0.34)'],
    [1, 'rgba(255, 46, 59, 0.10)']
  ]);

  // 7. Wrath Fog Cloud Puff Sprite (128x128; replaces 10 createRadialGradient/frame!)
  RENDER_CACHE.wrathCloud = makeGlowDisc([
    [0, 'rgba(36, 22, 68, 0.85)'],
    [0.55, 'rgba(20, 12, 40, 0.52)'],
    [1, 'rgba(13, 9, 28, 0)']
  ]);
}

function ensureBgGradients() {
  if (RENDER_CACHE.bgW === viewW && RENDER_CACHE.bgH === viewH && RENDER_CACHE.worldBgGrad) return;
  RENDER_CACHE.bgW = viewW;
  RENDER_CACHE.bgH = viewH;
  const maxDim = Math.max(viewW, viewH);
  const wg = ctx.createRadialGradient(viewW * 0.5, viewH * 0.5, 40, viewW * 0.5, viewH * 0.5, maxDim * 0.78);
  wg.addColorStop(0, '#142c24');
  wg.addColorStop(0.62, '#0e211b');
  wg.addColorStop(1, '#081511');
  RENDER_CACHE.worldBgGrad = wg;

  const tg = ctx.createRadialGradient(viewW * 0.5, viewH * 0.5, 40, viewW * 0.5, viewH * 0.5, maxDim * 0.75);
  tg.addColorStop(0, '#2a123f');
  tg.addColorStop(0.6, '#150a24');
  tg.addColorStop(1, '#08040f');
  RENDER_CACHE.tribBgGrad = tg;
}

function drawBackgroundBase() {
  ensureRenderCaches();
  ensureBgGradients();
  ctx.fillStyle = (scene === 'tribulation') ? RENDER_CACHE.tribBgGrad : RENDER_CACHE.worldBgGrad;
  ctx.fillRect(0, 0, viewW, viewH);
}

function drawBackgroundWorld(camX, camY, cullL, cullR, cullT, cullB) {
  if (scene === 'tribulation') {
    ctx.save();
    ctx.fillStyle = 'rgba(42, 24, 66, 0.88)';
    ctx.beginPath(); ctx.arc(0, 0, tribArenaRadius, 0, Math.PI * 2); ctx.fill();
    // 仙古雷坛石砖网格与八卦阵纹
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

    ctx.save();
    const isShrinkMode = (tribMode === 'shrink' || tribMode === 'ascension');
    ctx.strokeStyle = isShrinkMode
      ? `rgba(255, 46, 59, ${(0.78 + Math.sin(elapsed * 12) * 0.20).toFixed(2)})`
      : `rgba(232, 121, 249, ${(0.68 + Math.sin(elapsed * 10) * 0.25).toFixed(2)})`;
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

  // Seamless 512x512 Offscreen Meadow Pattern (0 per-frame tile geometry cost!)
  if (RENDER_CACHE.meadowPattern) {
    ctx.fillStyle = RENDER_CACHE.meadowPattern;
    ctx.fillRect(cullL - 4, cullT - 4, (cullR - cullL) + 8, (cullB - cullT) + 8);
  }

  // Sparse floating ambient spirit dust motes (lightweight world-grid step 224px)
  const dustStep = 224;
  const gx0 = Math.floor(cullL / dustStep) - 1, gx1 = Math.ceil(cullR / dustStep) + 1;
  const gy0 = Math.floor(cullT / dustStep) - 1, gy1 = Math.ceil(cullB / dustStep) + 1;
  ctx.fillStyle = '#a7f3d0';
  for (let gx = gx0; gx <= gx1; gx++) {
    for (let gy = gy0; gy <= gy1; gy++) {
      const h2 = hash2D(gx * 7 + 13, gy * 11 + 5);
      if (h2 <= 0.72) continue;
      const fx = gx * dustStep + dustStep * 0.5 + Math.sin(elapsed * 0.9 + gx) * 20;
      const fy = gy * dustStep + dustStep * 0.5 + Math.cos(elapsed * 1.1 + gy) * 16;
      ctx.globalAlpha = 0.20 + 0.22 * Math.sin(elapsed * 2.6 + gx * 3 + gy);
      ctx.beginPath(); ctx.arc(fx, fy, 2.2, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}

function drawSectAccessoryBack(sectId, facing) {
  if (!sectId) return;
  if (sectId === 'sword') {
    // 青霜背剑 (slung diagonally behind back)
    ctx.save();
    ctx.scale(facing, 1);
    ctx.rotate(-0.62);
    ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#0c4a6e'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(-2, -26); ctx.lineTo(2.6, -10); ctx.lineTo(2, 16); ctx.lineTo(-2, 16); ctx.lineTo(-2.6, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde047'; ctx.fillRect(-5.5, -14, 11, 2.8);
    ctx.fillStyle = '#1e293b'; ctx.fillRect(-1.8, -21, 3.6, 7);
    ctx.fillStyle = '#67e8f9'; ctx.beginPath(); ctx.arc(0, -22, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  } else if (sectId === 'summon') {
    // 天机金轮 (miniature rotating brass celestial gear behind back)
    ctx.save();
    ctx.translate(-facing * 6, -4);
    ctx.rotate(elapsed * 1.8);
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.80)'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.stroke();
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * 11, Math.sin(a) * 11); ctx.lineTo(Math.cos(a) * 18, Math.sin(a) * 18); ctx.stroke();
    }
    ctx.restore();
  }
}

function drawSectAccessoryFront(sectId, facing) {
  if (!sectId) return;
  if (sectId === 'thunder') {
    // 紫电灵珠 (orbiting shoulder thunder pearl)
    const ox = -facing * 18 + Math.cos(elapsed * 4.2) * 3.5;
    const oy = -14 + Math.sin(elapsed * 4.2) * 3.5;
    ctx.save();
    ctx.fillStyle = 'rgba(192, 132, 252, 0.35)';
    ctx.beginPath(); ctx.arc(ox, oy, 7.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c084fc'; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(ox, oy, 4.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(ox - 1, oy - 1, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  } else if (sectId === 'fire') {
    // 丹鼎药葫 (warm amber alchemy gourd at waist)
    ctx.save();
    ctx.translate(-facing * 14, 7);
    ctx.rotate(facing * 0.25 + Math.sin(elapsed * 5) * 0.08);
    ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(0, 3.5, 5.2, 0, Math.PI * 2); gFillOrStroke(ctx);
    ctx.beginPath(); ctx.arc(0, -3.2, 3.4, 0, Math.PI * 2); gFillOrStroke(ctx);
    ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-3.5, -0.5); ctx.lineTo(3.5, -0.5); ctx.stroke();
    ctx.restore();
  } else if (sectId === 'body') {
    // 圣体金纹 (subtle golden forehead dharma crescent emblem)
    ctx.save();
    ctx.translate(facing * 3, -21);
    ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, 4.8, 0.35, Math.PI - 0.35); ctx.stroke();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath(); ctx.arc(0, -1.5, 2.0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  } else if (sectId === 'poison') {
    // 五毒翠蝶 (flitting tiny emerald spirit butterfly hovering near head)
    const bx = -facing * 17 + Math.sin(elapsed * 5.2) * 3;
    const by = -18 + Math.cos(elapsed * 6.5) * 2.8;
    const wing = 0.45 + Math.abs(Math.sin(elapsed * 18)) * 0.65;
    ctx.save();
    ctx.translate(bx, by);
    ctx.fillStyle = '#34d399'; ctx.strokeStyle = '#064e3b'; ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.ellipse(-3.5 * wing, -1, 4.2 * wing, 2.8, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(3.5 * wing, -1, 4.2 * wing, 2.8, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c084fc'; ctx.beginPath(); ctx.arc(0, 0, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}
function gFillOrStroke(c2d) { c2d.fill(); c2d.stroke(); }

function drawSpriteNailong(x, y, facing, animT, isMoving, laughing, hurt, slowed, alpha = 1, sectId = '', popTimer = 0) {
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha = alpha;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
  ctx.beginPath(); ctx.ellipse(0, 22, 18, 6, 0, 0, Math.PI * 2); ctx.fill();
  if (slowed) {
    ctx.strokeStyle = 'rgba(103, 232, 249, 0.78)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 21, 22, 7.5, 0, 0, Math.PI * 2); ctx.stroke();
  }
  // Gem pickup subtle Q-elastic scale pop!
  if (popTimer > 0) {
    const p = Math.min(1, popTimer / 0.16);
    const s = Math.sin(p * Math.PI);
    ctx.scale(1 + s * 0.10, 1 - s * 0.06);
  }
  if (sectId && alpha > 0.7) drawSectAccessoryBack(sectId, facing);
  if (spriteReady && spriteSheet) {
    const at = Math.max(0, animT || 0);
    const cols = typeof NAILONG_COLS === 'number' ? NAILONG_COLS : 8;
    const rows = typeof NAILONG_ROWS === 'number' ? NAILONG_ROWS : 9;
    let row = 0, col = 0;
    if (laughing) { row = Math.min(4, rows - 1); col = Math.floor(at * 9) % Math.min(5, cols); }
    else if (isMoving) { row = facing >= 0 ? 1 : 2; col = Math.floor(at * 12) % Math.min(8, cols); }
    else if (hurt) { row = Math.min(5, rows - 1); col = (Math.min(3, Math.max(0, cols - 3)) + (Math.floor(at * 8) % Math.min(3, cols))) % cols; }
    else { row = 0; col = Math.floor(at * 5) % Math.min(6, cols); }
    const drawW = 54, drawH = drawW * (FRAME_H / FRAME_W);
    ctx.drawImage(spriteSheet, col * FRAME_W, row * FRAME_H, FRAME_W, FRAME_H, -drawW / 2, -drawH * 0.56, drawW, drawH);
  } else {
    ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fill();
  }
  if (sectId && alpha > 0.7) drawSectAccessoryFront(sectId, facing);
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
    // 镇魔雷柱渲染：优先绘制 trib_pillar 贴图，未就绪时回退 Canvas 精绘雷柱
    const pSp = typeof resolveEnemySprite === 'function' ? resolveEnemySprite(e) : null;
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 18, 25, 9.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (pSp && pSp.ready && pSp.img) {
      const sz = 78;
      ctx.drawImage(pSp.img, -sz * 0.5, -sz * 0.72, sz, sz);
      if (flash && pSp.flash) {
        ctx.globalAlpha = 0.72;
        ctx.drawImage(pSp.flash, -sz * 0.5, -sz * 0.72, sz, sz);
        ctx.globalAlpha = 1;
      }
    } else {
      ctx.fillStyle = flash ? '#ffffff' : '#78350f';
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.roundRect(-16, -34, 32, 54, 6); ctx.fill(); ctx.stroke();
      if (!flash) {
        ctx.fillStyle = '#fde047';
        ctx.beginPath(); ctx.arc(0, -22, 7 + Math.sin(elapsed * 8) * 1.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-8, -4); ctx.lineTo(8, -4); ctx.moveTo(-6, 6); ctx.lineTo(6, 6); ctx.stroke();
      }
    }
    const w = 52;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)'; ctx.fillRect(-w / 2, -46, w, 5);
    ctx.fillStyle = '#facc15'; ctx.fillRect(-w / 2, -46, w * Math.max(0, e.hp / e.maxHp), 5);
    ctx.restore();
    return;
  }

  if (e.kind === 'world_boss' || e.kind === 'trib_boss' || e.kind === 'elite') {
    const sp = typeof resolveEnemySprite === 'function' ? resolveEnemySprite(e) : enemySprites[e.kind];
    const enrage = e.isTribBoss && e.hp < e.maxHp * 0.5;
    const isClone = !!e.isClone;
    const leapProg = (e.leapTimer > 0 && e.leapDur > 0) ? Math.min(1, Math.max(0, 1 - e.leapTimer / e.leapDur)) : 0;
    const leapLift = leapProg > 0 ? Math.sin(leapProg * Math.PI) * 128 : 0;
    if (leapLift > 1) {
      const shScale = Math.max(0.45, 1 - leapLift / 220);
      ctx.fillStyle = 'rgba(8, 4, 16, 0.58)';
      ctx.beginPath(); ctx.ellipse(0, 16, 36 * shScale, 14 * shScale, 0, 0, Math.PI * 2); ctx.fill();
    }
    const bob = (e.isTribBoss ? Math.sin(t * 0.9) * 5.5 - 4 : Math.abs(Math.sin(t)) * 3.5) + leapLift;
    const breathX = 1 + Math.sin(t * 0.85) * 0.035, breathY = 1 - Math.sin(t * 0.85) * 0.035;

    // 元婴冥凰假身镜像：青紫虚影幻象轮廓 + 虚线幻环，一眼辨真伪！
    if (isClone) {
      ctx.save();
      ctx.strokeStyle = 'rgba(103, 232, 249, 0.82)';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([7, 5]);
      ctx.beginPath(); ctx.arc(0, 0, e.radius + 11, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(129, 140, 248, 0.18)';
      ctx.beginPath(); ctx.arc(0, -bob, e.radius + 6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    if (sp && sp.ready && sp.img) {
      ctx.save(); ctx.translate(0, -bob); ctx.scale(face * squashX * breathX, squashY * breathY);
      const drawSz = e.isTribBoss ? (isClone ? 82 : 96) : (e.isBoss ? 90 : 66);
      if (isClone) {
        // Phantom mirage double-offset silhouette
        ctx.globalAlpha = 0.28;
        ctx.drawImage(sp.img, -drawSz / 2 + Math.sin(elapsed * 9) * 5, -drawSz * 0.56, drawSz, drawSz);
        ctx.globalAlpha = 0.74;
      }
      ctx.drawImage(sp.img, -drawSz / 2, -drawSz * 0.56, drawSz, drawSz);
      if (isClone) {
        ctx.globalAlpha = 0.28;
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.arc(0, 0, drawSz * 0.36, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      }
      if (flash && sp.flash) { ctx.globalAlpha = 0.72; ctx.drawImage(sp.flash, -drawSz / 2, -drawSz * 0.56, drawSz, drawSz); ctx.globalAlpha = 1; }
      else if (enrage && !isClone && Math.floor(elapsed * 12) % 2 === 0 && sp.flash) { ctx.globalAlpha = 0.16; ctx.drawImage(sp.flash, -drawSz / 2, -drawSz * 0.56, drawSz, drawSz); ctx.globalAlpha = 1; }
      ctx.restore();
    } else {
      ctx.save(); ctx.translate(0, -bob); ctx.scale(face * squashX, squashY);
      if (isClone) ctx.globalAlpha = 0.72;
      ctx.fillStyle = flash ? '#fff' : (isClone ? '#818cf8' : e.color); ctx.strokeStyle = isClone ? '#67e8f9' : '#1a1025'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, e.radius, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
    }
    if (isClone) {
      ctx.font = '800 10px sans-serif'; ctx.textAlign = 'center';
      ctx.fillStyle = '#67e8f9';
      ctx.fillText('幻象', 0, -e.radius - 16);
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
      // 燃火丹炉炎鬼：多帧离屏预渲染精绘（彻底取代黑圆球！）
      const swell = e.fuseTimer > 0 ? (1 + (0.55 - e.fuseTimer) * 0.62 + Math.sin(elapsed * 38) * 0.09) : (1 + Math.sin(t * 1.5) * 0.05);
      const blinkHot = e.fuseTimer > 0 && Math.floor(elapsed * 18) % 2 === 0;
      const frames = RENDER_CACHE.mobSprites.bomber;
      const fIdx = blinkHot ? 2 : (Math.floor(t * 1.8) % 2);
      const sp = frames && frames[fIdx];
      ctx.scale(face * swell * squashX, swell * squashY);
      if (sp) {
        const drawSz = r * 3.85;
        ctx.drawImage(sp.img, -drawSz * 0.5, -drawSz * 0.58, drawSz, drawSz);
        if (flash && sp.flash) {
          ctx.globalAlpha = 0.78;
          ctx.drawImage(sp.flash, -drawSz * 0.5, -drawSz * 0.58, drawSz, drawSz);
          ctx.globalAlpha = 1;
        }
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
      // 符文裂岩巨灵 (golem)：多帧离屏预渲染精绘（彻底取代灰积木！）
      const frames = RENDER_CACHE.mobSprites.golem;
      const fIdx = Math.floor(t * 1.1) % 2;
      const sp = frames && frames[fIdx];
      ctx.rotate(Math.sin(t * 0.9) * 0.06);
      ctx.scale(face * squashX, squashY);
      if (sp) {
        const drawSz = r * 3.45;
        ctx.drawImage(sp.img, -drawSz * 0.5, -drawSz * 0.55, drawSz, drawSz);
        if (flash && sp.flash) {
          ctx.globalAlpha = 0.78;
          ctx.drawImage(sp.flash, -drawSz * 0.5, -drawSz * 0.55, drawSz, drawSz);
          ctx.globalAlpha = 1;
        }
      }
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
  ensureRenderCaches();
  const z = (typeof worldZoom === 'number' && worldZoom > 0) ? worldZoom : 1;
  const wvW = (typeof worldViewW === 'number' && worldViewW > 0) ? worldViewW : viewW / z;
  const wvH = (typeof worldViewH === 'number' && worldViewH > 0) ? worldViewH : viewH / z;
  const halfWW = wvW * 0.5, halfWH = wvH * 0.5;
  const shakeX = screenShake > 0 ? (Math.random() - 0.5) * screenShake : 0;
  const shakeY = screenShake > 0 ? (Math.random() - 0.5) * screenShake : 0;
  const camX = player.x + shakeX, camY = player.y + shakeY;
  const cullL = camX - halfWW, cullR = camX + halfWW;
  const cullT = camY - halfWH, cullB = camY + halfWH;
  const inView = (wx, wy, pad) => !(wx + pad < cullL || wx - pad > cullR || wy + pad < cullT || wy - pad > cullB);
  const toSX = (wx) => wx, toSY = (wy) => wy; // Inside World Space transform!
  const isCompactFx = (typeof perfQualityTier === 'number' ? perfQualityTier >= 1 : z < 0.99);
  const dangerLabels = [];

  // Layer 0: Screen Space Background Base
  drawBackgroundBase();

  // Layer 1: World Space Camera Matrix (PC z === 1.0, Mobile z in [0.52, 1.0))
  ctx.save();
  ctx.translate(viewW * 0.5, viewH * 0.5);
  ctx.scale(z, z);
  ctx.translate(-camX, -camY);

  drawBackgroundWorld(camX, camY, cullL, cullR, cullT, cullB);

  // 0. Interactive World Terrain Floors (Organic Crystal Ice, Bagua Spirit Array, PNG Portals & Shrines)
  if (scene === 'world') {
    for (const ic of icePatches) {
      if (!inView(ic.x, ic.y, ic.r + 30)) continue;
      const sx = ic.x, sy = ic.y;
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
      if (!inView(sa.x, sa.y, sa.r + 30)) continue;
      const sx = sa.x, sy = sa.y;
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
      if (!inView(pt.x, pt.y, 60)) continue;
      const sx = pt.x, sy = pt.y;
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
      if (!inView(sh.x, sh.y, 95)) continue;
      const sx = sh.x, sy = sh.y;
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

  // Tribulation-specific floor visuals (5 Wuxing Capture Nodes with Ancient Seal-Script Emblems & Pillar Tether Beams!)
  if (scene === 'tribulation') {
    if (tribMode === 'capture5') {
      const SEAL_CHAR = { '金': '金', '木': '木', '水': '水', '火': '火', '土': '土' };
      for (const nd of tribNodes) {
        if (!inView(nd.x, nd.y, nd.r + 24)) continue;
        const sx = nd.x, sy = nd.y;
        const dxp = player.x - nd.x, dyp = player.y - nd.y;
        const inside = !nd.done && (dxp * dxp + dyp * dyp < (nd.r + 6) * (nd.r + 6));
        ctx.save(); ctx.translate(sx, sy);
        ctx.fillStyle = nd.done ? 'rgba(250, 204, 21, 0.24)' : (inside ? 'rgba(52, 211, 153, 0.22)' : 'rgba(24, 34, 54, 0.56)');
        ctx.beginPath(); ctx.arc(0, 0, nd.r, 0, Math.PI * 2); ctx.fill();
        // Rotating ancient talismanic seal ring
        ctx.save(); ctx.rotate(elapsed * (nd.done ? 0.35 : (inside ? 1.25 : 0.45)));
        ctx.strokeStyle = nd.done ? 'rgba(253, 224, 71, 0.72)' : nd.color;
        ctx.globalAlpha = nd.done ? 0.75 : 0.55;
        ctx.lineWidth = 1.6;
        // Elemental geometric seal frame
        if (nd.label === '金') {
          ctx.beginPath();
          for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2;
            const rr = nd.r * (k % 2 === 0 ? 0.84 : 0.66);
            if (k === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
          }
          ctx.closePath(); ctx.stroke();
        } else if (nd.label === '木') {
          ctx.beginPath();
          for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            if (k === 0) ctx.moveTo(Math.cos(a) * nd.r * 0.80, Math.sin(a) * nd.r * 0.80); else ctx.lineTo(Math.cos(a) * nd.r * 0.80, Math.sin(a) * nd.r * 0.80);
          }
          ctx.closePath(); ctx.stroke();
        } else if (nd.label === '水') {
          ctx.beginPath(); ctx.arc(0, 0, nd.r * 0.76, 0, Math.PI * 2); ctx.stroke();
          ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.arc(0, 0, nd.r * 0.60, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        } else if (nd.label === '火') {
          for (let tri = 0; tri < 2; tri++) {
            ctx.beginPath();
            for (let k = 0; k < 3; k++) {
              const a = (k * Math.PI * 2) / 3 + tri * Math.PI / 3;
              if (k === 0) ctx.moveTo(Math.cos(a) * nd.r * 0.80, Math.sin(a) * nd.r * 0.80); else ctx.lineTo(Math.cos(a) * nd.r * 0.80, Math.sin(a) * nd.r * 0.80);
            }
            ctx.closePath(); ctx.stroke();
          }
        } else {
          const sq = nd.r * 0.56;
          ctx.strokeRect(-sq, -sq, sq * 2, sq * 2);
          ctx.rotate(Math.PI / 4);
          ctx.strokeRect(-sq, -sq, sq * 2, sq * 2);
        }
        ctx.restore();
        // Outer rim
        ctx.strokeStyle = nd.done ? '#fde047' : (inside ? '#4ade80' : (nd.progress > 0 ? '#fb923c' : nd.color));
        ctx.lineWidth = nd.done ? 3.5 : 2.5;
        ctx.beginPath(); ctx.arc(0, 0, nd.r, 0, Math.PI * 2); ctx.stroke();
        // Progress arc!
        if (!nd.done && nd.progress > 0) {
          ctx.strokeStyle = inside ? '#fde047' : (nd.graceTimer > 0 ? '#38bdf8' : '#f97316');
          ctx.lineWidth = 6;
          ctx.beginPath(); ctx.arc(0, 0, nd.r + 5, -Math.PI / 2, -Math.PI / 2 + nd.progress * Math.PI * 2); ctx.stroke();
        }
        // Ancient Seal-Script Glyph (古篆阵印: 印章方框 + 篆体字韵)
        ctx.strokeStyle = nd.done ? '#fde047' : nd.color;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(-15, -20, 30, 26, 5); ctx.stroke();
        ctx.font = '900 19px "KaiTi", "STKaiti", "FangSong", serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = nd.done ? '#fef08a' : '#ffffff';
        ctx.fillText(nd.done ? '印' : (SEAL_CHAR[nd.label] || nd.label), 0, -6);
        ctx.font = '700 11px ui-monospace, monospace';
        ctx.fillStyle = nd.done ? '#fde047' : (inside ? '#86efac' : '#cbd5e1');
        ctx.fillText(nd.done ? '已点亮' : `${Math.round(nd.progress * 100)}%`, 0, 17);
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

  // 1. PLAYER FRIENDLY GROUND LAYER: Venom Zones (离屏底盘缓存 + 中心透明度 <= 0.14 突出边缘轮廓)
  const venDensityScale = playerVenomZones.length > 4 ? Math.max(0.48, 4 / playerVenomZones.length) : 1;
  for (const v of playerVenomZones) {
    if (!inView(v.x, v.y, v.r + 22)) continue;
    const sx = v.x, sy = v.y;
    const age = v.age ?? 1;
    const growP = Math.min(1, age / 0.34);
    const spread = 0.22 + 0.78 * (1 - Math.pow(1 - growP, 3));
    const endShrink = v.life < 0.55 ? (0.80 + 0.20 * Math.max(0, v.life / 0.55)) : 1;
    const surge = v.surge || 0;
    const curR = Math.max(6, v.r * spread * endShrink * (1 + surge * 0.06));
    const fade = Math.min(1, v.life / 0.6) * (0.45 + 0.55 * growP) * venDensityScale;
    ctx.save(); ctx.translate(sx, sy); ctx.globalAlpha = fade;

    const vDisc = v.evolved ? RENDER_CACHE.groundDiscs.venomEvolved : RENDER_CACHE.groundDiscs.venom;
    ctx.drawImage(vDisc, -curR, -curR, curR * 2, curR * 2);

    // Splash / Surge outward corrosive ripple wave
    if (age < 0.34 || surge > 0.02) {
      const rp = age < 0.34 ? growP : (1 - surge);
      ctx.strokeStyle = v.evolved ? `rgba(216, 180, 254, ${(0.72 * (1 - rp)).toFixed(2)})` : `rgba(110, 231, 183, ${(0.72 * (1 - rp)).toFixed(2)})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, Math.max(4, curR * (0.28 + 0.72 * rp)), 0, Math.PI * 2); ctx.stroke();
    }

    // Rotating Gu-Poison Rune Geometry
    ctx.save(); ctx.rotate(-elapsed * (v.evolved ? 1.15 : 0.55));
    const runePulse = 1 + (v.tickPulse || 0) * 0.25;
    ctx.strokeStyle = v.evolved ? `rgba(216, 180, 254, ${Math.min(0.85, 0.56 * runePulse).toFixed(2)})` : `rgba(74, 222, 128, ${Math.min(0.68, 0.42 * runePulse).toFixed(2)})`;
    ctx.lineWidth = v.evolved ? 1.9 : 1.3;
    const sides = v.evolved ? 8 : 6;
    ctx.beginPath();
    for (let k = 0; k < sides; k++) {
      const a = (k / sides) * Math.PI * 2;
      if (k === 0) ctx.moveTo(Math.cos(a) * curR * 0.84, Math.sin(a) * curR * 0.84);
      else ctx.lineTo(Math.cos(a) * curR * 0.84, Math.sin(a) * curR * 0.84);
    }
    ctx.closePath(); ctx.stroke();
    ctx.restore();

    if (v.evolved) {
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.76)';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, Math.max(3, curR - 1.5), 0, Math.PI * 2); ctx.stroke();
      const guCnt = isCompactFx ? 2 : 4;
      for (let g = 0; g < guCnt; g++) {
        const ga = elapsed * (1.8 + (g % 2) * 0.5) * (g % 2 === 0 ? 1 : -1) + g * 1.57 + v.x * 0.02;
        const gr = curR * (0.36 + (g % 2) * 0.28);
        const gx = Math.cos(ga) * gr, gy = Math.sin(ga) * gr;
        ctx.fillStyle = '#5eead4';
        ctx.beginPath(); ctx.arc(gx, gy, 3.2, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.56)';
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, 0, Math.max(3, curR - 1.5), 0, Math.PI * 2); ctx.stroke();
    }

    const bubs = isCompactFx ? (v.evolved ? 3 : 2) : (v.evolved ? 6 : 3);
    for (let b = 0; b < bubs; b++) {
      const ph = (((elapsed * (v.evolved ? 1.25 : 0.9) + b * 0.37 + Math.abs(v.x || 0) * 0.01) % 1) + 1) % 1;
      const ba = b * 1.7 + v.x * 0.03;
      const br = curR * (0.24 + (b % 3) * 0.23);
      const bx = Math.cos(ba) * br;
      const by = Math.sin(ba) * br - Math.min(1, ph / 0.74) * 8;
      const rad = Math.max(0.8, 1.8 + Math.sin(Math.min(1, ph) * Math.PI * 0.85) * (v.evolved ? 3.8 : 2.8));
      ctx.strokeStyle = v.evolved && b % 2 === 0 ? '#d8b4fe' : '#a7f3d0';
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(bx, by, rad, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
  }

  // 2. PLAYER FRIENDLY GROUND LAYER: Dan Fire Zones (严格敌我色相隔离：暖琥珀橙金 #f59e0b / #fb923c / #fde047，中心透明度 <= 0.14 突出边缘轮廓!)
  const fireDensityScale = fireZones.length > 4 ? Math.max(0.48, 4 / fireZones.length) : 1;
  for (const f of fireZones) {
    if (!inView(f.x, f.y, f.r + 22)) continue;
    const sx = f.x, sy = f.y;
    const age = f.age ?? 1;
    const growP = Math.min(1, age / 0.26);
    const over = growP < 1 ? (0.24 + 0.76 * (1 - Math.pow(1 - growP, 3)) + Math.sin(growP * Math.PI) * 0.08) : 1;
    const endShrink = f.life < 0.45 ? (0.82 + 0.18 * Math.max(0, f.life / 0.45)) : 1;
    const surge = f.surge || 0;
    const breath = 1 + Math.sin(age * 7 + f.x * 0.02) * 0.025 + surge * 0.07;
    const curR = Math.max(6, f.r * over * endShrink * breath);
    const fade = Math.min(1, f.life / 0.5) * (0.50 + 0.50 * growP) * fireDensityScale;
    ctx.save(); ctx.translate(sx, sy); ctx.globalAlpha = fade;

    const fDisc = f.evolved ? RENDER_CACHE.groundDiscs.fireEvolved : RENDER_CACHE.groundDiscs.fire;
    ctx.drawImage(fDisc, -curR, -curR, curR * 2, curR * 2);

    if (age < 0.26) {
      const flashA = (1 - growP) * 0.55;
      ctx.fillStyle = `rgba(254, 249, 195, ${flashA.toFixed(2)})`;
      ctx.beginPath(); ctx.arc(0, 0, curR * (0.48 - growP * 0.28), 0, Math.PI * 2); ctx.fill();
    }
    if (surge > 0.02) {
      const sp = 1 - surge;
      ctx.strokeStyle = `rgba(254, 240, 138, ${(0.75 * surge).toFixed(2)})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, Math.max(4, curR * (0.24 + 0.76 * sp)), 0, Math.PI * 2); ctx.stroke();
    }

    // Rotating Xianxia Amber-Gold Lotus Geometry
    ctx.save(); ctx.rotate(elapsed * (f.evolved ? 1.05 : 0.55));
    const petals = isCompactFx ? (f.evolved ? 6 : 4) : (f.evolved ? 10 : 6);
    const tickGlow = 1 + (f.tickPulse || 0) * 0.22;
    ctx.strokeStyle = f.evolved
      ? `rgba(253, 224, 71, ${Math.min(0.84, 0.56 * tickGlow).toFixed(2)})`
      : `rgba(251, 146, 60, ${Math.min(0.72, 0.42 * tickGlow).toFixed(2)})`;
    ctx.lineWidth = f.evolved ? 1.5 : 1.3;
    for (let k = 0; k < petals; k++) {
      ctx.rotate((Math.PI * 2) / petals);
      ctx.beginPath();
      ctx.moveTo(0, -curR * 0.22);
      ctx.quadraticCurveTo(curR * 0.22, -curR * 0.58, 0, -curR * 0.88);
      ctx.quadraticCurveTo(-curR * 0.22, -curR * 0.58, 0, -curR * 0.22);
      ctx.stroke();
    }
    ctx.restore();

    if (f.evolved) {
      ctx.fillStyle = 'rgba(254, 240, 138, 0.58)';
      ctx.beginPath(); ctx.arc(0, 0, 5.2 + Math.sin(elapsed * 10) * 1.1 + surge * 2.2, 0, Math.PI * 2); ctx.fill();
    }

    // Crisp warm amber-gold outer rim (strictly isolated from enemy red #ff2e3b!)
    ctx.strokeStyle = f.evolved ? 'rgba(253, 224, 71, 0.78)' : 'rgba(245, 158, 11, 0.60)';
    ctx.lineWidth = f.evolved ? 2.4 : 1.9;
    ctx.beginPath(); ctx.arc(0, 0, Math.max(3, curR - 1.5), 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = f.evolved ? 'rgba(251, 146, 60, 0.54)' : 'rgba(254, 240, 138, 0.36)';
    ctx.lineWidth = 1.2; ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.arc(0, 0, curR * 0.74, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);

    // Dancing warm amber-gold flame tongues around perimeter
    const flames = isCompactFx ? (f.evolved ? 5 : 3) : (f.evolved ? 8 : 5);
    const tongueGrow = (0.42 + 0.58 * growP) * (1 + surge * 0.42);
    for (let k = 0; k < flames; k++) {
      const a = (k / flames) * Math.PI * 2 + elapsed * (f.evolved ? 1.45 : 1.1);
      const fr = curR * 0.85;
      const fx = Math.cos(a) * fr, fy = Math.sin(a) * fr;
      const sway = Math.sin(elapsed * 9 + k * 1.7) * 2.4;
      const fh = ((f.evolved ? 15 : 10) + Math.sin(elapsed * 12 + k * 2.3) * 3.5) * tongueGrow;
      ctx.fillStyle = f.evolved ? 'rgba(245, 158, 11, 0.65)' : 'rgba(251, 146, 60, 0.54)';
      ctx.beginPath();
      ctx.moveTo(fx - 4.4, fy + 2);
      ctx.quadraticCurveTo(fx - 2 + sway * 0.4, fy - fh * 0.55, fx + sway, fy - fh);
      ctx.quadraticCurveTo(fx + 3 + sway * 0.4, fy - fh * 0.5, fx + 4.4, fy + 2);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(253, 224, 71, 0.78)';
      ctx.beginPath();
      ctx.moveTo(fx - 2.1, fy + 1);
      ctx.quadraticCurveTo(fx + sway * 0.5, fy - fh * 0.68, fx + 2.1, fy + 1);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  // 2a. FRIENDLY GROUND LAYER: Thunder Fields (离屏底盘缓存 + 世界剔除)
  for (const tf of thunderFields) {
    if (!inView(tf.x, tf.y, tf.r + 16)) continue;
    const sx = tf.x, sy = tf.y;
    const tfGrow = Math.min(1, (tf.age ?? 1) / 0.22);
    const curTfR = Math.max(6, tf.r * (0.30 + 0.70 * (1 - Math.pow(1 - tfGrow, 3))));
    const fade = Math.min(1, tf.life / 0.5);
    ctx.save(); ctx.translate(sx, sy); ctx.globalAlpha = fade;
    ctx.drawImage(RENDER_CACHE.groundDiscs.thunder, -curTfR, -curTfR, curTfR * 2, curTfR * 2);
    ctx.save(); ctx.rotate(-elapsed * 1.4);
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.52)'; ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      if (k === 0) ctx.moveTo(Math.cos(a) * curTfR * 0.86, Math.sin(a) * curTfR * 0.86);
      else ctx.lineTo(Math.cos(a) * curTfR * 0.86, Math.sin(a) * curTfR * 0.86);
    }
    ctx.closePath(); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = 'rgba(233, 213, 255, 0.48)';
    ctx.lineWidth = 1.6; ctx.setLineDash([7, 5]);
    ctx.beginPath(); ctx.arc(0, 0, Math.max(2, curTfR - 1.5), 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    const arcCnt = isCompactFx ? 2 : 3;
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.62)'; ctx.lineWidth = 1.4;
    for (let k = 0; k < arcCnt; k++) {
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

  // 2b. FRIENDLY GROUND ARTS: 离火流炎环 & 爆炎火莲 (暖琥珀橙金色系 + 补齐视口剔除)
  for (const fr of fireRings) {
    if (!inView(fr.x, fr.y, fr.r + 24)) continue;
    const sx = fr.x, sy = fr.y;
    const ratio = Math.max(0, fr.life / fr.maxLife);
    const isDbl = !!fr.doubleBranch;
    ctx.save(); ctx.translate(sx, sy); ctx.globalAlpha = ratio * (isDbl ? 0.88 : 0.78);
    ctx.strokeStyle = isDbl ? 'rgba(245, 158, 11, 0.76)' : 'rgba(234, 88, 12, 0.65)';
    ctx.lineWidth = (isDbl ? 13 : 9.5) * ratio + 3;
    ctx.beginPath(); ctx.arc(0, 0, fr.r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = isDbl ? '#fde047' : '#fb923c';
    ctx.lineWidth = (isDbl ? 5.5 : 4.2) * ratio + 1.5;
    ctx.beginPath(); ctx.arc(0, 0, fr.r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#fffbeb'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(0, 0, Math.max(2, fr.r - 2), 0, Math.PI * 2); ctx.stroke();
    if (isDbl) {
      ctx.strokeStyle = 'rgba(251, 146, 60, 0.62)'; ctx.lineWidth = 2.0; ctx.setLineDash([12, 6]);
      ctx.beginPath(); ctx.arc(0, 0, Math.max(6, fr.r * 0.80), 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    }
    const crests = isCompactFx ? 6 : (isDbl ? 12 : 8);
    for (let k = 0; k < crests; k++) {
      const a = (k / crests) * Math.PI * 2 + elapsed * (isDbl ? 5.2 : 3.8);
      const cx = Math.cos(a) * fr.r, cy = Math.sin(a) * fr.r;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(a + Math.PI * 0.35);
      ctx.fillStyle = isDbl && k % 2 === 0 ? '#fb923c' : '#fde047';
      const ch = isDbl ? 8.5 : 6;
      ctx.beginPath(); ctx.moveTo(0, -ch); ctx.quadraticCurveTo(5.5, 0, 0, ch + 1); ctx.quadraticCurveTo(-3.2, 0, 0, -ch); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }
  for (const fl of fireLotuses) {
    if (!inView(fl.tx, fl.ty, fl.r + 40) && !inView(fl.x, fl.y, 40)) continue;
    const tx = fl.tx, ty = fl.ty;
    const maxF = fl.maxFuse || 0.45;
    const charge = fl.fuse !== undefined ? Math.min(1, Math.max(0, 1 - fl.fuse / maxF)) : 0.4;
    const landed = fl.flyT >= fl.flyDur;
    ctx.save();
    if (fl.vortex && landed) {
      ctx.drawImage(RENDER_CACHE.groundDiscs.fireEvolved, tx - fl.r, ty - fl.r, fl.r * 2, fl.r * 2);
      ctx.save(); ctx.translate(tx, ty); ctx.rotate(-elapsed * 8.5);
      for (let arm = 0; arm < 6; arm++) {
        ctx.rotate(Math.PI / 3);
        ctx.strokeStyle = arm % 2 === 0 ? 'rgba(253, 224, 71, 0.82)' : 'rgba(251, 146, 60, 0.82)';
        ctx.lineWidth = 3.0;
        ctx.beginPath(); ctx.moveTo(6, 0); ctx.quadraticCurveTo(fl.r * 0.45, fl.r * 0.36, fl.r * 0.92, 0); ctx.stroke();
      }
      ctx.restore();
      const pullR = fl.r * (1 - ((elapsed * 2.4) % 1) * 0.78);
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.65)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(tx, ty, pullR, 0, Math.PI * 2); ctx.stroke();
    } else {
      ctx.drawImage(RENDER_CACHE.groundDiscs.fire, tx - fl.r, ty - fl.r, fl.r * 2, fl.r * 2);
      ctx.strokeStyle = fl.triple ? 'rgba(253, 224, 71, 0.64)' : 'rgba(251, 146, 60, 0.54)';
      ctx.lineWidth = 1.6; ctx.setLineDash([7, 5]);
      ctx.beginPath(); ctx.arc(tx, ty, fl.r, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    }
    const sx = fl.x, sy = fl.y;
    if (!landed && fl.triple) {
      ctx.strokeStyle = 'rgba(251, 146, 60, 0.58)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(fl.sx, fl.sy); ctx.quadraticCurveTo((fl.sx + sx) * 0.5, sy - 18, sx, sy); ctx.stroke();
    }
    const lvScale = 1 + (fl.lv || 1) * 0.04;
    const swell = (1 + charge * (fl.vortex ? 0.52 : 0.35) + Math.sin(elapsed * 20) * 0.06) * lvScale;
    ctx.translate(sx, sy); ctx.scale(swell, swell); ctx.rotate(fl.spin);
    const outerCnt = fl.vortex ? 10 : (fl.triple ? 10 : 8);
    for (let k = 0; k < outerCnt; k++) {
      ctx.rotate((Math.PI * 2) / outerCnt);
      ctx.fillStyle = fl.vortex ? 'rgba(217, 119, 6, 0.92)' : (fl.triple ? 'rgba(245, 158, 11, 0.90)' : 'rgba(234, 88, 12, 0.88)');
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(0, -2); ctx.quadraticCurveTo(5.8, -9, 0, fl.vortex ? -19 : -16); ctx.quadraticCurveTo(-5.8, -9, 0, -2); ctx.fill(); ctx.stroke();
    }
    ctx.rotate(-fl.spin * 0.6);
    for (let k = 0; k < 6; k++) {
      ctx.rotate(Math.PI / 3);
      ctx.fillStyle = 'rgba(254, 240, 138, 0.94)';
      ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1.0;
      ctx.beginPath(); ctx.moveTo(0, -1); ctx.quadraticCurveTo(3.6, -5, 0, -10.5); ctx.quadraticCurveTo(-3.6, -5, 0, -1); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = '#fffbeb';
    ctx.beginPath(); ctx.arc(0, 0, fl.vortex ? 5.5 : 4.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // 2b-2. IN-FLIGHT GROUND ZONE CASTS (补齐视口剔除 + 丹火暖琥珀金)
  for (const zc of zoneCasts) {
    if (!inView(zc.x, zc.y, zc.r + 36) && !inView(zc.tx, zc.ty, zc.r + 24)) continue;
    const p = Math.min(1, zc.flyT / Math.max(0.05, zc.flyDur));
    const sx0 = zc.sx, sy0 = zc.sy;
    const tx = zc.tx, ty = zc.ty;
    const cx = zc.x, cy = zc.y;
    const arcH = zc.kind === 'venom' ? 38 : 30;
    ctx.save();
    ctx.strokeStyle = zc.kind === 'fire'
      ? (zc.evolved ? 'rgba(253, 224, 71, 0.48)' : 'rgba(251, 146, 60, 0.38)')
      : (zc.evolved ? 'rgba(192, 132, 252, 0.42)' : 'rgba(52, 211, 153, 0.35)');
    ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.arc(tx, ty, zc.r * (0.20 + 0.32 * p), 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    const gx = sx0 + (tx - sx0) * p, gy = sy0 + (ty - sy0) * p;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
    ctx.beginPath(); ctx.ellipse(gx, gy + 4, 7 * (1 - 0.35 * Math.sin(p * Math.PI)), 3.2, 0, 0, Math.PI * 2); ctx.fill();

    if (zc.kind === 'fire') {
      const pPrev = Math.max(0, p - 0.28);
      const px0 = sx0 + (tx - sx0) * pPrev;
      const py0 = sy0 + (ty - sy0) * pPrev - Math.sin(pPrev * Math.PI) * arcH;
      const pMid = (p + pPrev) * 0.5;
      const mx = sx0 + (tx - sx0) * pMid;
      const my = sy0 + (ty - sy0) * pMid - Math.sin(pMid * Math.PI) * arcH;
      ctx.strokeStyle = zc.evolved ? 'rgba(245, 158, 11, 0.70)' : 'rgba(251, 146, 60, 0.62)';
      ctx.lineWidth = zc.evolved ? 6.5 : 5.0; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(px0, py0); ctx.quadraticCurveTo(mx, my, cx, cy); ctx.stroke();
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.88)';
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(px0, py0); ctx.quadraticCurveTo(mx, my, cx, cy); ctx.stroke();
      ctx.translate(cx, cy); ctx.rotate(zc.spin);
      ctx.fillStyle = zc.evolved ? 'rgba(251, 146, 60, 0.52)' : 'rgba(245, 158, 11, 0.48)';
      ctx.beginPath(); ctx.arc(0, 0, zc.evolved ? 13 : 10, 0, Math.PI * 2); ctx.fill();
      if (zc.evolved) {
        for (let k = 0; k < 6; k++) {
          ctx.rotate(Math.PI / 3);
          ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(0, -2); ctx.quadraticCurveTo(4, -7, 0, -11); ctx.quadraticCurveTo(-4, -7, 0, -2); ctx.fill(); ctx.stroke();
        }
      }
      ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill();
    } else {
      for (let d = 1; d <= 3; d++) {
        const dp = Math.max(0, p - d * 0.085);
        if (dp <= 0) continue;
        const dx = sx0 + (tx - sx0) * dp;
        const dy = sy0 + (ty - sy0) * dp - Math.sin(dp * Math.PI) * arcH;
        ctx.fillStyle = zc.evolved ? '#c084fc' : '#4ade80';
        ctx.globalAlpha = 0.72 - d * 0.18;
        ctx.beginPath(); ctx.arc(dx, dy, 4.2 - d * 0.9, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.translate(cx, cy); ctx.rotate(zc.spin * 0.85);
      ctx.fillStyle = zc.evolved ? '#9333ea' : '#10b981';
      ctx.strokeStyle = zc.evolved ? '#5eead4' : '#052e16'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(0, 2, zc.evolved ? 8.5 : 7.0, zc.evolved ? 7.2 : 6.0, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -5, zc.evolved ? 5.2 : 4.2, zc.evolved ? 4.0 : 3.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(-4, -1.5); ctx.lineTo(4, -1.5); ctx.stroke();
    }
    ctx.restore();
  }

  // 2c. REALM BREAKTHROUGH AURA LAYER (World Space, sky top = cullT)
  for (const rv of realmVfxList) {
    const p = 1 - Math.max(0, rv.life / rv.maxLife);
    const fade = p < 0.15 ? (p / 0.15) : Math.max(0, 1 - (p - 0.15) / 0.85);
    const px = player.x, py = player.y;
    ctx.save();
    if (rv.isMajor) {
      const beamW = 66 * (1 - p * 0.35);
      const bg = ctx.createLinearGradient(px - beamW, 0, px + beamW, 0);
      bg.addColorStop(0, 'rgba(250, 204, 21, 0)');
      bg.addColorStop(0.32, `rgba(253, 224, 71, ${(0.18 * fade).toFixed(3)})`);
      bg.addColorStop(0.5, `rgba(254, 249, 195, ${(0.28 * fade).toFixed(3)})`);
      bg.addColorStop(0.68, `rgba(232, 121, 249, ${(0.16 * fade).toFixed(3)})`);
      bg.addColorStop(1, 'rgba(232, 121, 249, 0)');
      ctx.fillStyle = bg;
      ctx.fillRect(px - beamW, cullT - 20, beamW * 2, (py + 28) - (cullT - 20));

      const r1 = 24 + 225 * (1 - Math.pow(1 - p, 2.2));
      ctx.strokeStyle = `rgba(253, 224, 71, ${(0.62 * fade).toFixed(3)})`;
      ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.arc(px, py, r1, 0, Math.PI * 2); ctx.stroke();

      const p2 = Math.max(0, (p - 0.08) / 0.92);
      const r2 = 16 + 165 * (1 - Math.pow(1 - p2, 2));
      ctx.save(); ctx.translate(px, py); ctx.rotate(p * 3.2);
      ctx.strokeStyle = `rgba(232, 121, 249, ${(0.52 * fade).toFixed(3)})`;
      ctx.lineWidth = 2.2; ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.arc(0, 0, r2, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]); ctx.restore();
    } else {
      const r1 = 20 + 130 * (1 - Math.pow(1 - p, 2.1));
      ctx.strokeStyle = `rgba(94, 234, 212, ${(0.55 * fade).toFixed(3)})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(px, py, r1, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = `rgba(253, 224, 71, ${(0.45 * fade).toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(px, py, r1 * 0.72, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
  }

  // Friendly Shockwaves (补齐视口剔除)
  for (const s of shockwaves) {
    if (s.isEnemy) continue;
    if (!inView(s.x, s.y, s.r + 36)) continue;
    const sx = s.x, sy = s.y;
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

  // Gems (世界空间视口剔除)
  for (const g of gems) {
    if (!inView(g.x, g.y, 24)) continue;
    const sx = g.x, sy = g.y;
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

  // Pickups (离屏预渲染 64x64 仙侠精绘图标，100% 替换系统 Emoji + 视口剔除)
  for (const p of pickups) {
    if (!inView(p.x, p.y, 44)) continue;
    const sx = p.x, sy = p.y + Math.sin(p.bob) * 3.5;
    const isPill = p.kind.startsWith('pill_');
    const accent = p.kind === 'chest' ? '#facc15'
      : (p.kind === 'magnet' ? '#38bdf8'
        : (p.kind === 'pill_demon' ? '#f43f5e'
          : (p.kind === 'pill_fury' ? '#fb923c' : '#4ade80')));
    const label = p.kind === 'heal' ? '回春莲' : (p.kind === 'magnet' ? '聚灵珠' : (p.kind === 'chest' ? '灵宝匣' : (p.kind === 'pill_heal' ? '碧玉仙丹' : (p.kind === 'pill_fury' ? '赤阳灵丹' : '血煞魔丹'))));
    const haloR = 23 + Math.sin(elapsed * 5 + p.bob) * 2.5;
    const iconCanvas = RENDER_CACHE.pickupIcons[p.kind] || RENDER_CACHE.pickupIcons.chest;
    ctx.save();
    ctx.strokeStyle = accent; ctx.globalAlpha = 0.45; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(sx, sy, haloR, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(9, 15, 28, 0.88)';
    ctx.strokeStyle = accent; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(sx, sy, 19, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (iconCanvas) {
      ctx.drawImage(iconCanvas, sx - 18, sy - 18, 36, 36);
    }
    ctx.font = '800 10.5px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(9, 15, 28, 0.92)';
    ctx.strokeText(label, sx, sy - 26);
    ctx.fillStyle = isPill ? '#f8fafc' : accent;
    ctx.fillText(label, sx, sy - 26);
    ctx.restore();
  }

  // Afterimages & 疾风·神品 Taunt Decoys (补齐视口剔除)
  for (const a of afterimages) {
    if (!inView(a.x, a.y, 44)) continue;
    drawSpriteNailong(a.x, a.y, a.facing, player.animTime, true, false, false, false, a.life * 2.1);
  }
  if (typeof dashDecoys !== 'undefined' && dashDecoys.length > 0) {
    for (const dc of dashDecoys) {
      if (!inView(dc.x, dc.y, 52)) continue;
      const dsx = dc.x, dsy = dc.y;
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

  // Solid World Obstacles (PNG Sprites, 世界空间剔除)
  if (scene === 'world') {
    for (const o of obstacles) {
      if (!inView(o.x, o.y, 85)) continue;
      const sx = o.x, sy = o.y;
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

  // Enemies (世界空间视口剔除)
  for (const e of enemies) {
    if (!inView(e.x, e.y, e.isBoss ? 110 : 75)) continue;
    drawEnemy(e, e.x, e.y);
  }

  // 九霄劫云压境 · 渐进遮怪迷雾层（统一按世界空间 176px = 8.8米 换算，使用离屏云团缓存，砍掉 6 段心电图折线！）
  if (scene === 'world' && tribReadyTier && !player.endlessMode && (tribWrathTimer > 2.5 || tribWrathRatio > 0)) {
    const hx = player.x, hy = player.y;
    const maxDiag = Math.hypot(halfWW, halfWH) + 40;
    const preChill = Math.min(1, Math.max(0, (tribWrathTimer - 2.5) / 9.5));
    const w = tribWrathRatio;

    ctx.save();
    const skyDark = 0.08 * preChill + w * 0.34;
    if (skyDark > 0.005) {
      ctx.fillStyle = `rgba(8, 5, 20, ${skyDark.toFixed(3)})`;
      ctx.fillRect(cullL - 20, cullT - 20, wvW + 40, wvH + 40);
    }

    if (w > 0.01) {
      const minClear = 176; // 8.8 米世界空间清晰视野，PC 与手机端绝对一致公平！
      const startClear = Math.max(minClear + 80, maxDiag * 0.78);
      const clearR = startClear - (startClear - minClear) * Math.pow(w, 0.78);
      const denseR = clearR + Math.max(95, 240 * (1 - w * 0.52));
      const outerAlpha = Math.min(0.95, 0.42 + w * 0.53);

      const fg = ctx.createRadialGradient(hx, hy, Math.max(24, clearR * 0.78), hx, hy, Math.max(clearR + 40, denseR));
      fg.addColorStop(0, 'rgba(13, 9, 28, 0)');
      fg.addColorStop(0.32, `rgba(22, 14, 44, ${(outerAlpha * 0.42).toFixed(3)})`);
      fg.addColorStop(0.70, `rgba(17, 11, 35, ${(outerAlpha * 0.86).toFixed(3)})`);
      fg.addColorStop(1, `rgba(9, 6, 20, ${outerAlpha.toFixed(3)})`);
      ctx.fillStyle = fg;
      ctx.fillRect(cullL - 20, cullT - 20, wvW + 40, wvH + 40);

      // 视野边缘翻涌劫云团（复用离屏 wrathCloud 贴图，0 渐变分配！）
      const puffCnt = isCompactFx ? 6 : 10;
      const puffAlpha = Math.min(0.80, 0.22 + w * 0.58);
      ctx.globalAlpha = puffAlpha;
      const cloudImg = RENDER_CACHE.wrathCloud;
      for (let i = 0; i < puffCnt; i++) {
        const dir = i % 2 === 0 ? 1 : -1;
        const a = (i / puffCnt) * Math.PI * 2 + elapsed * (0.14 + (i % 3) * 0.04) * dir;
        const pr = clearR * (0.98 + 0.08 * Math.sin(elapsed * 1.3 + i * 2.1)) + 34;
        const px = hx + Math.cos(a) * pr;
        const py = hy + Math.sin(a) * pr;
        const rad = 74 + (i % 3) * 26 + w * 38;
        ctx.drawImage(cloudImg, px - rad, py - rad, rad * 2, rad * 2);
      }
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  // Summoned Puppets (+ 视口剔除)
  const activeStance = (player.sect === 'summon' && player.sigState.puppetStanceTimer > 0) ? player.sigState.puppetStance : '';
  const stanceCol = activeStance === 'blade' ? '#fb923c' : (activeStance === 'thunder' ? '#c084fc' : '#38bdf8');
  for (const pp of puppets) {
    if (!inView(pp.x, pp.y, 48)) continue;
    const px = pp.x, py = pp.y;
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
    if (!inView(tu.x, tu.y, 44)) continue;
    const tx = tu.x, ty = tu.y;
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
    if (!inView(bp.x, bp.y, (bp.r || 48) + 45)) continue;
    const bx = bp.x, by = bp.y - Math.abs(Math.sin(bp.anim)) * (bp.isMini ? 6 : 4.5);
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
    if (!inView(gu.x, gu.y, 34)) continue;
    const gx = gu.x, gy = gu.y - Math.sin(gu.anim) * 3.5;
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

  // Player Hero (战场视觉降噪：裁撤脚下同心圆套娃，常驻环 <= 2 层；浴火金身/不灭血怒/无敌帧改为本体微光呼吸；合并精简金钟与长生灵盾为贴身轮廓！)
  const blink = player.invuln > 0 && Math.floor(elapsed * 20) % 2 === 0;
  const heroSX = player.x, heroSY = player.y;

  // 本体微光呼吸（替代独立外圈，零同心圆套娃）
  let bodyGlowCol = '';
  let bodyGlowAlpha = 0;
  if (player.sect === 'thunder' && player.sigState.thunderOverload > 0) {
    bodyGlowCol = 'rgba(192, 132, 252, 0.28)'; bodyGlowAlpha = 0.72 + Math.sin(elapsed * 14) * 0.24;
  } else if (player.inOwnFire) {
    bodyGlowCol = 'rgba(251, 146, 60, 0.26)'; bodyGlowAlpha = 0.70 + Math.sin(elapsed * 10) * 0.24;
  } else if (player.sect === 'body' && player.hp < player.maxHp * 0.85) {
    const rageRatio = Math.min(1, (1 - player.hp / player.maxHp) * 1.6);
    bodyGlowCol = 'rgba(251, 146, 60, 0.26)'; bodyGlowAlpha = rageRatio * (0.65 + Math.sin(elapsed * 11) * 0.25);
  }
  if (bodyGlowCol && bodyGlowAlpha > 0.05) {
    ctx.save();
    ctx.globalAlpha = bodyGlowAlpha;
    ctx.fillStyle = bodyGlowCol;
    ctx.beginPath(); ctx.arc(heroSX, heroSY, 24, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  drawSpriteNailong(
    heroSX, heroSY, player.facing, player.animTime, player.isMoving,
    player.laughTimer > 0, player.hurtAnim > 0, player.slowTimer > 0,
    blink ? 0.50 : 1, player.sect, player.pickupPopTimer || 0
  );

  // Brief impact hit-flash tint directly over body
  if (player.hurtFlash > 0) {
    ctx.save();
    ctx.fillStyle = `rgba(255, 46, 59, ${Math.min(0.42, player.hurtFlash * 1.5).toFixed(2)})`;
    ctx.beginPath(); ctx.arc(heroSX, heroSY, 21, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // 合并精简护盾贴身轮廓（金钟护体罡 + 长生灵盾，最多 1~2 层细腻贴身描边）
  const hasBell = (player.bellShield || 0) > 0;
  const hasDivSh = (player.divineShield || 0) > 0;
  if (hasBell || hasDivSh) {
    const pulse = 0.85 + Math.sin(elapsed * 6.5) * 0.15;
    ctx.save(); ctx.translate(heroSX, heroSY);
    if (hasBell) {
      const isNovaBell = hasBranch('golden_bell', 'bell_nova');
      ctx.strokeStyle = isNovaBell ? `rgba(251, 191, 36, ${(0.90 * pulse).toFixed(2)})` : `rgba(253, 224, 71, ${(0.78 * pulse).toFixed(2)})`;
      ctx.fillStyle = `rgba(245, 158, 11, ${(0.08 * pulse).toFixed(3)})`;
      ctx.lineWidth = isNovaBell ? 2.4 : 1.9;
      ctx.beginPath();
      ctx.moveTo(-22, 17);
      ctx.quadraticCurveTo(-21, -19, 0, -24);
      ctx.quadraticCurveTo(21, -19, 22, 17);
      ctx.quadraticCurveTo(0, 22, -22, 17);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    }
    if (hasDivSh) {
      ctx.strokeStyle = `rgba(110, 231, 183, ${(0.78 * pulse).toFixed(2)})`;
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, 0, hasBell ? 26 : 23, 0, Math.PI * 2); ctx.stroke();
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

  // 玄重巨剑斩 (补齐视口剔除)
  for (const hs of heavySwords) {
    if (!inView(hs.skyDrop ? hs.tx : hs.x, hs.skyDrop ? hs.ty : hs.y, (hs.r || 48) * 2 + 80)) continue;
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

  // 紫霄雷球 (补齐视口剔除)
  for (const ob of thunderOrbs) {
    if (!inView(ob.x, ob.y, ob.r + 30)) continue;
    const sx = ob.x, sy = ob.y;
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

  // Projectiles (补齐视口剔除 + 常用飞剑/毒镖/毒针/弩箭离屏贴图缓存，彻底消灭 60~85 次渐变/帧！)
  for (const p of projectiles) {
    if (!inView(p.x, p.y, 48)) continue;
    const sx = p.x, sy = p.y;
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(p.ang);
    if (p.isScythe) {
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
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.52)'; ctx.lineWidth = 7.5;
      ctx.beginPath(); ctx.arc(-6, 0, 18, -0.88, 0.88); ctx.stroke();
      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.arc(-4, 0, 18.5, -0.78, 0.78); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(-3, 0, 19, -0.62, 0.62); ctx.stroke();
    } else if (p.isLotusPetal) {
      ctx.fillStyle = 'rgba(251, 146, 60, 0.45)';
      ctx.beginPath(); ctx.moveTo(6, -3.5); ctx.lineTo(-20, 0); ctx.lineTo(6, 3.5); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(12, 0); ctx.quadraticCurveTo(2, -7, -7, 0); ctx.quadraticCurveTo(2, 7, 12, 0); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fef9c3'; ctx.beginPath(); ctx.arc(2, 0, 2.5, 0, Math.PI * 2); ctx.fill();
    } else if (p.isFireWave) {
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.82)'; ctx.lineWidth = 7.5;
      ctx.beginPath(); ctx.arc(-6, 0, 19, -0.92, 0.92); ctx.stroke();
      ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.arc(-4, 0, 19.5, -0.82, 0.82); ctx.stroke();
      ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(-3, 0, 20, -0.66, 0.66); ctx.stroke();
    } else if (p.isQuake) {
      ctx.fillStyle = 'rgba(245, 158, 11, 0.28)';
      ctx.beginPath(); ctx.ellipse(-2, 0, 18, 11, 0, 0, Math.PI * 2); ctx.fill();
      const spikes = [[-12, -5, 7], [-5, 4, 8.5], [3, -3, 10], [11, 1, 12]];
      for (const [ox, oy, sh] of spikes) {
        ctx.fillStyle = '#b45309'; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(ox + sh, oy); ctx.lineTo(ox - 3, oy - 5.5); ctx.lineTo(ox - 3, oy + 5.5); ctx.closePath();
        ctx.fill(); ctx.stroke();
      }
    } else if (p.isCannon) {
      ctx.fillStyle = 'rgba(254, 240, 138, 0.36)'; ctx.fillRect(-32, -4.5, 42, 9);
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.82)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(-4, 0, 4, 10.5, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(5, 0, 15, 6.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(7, 0, 8, 3, 0, 0, Math.PI * 2); ctx.fill();
    } else if (p.isGuSpike) {
      ctx.strokeStyle = 'rgba(74, 222, 128, 0.55)'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(10, 0); ctx.stroke();
      ctx.fillStyle = '#a7f3d0'; ctx.strokeStyle = '#064e3b'; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(-2, -3); ctx.lineTo(-5, 0); ctx.lineTo(-2, 3); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (p.isDart && p.isNeedle) {
      const sp = RENDER_CACHE.playerProjs.needle;
      ctx.drawImage(sp.img, -sp.ax, -sp.ay);
    } else if (p.isDart) {
      const sp = RENDER_CACHE.playerProjs.dart;
      const dScale = 0.94 + (p.lv || 1) * 0.04;
      if (dScale !== 1) ctx.scale(dScale, dScale);
      ctx.drawImage(sp.img, -sp.ax, -sp.ay);
    } else if (p.isBolt) {
      const sp = RENDER_CACHE.playerProjs.bolt;
      ctx.drawImage(sp.img, -sp.ax, -sp.ay);
    } else if (p.superSword) {
      const sp = RENDER_CACHE.playerProjs.superSword;
      ctx.drawImage(sp.img, -sp.ax, -sp.ay);
    } else {
      const sp = p.gold ? RENDER_CACHE.playerProjs.swordGold : (p.resBoost ? RENDER_CACHE.playerProjs.swordRes : RENDER_CACHE.playerProjs.sword);
      const lvGrow = 1 + Math.min(4, Math.max(0, (p.lv || 1) - 1)) * 0.055;
      if (lvGrow !== 1) ctx.scale(lvGrow, lvGrow);
      ctx.drawImage(sp.img, -sp.ax, -sp.ay);
    }
    ctx.restore();
  }

  // =========================================================================
  // HIGH-PRIORITY ENEMY DANGER LAYER (统一高对比鲜红边线 #ff2e3b，始终位于友方毒/火/掉落物/角色之上)
  // =========================================================================

  // E1. 敌方地面毒池/伤害区 (世界空间剔除 + 离屏底盘缓存)
  for (const p of poisonPools) {
    if (!inView(p.x, p.y, p.r + 16)) continue;
    const sx = p.x, sy = p.y;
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
      ctx.drawImage(RENDER_CACHE.groundDiscs.enemyPoison, -curPR, -curPR, curPR * 2, curPR * 2);
      ctx.strokeStyle = 'rgba(15, 4, 8, 0.85)'; ctx.lineWidth = 4.4;
      ctx.beginPath(); ctx.arc(0, 0, curPR, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#ff2e3b'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, curPR, 0, Math.PI * 2); ctx.stroke();
      const bCnt = isCompactFx ? 2 : 4;
      for (let b = 0; b < bCnt; b++) {
        const ph = (((elapsed * 1.4 + b * 0.29 + p.x * 0.02) % 1) + 1) % 1;
        const ba = b * 1.6 + p.y * 0.03, br = curPR * (0.22 + (b % 2) * 0.32);
        ctx.strokeStyle = `rgba(255, 160, 175, ${(0.72 * (1 - ph)).toFixed(2)})`; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(Math.cos(ba) * br, Math.sin(ba) * br, Math.max(0.8, 2 + ph * 6.5), 0, Math.PI * 2); ctx.stroke();
      }
    }
    ctx.restore();
  }

  // E2. 敌方冲锋走廊预警与自爆预警 (补齐视口剔除)
  for (const e of enemies) {
    if (e.dead) continue;
    const isChargingTel = (e.kind === 'lancer' && e.chargeState === 1) || ((e.isTribBoss || e.kind === 'world_boss') && e.chargeTelegraph > 0);
    const isBomberFuse = (e.kind === 'bomber' && e.fuseTimer > 0);
    if (!isChargingTel && !isBomberFuse) continue;
    if (!inView(e.x, e.y, isChargingTel ? 440 : 95)) continue;
    const sx = e.x, sy = e.y;
    if (isChargingTel) {
      const isBossLine = !!(e.isTribBoss || e.kind === 'world_boss');
      const len = e.isTribBoss ? ((e.archetype === 'dragon' || e.archetype === 'heaven') ? 410 : 340) : (isBossLine ? 290 : 240);
      const halfW = isBossLine ? 26 : 15;
      const ang = Math.atan2(e.chargeDirY, e.chargeDirX);
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(ang);
      ctx.fillStyle = 'rgba(255, 46, 59, 0.16)';
      ctx.fillRect(0, -halfW, len, halfW * 2);
      ctx.strokeStyle = 'rgba(15, 4, 8, 0.85)'; ctx.lineWidth = 4.6;
      ctx.strokeRect(0, -halfW, len, halfW * 2);
      ctx.strokeStyle = '#ff2e3b'; ctx.lineWidth = 2.6;
      ctx.strokeRect(0, -halfW, len, halfW * 2);
      ctx.strokeStyle = 'rgba(255, 180, 186, 0.88)'; ctx.lineWidth = 2;
      const step = 56, shift = (elapsed * 160) % step;
      for (let cx = shift + 20; cx < len - 14; cx += step) {
        ctx.beginPath(); ctx.moveTo(cx - 8, -halfW * 0.55); ctx.lineTo(cx + 4, 0); ctx.lineTo(cx - 8, halfW * 0.55); ctx.stroke();
      }
      ctx.restore();
    }
    if (isBomberFuse) {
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

  // E3. 天劫落雷 & 心魔专属技能预警层（补齐视口剔除；每个高危预警仅在 Screen Space 1:1 层绘制单处清晰字号提示！）
  for (const tg of telegraphs) {
    const pad = tg.kind === 'laser_beams' ? (tg.len || 650) : ((tg.outerR || tg.r || 60) + 20);
    if (!inView(tg.x, tg.y, pad)) continue;
    const sx = tg.x, sy = tg.y;
    const prog = Math.min(1, Math.max(0, 1 - tg.delay / Math.max(0.05, tg.maxDelay)));
    const heavyPulse = 0.65 + 0.35 * Math.sin(prog * Math.PI * 6);
    ctx.save(); ctx.translate(sx, sy);
    if (tg.kind === 'donut') {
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
      ctx.strokeStyle = 'rgba(15, 4, 8, 0.94)'; ctx.lineWidth = 6.2;
      ctx.beginPath(); ctx.arc(0, 0, tg.outerR, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#ff2e3b'; ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.arc(0, 0, tg.outerR, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = `rgba(253, 224, 71, ${(0.72 * heavyPulse).toFixed(2)})`;
      ctx.lineWidth = 2.0; ctx.setLineDash([14, 8]);
      ctx.beginPath(); ctx.arc(0, 0, tg.outerR + 5, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = prog > 0.78 ? '#fef08a' : '#ff7b89'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, 0, fillOuter, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(9, 20, 14, 0.92)'; ctx.lineWidth = 5.0;
      ctx.beginPath(); ctx.arc(0, 0, tg.innerR, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 2.8; ctx.setLineDash([10, 6]);
      ctx.beginPath(); ctx.arc(0, 0, tg.innerR, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      // 仅保留单处清晰 Screen Space 提示（内圈安全 + 单处外环重击）
      dangerLabels.push({ wx: tg.x, wy: tg.y - tg.innerR + 18, text: '内圈安全', color: '#86efac' });
      dangerLabels.push({ wx: tg.x, wy: tg.y - (tg.innerR + tg.outerR) * 0.5, text: '⚠重击', color: '#fde047' });
    } else if (tg.kind === 'laser_beams') {
      const len = tg.len || 600, hw = tg.halfW || 21;
      for (const ang of (tg.angles || [])) {
        ctx.save(); ctx.rotate(ang);
        ctx.fillStyle = 'rgba(255, 46, 59, 0.20)';
        ctx.fillRect(-len, -hw, len * 2, hw * 2);
        const coreH = Math.max(1.8, hw * prog);
        ctx.fillStyle = prog > 0.80 ? 'rgba(254, 240, 138, 0.58)' : 'rgba(255, 46, 59, 0.38)';
        ctx.fillRect(-len, -coreH, len * 2, coreH * 2);
        ctx.strokeStyle = 'rgba(15, 4, 8, 0.92)'; ctx.lineWidth = 5.0;
        ctx.beginPath(); ctx.moveTo(-len, -hw); ctx.lineTo(len, -hw); ctx.moveTo(-len, hw); ctx.lineTo(len, hw); ctx.stroke();
        ctx.strokeStyle = '#ff2e3b'; ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.moveTo(-len, -hw); ctx.lineTo(len, -hw); ctx.moveTo(-len, hw); ctx.lineTo(len, hw); ctx.stroke();
        ctx.strokeStyle = `rgba(253, 224, 71, ${(0.75 * heavyPulse).toFixed(2)})`;
        ctx.lineWidth = 1.6; ctx.setLineDash([12, 8]);
        ctx.beginPath(); ctx.moveTo(-len, -hw - 3.5); ctx.lineTo(len, -hw - 3.5); ctx.moveTo(-len, hw + 3.5); ctx.lineTo(len, hw + 3.5); ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
      ctx.fillStyle = '#ff2e3b'; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(0, 0, 11 + prog * 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      dangerLabels.push({ wx: tg.x, wy: tg.y - 24, text: '⚠重击', color: '#fde047' });
    } else if (tg.kind === 'boss_slam') {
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
      ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(24, 0); ctx.moveTo(0, -24); ctx.lineTo(0, 24); ctx.stroke();
      ctx.strokeStyle = prog > 0.78 ? '#fef08a' : '#ff7b89'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, Math.max(4, tg.r * prog), 0, Math.PI * 2); ctx.stroke();
      dangerLabels.push({ wx: tg.x, wy: tg.y, text: '⚠重击', color: '#fde047' });
    } else if (tg.heavy) {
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
      dangerLabels.push({ wx: tg.x, wy: tg.y, text: '⚠重击', color: '#fde047' });
    } else {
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

  // E3b. 心魔裁决激光爆发光束 (补齐视口剔除)
  if (typeof enemyLasers !== 'undefined' && enemyLasers.length > 0) {
    for (const ls of enemyLasers) {
      const len = ls.len || 600;
      if (!inView(ls.x, ls.y, len + 30)) continue;
      const sx = ls.x, sy = ls.y;
      const alpha = Math.min(1, Math.max(0, ls.life / Math.max(0.05, ls.maxLife)));
      const hw = (ls.halfW || 21) * (0.65 + 0.45 * alpha);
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

  // E4. 敌方爆炸震波 (补齐视口剔除)
  for (const s of shockwaves) {
    if (!s.isEnemy) continue;
    if (!inView(s.x, s.y, s.r + 20)) continue;
    ctx.save(); ctx.globalAlpha = Math.max(0, s.life / s.maxLife);
    ctx.strokeStyle = 'rgba(15, 4, 8, 0.85)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#ff2e3b'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  // E5. 全种类敌方弹幕 (离屏贴图缓存，单次 drawImage 取代 135 次渐变/帧！)
  for (const b of enemyBullets) {
    if (!inView(b.x, b.y, 28)) continue;
    const sp = b.frost ? RENDER_CACHE.enemyBullets.frost : RENDER_CACHE.enemyBullets.orb;
    const sc = (b.r + 0.8) / sp.baseR;
    const ang = Math.atan2(b.vy, b.vx);
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(ang);
    if (Math.abs(sc - 1) > 0.06) ctx.scale(sc, sc);
    ctx.drawImage(sp.img, -sp.ax, -sp.ay);
    ctx.restore();
  }

  // Lightnings (补齐视口剔除 + 世界空间天顶 cullT) & Chain Arcs (补齐视口剔除)
  for (const l of lightnings) {
    if (l.x + 64 < cullL || l.x - 64 > cullR || l.y + 64 < cullT) continue;
    const sx = l.x, sy = l.y;
    const skyY = cullT - 12;
    const ratio = Math.max(0, l.life / l.maxLife);
    const seed = Math.floor(l.x * 13 + l.y * 7) + Math.floor(elapsed * 30);
    const isSup = !!l.isSuper && !l.isEnemy;
    const isOv = !!l.isOverload && !l.isEnemy;
    const lvScale = l.isEnemy ? 1 : (0.90 + Math.min(5, l.lv || 1) * 0.11);
    const segs = isSup ? 9 : 7;
    const pts = [{ x: sx + (((seed % 11) - 5) * 4), y: skyY }];
    for (let k = 1; k < segs; k++) {
      const t = k / segs;
      const jit = Math.sin(seed * 1.7 + k * 4.3) * (isSup ? 28 : 22);
      pts.push({ x: sx + jit * (1 - t * 0.45), y: skyY + (sy - skyY) * t });
    }
    pts.push({ x: sx, y: sy });

    ctx.save(); ctx.globalAlpha = ratio; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (isSup) {
      const pg = ctx.createLinearGradient(sx - 28, 0, sx + 28, 0);
      pg.addColorStop(0, 'rgba(168, 85, 247, 0)');
      pg.addColorStop(0.5, 'rgba(253, 224, 71, 0.24)');
      pg.addColorStop(1, 'rgba(168, 85, 247, 0)');
      ctx.fillStyle = pg; ctx.fillRect(sx - 28, skyY, 56, sy - skyY);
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
    traceMain();
    ctx.strokeStyle = l.isEnemy ? 'rgba(255, 46, 59, 0.42)' : (isSup ? 'rgba(250, 204, 21, 0.46)' : (isOv ? 'rgba(56, 189, 248, 0.44)' : 'rgba(192, 132, 252, 0.38)'));
    ctx.lineWidth = l.isEnemy ? 16 : (isSup ? 24 : 12 * lvScale); ctx.stroke();
    traceMain();
    ctx.strokeStyle = l.isEnemy ? '#ff2e3b' : (isSup ? '#e879f9' : (isOv ? '#38bdf8' : (l.color || '#c084fc')));
    ctx.lineWidth = l.isEnemy ? 7.2 : (isSup ? 10.5 : 4.8 * lvScale); ctx.stroke();
    traceMain();
    ctx.strokeStyle = l.isEnemy ? '#fff1f2' : (isSup ? '#fef08a' : '#fef9c3');
    ctx.lineWidth = isSup ? 4.0 : 2.2; ctx.stroke();
    if (isSup) {
      ctx.beginPath(); ctx.moveTo(pts[0].x + 8, skyY);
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
    if ((Math.max(c.x1, c.x2) + 28 < cullL) || (Math.min(c.x1, c.x2) - 28 > cullR) || (Math.max(c.y1, c.y2) + 28 < cullT) || (Math.min(c.y1, c.y2) - 28 > cullB)) continue;
    const ratio = Math.max(0, c.life / c.maxLife);
    const x1 = c.x1, y1 = c.y1, x2 = c.x2, y2 = c.y2;
    const dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / len, ny = dx / len;
    ctx.save(); ctx.globalAlpha = ratio; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (c.kind === 'beam') {
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.42)'; ctx.lineWidth = 20 * ratio + 4;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.strokeStyle = '#c084fc'; ctx.lineWidth = 8.5 * ratio + 2;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.strokeStyle = '#fef9c3'; ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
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

  // Particles (补齐视口剔除 + 平方速度判定替代 Math.hypot/atan2)
  for (const p of particles) {
    if (!inView(p.x, p.y, 20)) continue;
    const ratio = Math.max(0, p.life / p.maxLife);
    const sx = p.x, sy = p.y;
    const spd2 = p.vx * p.vx + p.vy * p.vy;
    ctx.globalAlpha = ratio;
    if (spd2 > 2704) {
      const spd = Math.sqrt(spd2);
      const streak = Math.min(18, spd * 0.065 + p.r * 2);
      const inv = streak / spd;
      ctx.strokeStyle = p.color; ctx.lineWidth = Math.max(1.2, p.r * 0.72 * ratio + 0.6); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - p.vx * inv, sy - p.vy * inv); ctx.stroke();
    } else {
      const rad = Math.max(1, p.r * (0.55 + ratio * 0.55));
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.moveTo(sx, sy - rad); ctx.lineTo(sx + rad * 0.85, sy); ctx.lineTo(sx, sy + rad); ctx.lineTo(sx - rad * 0.85, sy); ctx.closePath(); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  // === END WORLD SPACE LAYER ===
  ctx.restore();

  // =========================================================================
  // LAYER 2: SCREEN SPACE 1:1 LAYER (高危预警提示 / 脚下血条 / 飘字 / 受击晕影 / 动态摇杆 / 离屏箭头 / 灵识罗盘)
  // =========================================================================
  const w2sX = (wx) => (wx - camX) * z + viewW * 0.5;
  const w2sY = (wy) => (wy - camY) * z + viewH * 0.5;

  // S1. Crisp 1:1 Screen-Space High-Danger Telegraph Labels (single clear label per danger!)
  if (dangerLabels.length > 0) {
    ctx.save();
    ctx.font = '900 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = 'rgba(12, 6, 14, 0.95)';
    for (const dl of dangerLabels) {
      const lx = Math.max(40, Math.min(viewW - 40, w2sX(dl.wx)));
      const ly = Math.max(44, Math.min(viewH - 44, w2sY(dl.wy)));
      ctx.strokeText(dl.text, lx, ly);
      ctx.fillStyle = dl.color;
      ctx.fillText(dl.text, lx, ly);
    }
    ctx.restore();
  }

  // S2. Always-On Under-Nailong HP (+ Shield) Bar in 1:1 Screen Space (no ctx.clip, no per-frame gradient!)
  if (player && state !== 'start') {
    const hpPct = Math.max(0, Math.min(1, player.hp / Math.max(1, player.maxHp)));
    const trailPct = Math.max(hpPct, Math.min(1, player.hpBarTrail ?? hpPct));
    const totalSh = (player.bellShield || 0) + (player.divineShield || 0);
    const totalMaxSh = (player.bellShield > 0 ? (player.bellMaxShield || player.maxHp * 0.3) : 0)
      + ((player.divineShield || 0) > 0 ? (player.divineMaxShield || player.maxHp * 0.18) : 0);
    const shieldPct = totalSh > 0 ? Math.max(0, Math.min(1, totalSh / Math.max(1, totalMaxSh))) : 0;
    const isDesktop = viewW >= 720 && z >= 0.99;
    const bw = isDesktop ? 54 : 48;
    const bh = isDesktop ? 6.5 : 6;
    const pScreenX = w2sX(player.x);
    const pScreenY = w2sY(player.y);
    const bx = pScreenX - bw * 0.5;
    const by = pScreenY + Math.max(18, 25 * z + 4);
    const lowCrit = hpPct <= 0.30;
    const rCap = bh * 0.5;

    ctx.save();
    ctx.fillStyle = 'rgba(7, 11, 20, 0.90)';
    ctx.strokeStyle = lowCrit
      ? (Math.floor(elapsed * 10) % 2 === 0 ? '#ff2e3b' : 'rgba(253, 164, 175, 0.92)')
      : (shieldPct > 0 ? 'rgba(253, 224, 71, 0.88)' : 'rgba(148, 163, 184, 0.55)');
    ctx.lineWidth = lowCrit || shieldPct > 0 ? 1.5 : 1.1;
    ctx.beginPath();
    ctx.roundRect(bx - 1.5, by - 1.5, bw + 3, bh + 3, rCap + 1.5);
    ctx.fill();
    ctx.stroke();

    if (trailPct > hpPct + 0.005) {
      ctx.fillStyle = 'rgba(254, 240, 138, 0.86)';
      ctx.beginPath(); ctx.roundRect(bx, by, bw * trailPct, bh, rCap); ctx.fill();
    }
    if (hpPct > 0) {
      ctx.fillStyle = lowCrit
        ? (Math.floor(elapsed * 10) % 2 === 0 ? '#ff2e3b' : '#fb7185')
        : (hpPct < 0.55 ? '#f59e0b' : '#22c55e');
      ctx.beginPath(); ctx.roundRect(bx, by, Math.max(3, bw * hpPct), bh, rCap); ctx.fill();
    }
    if (shieldPct > 0) {
      const sy2 = by + bh + 2.5;
      ctx.fillStyle = 'rgba(7, 11, 20, 0.85)';
      ctx.fillRect(bx, sy2 - 0.5, bw, 3.0);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(bx, sy2, Math.max(2, bw * shieldPct), 2.2);
    }
    ctx.restore();
  }

  // S3. Float Texts in crisp 1:1 Screen Space (补齐视口剔除)
  ctx.save();
  ctx.textAlign = 'center';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 3.0;
  ctx.strokeStyle = 'rgba(7, 10, 18, 0.92)';
  for (const f of floatTexts) {
    const fx = w2sX(f.x), fy = w2sY(f.y);
    if (fx < -80 || fx > viewW + 80 || fy < -30 || fy > viewH + 30) continue;
    ctx.globalAlpha = Math.max(0, f.life / f.maxLife);
    const sz = Math.max(11, Math.round(f.size));
    ctx.font = `900 ${sz}px ui-monospace, sans-serif`;
    ctx.strokeText(f.text, fx, fy);
    ctx.fillStyle = f.color;
    ctx.fillText(f.text, fx, fy);
  }
  ctx.globalAlpha = 1;
  ctx.restore();

  // S4. Hit-Flash & Low-HP Crimson Vignette Pulse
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

  // S5. Dynamic Floating Virtual Joystick: 青金罗盘细环 + 指向扇光 + 发光摇杆头
  if (pointerDrag.active && state === 'playing') {
    const sx = pointerDrag.startX, sy = pointerDrag.startY;
    const dx = pointerDrag.curX - sx, dy = pointerDrag.curY - sy;
    const d = Math.hypot(dx, dy);
    const maxR = typeof JOY_MAX_RADIUS === 'number' ? JOY_MAX_RADIUS : 46;
    const cl = Math.min(d, maxR);
    const kx = sx + (d > 0.01 ? (dx / d) * cl : 0);
    const ky = sy + (d > 0.01 ? (dy / d) * cl : 0);
    ctx.save();
    // Subtle dark backing & cyan-gold compass outer thin ring
    ctx.fillStyle = 'rgba(7, 14, 26, 0.26)';
    ctx.beginPath(); ctx.arc(sx, sy, maxR, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(103, 232, 249, 0.52)';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(sx, sy, maxR, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.34)';
    ctx.lineWidth = 1.0;
    ctx.setLineDash([4, 6]);
    ctx.beginPath(); ctx.arc(sx, sy, maxR * 0.62, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    // Cardinal compass ticks
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)'; ctx.lineWidth = 1.2;
    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(sx + Math.cos(a) * (maxR - 5), sy + Math.sin(a) * (maxR - 5));
      ctx.lineTo(sx + Math.cos(a) * (maxR + 2), sy + Math.sin(a) * (maxR + 2));
      ctx.stroke();
    }
    // Directional fan glow & stem when displaced beyond deadzone
    if (d > 7) {
      const ang = Math.atan2(dy, dx);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.arc(sx, sy, maxR - 1, ang - 0.48, ang + 0.48);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(sx, sy, maxR, ang - 0.42, ang + 0.42); ctx.stroke();
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(kx, ky); ctx.stroke();
    }
    // Glowing cyan-gold knob
    ctx.fillStyle = 'rgba(253, 224, 71, 0.28)';
    ctx.beginPath(); ctx.arc(kx, ky, 20, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(253, 224, 71, 0.88)';
    ctx.strokeStyle = '#67e8f9';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(kx, ky, 13.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(kx - 3, ky - 3, 3.8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // S6. 渡劫离屏方位指示器（使用 worldToScreen 精确对齐当前缩放视口！）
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
      const isCompact = viewW < 680 || viewH < 500;
      const padX = isCompact ? 46 : 64, padTop = isCompact ? 62 : 82, padBot = isCompact ? 76 : 96;
      const halfW = Math.max(60, cx - padX), halfHTop = Math.max(48, cy - padTop), halfHBot = Math.max(48, viewH - padBot - cy);
      for (const ind of indicators) {
        const sx = w2sX(ind.x), sy = w2sY(ind.y);
        if (sx >= 28 && sx <= viewW - 28 && sy >= 44 && sy <= viewH - 52) continue;
        const dx = sx - cx, dy = sy - cy;
        const ang = Math.atan2(dy, dx);
        const absCos = Math.max(0.0001, Math.abs(Math.cos(ang))), absSin = Math.max(0.0001, Math.abs(Math.sin(ang)));
        const halfH = dy < 0 ? halfHTop : halfHBot;
        const tRay = Math.min(halfW / absCos, halfH / absSin);
        const pulse = Math.sin(elapsed * 8) * 3.0;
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
        ctx.moveTo(11, 0); ctx.lineTo(-6.5, -7.5); ctx.lineTo(-3, 0); ctx.lineTo(-6.5, 7.5);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
        const lx = -Math.cos(ang) * 34, ly = -Math.sin(ang) * 18;
        ctx.font = '800 10.5px sans-serif';
        const tw = ctx.measureText(ind.label).width + 10;
        ctx.fillStyle = 'rgba(9, 14, 26, 0.90)';
        ctx.strokeStyle = ind.color;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(lx - tw * 0.5, ly - 9.5, tw, 19, 6); ctx.fill(); ctx.stroke();
        ctx.fillStyle = ind.color;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(ind.label, lx, ly + 0.5);
        ctx.restore();
      }
    }
  }

  // S7. 灵识罗盘 (Mini-Map Radar with Camera Viewport Box; Mobile moves compact radar to top-right so it never blocks bottom skill dock!)
  if (scene === 'world' && state === 'playing') {
    const isCompactMini = viewW < 680 || viewH < 500;
    const mr = isCompactMini ? 36 : 52;
    const mx0 = isCompactMini ? (viewW - mr - 10) : 66;
    const my0 = isCompactMini ? (mr + 8) : (viewH - 66);
    const scale = isCompactMini ? 0.032 : 0.042;
    const maxR2 = (mr - 3) * (mr - 3);
    ctx.save();
    ctx.translate(mx0, my0);
    ctx.fillStyle = 'rgba(7, 12, 22, 0.92)';
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.72)';
    ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.arc(0, 0, mr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, mr - 2, 0, Math.PI * 2); ctx.clip();
    const plot = (wx, wy, col, sz) => {
      const dx = (wx - player.x) * scale, dy = (wy - player.y) * scale;
      if (dx * dx + dy * dy > maxR2) return;
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(dx, dy, sz, 0, Math.PI * 2); ctx.fill();
    };
    for (const o of obstacles) plot(o.x, o.y, 'rgba(148,163,184,0.45)', 1.4);
    for (const sa of spiritArrays) if (!sa.spent) plot(sa.x, sa.y, '#34d399', 2.8);
    for (const pt of portals) plot(pt.x, pt.y, '#38bdf8', 2.5);
    for (const sh of shrines) if (sh.state !== 'done') plot(sh.x, sh.y, '#facc15', 3.4);
    for (const p of pickups) plot(p.x, p.y, '#fef08a', 2.4);
    for (const e of enemies) plot(e.x, e.y, e.isBoss ? '#f43f5e' : 'rgba(248,113,113,0.7)', e.isBoss ? 4.0 : 1.4);

    // Current Camera Viewport Box on Minimap!
    const vwMini = wvW * scale;
    const vhMini = wvH * scale;
    ctx.strokeStyle = 'rgba(224, 242, 254, 0.52)';
    ctx.lineWidth = 1;
    ctx.strokeRect(-vwMini * 0.5, -vhMini * 0.5, vwMini, vhMini);

    if (tribReadyTier && !player.endlessMode && tribWrathRatio > 0.25) {
      const clearRadarR = Math.max(12, (mr - 2) * (1 - tribWrathRatio * 0.62));
      const mg = ctx.createRadialGradient(0, 0, clearRadarR * 0.65, 0, 0, mr);
      mg.addColorStop(0, 'rgba(18, 10, 38, 0)');
      mg.addColorStop(0.55, `rgba(28, 14, 56, ${Math.min(0.88, tribWrathRatio * 0.85).toFixed(2)})`);
      mg.addColorStop(1, 'rgba(12, 7, 26, 0.96)');
      ctx.fillStyle = mg;
      ctx.beginPath(); ctx.arc(0, 0, mr, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(0, 0, 3.0, 0, Math.PI * 2); ctx.fill();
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

  // Draw Xianxia Wooden Training Dummies (仙宗木人桩：彻底替换灰圆红点！)
  dummies.forEach((d, i) => {
    const tilt = Math.sin(t * 5.2 + i * 1.4) * 0.09;
    pCtx.save();
    pCtx.fillStyle = 'rgba(0,0,0,0.38)';
    pCtx.beginPath(); pCtx.ellipse(d.x, d.y + 16, 13, 4.5, 0, 0, Math.PI * 2); pCtx.fill();
    pCtx.translate(d.x, d.y + 14);
    pCtx.rotate(tilt);
    // Stone base pedestal
    pCtx.fillStyle = '#475569'; pCtx.strokeStyle = '#0f172a'; pCtx.lineWidth = 1.4;
    pCtx.beginPath(); pCtx.roundRect(-8, -3, 16, 6, 2); pCtx.fill(); pCtx.stroke();
    // Wooden horizontal training arms
    pCtx.fillStyle = '#92400e'; pCtx.strokeStyle = '#451a03'; pCtx.lineWidth = 1.3;
    pCtx.beginPath(); pCtx.roundRect(-14, -19, 28, 4.5, 2); pCtx.fill(); pCtx.stroke();
    // Vertical cedar post torso
    pCtx.fillStyle = '#b45309'; pCtx.strokeStyle = '#451a03'; pCtx.lineWidth = 1.5;
    pCtx.beginPath(); pCtx.roundRect(-6.5, -28, 13, 25, 4); pCtx.fill(); pCtx.stroke();
    // Straw rope wrap bands
    pCtx.strokeStyle = '#fde047'; pCtx.lineWidth = 1.2;
    pCtx.beginPath(); pCtx.moveTo(-6, -12); pCtx.lineTo(6, -12); pCtx.moveTo(-6, -8); pCtx.lineTo(6, -8); pCtx.stroke();
    // Round wooden dummy head + top knot
    pCtx.fillStyle = '#d97706'; pCtx.strokeStyle = '#451a03'; pCtx.lineWidth = 1.4;
    pCtx.beginPath(); pCtx.arc(0, -32, 6.5, 0, Math.PI * 2); pCtx.fill(); pCtx.stroke();
    // Chest bullseye target ring
    pCtx.fillStyle = '#fef3c7'; pCtx.beginPath(); pCtx.arc(0, -17, 4.2, 0, Math.PI * 2); pCtx.fill();
    pCtx.fillStyle = '#dc2626'; pCtx.beginPath(); pCtx.arc(0, -17, 2.1, 0, Math.PI * 2); pCtx.fill();
    pCtx.restore();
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

