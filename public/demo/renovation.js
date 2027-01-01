const Renovation = (() => {
  const box = document.querySelector("#renovation");
  const room = document.querySelector("#room");
  const stage = box.querySelector(".rv-stage");
  const wall = box.querySelector(".rv-wall");
  const floor = box.querySelector(".rv-floor");
  const canvas = box.querySelector(".rv-primer");
  const ink = canvas.getContext("2d");
  const roller = box.querySelector(".rv-roller");
  const say = box.querySelector(".rv-say");
  const girl = box.querySelector(".rv-girl");
  const pup = box.querySelector(".rv-pup");
  const prints = box.querySelector(".rv-prints");
  const pile = box.querySelector(".rv-pile");
  const tower = box.querySelector(".rv-tower");
  const board = box.querySelector(".rv-notes");
  const form = box.querySelector(".rv-form");
  const dialog = box.querySelector(".rv-plan");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const idle = "Drag across the wall to paint it. Sideways works best on a phone.";
  const chatter = ["One more coat and it is perfect.", "I got paint on my cheek, didn't I?", "Come back soon, this room keeps changing."];
  const projects = [
    { name: "Salsof Space", share: 80, note: "This hotel. Most rooms are open, a few lights are still off.", tone: "blue" },
    { name: "Admin panel", share: 10, note: "So I can hang new things without touching the code.", tone: "yellow" },
    { name: "Study notes hub", share: 45, note: "One tidy place for every module I keep.", tone: "cream" },
    { name: "Photo zine", share: 30, note: "Small printed stories from my camera roll.", tone: "blue" },
    { name: "Yoga journal", share: 5, note: "A quiet log of what I felt on the mat.", tone: "yellow" }
  ];
  const plans = {
    stiff: { tag: "Version 0", title: "A CV on a web page", text: "My first try was tidy and stiff. It listed things, but it did not sound like me.", art: "cv" },
    hotel: { tag: "Version 1", title: "What if it was a hotel?", text: "Every side of me gets its own window. You knock, you peek, you walk in.", art: "hotel" },
    rooms: { tag: "Version 2", title: "A room for every story", text: "Each room got its own look, its own things to touch, and Cora as the guide.", art: "rooms" },
    next: { tag: "Up next", title: "Keys to the back office", text: "An admin panel, real photos and real stories, and an outfit for every room.", art: "key" }
  };
  const starters = [
    { words: "A room for recipes you actually tried!", who: "sample", tone: "yellow" },
    { words: "Let the windows creak when they open.", who: "sample", tone: "blue" },
    { words: "Show your old doodles somewhere.", who: "sample", tone: "cream" }
  ];
  const tunes = [[60, 76], [], [67], [79], [64, 76], [], [67, 72], [], [55, 74], [], [62], [79], [59, 74], [], [62, 71], [], [57, 72], [], [64], [76], [60, 72], [], [64, 69], [], [53, 69], [], [60], [72], [57, 74], [], [60, 71], []];
  const columns = 24;
  const rows = 14;
  let painted = new Set();
  let done = false;
  let brushing = false;
  let auto = false;
  let size = [0, 0];
  let frame;
  let player;
  let beat = 0;
  let sayTimer;
  let poseTimer;
  let swishAt = 0;
  let turnTimer;
  let looping = false;
  let at = [0, 0];
  let goal = [0, 0];
  let drips = [];
  let travelled = 0;
  let stamp = null;
  let notes = read("salsof-reno-notes", []);
  let music = read("salsof-reno-music", [true])[0] !== false;

  function read(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return Array.isArray(value) ? value : fallback;
    } catch {
      return fallback;
    }
  }

  function keep(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      return;
    }
  }

  function speak(words, time = 4200) {
    clearTimeout(sayTimer);
    say.textContent = words;
    sayTimer = setTimeout(() => (say.textContent = idle), time);
  }

  function pose(name) {
    girl.dataset.pose = name;
  }

  const repeat = (total, make) => Array.from({ length: total }, (_, index) => make(index)).join("");

  function blend(hex, other, share) {
    return "#" + [1, 3, 5].map((at) => Math.round(parseInt(hex.slice(at, at + 2), 16) * (1 - share) + parseInt(other.slice(at, at + 2), 16) * share).toString(16).padStart(2, "0")).join("");
  }

  function shade(root) {
    const defs = box.querySelector(".rv-defs defs");
    root.querySelectorAll('[fill^="#"]').forEach((node) => {
      if (node.closest("[data-flat]")) return;
      const hex = node.getAttribute("fill").toLowerCase();
      if (hex.length !== 7) return;
      const id = `rv-fill-${hex.slice(1)}`;
      if (!defs.querySelector(`#${id}`)) defs.insertAdjacentHTML("beforeend", `<linearGradient id="${id}" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="${blend(hex, "#ffffff", .24)}"/><stop offset=".5" stop-color="${hex}"/><stop offset="1" stop-color="${blend(hex, "#3a2a4a", .18)}"/></linearGradient>`);
      node.setAttribute("fill", `url(#${id})`);
    });
  }

  const floorShadow = (x, y, wide) => `<ellipse data-flat cx="${x}" cy="${y}" rx="${wide}" ry="${Math.max(4, wide * .11)}" fill="#4a3018" opacity=".17"/>`;

  function brush(x, y, high, turn, tone) {
    return `<g transform="translate(${x} ${y}) rotate(${turn})"><rect x="-3.500" y="${-high}" width="7" height="${high}" rx="3.500" fill="#c28f5c"/><rect x="-4.500" y="${-high - 10}" width="9" height="12" rx="2" fill="#c3c9d4"/><path d="M-6 ${-high - 10}q-2-16 6-24q8 8 6 24z" fill="${tone}"/></g>`;
  }

  function jar(x, y, scale, tone) {
    return `<g transform="translate(${x} ${y}) scale(${scale})">${brush(-9, -30, 38, -14, "#e2574c")}${brush(2, -30, 46, 2, "#2f5597")}${brush(11, -30, 34, 16, "#ffd25a")}<rect x="-21" y="-42" width="42" height="42" rx="10" fill="${tone}"/><rect x="-23" y="-46" width="46" height="9" rx="4" fill="${tone}"/><rect data-flat x="-14" y="-32" width="7" height="24" rx="3.500" fill="#fff" opacity=".35"/></g>`;
  }

  function tube(x, y, turn, tone) {
    return `<g transform="translate(${x} ${y}) rotate(${turn})"><path d="M-22-8h38l6 3v10l-6 3h-38z" fill="#e8ebf1"/><rect x="-26" y="-10" width="7" height="20" rx="2" fill="#c3c9d4"/><rect x="22" y="-5" width="9" height="10" rx="2" fill="${tone}"/><rect x="-10" y="-8" width="18" height="16" fill="${tone}"/></g>`;
  }

  function palette(x, y, scale) {
    return `<g transform="translate(${x} ${y}) scale(${scale})"><path fill-rule="evenodd" d="M-46 2C-46-28-14-40 14-34C40-29 52-10 44 6C36 22 18 8 10 20C2 34-20 34-34 24C-42 18-46 12-46 2zM18-3a8 7 0 1 0 16 0a8 7 0 1 0-16 0z" fill="#d9a874"/><circle cx="-28" cy="-6" r="7" fill="#e2574c"/><circle cx="-10" cy="-20" r="7" fill="#ffd25a"/><circle cx="12" cy="-23" r="7" fill="#2f5597"/><circle cx="-24" cy="13" r="7" fill="#7fae8a"/><circle cx="-4" cy="17" r="6" fill="#f2a0b5"/></g>`;
  }

  function canvasArt(kind, wide, high) {
    const art = {
      hills: `<rect width="100" height="100" fill="#bfe0ee"/><circle cx="72" cy="26" r="14" fill="#ffd25a"/><path d="M0 70q24-30 52-6q24-24 48 0v36H0z" fill="#7fae8a"/><path d="M0 84q30-18 60 0q20-10 40-2v18H0z" fill="#5f9473"/>`,
      flower: `<rect width="100" height="100" fill="#fff1cc"/><rect x="47" y="46" width="6" height="34" rx="3" fill="#5f9473"/><path d="M50 66q-20-2-22-16q18-2 22 16z" fill="#7fae8a"/>${repeat(6, (n) => `<ellipse cx="50" cy="28" rx="8" ry="14" fill="#f2a0b5" transform="rotate(${n * 60} 50 42)"/>`)}<circle cx="50" cy="42" r="9" fill="#ffd25a"/><path d="M34 78h32l-5 18H39z" fill="#2f5597"/>`,
      hotel: `<rect width="100" height="100" fill="#2f5597"/><path d="M16 36L50 12l34 24z" fill="#ffd25a"/><rect x="22" y="36" width="56" height="54" rx="3" fill="#fff3d0"/>${repeat(6, (n) => `<rect x="${28 + (n % 3) * 17}" y="${44 + Math.floor(n / 3) * 20}" width="11" height="14" rx="5" fill="#ffb84d"/>`)}<rect y="90" width="100" height="10" fill="#1c386b"/>`,
      pup: `<rect width="100" height="100" fill="#f6c9d4"/><path d="M26 46L20 14l24 18zM74 46l6-32l-24 18z" fill="#f0a85c"/><ellipse cx="50" cy="56" rx="30" ry="28" fill="#f0a85c"/><path d="M46 30h8q2 18 16 30q2 22-20 24q-22-2-20-24q14-12 16-30z" fill="#fff6e8"/><circle cx="38" cy="52" r="4.500" fill="#3b2418"/><circle cx="62" cy="52" r="4.500" fill="#3b2418"/><ellipse cx="50" cy="64" rx="6" ry="4.500" fill="#3b2418"/><path d="M44 71q6 11 12 0z" fill="#e06d78"/>`,
      heart: `<rect width="100" height="100" fill="#dbe7ff"/><path d="M50 80C10 54 22 20 50 40C78 20 90 54 50 80z" fill="#e2574c"/><circle cx="24" cy="22" r="6" fill="#ffd25a"/><circle cx="80" cy="76" r="8" fill="#2f5597"/>`
    };
    return `<svg x="${-wide / 2}" y="0" width="${wide}" height="${high}" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><g data-flat>${art[kind]}</g></svg>`;
  }

  function sheet(x, y, turn, kind, size = 1) {
    return `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})"><rect x="-27" y="2" width="54" height="66" rx="3" fill="#fffdf6"/><g transform="translate(0 7)">${canvasArt(kind, 44, 46)}</g><rect x="-5" y="-6" width="10" height="17" rx="3" fill="#c28f5c"/></g>`;
  }

  function garland(kinds) {
    const gap = 300 / (kinds.length - 1);
    return `<path d="M-6 8Q150 34 306 8v4Q150 38-6 12z" fill="#8a6a4a"/>${kinds.map((kind, n) => sheet(n * gap, 9 + Math.sin((n / (kinds.length - 1)) * Math.PI) * 13, n % 2 ? 5 : -5, kind, .9)).join("")}`;
  }

  function plant(x, y, scale) {
    return `<g transform="translate(${x} ${y}) scale(${scale})">${floorShadow(0, 0, 34)}${[[-52, 14, 36], [-28, 17, 50], [0, 18, 58], [28, 16, 48], [52, 14, 34]].map(([turn, wide, high]) => `<path transform="translate(0 -40) rotate(${turn})" d="M0 0q-${wide} -${high * .5} 0 -${high}q${wide} ${high * .5} 0 ${high}z" fill="#6f9c78"/>`).join("")}<path d="M-28-44h56l-8 44h-40z" fill="#c9735a"/><rect x="-32" y="-50" width="64" height="12" rx="5" fill="#d98a6e"/></g>`;
  }

  function lamp() {
    return `<path data-flat d="M26 66L-6 150h102L64 66z" fill="#ffe8a3" opacity=".28"/><rect x="43" y="0" width="4" height="38" fill="#4a4a5c"/><path d="M14 68q2-36 31-36t31 36z" fill="#2f5597"/><rect x="11" y="63" width="68" height="9" rx="4.500" fill="#ffd25a"/><ellipse cx="45" cy="74" rx="14" ry="8" fill="#fff3c4"/>`;
  }

  function rack() {
    return `<rect x="8" y="88" width="224" height="11" rx="5" fill="#a8744c"/><path d="M28 99h14l-14 22zM212 99h-14l14 22z" fill="#8a5d3b"/>${jar(52, 88, 1, "#f4e3c4")}${jar(108, 88, .84, "#8fc3e8")}<g transform="translate(150 88)"><rect x="-14" y="-44" width="28" height="44" rx="7" fill="#e79a9a"/><rect x="-9" y="-53" width="18" height="11" rx="3" fill="#c3c9d4"/><rect x="-14" y="-30" width="28" height="15" fill="#fff8e6"/></g>${jar(198, 88, .92, "#ffd25a")}`;
  }

  function framed() {
    return `<path d="M62 0L24 22h6L65 3l35 19h6L68 0z" fill="#8a6a4a"/><rect x="6" y="18" width="118" height="96" rx="7" fill="#c28f5c"/><rect x="14" y="26" width="102" height="80" rx="3" fill="#fffdf6"/><g transform="translate(65 30)">${canvasArt("hills", 94, 72)}</g>`;
  }

  function easel(kind) {
    return `${floorShadow(70, 228, 64)}<path d="M64 6h12L32 228H18zM76 6L122 228h-14L66 14z" fill="#b98459"/><path d="M64 40h12l-2 172h-8z" fill="#9c6d47"/><rect x="18" y="34" width="104" height="120" rx="6" fill="#fffdf6"/><g transform="translate(70 41)">${canvasArt(kind, 90, 106)}</g><rect x="8" y="152" width="124" height="12" rx="5" fill="#a8744c"/><rect x="62" y="0" width="16" height="36" rx="5" fill="#8a5d3b"/>${tube(42, 147, -4, "#e2574c")}${brush(92, 150, 30, 76, "#2f5597")}`;
  }

  function cans() {
    const can = (x, tone) => `${floorShadow(x, 88, 30)}<path d="M${x - 24} 38h48v42q0 8-24 8t-24-8z" fill="#dfe3ea"/><rect x="${x - 24}" y="52" width="48" height="20" fill="${tone}"/><ellipse cx="${x}" cy="38" rx="24" ry="7" fill="#c3c9d4"/><ellipse cx="${x}" cy="38" rx="19" ry="5" fill="${tone}"/><path d="M${x - 17} 40v15q0 6 6 4v-17z" fill="${tone}"/>`;
    return `${can(30, "#2f5597")}${can(88, "#ffd25a")}${brush(132, 86, 34, 64, "#e2574c")}`;
  }

  function cloth() {
    return `<path d="M26 14Q110 2 200 10T374 16q18 18 14 36q-92 10-188 4T12 54q-4-24 14-40z" fill="#f4efe2"/><g data-flat><ellipse cx="78" cy="34" rx="16" ry="7" fill="#2f5597"/><circle cx="104" cy="28" r="4" fill="#2f5597"/><ellipse cx="250" cy="44" rx="13" ry="6" fill="#ffd25a"/><circle cx="270" cy="38" r="3.500" fill="#ffd25a"/><ellipse cx="318" cy="26" rx="10" ry="4.500" fill="#f2a0b5"/><ellipse cx="166" cy="20" rx="8" ry="3.500" fill="#7fae8a"/></g>${tube(148, 44, 12, "#2f5597")}${tube(214, 30, -18, "#ffd25a")}`;
  }

  function ledge(kind) {
    const can = (x, tone) => `<path d="M${x - 20} 104h40v34q0 7-20 7t-20-7z" fill="#dfe3ea"/><rect x="${x - 20}" y="115" width="40" height="17" fill="${tone}"/><ellipse cx="${x}" cy="104" rx="20" ry="6" fill="${tone}"/>`;
    const small = (x, art) => `<g transform="translate(${x} 70)"><rect x="-32" y="0" width="64" height="74" rx="5" fill="#c28f5c"/><g transform="translate(0 6)">${canvasArt(art, 52, 62)}</g></g>`;
    const sets = {
      tower: `${jar(470, 144, 1.1, "#8fc3e8")}${small(540, "hills")}${tube(610, 138, -8, "#e2574c")}${tube(626, 122, 10, "#ffd25a")}${plant(710, 144, .8)}${can(330, "#e2574c")}${jar(270, 144, .9, "#ffd25a")}${small(850, "flower")}${jar(930, 144, 1, "#f4e3c4")}${plant(170, 144, .9)}`,
      plan: `${small(470, "hotel")}${palette(566, 118, .9)}${jar(650, 144, 1.05, "#f4e3c4")}${can(728, "#2f5597")}${plant(352, 144, .85)}${jar(262, 144, 1, "#e79a9a")}${small(846, "heart")}${can(930, "#ffd25a")}${tube(176, 138, 6, "#7fae8a")}`,
      idea: `${plant(466, 144, .85)}${jar(540, 144, 1, "#ffd25a")}${small(612, "pup")}${can(690, "#f2a0b5")}${tube(748, 138, -10, "#2f5597")}${palette(338, 118, .85)}${small(268, "flower")}${jar(862, 144, 1, "#8fc3e8")}${plant(944, 144, .9)}`
    };
    return `<rect x="0" y="144" width="1200" height="13" rx="6" fill="#b98459"/>${repeat(8, (n) => `<path d="M${60 + n * 154} 156h20l-20 20z" fill="#8a5d3b"/>`)}${sets[kind]}`;
  }

  function studio() {
    const put = (name, markup) => {
      const node = box.querySelector(name);
      node.innerHTML = markup;
      shade(node);
    };
    put(".rv-lamp.a", lamp());
    put(".rv-lamp.b", lamp());
    put(".rv-rack", rack());
    put(".rv-sketches", garland(["pup", "flower", "hotel"]));
    put(".rv-garland", garland(["pup", "flower", "hotel", "heart", "hills"]));
    put(".rv-palette", `<circle cx="60" cy="10" r="6" fill="#8a6a4a"/>${palette(60, 52, 1.15)}`);
    put(".rv-frame", framed());
    put(".rv-easel", easel("flower"));
    put(".rv-cans", cans());
    put(".rv-cloth", cloth());
    put(".rv-plant", plant(46, 126, 1.05));
    box.querySelectorAll("[data-ledge]").forEach((node) => {
      node.innerHTML = ledge(node.dataset.ledge);
      shade(node);
    });
  }

  function paws() {
    const area = floor.getBoundingClientRect();
    const from = pup.getBoundingClientRect();
    if (!area.width || !from.width) return;
    const start = from.right - area.left + 6;
    const base = from.bottom - area.top - 4;
    const total = area.width < 700 ? 3 : 6;
    prints.innerHTML = repeat(total, (n) => `<i style="left:${start + n * 30}px;top:${base + (n % 2 ? -10 : 6)}px"><svg viewBox="-14 -14 28 28" aria-hidden="true"><g transform="rotate(-90)" fill="${n % 2 ? "#2f5597" : "#f0b92c"}" opacity="${1 - n * .09}"><ellipse cx="0" cy="4" rx="7" ry="6"/><ellipse cx="-8" cy="-4" rx="3" ry="4"/><ellipse cx="-3" cy="-9" rx="3" ry="4"/><ellipse cx="3" cy="-9" rx="3" ry="4"/><ellipse cx="8" cy="-4" rx="3" ry="4"/></g></svg></i>`);
  }

  function primer(target = ink) {
    const [wide, high] = size;
    target.globalCompositeOperation = "source-over";
    const tint = target.createLinearGradient(0, 0, 0, high);
    tint.addColorStop(0, "#f6f0e2");
    tint.addColorStop(1, "#e9e0cc");
    target.fillStyle = tint;
    target.fillRect(0, 0, wide, high);
    let seed = 7;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let n = 0; n < 34; n += 1) {
      target.fillStyle = n % 2 ? "rgba(255,255,255,.2)" : "rgba(190,172,140,.07)";
      target.beginPath();
      target.ellipse(random() * wide, random() * high, 20 + random() * 70, 8 + random() * 30, random() * 3, 0, 7);
      target.fill();
    }
    const middle = wide < 640 ? high * .5 : high * .42;
    target.fillStyle = "#8b8471";
    target.textAlign = "center";
    target.font = `700 ${Math.min(46, wide / 10)}px Gaegu, cursive`;
    target.fillText("work in progress", wide / 2, middle);
    target.font = `700 ${Math.min(26, wide / 18)}px Gaegu, cursive`;
    target.fillText("paint me to see who I'm becoming", wide / 2, middle + 40);
    target.fillStyle = "#e2b64a";
    target.beginPath();
    const tip = middle + 66;
    target.moveTo(wide / 2 - 7, tip);
    target.lineTo(wide / 2 + 7, tip);
    target.lineTo(wide / 2 + 7, tip + 18);
    target.lineTo(wide / 2 + 18, tip + 18);
    target.lineTo(wide / 2, tip + 36);
    target.lineTo(wide / 2 - 18, tip + 18);
    target.lineTo(wide / 2 - 7, tip + 18);
    target.fill();
  }

  function fit() {
    const wide = wall.clientWidth;
    const high = wall.clientHeight;
    if (!wide || !high) return;
    paws();
    if (wide === size[0] && high === size[1]) return;
    const ratio = Math.min(2, devicePixelRatio || 1);
    if (auto) complete(true);
    let copy = null;
    if (size[0] && painted.size) {
      copy = document.createElement("canvas");
      copy.width = canvas.width;
      copy.height = canvas.height;
      copy.getContext("2d").drawImage(canvas, 0, 0);
    }
    size = [wide, high];
    canvas.width = Math.round(wide * ratio);
    canvas.height = Math.round(high * ratio);
    ink.setTransform(ratio, 0, 0, ratio, 0, 0);
    stamp = null;
    if (copy) ink.drawImage(copy, 0, 0, wide, high);
    else primer();
    if (done) ink.clearRect(0, 0, wide, high);
  }

  function radius() {
    return size[0] < 640 ? 46 : 58;
  }

  function sprite() {
    const node = document.createElement("canvas");
    node.width = node.height = 128;
    const pen = node.getContext("2d");
    const fade = pen.createRadialGradient(64, 64, 0, 64, 64, 64);
    fade.addColorStop(0, "rgba(0,0,0,1)");
    fade.addColorStop(.68, "rgba(0,0,0,.92)");
    fade.addColorStop(1, "rgba(0,0,0,0)");
    pen.fillStyle = fade;
    pen.fillRect(0, 0, 128, 128);
    return node;
  }

  function dab(x, y) {
    const reach = radius();
    stamp = stamp || sprite();
    ink.globalCompositeOperation = "destination-out";
    ink.drawImage(stamp, x - reach * 1.15, y - reach * .9, reach * 2.3, reach * 1.8);
    const [wide, high] = size;
    for (let column = Math.max(0, Math.floor(((x - reach) / wide) * columns)); column <= Math.min(columns - 1, ((x + reach) / wide) * columns); column += 1) {
      for (let row = Math.max(0, Math.floor(((y - reach) / high) * rows)); row <= Math.min(rows - 1, ((y + reach) / high) * rows); row += 1) {
        const dx = ((column + .5) / columns) * wide - x;
        const dy = ((row + .5) / rows) * high - y;
        if (Math.hypot(dx, dy) < reach * .95) painted.add(row * columns + column);
      }
    }
  }

  function stroke(from, to) {
    const span = Math.hypot(to[0] - from[0], to[1] - from[1]);
    if (span < .5) return;
    const total = Math.ceil(span / 9);
    for (let n = 1; n <= total; n += 1) dab(from[0] + ((to[0] - from[0]) * n) / total, from[1] + ((to[1] - from[1]) * n) / total);
    travelled += span;
    if (travelled > 420) {
      travelled = 0;
      drips.push({ x: to[0] + (Math.random() - .5) * radius(), y: to[1] + radius() * .4, long: 24 + Math.random() * 46, grown: 0 });
    }
    const now = performance.now();
    if (now - swishAt > 420 && span > 2) {
      swishAt = now;
      Sound.swish();
    }
  }

  function seep(step) {
    drips = drips.filter((drip) => drip.grown < drip.long);
    drips.forEach((drip) => {
      const next = Math.min(drip.long, drip.grown + step * .032);
      ink.globalCompositeOperation = "destination-out";
      ink.fillStyle = "#000";
      ink.beginPath();
      ink.roundRect(drip.x - 4, drip.y + drip.grown - 4, 8, next - drip.grown + 8, 4);
      ink.arc(drip.x, drip.y + next, 5.500, 0, 7);
      ink.fill();
      drip.grown = next;
    });
  }

  function show(point, turn = 0, scale = 1) {
    roller.removeAttribute("hidden");
    roller.style.translate = `${point[0]}px ${point[1]}px`;
    roller.style.rotate = `${turn}deg`;
    roller.style.scale = scale;
  }

  function settle() {
    looping = false;
    roller.setAttribute("hidden", "");
    stage.classList.remove("working");
    if (painted.size > columns * rows * .6) return finish();
    if (painted.size) speak(`${Math.round((painted.size / (columns * rows)) * 100)}% painted. Keep going!`);
  }

  function glideBrush() {
    if (looping) return;
    looping = true;
    let before = performance.now();
    const tick = (now) => {
      const step = Math.max(0, Math.min(50, now - before));
      before = now;
      const share = 1 - Math.exp(-step / 130);
      const next = [at[0] + (goal[0] - at[0]) * share, at[1] + (goal[1] - at[1]) * share];
      stroke(at, next);
      at = next;
      seep(step);
      if (brushing || Math.hypot(goal[0] - at[0], goal[1] - at[1]) > 3) {
        show(at);
        return (frame = requestAnimationFrame(tick));
      }
      if (drips.length) {
        roller.setAttribute("hidden", "");
        return (frame = requestAnimationFrame(tick));
      }
      settle();
    };
    frame = requestAnimationFrame(tick);
  }

  function wash(kind, after) {
    const [wide, high] = size;
    const lanes = Math.max(3, Math.ceil(high / 120));
    const deep = high / lanes;
    const span = 1250;
    const gap = 780;
    const total = still.matches ? 0 : gap * (lanes - 1) + span;
    let cover = null;
    if (kind === "cover") {
      cover = document.createElement("canvas");
      cover.width = canvas.width;
      cover.height = canvas.height;
      const pen = cover.getContext("2d");
      pen.setTransform(canvas.width / wide, 0, 0, canvas.height / high, 0, 0);
      primer(pen);
    }
    auto = true;
    stage.classList.add("working");
    let began = null;
    const tick = (now) => {
      began = began ?? now;
      const time = total ? now - began : gap * lanes + span;
      let lead = null;
      for (let lane = 0; lane < lanes; lane += 1) {
        const share = Math.max(0, Math.min(1, (time - lane * gap) / span));
        if (!share) continue;
        const eased = .5 - Math.cos(Math.PI * share) / 2;
        const back = lane % 2;
        const front = back ? wide + 70 - eased * (wide + 140) : -70 + eased * (wide + 140);
        const left = back ? front : -90;
        const reach = back ? wide + 90 - front : front + 90;
        ink.save();
        ink.beginPath();
        ink.roundRect(left, lane * deep - 12, reach, deep + 24, 44);
        if (cover) {
          ink.clip();
          ink.globalCompositeOperation = "source-over";
          ink.drawImage(cover, 0, 0, wide, high);
        } else {
          ink.globalCompositeOperation = "destination-out";
          ink.fillStyle = "#000";
          ink.fill();
        }
        ink.restore();
        if (share < 1) lead = [front, lane * deep + deep / 2, back ? -90 : 90];
      }
      if (lead) show([lead[0], lead[1]], lead[2], 1.35);
      if (now - swishAt > 520) {
        swishAt = now;
        Sound.swish();
      }
      if (time < gap * (lanes - 1) + span) return (frame = requestAnimationFrame(tick));
      auto = false;
      roller.setAttribute("hidden", "");
      stage.classList.remove("working");
      after();
    };
    frame = requestAnimationFrame(tick);
  }

  function finish() {
    if (done || auto) return;
    cancelAnimationFrame(frame);
    looping = false;
    brushing = false;
    drips = [];
    turn("paint");
    box.querySelector(".rv-fill").disabled = true;
    wash("reveal", () => complete());
  }

  function complete(quiet) {
    cancelAnimationFrame(frame);
    auto = false;
    done = true;
    ink.clearRect(0, 0, size[0], size[1]);
    roller.setAttribute("hidden", "");
    stage.classList.remove("working");
    stage.classList.add("painted");
    box.querySelector(".rv-fill").disabled = false;
    box.querySelector(".rv-fill").textContent = "Paint it again";
    if (quiet) return pose("wipe");
    turn("wipe");
    Sound.bell();
    speak("Freshly painted! That is the version I am working toward.", 6000);
  }

  function reset() {
    cancelAnimationFrame(frame);
    clearTimeout(turnTimer);
    looping = false;
    auto = false;
    done = false;
    brushing = false;
    painted = new Set();
    drips = [];
    travelled = 0;
    roller.setAttribute("hidden", "");
    stage.classList.remove("painted", "working");
    girl.classList.remove("turn");
    box.querySelector(".rv-fill").disabled = false;
    box.querySelector(".rv-fill").textContent = "Paint it for me";
    pose("paint");
    if (size[0]) primer();
  }

  function repaint() {
    stage.classList.remove("painted");
    done = false;
    box.querySelector(".rv-fill").disabled = true;
    turn("paint");
    speak("Back to primer. Slowly, slowly.");
    wash("cover", reset);
  }

  function turn(name) {
    clearTimeout(turnTimer);
    if (girl.dataset.pose === name) return;
    if (still.matches) return pose(name);
    girl.classList.remove("turn");
    void girl.offsetWidth;
    girl.classList.add("turn");
    turnTimer = setTimeout(() => pose(name), 350);
  }

  function spotOf(event) {
    const area = canvas.getBoundingClientRect();
    return [event.clientX - area.left, event.clientY - area.top];
  }

  function block(project, index) {
    const piece = document.createElement("button");
    piece.type = "button";
    piece.className = `rv-block ${project.tone}`;
    piece.dataset.index = index;
    piece.style.setProperty("--share", `${project.share}%`);
    piece.innerHTML = `<b>${project.name}</b><em>${project.share}%</em><i aria-hidden="true"></i>`;
    drag(piece);
    return piece;
  }

  function glide(piece, before) {
    if (still.matches) return;
    const after = piece.getBoundingClientRect();
    piece.animate([{ transform: `translate(${before.left - after.left}px, ${before.top - after.top}px)` }, { transform: "translate(0, -10px)", offset: .8 }, { transform: "translate(0, 0) scale(1.04, .9)", offset: .9 }, { transform: "none" }], { duration: 620, easing: "cubic-bezier(.35,.1,.25,1)" });
  }

  function count() {
    const total = tower.children.length;
    box.querySelector(".rv-height").textContent = total === projects.length ? "All stacked. Look how tall it got!" : `${total} of ${projects.length} stacked`;
    box.querySelector(".rv-flag").toggleAttribute("hidden", total !== projects.length);
    box.querySelector(".rv-yard").classList.toggle("complete", total === projects.length);
  }

  function stack(piece, before) {
    tower.append(piece);
    count();
    glide(piece, before);
    const project = projects[piece.dataset.index];
    Sound.knock(tower.children.length);
    speak(`${project.name}, ${project.share}%. ${project.note}`, 6000);
    if (tower.children.length === projects.length) {
      setTimeout(() => {
        if (box.hidden) return;
        Sound.bell();
        Sound.bark();
      }, 500);
    }
  }

  function drag(piece) {
    let origin = null;
    let moved = false;
    let skip = false;
    piece.addEventListener("pointerdown", (event) => {
      if (piece.parentElement !== pile || event.button > 0) return;
      origin = [event.clientX, event.clientY];
      moved = false;
      skip = false;
      piece.setPointerCapture(event.pointerId);
    });
    piece.addEventListener("pointermove", (event) => {
      if (!origin) return;
      const offset = [event.clientX - origin[0], event.clientY - origin[1]];
      if (!moved && Math.hypot(...offset) < 7) return;
      moved = true;
      piece.classList.add("held");
      piece.style.translate = `${offset[0]}px ${offset[1]}px`;
      const zone = box.querySelector(".rv-plot").getBoundingClientRect();
      box.querySelector(".rv-plot").classList.toggle("ready", event.clientX > zone.left && event.clientX < zone.right && event.clientY > zone.top && event.clientY < zone.bottom);
    });
    const drop = (event) => {
      if (!origin) return;
      origin = null;
      if (!moved) return;
      skip = true;
      const before = piece.getBoundingClientRect();
      const plot = box.querySelector(".rv-plot");
      const hit = plot.classList.contains("ready") && event.type === "pointerup";
      plot.classList.remove("ready");
      piece.classList.remove("held");
      piece.style.translate = "";
      if (hit) return stack(piece, before);
      glide(piece, before);
      Sound.click();
    };
    piece.addEventListener("pointerup", drop);
    piece.addEventListener("pointercancel", drop);
    piece.addEventListener("click", () => {
      if (skip) return (skip = false);
      if (piece.parentElement === pile) return stack(piece, piece.getBoundingClientRect());
      const project = projects[piece.dataset.index];
      Sound.click();
      speak(`${project.name}, ${project.share}%. ${project.note}`, 6000);
    });
  }

  function topple() {
    const pieces = [...tower.children];
    if (!pieces.length) return speak("Nothing to knock down yet.");
    const before = pieces.map((piece) => piece.getBoundingClientRect());
    pile.replaceChildren(...[...pile.children, ...pieces].sort((a, b) => a.dataset.index - b.dataset.index));
    count();
    pieces.forEach((piece, at) => {
      if (still.matches) return;
      const after = piece.getBoundingClientRect();
      const x = before[at].left - after.left;
      const y = before[at].top - after.top;
      piece.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: `translate(${x / 2 + (at % 2 ? 40 : -40)}px, ${y / 2 - 30}px) rotate(${at % 2 ? 22 : -22}deg)`, offset: .5 }, { transform: "none" }], { duration: 700, easing: "ease-in-out" });
    });
    Sound.knock(0);
    setTimeout(() => !box.hidden && Sound.knock(1), 120);
    speak("Timber! Projects love a fresh start.");
  }

  function art(kind) {
    const bars = (x, y, widths, fill, gap = 12) => widths.map((wide, n) => `<rect x="${x}" y="${y + n * gap}" width="${wide}" height="6" rx="3" fill="${fill}"/>`).join("");
    const hotel = (x, y, wide, lit) => `<rect x="${x}" y="${y + 20}" width="${wide}" height="112" rx="4" fill="#fff3d0"/><path d="M${x - 8} ${y + 22}l${wide / 2 + 8}-32l${wide / 2 + 8} 32z" fill="#ffd25a"/>${[0, 1, 2].map((row) => [0, 1, 2].map((column) => `<rect x="${x + 12 + column * ((wide - 24) / 3) + 4}" y="${y + 30 + row * 34}" width="${(wide - 24) / 3 - 8}" height="24" rx="8" fill="${lit(row, column) ? "#ffb84d" : "#2f5597"}"/>`).join("")).join("")}`;
    const art = {
      cv: `<rect x="78" y="14" width="124" height="142" rx="4" fill="#fff"/><circle cx="102" cy="40" r="13" fill="#b9bfc9"/>${bars(122, 32, [62, 44], "#9aa3b2")}${bars(92, 66, [96, 88, 92, 60], "#c7ccd6")}${bars(92, 122, [50, 96, 80], "#c7ccd6", 10)}`,
      hotel: hotel(86, 24, 108, (row, column) => row === 1 && column === 1),
      rooms: `${hotel(70, 24, 108, () => true)}<g transform="translate(190 70)"><image href="img/cora-reno-tail.webp" width="70" height="87"/><image href="img/cora-reno-body.webp" width="70" height="87"/></g>`,
      key: `<path fill-rule="evenodd" d="M96 54a34 34 0 1 1 0 68a34 34 0 1 1 0-68zm-6 22a12 12 0 1 0 0 24a12 12 0 1 0 0-24z" fill="#ffd25a"/><rect x="126" y="80" width="90" height="16" rx="8" fill="#ffd25a"/><rect x="186" y="92" width="12" height="24" rx="4" fill="#ffd25a"/><rect x="204" y="92" width="12" height="16" rx="4" fill="#ffd25a"/><path d="M214 30l6 14l15 2l-11 10l3 15l-13-8l-13 8l3-15l-11-10l15-2z" fill="#fff3d0"/>`
    };
    return `<svg viewBox="0 0 280 170" aria-hidden="true">${art[kind]}</svg>`;
  }

  function unroll(key) {
    const plan = plans[key];
    dialog.querySelector(".rv-paper").innerHTML = `<p>${plan.tag}</p>${art(plan.art)}<h3>${plan.title}</h3><p>${plan.text}</p>`;
    dialog.classList.remove("closing");
    dialog.showModal();
    Sound.swish();
    Sound.zoomIn();
  }

  function roll() {
    if (!dialog.open || dialog.classList.contains("closing")) return;
    if (still.matches) return dialog.close();
    dialog.classList.add("closing");
    Sound.swish();
    setTimeout(() => {
      dialog.classList.remove("closing");
      dialog.close();
    }, 520);
  }

  function hang(fresh) {
    const all = [...notes.map((note, index) => ({ ...note, index })), ...starters];
    board.replaceChildren(...all.map((note, at) => {
      const item = document.createElement("li");
      item.className = `${note.tone}${fresh && at === 0 ? " fresh" : ""}`;
      item.style.rotate = `${[-3, 2, -1.500, 3, -2, 1][at % 6]}deg`;
      const words = document.createElement("p");
      words.textContent = note.words;
      const who = document.createElement("span");
      who.textContent = note.who;
      item.append(words, who);
      if (note.index !== undefined) {
        const peel = document.createElement("button");
        peel.type = "button";
        peel.dataset.peel = note.index;
        peel.setAttribute("aria-label", "Peel off this note");
        peel.textContent = "×";
        item.append(peel);
      }
      return item;
    }));
  }

  function play() {
    clearInterval(player);
    Sound.hush(music, 0);
    if (!music) return;
    player = setInterval(() => {
      if (document.hidden) return;
      tunes[beat % tunes.length].forEach((key) => Sound.note(440 * 2 ** ((key - 69) / 12), key < 66 ? .05 : .07));
      beat += 1;
    }, 230);
  }

  function label() {
    const button = box.querySelector(".rv-music");
    button.textContent = music ? "Music on" : "Music off";
    button.setAttribute("aria-pressed", String(music));
  }

  function leave() {
    clearTimeout(sayTimer);
    clearTimeout(poseTimer);
    clearTimeout(turnTimer);
    clearInterval(player);
    cancelAnimationFrame(frame);
    if (auto) reset();
    brushing = false;
    looping = false;
    roller.setAttribute("hidden", "");
    Sound.hush(false);
    if (dialog.open) dialog.close();
  }

  canvas.addEventListener("pointerdown", (event) => {
    if (done || auto || event.button > 0) return;
    cancelAnimationFrame(frame);
    looping = false;
    brushing = true;
    canvas.setPointerCapture(event.pointerId);
    at = goal = spotOf(event);
    turn("paint");
    stage.classList.add("working");
    dab(...at);
    show(at);
    Sound.swish();
    glideBrush();
  });
  canvas.addEventListener("pointermove", (event) => {
    if (brushing) goal = spotOf(event);
  });
  const lift = () => (brushing = false);
  canvas.addEventListener("pointerup", lift);
  canvas.addEventListener("pointercancel", lift);
  box.querySelector(".rv-fill").addEventListener("click", () => {
    Sound.click();
    if (done) return repaint();
    finish();
  });
  girl.addEventListener("click", () => {
    if (auto) return;
    Sound.pop();
    clearTimeout(poseTimer);
    turn(girl.dataset.pose === "wipe" ? "paint" : "wipe");
    poseTimer = setTimeout(() => turn(done ? "wipe" : "paint"), 2600);
    speak(chatter[Math.floor(Math.random() * chatter.length)]);
  });
  pup.addEventListener("click", () => {
    Sound.bark();
    speak("Cora tried to help. Mostly with her nose.");
  });
  box.querySelectorAll("[data-plan]").forEach((button) => button.addEventListener("click", () => unroll(button.dataset.plan)));
  dialog.querySelector(".rv-close").addEventListener("click", roll);
  dialog.addEventListener("click", (event) => event.target === dialog && roll());
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    roll();
  });
  const slider = box.querySelector(".rv-compare input");
  slider.addEventListener("input", () => box.querySelector(".rv-compare").style.setProperty("--split", `${slider.value}%`));
  box.querySelector(".rv-before").innerHTML = art("cv");
  box.querySelector(".rv-after").innerHTML = art("rooms");
  box.querySelectorAll("[data-go]").forEach((button) => button.addEventListener("click", () => {
    Sound.click();
    box.querySelector(`[data-part="${button.dataset.go}"]`).scrollIntoView({ behavior: still.matches ? "auto" : "smooth", block: "start" });
  }));
  box.querySelector(".rv-music").addEventListener("click", () => {
    if (Sound.muted) return speak("The sound is off. Turn it on with the button up there.");
    music = !music;
    keep("salsof-reno-music", [music]);
    label();
    Sound.click();
    play();
  });
  box.querySelector(".rv-topple").addEventListener("click", topple);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const words = form.elements.words.value.trim().slice(0, 80);
    if (!words) return speak("Write a little idea first.");
    notes = [{ words, who: form.elements.who.value.trim().slice(0, 18) || "a visitor", tone: form.elements.tone.value }, ...notes].slice(0, 6);
    keep("salsof-reno-notes", notes);
    form.elements.words.value = "";
    hang(true);
    Sound.pop();
    Sound.ding();
    speak("Stuck! Thank you for the idea.");
  });
  board.addEventListener("click", (event) => {
    const peel = event.target.closest("[data-peel]");
    if (!peel) return;
    notes = notes.filter((note, index) => index !== Number(peel.dataset.peel));
    keep("salsof-reno-notes", notes);
    hang();
    Sound.click();
  });
  studio();
  pile.replaceChildren(...projects.map(block));
  count();
  hang();
  label();
  new ResizeObserver(() => fit()).observe(wall);
  new MutationObserver(() => room.hidden && !box.hidden && leave()).observe(room, { attributes: true, attributeFilter: ["hidden"] });

  return {
    open(key) {
      if (!box.hidden) leave();
      box.hidden = key !== "renovation";
      if (box.hidden) return;
      notes = read("salsof-reno-notes", []);
      hang();
      reset();
      say.textContent = idle;
      beat = 0;
      play();
      requestAnimationFrame(() => {
        size = [0, 0];
        fit();
        document.fonts.ready.then(() => !box.hidden && !done && !painted.size && primer());
      });
    }
  };
})();
