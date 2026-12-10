// Efeitos sonoros simples gerados na hora com a Web Audio API (sem arquivos de áudio).
let context = null;
let muted = false;

function getContext() {
  if (!context) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    context = new AudioContextClass();
  }
  if (context.state === "suspended") context.resume();
  return context;
}

// Toca uma nota: frequência em Hz, início e duração em segundos
function tone(ctx, frequency, start, duration, type = "sine", volume = 0.12) {
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  const t0 = ctx.currentTime + start;
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(volume, t0 + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(t0);
  oscillator.stop(t0 + duration + 0.05);
}

const EFFECTS = {
  select: (ctx) => tone(ctx, 520, 0, 0.09, "triangle", 0.08),
  lock: (ctx) => {
    tone(ctx, 220, 0, 0.5, "sine", 0.1);
    tone(ctx, 330, 0.12, 0.5, "sine", 0.08);
  },
  correct: (ctx) => [523, 659, 784, 1047].forEach((f, i) => tone(ctx, f, i * 0.1, 0.35, "triangle")),
  wrong: (ctx) => {
    tone(ctx, 196, 0, 0.35, "sawtooth", 0.07);
    tone(ctx, 147, 0.18, 0.6, "sawtooth", 0.07);
  },
  win: (ctx) => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(ctx, f, i * 0.13, 0.5, "triangle")),
  tick: (ctx) => tone(ctx, 880, 0, 0.05, "square", 0.04),
};

export function play(name) {
  if (muted) return;
  const ctx = getContext();
  if (ctx && EFFECTS[name]) EFFECTS[name](ctx);
}

export function setMuted(value) {
  muted = value;
}
