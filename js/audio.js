// ============================================================================
// 国风修仙合成音效模块 (Web Audio Synthesizer · Mobile Unlock & Throttled Polyphony)
// ============================================================================

let soundOn = true, audioCtx = null, audioUnlocked = false;
let activeAudioNodes = 0;
const MAX_ACTIVE_AUDIO_NODES = 12;
const sfxLastPlayed = { hit: 0, gem: 0, sword: 0 };

function ensureAudio() {
  if (!soundOn) return null;
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) {
      try { audioCtx = new AC(); } catch (_) { return null; }
    }
  }
  if (audioCtx && (audioCtx.state === 'suspended' || audioCtx.state === 'interrupted')) {
    try { audioCtx.resume().catch(() => {}); } catch (_) {}
  }
  return audioCtx;
}

function unlockAudio() {
  if (!soundOn) return;
  const ac = ensureAudio();
  if (!ac) return;
  if (!audioUnlocked) {
    try {
      const buf = ac.createBuffer(1, 1, 22050);
      const src = ac.createBufferSource();
      src.buffer = buf;
      src.connect(ac.destination);
      src.start(0);
      audioUnlocked = true;
    } catch (_) {}
  }
}

(function bindAudioLifecycle() {
  const opts = { capture: true, passive: true };
  window.addEventListener('pointerdown', unlockAudio, opts);
  window.addEventListener('touchstart', unlockAudio, opts);
  window.addEventListener('keydown', unlockAudio, opts);
  document.addEventListener('visibilitychange', () => {
    if (!audioCtx) return;
    if (document.hidden) {
      if (audioCtx.state === 'running') {
        try { audioCtx.suspend().catch(() => {}); } catch (_) {}
      }
    } else if (soundOn && (audioCtx.state === 'suspended' || audioCtx.state === 'interrupted')) {
      try { audioCtx.resume().catch(() => {}); } catch (_) {}
    }
  });
})();

function playTone(freq, dur, type = 'sine', gainVal = 0.07, endFreq = null, delaySec = 0) {
  const ac = ensureAudio();
  if (!ac || ac.state !== 'running') return;
  if (activeAudioNodes >= MAX_ACTIVE_AUDIO_NODES) return;
  try {
    const startT = ac.currentTime + Math.max(0, delaySec);
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startT);
    if (endFreq !== null) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), startT + dur);
    g.gain.setValueAtTime(gainVal, startT);
    g.gain.exponentialRampToValueAtTime(0.0001, startT + dur);
    osc.connect(g);
    g.connect(ac.destination);
    activeAudioNodes++;
    osc.onended = () => {
      activeAudioNodes = Math.max(0, activeAudioNodes - 1);
      try { osc.disconnect(); g.disconnect(); } catch (_) {}
    };
    osc.start(startT);
    osc.stop(startT + dur + 0.01);
  } catch (_) {}
}

function canPlayThrottled(key, minMs) {
  const now = performance.now();
  if (now - (sfxLastPlayed[key] || 0) < minMs) return false;
  sfxLastPlayed[key] = now;
  return true;
}

const SFX = {
  sword: () => { if (canPlayThrottled('sword', 45)) playTone(700, 0.08, 'triangle', 0.04, 1220); },
  hit: () => { if (canPlayThrottled('hit', 40)) playTone(190 + Math.random() * 55, 0.05, 'square', 0.024, 85); },
  gem: (p = 0) => { if (canPlayThrottled('gem', 35)) playTone(560 + Math.min(p, 12) * 32, 0.06, 'sine', 0.036, 760 + Math.min(p, 12) * 32); },
  thunder: () => playTone(120, 0.28, 'sawtooth', 0.085, 36),
  boom: () => playTone(95, 0.24, 'sawtooth', 0.085, 28),
  venom: () => playTone(260, 0.14, 'sine', 0.05, 140),
  roar: () => {
    playTone(320, 0.14, 'triangle', 0.07, 500, 0);
    playTone(460, 0.18, 'triangle', 0.06, 250, 0.09);
  },
  dash: () => playTone(420, 0.13, 'sine', 0.055, 940),
  levelup: () => [523, 659, 784, 1046].forEach((f, i) => playTone(f, 0.17, 'triangle', 0.065, null, i * 0.06)),
  evolve: () => [523, 659, 784, 1046, 1318].forEach((f, i) => playTone(f, 0.22, 'sawtooth', 0.055, null, i * 0.065)),
  tribStart: () => [220, 196, 165, 110].forEach((f, i) => playTone(f, 0.25, 'sawtooth', 0.075, null, i * 0.09)),
  hurt: () => playTone(145, 0.15, 'sawtooth', 0.075, 60),
  shieldBreak: () => [330, 494, 659, 988].forEach((f, i) => playTone(f, 0.16, 'triangle', 0.07, null, i * 0.055)),
};
