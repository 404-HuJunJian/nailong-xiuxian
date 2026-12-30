// ============================================================================
// 国风修仙合成音效模块 (Web Audio Synthesizer)
// ============================================================================

// 2. Web Audio Synthesizer
let soundOn = true, audioCtx = null;
function ensureAudio() {
  if (!soundOn) return null;
  if (!audioCtx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) audioCtx = new AC(); }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}
function playTone(freq, dur, type = 'sine', gainVal = 0.07, endFreq = null) {
  const ac = ensureAudio(); if (!ac) return;
  const now = ac.currentTime, osc = ac.createOscillator(), g = ac.createGain();
  osc.type = type; osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== null) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + dur);
  g.gain.setValueAtTime(gainVal, now); g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  osc.connect(g); g.connect(ac.destination); osc.start(now); osc.stop(now + dur);
}
const SFX = {
  sword: () => playTone(700, 0.08, 'triangle', 0.04, 1220),
  hit: () => playTone(190 + Math.random() * 55, 0.05, 'square', 0.025, 85),
  gem: (p = 0) => playTone(560 + Math.min(p, 12) * 32, 0.06, 'sine', 0.038, 760 + Math.min(p, 12) * 32),
  thunder: () => playTone(120, 0.28, 'sawtooth', 0.085, 36),
  boom: () => playTone(95, 0.24, 'sawtooth', 0.085, 28),
  venom: () => playTone(260, 0.14, 'sine', 0.05, 140),
  roar: () => { playTone(320, 0.14, 'triangle', 0.07, 500); setTimeout(() => playTone(460, 0.18, 'triangle', 0.06, 250), 90); },
  dash: () => playTone(420, 0.13, 'sine', 0.055, 940),
  levelup: () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => playTone(f, 0.17, 'triangle', 0.065), i * 60)),
  evolve: () => [523, 659, 784, 1046, 1318].forEach((f, i) => setTimeout(() => playTone(f, 0.22, 'sawtooth', 0.055), i * 65)),
  tribStart: () => [220, 196, 165, 110].forEach((f, i) => setTimeout(() => playTone(f, 0.25, 'sawtooth', 0.075), i * 90)),
  hurt: () => playTone(145, 0.15, 'sawtooth', 0.075, 60),
  shieldBreak: () => [330, 494, 659, 988].forEach((f, i) => setTimeout(() => playTone(f, 0.16, 'triangle', 0.07), i * 55)),
};

