const Sound = (() => {
  let audio = null;
  let effects = null;
  let music = null;
  let woof = null;
  let muted = false;
  let priming = false;
  const layers = {};
  try {
    muted = localStorage.getItem("salsof-muted") === "yes";
  } catch {}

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
    music = load("sound/bgm.mp3", 0.35);
    music.loop = true;
    try {
      music.currentTime = Number(sessionStorage.getItem("salsof-music-time")) || 0;
    } catch {}
    woof = load("sound/bark.mp3", 0.7);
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
    if (muted || !Context) return;
    if (!audio) setup(Context);
    audio.resume();
    music.play().catch(() => {});
  }

  addEventListener("pagehide", () => {
    if (!music) return;
    try {
      sessionStorage.setItem("salsof-music-time", String(music.currentTime));
    } catch {}
  });

  function stop() {
    music?.pause();
    audio?.suspend();
  }

  function sweep(from, to, length, level) {
    if (muted || !audio) return;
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

  function chime() {
    if (muted || !audio) return;
    [0, .16, .32, .48, .64, .8].forEach((delay) => [[1046, .13], [2637, .06], [3520, .03]].forEach(([pitch, level]) => {
      const at = audio.currentTime + delay;
      const source = audio.createOscillator();
      const gain = audio.createGain();
      source.frequency.value = pitch;
      gain.gain.setValueAtTime(level, at);
      gain.gain.exponentialRampToValueAtTime(0.001, at + 0.5);
      source.connect(gain).connect(effects);
      source.start(at);
      source.stop(at + 0.5);
    }));
  }
  function applause() {
    if (muted || !audio) return;
    const hiss = audio.createBuffer(1, Math.round(audio.sampleRate * .05), audio.sampleRate);
    const data = hiss.getChannelData(0);
    for (let at = 0; at < data.length; at += 1) data[at] = (Math.random() * 2 - 1) * (1 - at / data.length) ** 3;
    for (let n = 0; n < 130; n += 1) {
      const share = Math.random();
      const at = audio.currentTime + share * 1.9;
      const source = audio.createBufferSource();
      const filter = audio.createBiquadFilter();
      const gain = audio.createGain();
      source.buffer = hiss;
      filter.type = "bandpass";
      filter.frequency.value = 900 + Math.random() * 1800;
      filter.Q.value = .8;
      gain.gain.value = .3 * Math.sin(Math.PI * (.08 + share * .9));
      source.connect(filter).connect(gain).connect(effects);
      source.start(at);
    }
  }
  function chirps() {
    if (muted || !audio) return;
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
  function pouring() {
    if (muted || !audio) return;
    const length = 1.5;
    const water = audio.createBuffer(1, Math.round(audio.sampleRate * length), audio.sampleRate);
    const data = water.getChannelData(0);
    for (let at = 0; at < data.length; at += 1) {
      const share = at / data.length;
      data[at] = (Math.random() * 2 - 1) * Math.sin(Math.PI * share) * (.65 + .35 * Math.sin(at / audio.sampleRate * 70));
    }
    const source = audio.createBufferSource();
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();
    source.buffer = water;
    filter.type = "bandpass";
    filter.Q.value = 2.5;
    filter.frequency.setValueAtTime(700, audio.currentTime + .4);
    filter.frequency.linearRampToValueAtTime(1800, audio.currentTime + .4 + length);
    gain.gain.value = .22;
    source.connect(filter).connect(gain).connect(effects);
    source.start(audio.currentTime + .4);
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
    if (muted) return false;
    layers[name] = layers[name] || layer(name);
    layers[name].output.gain.setTargetAtTime(layers[name].top * level, audio.currentTime, .25);
    return true;
  }
  function hush(on, low = .09) {
    if (music?.mixer) music.mixer.gain.setTargetAtTime(on ? low : .35, audio.currentTime, .4);
  }
  function piano(pitch, level) {
    if (muted || !audio || document.hidden) return;
    const now = audio.currentTime;
    const soften = audio.createBiquadFilter();
    soften.type = "lowpass";
    soften.frequency.value = 2200;
    soften.connect(effects);
    [["triangle", 1, 1], ["sine", 2, .3], ["sine", 3, .1]].forEach(([shape, times, share]) => {
      const source = audio.createOscillator();
      const gain = audio.createGain();
      source.type = shape;
      source.frequency.value = pitch * times;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(level * share, now + .025);
      gain.gain.exponentialRampToValueAtTime(level * share * .35, now + .5);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);
      source.connect(gain).connect(soften);
      source.start(now);
      source.stop(now + 2.6);
    });
  }
  function shutter() {
    if (muted || !audio) return;
    [0, .08].forEach((delay) => {
      const source = noise(.05);
      const filter = audio.createBiquadFilter();
      const gain = audio.createGain();
      const at = audio.currentTime + delay;
      source.loop = false;
      filter.type = "bandpass";
      filter.frequency.value = delay ? 1900 : 3200;
      gain.gain.setValueAtTime(.55, at);
      gain.gain.exponentialRampToValueAtTime(.001, at + .05);
      source.connect(filter).connect(gain).connect(effects);
      source.start(at);
    });
  }
  function cheer() {
    if (muted || !audio) return;
    applause();
    [[523, 0], [659, .09], [784, .18], [1046, .3], [784, .42], [1046, .52]].forEach(([pitch, delay]) => {
      const at = audio.currentTime + delay;
      const source = audio.createOscillator();
      const gain = audio.createGain();
      source.type = "triangle";
      source.frequency.setValueAtTime(pitch, at);
      source.frequency.exponentialRampToValueAtTime(pitch * 1.12, at + .3);
      gain.gain.setValueAtTime(.001, at);
      gain.gain.exponentialRampToValueAtTime(.09, at + .04);
      gain.gain.exponentialRampToValueAtTime(.001, at + .42);
      source.connect(gain).connect(effects);
      source.start(at);
      source.stop(at + .44);
    });
  }
  function burstNoise(at, length, type, pitch, level) {
    const source = noise(length);
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();
    source.loop = false;
    filter.type = type;
    filter.frequency.value = pitch;
    gain.gain.setValueAtTime(level, at);
    gain.gain.exponentialRampToValueAtTime(.001, at + length);
    source.connect(filter).connect(gain).connect(effects);
    source.start(at);
  }
  function step(wood) {
    if (muted || !audio || document.hidden) return;
    const now = audio.currentTime;
    if (wood) {
      sweep(210 + Math.random() * 30, 95, .1, .2);
      burstNoise(now, .05, "bandpass", 900, .16);
      return;
    }
    burstNoise(now, .09, "lowpass", 650 + Math.random() * 250, .34);
    burstNoise(now + .045, .07, "highpass", 3200, .045);
  }
  function crackle(share = 1) {
    if (muted || !audio || document.hidden) return;
    for (let n = 0; n < 16; n += 1) burstNoise(audio.currentTime + Math.random() * 1.1, .012 + Math.random() * .03, "bandpass", 1400 + Math.random() * 2600, (.08 + Math.random() * .24) * share);
  }
  function splash() {
    if (muted || !audio || document.hidden) return;
    const now = audio.currentTime;
    burstNoise(now + .05, .16, "bandpass", 1300, .12);
    burstNoise(now + .8, .3, "bandpass", 900, .18);
  }
  function swish() {
    if (muted || !audio || document.hidden) return;
    burstNoise(audio.currentTime, .17, "bandpass", 1500 + Math.random() * 900, .15);
  }
  function knock(level = 0) {
    if (muted || !audio || document.hidden) return;
    sweep(250 + level * 45, 120 + level * 25, .12, .24);
    burstNoise(audio.currentTime, .05, "bandpass", 1100, .18);
  }
  function note(pitch, level) {
    if (muted || !audio || document.hidden) return;
    const now = audio.currentTime;
    [[1, 1, 1.5], [2, .22, .8], [3, .07, .4]].forEach(([times, share, length]) => {
      const source = audio.createOscillator();
      const gain = audio.createGain();
      source.frequency.value = pitch * times;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(level * share, now + .012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + length);
      source.connect(gain).connect(effects);
      source.start(now);
      source.stop(now + length);
    });
  }
  function furin(level) {
    if (muted || !audio) return;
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
  function strum(notes) {
    if (muted || !audio) return;
    const rate = audio.sampleRate;
    notes.forEach((pitch, index) => {
      const length = Math.floor(rate * 1.8);
      const buffer = audio.createBuffer(1, length, rate);
      const wave = buffer.getChannelData(0);
      const period = Math.round(rate / pitch);
      for (let at = 0; at < length; at += 1) wave[at] = at < period ? Math.random() * 2 - 1 : 0.498 * (wave[at - period] + wave[at - period + 1]);
      const source = audio.createBufferSource();
      const gain = audio.createGain();
      source.buffer = buffer;
      gain.gain.setValueAtTime(0.16, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 1.8);
      source.connect(gain).connect(effects);
      source.start(audio.currentTime + index * 0.035);
    });
  }
  function toggle() {
    muted = !muted;
    try {
      localStorage.setItem("salsof-muted", muted ? "yes" : "no");
    } catch {}
    if (muted) stop();
    else start();
  }

  return {
    start,
    toggle,
    strum,
    clap: applause,
    bell: chime,
    birds: chirps,
    pour: pouring,
    ambient,
    hush,
    note,
    piano,
    shutter,
    cheer,
    step,
    crackle,
    splash,
    swish,
    knock,
    furin,
    get muted() {
      return muted;
    },
    pause: () => !muted && stop(),
    click: () => sweep(880, 1320, 0.09, 0.12),
    pop: () => sweep(620, 140, 0.13, 0.24),
    ding: () => {
      sweep(1568, 1560, 0.9, 0.16);
      sweep(2349, 2340, 0.6, 0.07);
    },
    zoomIn: () => sweep(260, 1040, 0.45, 0.14),
    zoomOut: () => sweep(1040, 260, 0.38, 0.12),
    intoRoom: () => {
      start();
      setTimeout(() => audio?.state === "running" && sweep(260, 1040, 0.45, 0.14), 80);
    },
    backFromRoom: () => {
      start();
      setTimeout(() => audio?.state === "running" && sweep(1040, 260, 0.38, 0.12), 80);
    },
    toot: () => {
      sweep(740, 760, .6, .12);
      sweep(932, 950, .6, .08);
    },
    yawn: () => sweep(520, 230, .9, .1),
    bark: () => {
      if (muted || !woof || document.hidden) return;
      priming = false;
      woof.muted = false;
      woof.currentTime = 0;
      woof.play().catch(() => {});
    }
  };
})();
