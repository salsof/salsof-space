let audio = null;
let effects = null;
let music = null;
let woof = null;
let priming = false;

const musicKey = "salsof-music-time";

const muted = () => {
  try {
    return localStorage.getItem("salsof-muted") === "yes";
  } catch {
    return false;
  }
};

function load(source, level) {
  const clip = new Audio(source);
  const gain = audio.createGain();
  clip.preload = "auto";
  gain.gain.value = level;
  audio.createMediaElementSource(clip).connect(gain).connect(audio.destination);
  return clip;
}

function setup(Context) {
  audio = new Context();
  effects = audio.createGain();
  effects.connect(audio.destination);
  music = load("/demo/sound/bgm.mp3", 0.35);
  music.loop = true;
  try {
    music.currentTime = Number(sessionStorage.getItem(musicKey)) || 0;
  } catch {}
  woof = load("/demo/sound/bark.mp3", 0.7);
  woof.muted = true;
  priming = true;
  woof.play().then(() => {
    if (!priming) return;
    woof.pause();
    woof.currentTime = 0;
    woof.muted = false;
  }).catch(() => (woof.muted = false));
}

function start() {
  const Context = window.AudioContext || window.webkitAudioContext;
  if (muted() || !Context) return;
  if (!audio) setup(Context);
  audio.resume();
  music.play().catch(() => {});
}

function pause() {
  music?.pause();
  audio?.suspend();
}

function remember() {
  if (!music) return;
  try {
    sessionStorage.setItem(musicKey, String(music.currentTime));
  } catch {}
}

function sweep(from, to, length, level) {
  if (muted() || !audio) return;
  const now = audio.currentTime;
  const source = audio.createOscillator();
  const gain = audio.createGain();
  source.type = "sine";
  source.frequency.setValueAtTime(from, now);
  source.frequency.exponentialRampToValueAtTime(to, now + length);
  gain.gain.setValueAtTime(level, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + length);
  source.connect(gain).connect(effects);
  source.start(now);
  source.stop(now + length);
}

function clap() {
  if (muted() || !audio) return;
  const hiss = audio.createBuffer(1, Math.round(audio.sampleRate * .05), audio.sampleRate);
  const data = hiss.getChannelData(0);
  for (let at = 0; at < data.length; at += 1) data[at] = (Math.random() * 2 - 1) * (1 - at / data.length) ** 3;
  for (let n = 0; n < 130; n += 1) {
    const share = Math.random();
    const source = audio.createBufferSource();
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();
    source.buffer = hiss;
    filter.type = "bandpass";
    filter.frequency.value = 900 + Math.random() * 1800;
    filter.Q.value = .8;
    gain.gain.value = .3 * Math.sin(Math.PI * (.08 + share * .9));
    source.connect(filter).connect(gain).connect(effects);
    source.start(audio.currentTime + share * 1.9);
  }
}

function bark() {
  if (muted() || !woof || document.hidden) return;
  priming = false;
  woof.muted = false;
  woof.currentTime = 0;
  woof.play().catch(() => {});
}

export const sound = {
  muted,
  start,
  pause,
  remember,
  clap,
  bark,
  click: () => sweep(880, 1320, 0.09, 0.12),
  pop: () => sweep(620, 140, 0.13, 0.24),
  zoomOut: () => sweep(1040, 260, 0.38, 0.12),
  enterRoom: () => {
    start();
    setTimeout(() => audio?.state === "running" && sweep(260, 1040, 0.45, 0.14), 80);
  },
  zoomIn: () => sweep(260, 1040, 0.45, 0.14),
  ding: () => {
    sweep(1568, 1560, 0.9, 0.16);
    sweep(2349, 2340, 0.6, 0.07);
  }
};
