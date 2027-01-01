const Yoga = (() => {
  const box = document.querySelector("#yoga");
  const stage = box.querySelector(".yg-stage");
  const scene = box.querySelector(".yg-scene");
  const say = box.querySelector(".yg-say");
  const sky = box.querySelector(".yg-clock");
  const breath = box.querySelector(".yg-breath");
  const phase = box.querySelector(".yg-phase");
  const start = box.querySelector(".yg-start");
  const poseBar = box.querySelector(".yg-poses");
  const mixer = box.querySelector(".yg-mixer");
  const note = box.querySelector(".yg-mix-note");
  const card = box.querySelector(".yg-card-dialog");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const idle = "Pick a lotus from the pond, or breathe with Cora.";
  const scale = .27;
  const poses = [
    { key: "sit", name: "Meditate", size: [562, 931], at: 450, cora: [71, 98, 596], tip: "Sit tall, soften your shoulders, and close your eyes." },
    { key: "tree", name: "Tree pose", size: [486, 984], at: 450, cora: [68, 118, 596], tip: "Find one still spot to look at. Wobbling is allowed." },
    { key: "warrior", name: "Warrior", size: [710, 915], at: 450, cora: [102, 122, 608], tip: "Bend the front knee and reach far. You are steady." },
    { key: "child", name: "Child's pose", size: [885, 622], at: 436, cora: [116, 73, 608], tip: "Fold down and rest. Nothing to prove here." }
  ];
  const lines = [
    "You can rest now.",
    "Nothing needs solving this minute.",
    "Slow is still moving.",
    "Be as gentle with yourself as with a friend.",
    "Your shoulders can drop now.",
    "It is okay to begin again.",
    "You are allowed to take your time.",
    "Today, enough is enough."
  ];
  const steps = [["in", "Breathe in", 4], ["hold", "Hold", 7], ["out", "Breathe out", 8]];
  const rounds = 4;
  const levels = { water: 0, wind: 0, bowl: 0 };
  let pose = 0;
  let last = -1;
  let breathTimer = 0;
  let soundTimer = 0;
  let sayTimer = 0;
  let breathing = false;

  const flower = (x, y, r, petal, heart) => `<g transform="translate(${x} ${y})"><g fill="${petal}">${[0, 72, 144, 216, 288].map((turn) => `<ellipse cx="0" cy="${-r * .62}" rx="${r * .52}" ry="${r * .66}" transform="rotate(${turn})"/>`).join("")}</g><circle r="${r * .34}" fill="${heart}"/></g>`;
  const petal = (turn, length, wide, tone) => `<path d="M0 0C${-wide} ${-length * .35} ${-wide * .5} ${-length * .85} 0 ${-length}C${wide * .5} ${-length * .85} ${wide} ${-length * .35} 0 0z" fill="${tone}" transform="rotate(${turn})"/>`;

  function lotus(x, y, size, index) {
    return `<g transform="translate(${x} ${y}) scale(${size})"><g class="yg-lotus" data-index="${index}" role="button" tabindex="0" aria-label="Pick this lotus for a calm card"><ellipse data-flat cx="0" cy="8" rx="34" ry="9" fill="#4f7a68" opacity=".3"/><path d="M0 2L34-2A34 11 0 1 1 26-6z" fill="#8fa88a"/><g class="yg-bloom">${petal(-72, 28, 11, "#eaa9bd")}${petal(72, 28, 11, "#eaa9bd")}${petal(-44, 34, 13, "#f3c3d0")}${petal(44, 34, 13, "#f3c3d0")}${petal(-18, 38, 13, "#f8d8e0")}${petal(18, 38, 13, "#f8d8e0")}${petal(0, 30, 12, "#fdeef0")}<ellipse cx="0" cy="-3" rx="8" ry="4" fill="#f0d27a"/></g></g></g>`;
  }

  function lily(x, y, size, turn) {
    return `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})">${[0, 120, 240].map((at) => petal(at, 46, 17, "#f2bccb")).join("")}${[60, 180, 300].map((at) => petal(at, 44, 15, "#f8d5dd")).join("")}${[0, 60, 120, 180, 240, 300].map((at) => `<path d="M0 0l-2-22h4z" fill="#fdeef0" transform="rotate(${at})"/>`).join("")}<g fill="#c9d68f">${[-30, 0, 30].map((at) => `<path d="M-1 0h2l1-22h-4z" transform="rotate(${at})"/>`).join("")}</g><g fill="#8a5a40">${[-30, 0, 30].map((at) => `<ellipse cx="0" cy="-24" rx="4" ry="2.4" transform="rotate(${at})"/>`).join("")}</g></g>`;
  }

  const blade = (x, y, turn, long) => `<path d="M0 0C-10 ${-long * .4} -6 ${-long * .8} 6 ${-long}C8 ${-long * .65} 12 ${-long * .3} 0 0z" fill="#8fa88a" transform="translate(${x} ${y}) rotate(${turn})"/>`;

  function lilyVase(x, y, size) {
    return `<g transform="translate(${x} ${y}) scale(${size})">${blade(-8, -62, -36, 108)}${blade(8, -62, 30, 116)}${blade(0, -62, -4, 134)}<path d="M-3-60q-6-50-28-74l5-3q24 24 29 76zM2-60q4-62 8-92h6q-6 40-8 92zM4-60q14-36 34-52l3 5q-20 18-30 48z" fill="#769370"/>${lily(-32, -138, .8, -24)}${lily(14, -162, .95, 10)}${lily(42, -114, .72, 40)}<path d="M-22-68h44q-4 10 6 24q10 18-2 36q-6 8-12 8h-28q-6 0-12-8q-12-18-2-36q10-14 6-24z" fill="#fbf5ea"/><rect x="-25" y="-72" width="50" height="9" rx="4.5" fill="#e9dcc2"/><path d="M-27-26q27 10 54 0v8q-27 10-54 0z" fill="#efc0cb"/></g>`;
  }

  function bonsai(x, y) {
    const clusters = [[-52, -108, 26], [-24, -130, 30], [8, -118, 26], [36, -92, 24], [58, -78, 17], [-4, -146, 20]];
    const puffs = clusters.map(([px, py, r]) => `<g fill="#f3c3d0"><circle cx="${px - r * .5}" cy="${py + 4}" r="${r * .62}"/><circle cx="${px + r * .5}" cy="${py + 5}" r="${r * .56}"/><circle cx="${px}" cy="${py - r * .3}" r="${r * .72}"/></g>` + flower(px - r * .4, py - r * .25, 7, "#fdeef0", "#e48aa4") + flower(px + r * .35, py + r * .1, 6, "#f8d8e0", "#e48aa4") + flower(px, py - r * .75, 5, "#fdeef0", "#e48aa4")).join("");
    return `<g class="yg-bonsai" transform="translate(${x} ${y})"><ellipse data-flat cx="0" cy="2" rx="62" ry="8" fill="#4a3324" opacity=".2"/><rect x="-46" y="-14" width="92" height="11" rx="4" fill="#a97b58"/><path d="M-38-4h9l-2 8h-7zM38-4h-9l2 8h7z" fill="#8c6243"/><path d="M-32-42h64l-6 24q-2 5-8 5h-36q-6 0-8-5z" fill="#a9b89c"/><rect x="-36" y="-48" width="72" height="9" rx="4.5" fill="#bfcdb3"/><ellipse cx="0" cy="-47" rx="30" ry="6" fill="#8fa88a"/><path d="M-6-48q22-20 2-40q-20-18 0-36l10 4q-14 14 2 28q24 22 4 44z" fill="#8c6243"/><path d="M-4-90q-18-4-38-18l4-6q18 12 36 14zM8-78q20-2 40-16l3 6q-18 16-40 18zM-2-112q10-10 8-28l7 1q2 22-10 32z" fill="#8c6243"/>${puffs}</g>`;
  }

  function lantern(x, y) {
    return `<g class="yg-lantern"><rect x="${x - 1.5}" y="58" width="3" height="${y - 58}" fill="#8c6243"/><circle class="yg-glow" data-flat cx="${x}" cy="${y + 24}" r="60" fill="url(#yg-halo)"/><rect x="${x - 13}" y="${y}" width="26" height="7" rx="3" fill="#8c6243"/><ellipse class="yg-paper" data-flat cx="${x}" cy="${y + 26}" rx="23" ry="22" fill="#fdf3e0"/><path data-flat d="M${x - 8} ${y + 6}q-10 20 0 40h3q-8-20 0-40zM${x + 8} ${y + 6}q10 20 0 40h-3q8-20 0-40z" fill="#e9d2a8"/><rect x="${x - 13}" y="${y + 45}" width="26" height="7" rx="3" fill="#8c6243"/></g>`;
  }

  function chime(x) {
    return `<g class="yg-chime" role="button" tabindex="0" aria-label="Ring the wind chime"><rect x="${x - 1}" y="58" width="2" height="40" fill="#8c6243"/><path d="M${x - 24} 128q0-32 24-32t24 32q-24 9-48 0z" fill="#dcebf2"/><path d="M${x - 24} 128q24 9 48 0l-2 6q-22 8-44 0z" fill="#a9b89c"/>${flower(x - 9, 116, 6, "#efc0cb", "#f0d27a")}${flower(x + 10, 109, 4.5, "#efc0cb", "#f0d27a")}<ellipse data-flat cx="${x - 11}" cy="108" rx="4" ry="9" fill="#fff" opacity=".7" transform="rotate(32 ${x - 11} 108)"/><rect x="${x - .8}" y="132" width="1.6" height="30" fill="#8c6243"/><circle cx="${x}" cy="140" r="4" fill="#e3bd6a"/><path d="M${x - 11} 160h22v50l-11-7l-11 7z" fill="#fbf0f2"/>${flower(x, 176, 6, "#efc0cb", "#f0d27a")}</g>`;
  }

  function build() {
    const stars = Array.from({ length: 36 }, (_, index) => `<circle data-flat cx="${(index * 149) % 900}" cy="${60 + (index * 47) % 150}" r="${index % 3 ? 1.3 : 2.2}" fill="#fff4cf"/>`).join("");
    const clouds = [[190, 122, 1], [380, 92, .7], [740, 140, .85]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="yg-cloud" fill="#fffaf3"><ellipse cx="0" cy="0" rx="52" ry="15"/><circle cx="-16" cy="-10" r="17"/><circle cx="14" cy="-14" r="22"/></g></g>`).join("");
    const pads = [[196, 348, 24], [286, 300, 18], [344, 352, 22], [540, 302, 16], [566, 358, 26], [690, 352, 20], [742, 316, 22], [150, 306, 18]].map(([x, y, r]) => `<path d="M${x} ${y}l${r}-${r * .1}a${r} ${r * .34} 0 1 1-${r * .25}-${r * .2}z" fill="#8fa88a"/>`).join("");
    const ripples = [[240, 272], [420, 284], [620, 268], [720, 290], [160, 276], [500, 330], [330, 318]].map(([x, y]) => `<rect class="yg-ripple" data-flat x="${x}" y="${y}" width="46" height="3" rx="1.5" fill="#fff" opacity=".55"/>`).join("");
    const planks = Array.from({ length: 6 }, (_, row) => {
      const top = 380 + [0, 16, 34, 55, 80, 108][row];
      const high = [16, 18, 21, 25, 28, 32][row];
      const long = 190 + row * 22;
      return Array.from({ length: 21 }, (_, col) => `<rect x="${(col - 6) * long - (row % 3) * 64}" y="${top + 1}" width="${long - 3}" height="${high - 2}" rx="3" fill="${(row + col) % 2 ? "#cfa47c" : "#c6996f"}"/>`).join("");
    }).join("");
    const shoji = (x, wide) => `<g><rect x="${x}" y="58" width="${wide}" height="330" fill="#fbf5ea"/>${[1, 2].map((n) => `<rect x="${x + (wide / 3) * n - 2}" y="58" width="4" height="330" fill="#a97b58"/>`).join("")}${[124, 190, 256, 322].map((y) => `<rect x="${x}" y="${y}" width="${wide}" height="4" fill="#a97b58"/>`).join("")}</g>`;
    const post = (x) => `<rect x="${x}" y="52" width="18" height="340" rx="3" fill="#a97b58"/><rect x="${x - 4}" y="374" width="26" height="14" rx="4" fill="#8c6243"/>`;
    const noren = Array.from({ length: 42 }, (_, index) => `<path d="M${index * 66 - 936} 52h63v24q-31 14-63 0z" fill="${index % 2 ? "#efc0cb" : "#a9b89c"}"/>`).join("");
    const mat = (x, y, wide, tone, edge) => `<ellipse data-flat cx="${x}" cy="${y + 7}" rx="${wide * .52}" ry="17" fill="#4a3324" opacity=".16"/><path d="M${x - wide * .42} ${y - 13}h${wide * .84}l${wide * .09} 26h${-wide * 1.02}z" fill="${tone}"/><rect x="${x - wide * .51}" y="${y + 13}" width="${wide * 1.02}" height="6" rx="3" fill="${edge}"/>`;
    const pups = poses.map((item, index) => `<image class="yg-pup" data-index="${index}" href="img/cora-${item.key}.webp" x="${item.cora[2] - item.cora[0] / 2}" y="${486 - item.cora[1]}" width="${item.cora[0]}" height="${item.cora[1]}"/>`).join("");
    const girls = poses.map((item, index) => {
      const wide = item.size[0] * scale;
      const high = item.size[1] * scale;
      return `<image class="yg-girl" data-index="${index}" href="img/salsa-yoga-${item.key}.webp" x="${item.at - wide / 2}" y="${480 - high}" width="${wide}" height="${high}"/>`;
    }).join("");
    scene.innerHTML = `<defs>
      <linearGradient id="yg-sky-dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6cdd6"/><stop offset="1" stop-color="#fdeed8"/></linearGradient>
      <linearGradient id="yg-sky-day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe4e6"/><stop offset="1" stop-color="#fbf5ea"/></linearGradient>
      <linearGradient id="yg-sky-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9a4c9"/><stop offset=".55" stop-color="#f1b8c4"/><stop offset="1" stop-color="#fbd9b4"/></linearGradient>
      <linearGradient id="yg-sky-night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27304f"/><stop offset="1" stop-color="#7a7896"/></linearGradient>
      <linearGradient id="yg-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d7e6dc"/><stop offset="1" stop-color="#8fb4ab"/></linearGradient>
      <radialGradient id="yg-halo"><stop offset="0" stop-color="#ffe0a3" stop-opacity=".85"/><stop offset="1" stop-color="#ffe0a3" stop-opacity="0"/></radialGradient>
      </defs>
      <rect class="yg-sky" data-flat x="-900" y="-60" width="2700" height="580" fill="url(#yg-sky-day)"/>
      <g class="yg-stars">${stars}</g>
      <circle class="yg-sun" data-flat cx="262" cy="132" r="28" fill="#fff0c2"/>
      ${clouds}
      <g class="yg-view">
        <path d="M330 262Q470 190 528 108q12-9 24 0Q610 190 756 262z" fill="#aeb9cf"/>
        <path data-flat d="M486 160q26-28 42-52q12-9 24 0q18 26 44 54l-15-6l-10 14l-14-13l-13 17l-13-16l-15 12l-9-14z" fill="#fffdf8"/>
        <path d="M-900 262q120-56 220-30q100-60 220-14q90-40 200-6q110-64 250 6z" fill="#a9bfa3"/><path d="M-10 262q80-70 170-28q70-44 160 0q50 22 100 28z" fill="#b9c9ae"/><path d="M900 262q90-64 220-26q90-44 200-4q120-60 250-4q90-30 230 34z" fill="#b9c9ae"/>
        <path d="M560 262q90-58 170-22q100-48 180 6v16z" fill="#a9bfa3"/>
        ${[[118, 232], [184, 242], [712, 240], [786, 230]].map(([x, y]) => `<g><rect x="${x - 3}" y="${y}" width="6" height="28" fill="#8c6243"/><g fill="#f3c3d0"><circle cx="${x}" cy="${y - 4}" r="20"/><circle cx="${x - 17}" cy="${y + 6}" r="14"/><circle cx="${x + 17}" cy="${y + 5}" r="15"/></g></g>`).join("")}
        <rect data-flat x="-900" y="258" width="2700" height="130" fill="url(#yg-water)"/>
        <path data-flat d="M392 262h284q-40 34-92 62q-22 16-40 16t-40-16q-60-30-112-62z" fill="#aeb9cf" opacity=".28"/>
        ${ripples}${pads}
      </g>
      ${shoji(0, 122)}${shoji(778, 122)}${post(122)}${post(760)}${[1, 2, 3, 4, 5, 6].map((n) => shoji(-140 * n, 122) + post(18 - 140 * n - 36) + post(18 - 140 * n + 104) + shoji(778 + 140 * n, 122) + post(760 + 140 * n)).join("")}
      <rect data-flat x="-900" y="-60" width="2700" height="104" fill="#f2f3ea"/>
      <rect x="-900" y="44" width="2700" height="14" fill="#8c6243"/>
      ${noren}
      ${lantern(192, 92)}${lantern(722, 92)}
      ${chime(636)}
      <rect x="-900" y="376" width="2700" height="144" fill="#a97b58"/>
      ${planks}
      <rect x="-900" y="372" width="2700" height="10" fill="#dbb48c"/>
      ${lotus(236, 298, .95, 0)}${lotus(336, 290, .76, 1)}${lotus(342, 346, .86, 2)}${lotus(578, 346, .9, 3)}${lotus(574, 290, .72, 4)}
      ${mat(450, 468, 238, "#fbf1dc", "#e3cda6")}
      ${mat(600, 472, 118, "#efc0cb", "#dd9fb0")}
      <ellipse class="yg-ring one" data-flat cx="450" cy="348" rx="92" ry="92" fill="#fffaf0"/>
      <ellipse class="yg-ring two" data-flat cx="450" cy="348" rx="68" ry="68" fill="#f8d8e0"/>
      <g class="yg-girls" role="button" tabindex="0" aria-label="Change Salsa's yoga pose">${girls}</g>
      <g class="yg-cora">${pups}</g>
      <g transform="translate(250 482) scale(.86)">${bonsai(0, 0)}</g>
      ${lilyVase(696, 480, .92)}
      ${lily(100, 492, 1, -14)}${lily(58, 470, .7, 20)}${lily(828, 494, .9, 24)}
      <rect class="yg-dusk" data-flat x="-900" y="-60" width="2700" height="580" fill="#1d2747"/>`;
  }

  function blend(hex, other, share) {
    const full = (value) => (value.length === 4 ? value.replace(/[0-9a-f]/gi, "$&$&") : value);
    const from = full(hex);
    const to = full(other);
    return "#" + [1, 3, 5].map((at) => Math.round(parseInt(from.slice(at, at + 2), 16) * (1 - share) + parseInt(to.slice(at, at + 2), 16) * share).toString(16).padStart(2, "0")).join("");
  }

  function paint(root) {
    const defs = box.querySelector(".yg-defs defs");
    root.querySelectorAll('[fill^="#"]').forEach((node) => {
      if (node.closest("[data-flat]") || node.closest("defs")) return;
      const hex = node.getAttribute("fill").toLowerCase();
      const id = `yg-fill-${hex.slice(1)}`;
      if (!defs.querySelector(`#${id}`)) defs.insertAdjacentHTML("beforeend", `<linearGradient id="${id}" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="${blend(hex, "#ffffff", .4)}"/><stop offset=".48" stop-color="${hex}"/><stop offset="1" stop-color="${blend(hex, "#4a3324", .24)}"/></linearGradient>`);
      node.setAttribute("fill", `url(#${id})`);
    });
  }

  function speak(words, time = 4200) {
    clearTimeout(sayTimer);
    say.textContent = words;
    sayTimer = setTimeout(() => (say.textContent = idle), time);
  }

  function follow() {
    const now = new Date();
    const hour = now.getHours();
    const time = hour >= 5 && hour < 9 ? "dawn" : hour >= 9 && hour < 16 ? "day" : hour >= 16 && hour < 19 ? "dusk" : "night";
    const words = { dawn: "a soft morning", day: "a clear day", dusk: "a golden evening", night: "a quiet night" };
    stage.dataset.time = time;
    scene.querySelector(".yg-sky").setAttribute("fill", `url(#yg-sky-${time})`);
    const clock = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
    sky.textContent = `It is ${clock} where you are, so it is ${words[time]} on the deck.`;
  }

  function strike(index, quiet) {
    pose = index;
    scene.querySelectorAll(".yg-girl, .yg-pup").forEach((figure) => figure.classList.toggle("on", Number(figure.dataset.index) === pose));
    poseBar.querySelectorAll("button").forEach((button, at) => button.setAttribute("aria-pressed", String(at === pose)));
    if (quiet) return;
    Sound.pop();
    speak(poses[pose].tip, 6000);
  }

  function rest(words) {
    clearTimeout(breathTimer);
    breathing = false;
    stage.classList.remove("breathing");
    stage.style.removeProperty("--breath");
    delete stage.dataset.phase;
    breath.hidden = true;
    start.textContent = "Start 4-7-8 breathing";
    if (words) speak(words, 6000);
  }

  function beat(round, step, count) {
    if (round >= rounds) {
      Sound.ding();
      return rest("Four rounds done. Cora is proud of you.");
    }
    const [key, label, length] = steps[step];
    stage.dataset.phase = key;
    stage.style.setProperty("--breath", `${length}s`);
    phase.innerHTML = `<b>${label}</b><span>${count}</span><small>Round ${round + 1} of ${rounds}</small>`;
    breathTimer = setTimeout(() => {
      if (box.hidden || document.querySelector("#room").hidden) return rest();
      if (count < length) return beat(round, step, count + 1);
      if (step < steps.length - 1) return beat(round, step + 1, 1);
      beat(round + 1, 0, 1);
    }, 1000);
  }

  function inhale() {
    if (breathing) return rest("All good. Breathe however you like.");
    breathing = true;
    strike(0, true);
    breath.hidden = false;
    start.textContent = "Stop breathing exercise";
    say.textContent = "Follow the circle. Stop any time if you feel dizzy.";
    clearTimeout(sayTimer);
    stage.classList.add("breathing");
    Sound.click();
    stage.getBoundingClientRect();
    beat(0, 0, 1);
  }

  function pick(index) {
    let line = Math.floor(Math.random() * lines.length);
    if (line === last) line = (line + 1) % lines.length;
    last = line;
    card.querySelector(".yg-line").textContent = lines[line];
    if (!card.open) card.showModal();
    const paper = card.querySelector(".yg-paper-card");
    paper.classList.remove("in");
    void paper.offsetWidth;
    paper.classList.add("in");
  }

  function open(index) {
    const bud = scene.querySelector(`.yg-lotus[data-index="${index}"]`);
    Sound.pop();
    bud.classList.add("picked");
    setTimeout(() => {
      bud.classList.remove("picked");
      if (!box.hidden && !document.querySelector("#room").hidden) pick(index);
    }, still.matches ? 0 : 600);
  }

  function ring() {
    const bell = scene.querySelector(".yg-chime");
    bell.classList.remove("ringing");
    void bell.getBoundingClientRect();
    bell.classList.add("ringing");
    Sound.furin(1);
    speak(Sound.muted ? "Sound is off. Turn it on to hear the chime." : "Ting. The wind says hello.");
  }

  function hum() {
    clearTimeout(soundTimer);
    const playing = Object.values(levels).some((level) => level > 0);
    const heard = Object.entries(levels).map(([name, level]) => Sound.ambient(name, level));
    Sound.hush(playing);
    note.textContent = playing && !heard.some(Boolean) ? "Sound is off. Turn it on to hear the mix." : "";
    if (!playing) return;
    soundTimer = setTimeout(() => {
      if (box.hidden || document.querySelector("#room").hidden) return silence();
      if (!document.hidden) {
        if (levels.water && Math.random() < .55) Sound.birds();
        if (levels.wind && Math.random() < .5) Sound.furin(levels.wind);
      }
      hum();
    }, 2400 + Math.random() * 2400);
  }

  function silence() {
    clearTimeout(soundTimer);
    Object.keys(levels).forEach((name) => {
      levels[name] = 0;
      mixer.querySelector(`input[name="${name}"]`).value = 0;
      Sound.ambient(name, 0);
    });
    Sound.hush(false);
    note.textContent = "";
  }

  function leave() {
    rest();
    silence();
    clearTimeout(sayTimer);
    if (card.open) card.close();
  }

  build();
  paint(scene);
  poseBar.innerHTML = poses.map((item, index) => `<button type="button" data-index="${index}">${item.name}</button>`).join("");
  strike(0, true);

  function act(event) {
    const bud = event.target.closest(".yg-lotus");
    if (bud) return open(Number(bud.dataset.index));
    if (event.target.closest(".yg-chime")) return ring();
    if (event.target.closest(".yg-girls") && !breathing) return strike((pose + 1) % poses.length);
  }

  scene.addEventListener("click", act);
  scene.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    act(event);
  });
  poseBar.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (breathing) rest();
    strike(Number(button.dataset.index));
  });
  start.addEventListener("click", inhale);
  mixer.addEventListener("input", (event) => {
    levels[event.target.name] = Number(event.target.value) / 100;
    Sound.start();
    hum();
  });
  card.querySelector(".yg-again").addEventListener("click", () => {
    Sound.pop();
    pick();
  });
  card.querySelector(".yg-close").addEventListener("click", () => card.close());
  card.addEventListener("click", (event) => event.target === card && card.close());
  new MutationObserver(() => document.querySelector("#room").hidden && !box.hidden && leave()).observe(document.querySelector("#room"), { attributes: true, attributeFilter: ["hidden"] });

  return {
    open(key) {
      if (!box.hidden) leave();
      box.hidden = key !== "yoga";
      if (box.hidden) return;
      follow();
      strike(0, true);
      say.textContent = idle;
    }
  };
})();
