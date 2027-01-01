let audio = null;
let effects = null;
let music = null;
let woof = null;
const layers = {};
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
  clip.mixer = gain;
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

function chirps() {
  if (muted() || !audio) return;
  const base = 2300 + Math.random() * 900;
  const total = 2 + Math.floor(Math.random() * 3);
  for (let n = 0; n < total; n += 1) {
    const at = audio.currentTime + n * .13;
    const source = audio.createOscillator();
    const gain = audio.createGain();
    source.frequency.setValueAtTime(base, at);
    source.frequency.exponentialRampToValueAtTime(base * 1.45, at + .05);
    source.frequency.exponentialRampToValueAtTime(base * 1.1, at + .09);
    gain.gain.setValueAtTime(0.001, at);
    gain.gain.exponentialRampToValueAtTime(.035, at + .02);
    gain.gain.exponentialRampToValueAtTime(0.001, at + .1);
    source.connect(gain).connect(effects);
    source.start(at);
    source.stop(at + .11);
  }
}

function noise(seconds) {
  const buffer = audio.createBuffer(1, Math.round(audio.sampleRate * seconds), audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let at = 0; at < data.length; at += 1) data[at] = Math.random() * 2 - 1;
  const source = audio.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  return source;
}

function wobble(target, speed, depth) {
  const source = audio.createOscillator();
  const amount = audio.createGain();
  source.frequency.value = speed;
  amount.gain.value = depth;
  source.connect(amount).connect(target);
  source.start();
  return source;
}

function layer(name) {
  const output = audio.createGain();
  output.gain.value = 0;
  output.connect(effects);
  const parts = [];
  let top = .2;
  if (name === "bowl") {
    top = .16;
    [[196, .6], [197.4, .6], [392.7, .22], [588.5, .1]].forEach(([pitch, share]) => {
      const source = audio.createOscillator();
      const gain = audio.createGain();
      source.frequency.value = pitch;
      gain.gain.value = share;
      source.connect(gain).connect(output);
      source.start();
      parts.push(source);
    });
  } else {
    const source = noise(3);
    const filter = audio.createBiquadFilter();
    const body = audio.createGain();
    const water = name === "water";
    filter.type = water ? "lowpass" : "bandpass";
    filter.frequency.value = water ? 620 : 420;
    filter.Q.value = water ? .6 : 1.1;
    body.gain.value = .7;
    top = water ? .2 : .26;
    source.connect(filter).connect(body).connect(output);
    source.start();
    parts.push(source, wobble(water ? body.gain : filter.frequency, water ? .45 : .11, water ? .22 : 200));
  }
  return { output, parts, top };
}

function ambient(name, level) {
  if (!audio) return false;
  if (level <= 0) {
    const old = layers[name];
    if (!old) return false;
    delete layers[name];
    old.output.gain.setTargetAtTime(0, audio.currentTime, .1);
    old.parts.forEach((part) => part.stop(audio.currentTime + .6));
    return false;
  }
  if (muted()) return false;
  layers[name] = layers[name] || layer(name);
  layers[name].output.gain.setTargetAtTime(layers[name].top * level, audio.currentTime, .25);
  return true;
}

function hush(on, low = .09) {
  if (music?.mixer) music.mixer.gain.setTargetAtTime(on ? low : .35, audio.currentTime, .4);
}

function furin(level) {
  if (muted() || !audio) return;
  [[2093, 0, .09], [2794, .11, .05], [3322, .26, .035]].forEach(([pitch, delay, loud]) => {
    const at = audio.currentTime + delay;
    const source = audio.createOscillator();
    const gain = audio.createGain();
    source.frequency.value = pitch;
    gain.gain.setValueAtTime(loud * level, at);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 1.4);
    source.connect(gain).connect(effects);
    source.start(at);
    source.stop(at + 1.4);
  });
}

export const sound = {
  muted,
  start,
  pause,
  remember,
  clap,
  bark,
  birds: chirps,
  ambient,
  hush,
  furin,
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
