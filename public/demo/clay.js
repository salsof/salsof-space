const Clay = (() => {
  const box = document.querySelector("#clay");
  const scene = box.querySelector(".cy-scene");
  const say = box.querySelector(".cy-say");
  const dialogs = Object.fromEntries([...box.querySelectorAll("dialog")].map((node) => [node.dataset.name, node]));
  const small = matchMedia("(max-width: 640px)");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const idle = "Tap anything in the studio. The wheel is warm and ready.";
  const chatter = ["One more coat on this little mug.", "Careful, the paint is still wet.", "Make something, I will keep it safe."];
  const cherry = "#b8323f";
  const cream = "#fdf3e3";
  const repeat = (count, make) => Array.from({ length: count }, (_, index) => make(index)).join("");

  const raw = "#b3a498";
  const glazes = [["Cherry", "#b8323f"], ["Cream", "#f4e3c4"], ["Blush", "#e79a9a"], ["Butter", "#efc86a"], ["Cocoa", "#8a5340"]];
  const make = (name, high, wide, rim = 1, handle = 0, lid = 0, spout = 0) => ({ name, high, wide, rim, handle, lid, spout });
  const shapes = {
    lump: make("lump", 76, [66, 80, 76, 62, 42, 8], 0),
    mug: make("mug", 128, [52, 62, 64, 64, 64, 66], 1, 1),
    cup: make("tall cup", 146, [38, 40, 43, 47, 51, 56]),
    bowl: make("bowl", 86, [38, 62, 78, 88, 94, 98]),
    plate: make("plate", 36, [56, 76, 94, 106, 114, 120]),
    vase: make("vase", 168, [42, 66, 70, 44, 24, 36]),
    jar: make("jar", 128, [46, 66, 76, 74, 62, 50], 0, 0, 1),
    teapot: make("teapot", 112, [50, 76, 86, 76, 56, 36], 0, 1, 1, 1)
  };
  const choices = [["mug", "Mug"], ["cup", "Tall cup"], ["bowl", "Bowl"], ["plate", "Plate"], ["vase", "Vase"], ["jar", "Jar"], ["teapot", "Teapot"]];
  const patterns = [["plain", "Plain"], ["dots", "Dots"], ["hearts", "Hearts"], ["daisies", "Daisies"], ["stripes", "Stripes"], ["cherries", "Cherries"]];
  const beads = [["Cherry", "round", "#b8323f"], ["Cream", "round", "#f7e6c6"], ["Blush", "heart", "#e98f98"], ["Butter", "star", "#efbd4f"], ["Cocoa", "round", "#8a5340"], ["Daisy", "flower", "#fffaf0"], ["Pearl", "pearl", "#fff4ea"], ["Matcha", "round", "#9fb57e"], ["Sky", "round", "#94bcd6"], ["Bow", "bow", "#b8323f"], ["Cherries", "cherry", "#b8323f"], ["Moon", "moon", "#efbd4f"]];
  const tunes = [[53, 72], [69], [76], [60], [72], [69], [52, 71], [67], [74], [59], [71], [67], [50, 69], [65], [72], [57], [77], [76], [48, 76], [67], [72], [55], [64], []];
  const works = [
    { art: "mug", title: "Cherry mug", note: "Painted slowly, two coats.", story: "The dots are not even, and that is why I like it." },
    { art: "dish", title: "Wavy ring dish", note: "For tiny things that get lost.", story: "I pinched the edge with two fingers until it looked like a ruffle." },
    { art: "vase", title: "One flower vase", note: "Holds exactly one stem.", story: "It came out a little crooked. It stays on my desk anyway." },
    { art: "keys", title: "Bead keychain", note: "A charm for a busy bag.", story: "I picked the beads by mood, mostly red on that day." },
    { art: "drops", title: "Clay earrings", note: "Light enough to forget.", story: "Baked, sanded, and tried on in front of the mirror three times." }
  ];
  const charms = [["cherry", "Cherry pair"], ["berry", "Strawberry"], ["star", "Sleepy star"], ["pup", "Mini Cora"], ["flower", "Daisy"], ["shroom", "Little mushroom"], ["bunny", "Soft bunny"], ["moon", "Dozy moon"], ["cloud", "Puffy cloud"], ["donut", "Pink donut"], ["yarn", "Yarn ball"], ["mug", "Tiny mug"]];
  const secret = ["gold", "Golden Cora"];
  const wishes = [["Kintsugi", "Mend a cracked bowl with gold."], ["Teapot", "Build one that really pours."], ["Resin charms", "Keep a tiny flower inside."], ["Beaded bag", "Small, shiny and very slow to make."]];
  const places = {
    wide: { view: "-60 0 1020 640", floor: 470, window: [450, 196, 1], note: [118, 106, 1], shelf: [128, 322, .9], board: [782, 140, 1], kiln: [772, 322, .9], radio: [566, 346, 1], plant: [330, 346, 1], wheel: [156, 576, 1], cushions: [8, 578, .92], beads: [648, 576, 1], boxes: [812, 576, 1], basket: [918, 576, .9], rug: [418, 566, 170], girl: [356, 576, 214], pup: [482, 572, 158] },
    narrow: { view: "0 0 420 944", floor: 660, window: [210, 152, .74], note: [106, 354, .8], shelf: [108, 508, .74], board: [312, 354, .7], kiln: [312, 508, .74], radio: [266, 263, .82], plant: [156, 263, .8], wheel: [72, 882, .84], cushions: [46, 746, .66], beads: [214, 882, .76], boxes: [354, 882, .84], basket: [380, 744, .66], rug: [210, 736, 140], girl: [150, 744, 196], pup: [272, 740, 146] }
  };

  let shape = shapes.lump;
  let drawn = { ...shapes.lump, wide: [...shapes.lump.wide], tone: raw };
  let tone = raw;
  let motif = "plain";
  let morph;
  let strand = [];
  let worked = 0;
  let opening = false;
  let found = read("salsof-clay-charms", []);
  let tags = read("salsof-clay-bracelets", []);
  let pots = read("salsof-clay-pots", []);
  let radio = read("salsof-clay-radio", [true])[0] !== false;
  let beat = 0;
  let player;
  let sayTimer;
  let timers = [];
  let wiggleTimer;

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

  function blend(hex, other, share) {
    return "#" + [1, 3, 5].map((at) => Math.round(parseInt(hex.slice(at, at + 2), 16) * (1 - share) + parseInt(other.slice(at, at + 2), 16) * share).toString(16).padStart(2, "0")).join("");
  }

  function paint(root) {
    const defs = box.querySelector(".cy-defs defs");
    root.querySelectorAll('[fill^="#"]').forEach((node) => {
      if (node.closest("[data-flat]") || node.closest("defs") || node.closest("text")) return;
      const hex = node.getAttribute("fill").toLowerCase();
      if (hex.length !== 7) return;
      const id = `cy-fill-${hex.slice(1)}`;
      if (!defs.querySelector(`#${id}`)) defs.insertAdjacentHTML("beforeend", `<linearGradient id="${id}" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="${blend(hex, "#ffffff", .26)}"/><stop offset=".5" stop-color="${hex}"/><stop offset="1" stop-color="${blend(hex, "#4a1f1c", .18)}"/></linearGradient>`);
      node.setAttribute("fill", `url(#${id})`);
    });
  }

  function heart(x, y, size, fill) {
    return `<path transform="translate(${x} ${y}) scale(${size})" d="M0 9C-14-1-10-12-3-9q2 1 3 3q1-2 3-3c7-3 11 8-3 18z" fill="${fill}"/>`;
  }

  function star(x, y, size, fill) {
    return `<path transform="translate(${x} ${y}) scale(${size})" d="M0-12l3.500 7.500l8 1l-6 5.500l1.500 8l-7-4l-7 4l1.500-8l-6-5.500l8-1z" fill="${fill}"/>`;
  }

  function daisy(x, y, size, fill, middle) {
    return `<g transform="translate(${x} ${y}) scale(${size})">${repeat(6, (n) => `<ellipse cx="0" cy="-7" rx="4.500" ry="7" fill="${fill}" transform="rotate(${n * 60})"/>`)}<circle r="4" fill="${middle}"/></g>`;
  }

  function twin(x, y, size) {
    return `<g transform="translate(${x} ${y}) scale(${size})"><path d="M-6 2q1-12 9-17l2 2q-6 6-8 16zM7 3q1-10-4-17l3-1q5 8 4 18z" fill="#7a8f5a"/><circle cx="-6" cy="6" r="7" fill="#b8323f"/><circle cx="7" cy="7" r="7" fill="#c9404c"/><circle cx="-8" cy="4" r="2" fill="#fff" opacity=".6"/></g>`;
  }

  function bead(kind, fill, x, y, size = 1) {
    if (kind === "bow") return `<g transform="translate(${x} ${y}) scale(${size})"><path d="M0 0q-15-13-15 0t15 0q15-13 15 0t-15 0zM-2 2l-7 12l5-1l2 4l3-14zM2 2l7 12l-5-1l-2 4l-3-14z" fill="${fill}"/><circle r="4" fill="#d4606a"/></g>`;
    if (kind === "cherry") return twin(x, y, size);
    if (kind === "moon") return `<path transform="translate(${x} ${y}) scale(${size})" d="M4-12a13 13 0 1 0 8 19q-12 2-15-8t7-11z" fill="${fill}"/>`;
    if (kind === "pearl") return `<g transform="translate(${x} ${y}) scale(${size})"><circle r="10" fill="${fill}"/><circle r="10" fill="#e9b7b0" opacity=".3"/><circle cx="-2" cy="-2" r="7" fill="#fff" opacity=".8"/></g>`;
    if (kind === "heart") return heart(x, y - size, size * 1.15, fill);
    if (kind === "star") return star(x, y, size * 1.1, fill);
    if (kind === "flower") return daisy(x, y, size, fill, "#efbd4f");
    return `<g transform="translate(${x} ${y}) scale(${size})"><circle r="11" fill="${fill}"/><circle cx="-3.500" cy="-4" r="3" fill="#fff" opacity=".55"/></g>`;
  }

  function piece(kind) {
    const art = {
      mug: `<path fill-rule="evenodd" d="M24-44h6q18 0 18 18t-20 19l-2-9q12 0 12-10t-10-9h-4z" fill="${cherry}"/><path d="M-28-52h56v38q0 14-14 14h-28q-14 0-14-14z" fill="${cherry}"/><ellipse cx="0" cy="-52" rx="28" ry="6" fill="#7d1f2b"/>${[[-14, -34], [6, -22], [16, -38], [-8, -12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${cream}"/>`).join("")}`,
      dish: `<path d="M-38-22q6-14 13 0q6-14 13 0q6-14 12 0q6-14 13 0q6-14 12 0q6-14 13 0l-9 16q-3 6-10 6h-38q-7 0-10-6z" fill="#e79a9a"/><ellipse cx="0" cy="-18" rx="30" ry="5" fill="#c87478"/>${heart(0, -34, .9, cherry)}`,
      vase: `<path d="M-2-64q-2-22 4-34l4 1q-6 14-2 33z" fill="#7a8f5a"/>${daisy(4, -102, 1.3, "#fffaf0", "#efbd4f")}<path d="M-12-66h24v8q0 6 8 14q14 16 6 34q-4 10-14 10h-24q-10 0-14-10q-8-18 6-34q8-8 8-14z" fill="#f4e3c4"/><path d="M-27-30q27 12 54 0v10q-27 12-54 0z" fill="${cherry}"/>`,
      keys: `<path fill-rule="evenodd" d="M0-104a16 16 0 1 1 0 32a16 16 0 1 1 0-32zm0 7a9 9 0 1 0 0 18a9 9 0 1 0 0-18z" fill="#d9a85c"/><rect x="-1.500" y="-74" width="3" height="26" fill="#8a5340"/>${bead("round", cherry, 0, -60, .7)}${bead("round", "#f7e6c6", 0, -45, .7)}${heart(0, -30, 2.1, cherry)}`,
      drops: `${[-18, 18].map((x) => `<circle cx="${x}" cy="-70" r="7" fill="#d9a85c"/><rect x="${x - 1}" y="-66" width="2" height="18" fill="#d9a85c"/><path d="M${x}-50q18 24 13 36q-4 10-13 10t-13-10q-5-12 13-36z" fill="${cherry}"/>${daisy(x, -20, .8, "#fffaf0", "#efbd4f")}`).join("")}`
    };
    return art[kind];
  }

  function charm(kind) {
    const face = (y) => `<circle cx="-9" cy="${y}" r="3" fill="#6a3f2a"/><circle cx="9" cy="${y}" r="3" fill="#6a3f2a"/><path d="M-5 ${y + 6}q5 6 10 0z" fill="#6a3f2a"/><circle cx="-18" cy="${y + 6}" r="4" fill="#e98f98" opacity=".7"/><circle cx="18" cy="${y + 6}" r="4" fill="#e98f98" opacity=".7"/>`;
    const art = {
      bunny: `<ellipse cx="-13" cy="-24" rx="9" ry="22" fill="#fffaf0" transform="rotate(-10 -13 -24)"/><ellipse cx="13" cy="-24" rx="9" ry="22" fill="#fffaf0" transform="rotate(10 13 -24)"/><ellipse cx="-13" cy="-24" rx="4" ry="15" fill="#f4b6ac" transform="rotate(-10 -13 -24)"/><ellipse cx="13" cy="-24" rx="4" ry="15" fill="#f4b6ac" transform="rotate(10 13 -24)"/><ellipse cx="0" cy="14" rx="29" ry="25" fill="#fffaf0"/>${face(10)}`,
      moon: `<path d="M8-36a38 38 0 1 0 28 56q-30 8-42-16t14-40z" fill="#efbd4f"/><path d="M-24 0q5 6 10 0q-5 3-10 0zM-6 2q5 6 10 0q-5 3-10 0z" fill="#6a3f2a"/><circle cx="-22" cy="12" r="4" fill="#e98f98"/>${star(24, -22, .8, "#fff0bd")}`,
      cloud: `<g fill="#cfe4f0"><circle cx="-20" cy="8" r="18"/><circle cx="2" cy="-6" r="24"/><circle cx="24" cy="10" r="17"/><rect x="-22" y="8" width="48" height="20" rx="10"/></g>${face(6)}`,
      donut: `<path fill-rule="evenodd" d="M0-32a34 34 0 1 1 0 68a34 34 0 1 1 0-68zm0 23a11 11 0 1 0 0 22a11 11 0 1 0 0-22z" fill="#d79a62"/><path fill-rule="evenodd" d="M0-28q30 0 30 28q-6 2-8 9q-8-3-11 5q-7-6-13 2q-6-8-14-3q-3-8-13-8q-4-33 29-33zm0 19a11 11 0 1 0 0 22a11 11 0 1 0 0-22z" fill="#f0a0ac"/>${[[-16, -10, 30], [6, -20, -20], [18, -4, 60], [-6, 17, 10], [-20, 6, -50]].map(([x, y, turn], i) => `<rect x="${x}" y="${y}" width="9" height="3.500" rx="1.700" fill="${["#fffaf0", "#b8323f", "#efbd4f"][i % 3]}" transform="rotate(${turn} ${x} ${y})"/>`).join("")}`,
      yarn: `<path d="M14 26q14 14 24 6l3 4q-13 13-31-5z" fill="#b8323f"/><circle cx="-2" cy="2" r="31" fill="#c9404c"/><g fill="#f0b7ad"><path d="M-30-8q28-6 52 22l-3 3q-22-25-48-21zM-26-18q34-4 53 24l-3 3q-18-26-49-23zM-17-26q28 0 42 20l-4 2q-14-19-37-18zM-32 6q22 0 36 26l-4 1q-13-23-32-23z"/></g>`,
      mug: `<path fill-rule="evenodd" d="M20-12h6q18 0 18 17t-20 19l-2-8q14 0 14-11t-12-9h-4z" fill="#b8323f"/><path d="M-28-20h52v40q0 14-14 14h-24q-14 0-14-14z" fill="#b8323f"/><ellipse cx="-2" cy="-20" rx="26" ry="6" fill="#7d1f2b"/>${heart(-2, 2, 1.3, "#fdf3e3")}<path d="M-10-28q-8-8 0-18l4 2q-5 8 0 14zM6-28q-8-8 0-18l4 2q-5 8 0 14z" fill="#d9ab7c"/>`,
      gold: `<path d="M-28-4l-6-34l26 16zM28-4l6-34l-26 16z" fill="#e9b84a"/><ellipse cx="0" cy="8" rx="32" ry="29" fill="#f2c75c"/><path d="M-4-20h8q2 18 16 30q4 24-20 26q-24-2-20-26q14-12 16-30z" fill="#fff1b8"/><path d="M-18-20l-2-24l11 10l9-16l9 16l11-10l-2 24z" fill="#ffdd6e"/><circle cx="0" cy="-27" r="3.500" fill="#b8323f"/><circle cx="-13" cy="2" r="4.500" fill="#3b2418"/><circle cx="13" cy="2" r="4.500" fill="#3b2418"/><ellipse cx="0" cy="14" rx="6" ry="4.500" fill="#3b2418"/><path d="M-7 22q7 12 14 0z" fill="#e06d78"/>${star(-34, 24, .7, "#fff1b8")}${star(34, 20, .9, "#fff1b8")}`,
      cherry: `<path d="M-14 4q4-30 22-42l3 4q-14 12-17 38zM16 6q2-24-8-42l5-1q11 17 9 43z" fill="#7a8f5a"/><path d="M8-38q16-10 24 2q-14 8-24-2z" fill="#8fa86a"/><circle cx="-14" cy="14" r="17" fill="${cherry}"/><circle cx="18" cy="18" r="17" fill="#c9404c"/><circle cx="-20" cy="8" r="4" fill="#fff" opacity=".6"/><circle cx="12" cy="12" r="4" fill="#fff" opacity=".6"/>`,
      berry: `<path d="M0 38C-30 18-34-16-14-20q8-2 14 4q6-6 14-4c20 4 16 38-14 58z" fill="#d4434f"/><path d="M0-14l-18-10l14 0l4-14l4 14l14 0z" fill="#7a8f5a"/>${[[-12, -2], [8, -4], [0, 10], [-10, 18], [12, 14]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2" ry="3" fill="#ffe9a8"/>`).join("")}`,
      star: `${star(0, 0, 3, "#efbd4f")}<path d="M-14-2q5 6 10 0q-5 3-10 0zM4-2q5 6 10 0q-5 3-10 0zM-6 8q6 8 12 0z" fill="#6a3f2a"/><circle cx="-16" cy="7" r="4" fill="#e98f98"/><circle cx="16" cy="7" r="4" fill="#e98f98"/>`,
      pup: `<path d="M-28-6l-6-34l26 16zM28-6l6-34l-26 16z" fill="#e6a35a"/><path d="M-26-12l-3-20l15 10zM26-12l3-20l-15 10z" fill="#f4b6ac"/><ellipse cx="0" cy="6" rx="32" ry="29" fill="#e6a35a"/><path d="M-4-22h8q2 18 16 30q4 24-20 26q-24-2-20-26q14-12 16-30z" fill="#fff6e8"/><circle cx="-13" cy="0" r="4.500" fill="#3b2418"/><circle cx="13" cy="0" r="4.500" fill="#3b2418"/><ellipse cx="0" cy="12" rx="6" ry="4.500" fill="#3b2418"/><path d="M-7 20q7 12 14 0z" fill="#e06d78"/>`,
      flower: `${daisy(0, 0, 3.1, "#fffaf0", "#efbd4f")}<circle cx="-4" cy="-2" r="2" fill="#6a3f2a"/><circle cx="4" cy="-2" r="2" fill="#6a3f2a"/><path d="M-4 3q4 5 8 0z" fill="#6a3f2a"/>`,
      shroom: `<path d="M-14 4h28l4 26q0 8-8 8h-20q-8 0-8-8z" fill="#f7e6c6"/><path d="M-38 6q0-42 38-42t38 42q0 6-8 6h-60q-8 0-8-6z" fill="${cherry}"/>${[[-20, -10, 6], [4, -24, 5], [20, -6, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${cream}"/>`).join("")}<circle cx="-7" cy="20" r="2.500" fill="#6a3f2a"/><circle cx="7" cy="20" r="2.500" fill="#6a3f2a"/>`
    };
    return `<svg viewBox="-44 -48 88 92" aria-hidden="true">${art[kind]}</svg>`;
  }

  function gift(x, y, wide, high, tone, ribbon) {
    return `<rect x="${x - wide / 2}" y="${y - high}" width="${wide}" height="${high}" rx="7" fill="${tone}"/><rect x="${x - wide / 2 - 4}" y="${y - high - 8}" width="${wide + 8}" height="14" rx="5" fill="${tone}"/><rect x="${x - 7}" y="${y - high - 8}" width="14" height="${high + 8}" fill="${ribbon}"/>`;
  }

  function label(words, y = 8, boost = 1) {
    const wide = words.length * 8 + 26;
    return `<g class="cy-label" data-flat transform="translate(0 ${y}) scale(${boost})"><rect x="${-wide / 2}" y="0" width="${wide}" height="26" rx="13" fill="#fffaf0"/><text x="0" y="18" text-anchor="middle" fill="#7d1f2b">${words}</text></g>`;
  }

  function spot(name, words, [x, y, size], [left, top, wide, high], inside) {
    return `<g transform="translate(${x} ${y}) scale(${size})"><g class="cy-spot" data-open="${name}" role="button" tabindex="0" aria-label="${words}"><rect x="${left}" y="${top}" width="${wide}" height="${high}" fill="transparent"/>${inside}</g></g>`;
  }

  function terrace() {
    const posts = repeat(13, (n) => `<path d="M${-152 + n * 25} 66h11q-6 12 0 22q5 12 1 24h-13q-4-12 1-24q6-10 0-22z" fill="#fdf3e3"/>`);
    const bush = [[-140, 58, 40, "#a9c196"], [-92, 70, 32, "#bdd0a8"], [-38, 60, 38, "#9fba8c"], [20, 74, 30, "#bdd0a8"], [70, 58, 42, "#a9c196"], [128, 66, 38, "#9fba8c"]].map(([x, y, r, fill]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join("");
    const blooms = [[-150, 40], [-118, 52], [-52, 36], [56, 30], [96, 48], [142, 36], [-24, 62]].map(([x, y], i) => daisy(x, y, .55, i % 2 ? "#f6c3c8" : "#fffaf0", "#efbd4f")).join("");
    const lights = repeat(11, (n) => {
      const x = -144 + n * 29;
      const y = -78 + Math.sin((n / 10) * Math.PI) * 26;
      return `<circle cx="${x}" cy="${y + 7}" r="9" fill="#fff0b0" opacity=".4"/><circle cx="${x}" cy="${y + 7}" r="4.500" fill="${n % 3 === 1 ? "#e79a9a" : "#ffd86b"}"/><circle cx="${x}" cy="${y}" r="2" fill="#8d6a58"/>`;
    });
    const planter = (x, fill) => `<g transform="translate(${x} 132)"><path d="M-6-34q-22-8-24-30q22 4 27 24zM4-34q4-30 26-36q2 26-22 40zM-2-36q-10-24 2-44q14 22 4 44z" fill="#7f9d6c"/>${daisy(-22, -60, .8, "#f2a7b0", "#fff0b0")}${daisy(18, -62, .8, "#fffaf0", "#efbd4f")}${daisy(0, -78, .7, "#f2a7b0", "#fff0b0")}<path d="M-22-36h44l-7 36h-30z" fill="${fill}"/><rect x="-25" y="-40" width="50" height="9" rx="4" fill="${fill}"/></g>`;
    return `<rect x="-160" y="-170" width="320" height="330" fill="url(#cy-sky)"/><circle cx="72" cy="-92" r="54" fill="url(#cy-sun)"/><g class="cy-cloud" fill="#fffaf3"><ellipse cx="-66" cy="-108" rx="36" ry="10"/><circle cx="-74" cy="-114" r="13"/><circle cx="-54" cy="-112" r="10"/></g>${bush}${blooms}<path d="M-152-82q152 62 304 0l1 3q-152 62-306 0z" fill="#8d6a58"/>${lights}<rect x="-160" y="112" width="320" height="48" fill="#ecd3c0"/>${repeat(9, (n) => `<rect x="${-160 + n * 38}" y="${n % 2 ? 114 : 132}" width="36" height="18" rx="3" fill="#f5e2d2"/>`)}${posts}<rect x="-160" y="56" width="320" height="13" rx="6" fill="#fffaf0"/><rect x="-160" y="110" width="320" height="8" rx="4" fill="#fdf3e3"/>${planter(-108, "#c9555e")}${planter(112, "#fdf3e3")}<g transform="translate(8 140)"><rect x="-4" y="-34" width="8" height="34" fill="#a8765a"/><ellipse cx="0" cy="0" rx="18" ry="5" fill="#a8765a"/><ellipse cx="0" cy="-36" rx="36" ry="9" fill="#fffaf0"/><path d="M-18-56h18v10q0 8-9 8t-9-8z" fill="#b8323f"/><path fill-rule="evenodd" d="M0-54a7 7 0 1 1 0 12v-3a4 4 0 1 0 0-6z" fill="#b8323f"/><ellipse cx="17" cy="-39" rx="11" ry="4" fill="#d79a62"/></g>`;
  }

  function archway([x, y, size]) {
    const arch = (r, bottom) => `M${-r} ${bottom}V0A${r} ${r} 0 0 1 ${r} 0V${bottom}z`;
    const drape = `<path d="M-192-172h66q-2 110-38 186q26 56 24 138h-52z" fill="#b8323f"/><g data-flat fill="#8d2430" opacity=".3"><path d="M-172-172h9q4 110-6 184l-9 2q10-90 6-186zM-146-172h7q0 80-22 142l-5-4q20-60 20-138z"/></g><rect x="-196" y="8" width="40" height="13" rx="6" fill="#fdf3e3"/>`;
    return `<g transform="translate(${x} ${y}) scale(${size})"><path d="${arch(166, 158)}" fill="#b27650"/><clipPath id="cy-pane"><path d="${arch(150, 150)}"/></clipPath><g clip-path="url(#cy-pane)" data-flat>${terrace()}</g><g data-flat fill="#b27650"><rect x="-4" y="-150" width="8" height="300"/><rect x="-150" y="-4" width="300" height="8"/></g><rect x="-188" y="150" width="376" height="18" rx="7" fill="#96603f"/>${drape}<g transform="scale(-1 1)">${drape}</g><rect x="-206" y="-182" width="412" height="13" rx="6" fill="#96603f"/><circle cx="-208" cy="-175" r="10" fill="#96603f"/><circle cx="208" cy="-175" r="10" fill="#96603f"/></g>`;
  }

  function radioArt() {
    return `<path d="M-20-40l24-22l3 3l-22 20z" fill="#8d6a58"/><rect x="-34" y="-42" width="68" height="42" rx="11" fill="#b8323f"/><circle cx="-14" cy="-21" r="14" fill="#fdf3e3"/><g data-flat fill="#b98a63">${[-6, 0, 6].map((n) => `<rect x="-23" y="${-22.5 + n}" width="18" height="3" rx="1.500"/>`).join("")}</g><circle cx="17" cy="-28" r="6" fill="#efc86a"/><rect x="8" y="-15" width="18" height="6" rx="3" fill="#fdf3e3"/>${radio ? `<g class="cy-notes" data-flat fill="#7d1f2b">${[[34, -52, 0], [46, -34, .8], [-40, -50, 1.5]].map(([x, y, wait]) => `<path style="animation-delay:${wait}s" transform="translate(${x} ${y})" d="M0 0v-16l10-3v5l-7 2v12a5 4 0 1 1-3-4z"/>`).join("")}</g>` : ""}`;
  }

  function cushionArt() {
    return `<ellipse data-flat cx="0" cy="-2" rx="64" ry="9" fill="#5a2c1c" opacity=".16"/><path d="M-58-6q-8-24 6-30q52-12 104 0q14 6 6 30q-58 12-116 0z" fill="#c9555e"/><circle cx="0" cy="-22" r="5" fill="#fdf3e3"/><g transform="translate(-4 -62) rotate(-9)"><path d="M-40-28q40 10 80 0q-9 30 0 58q-40-10-80 0q9-28 0-58z" fill="#fff3dc"/>${heart(0, -6, 1.5, "#b8323f")}<g data-flat fill="#e79a9a">${[[-22, -12], [22, -10], [-20, 14], [20, 16]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.500"/>`).join("")}</g></g>`;
  }

  function basketArt() {
    const knit = (x, y, cols, rows, fill) => repeat(rows, (r) => repeat(cols, (c) => `<path d="M${x + c * 11} ${y + r * 9}l4 6l4-6h3l-5 9h-4l-5-9z" fill="${fill}"/>`));
    return `<ellipse data-flat cx="0" cy="-2" rx="54" ry="8" fill="#5a2c1c" opacity=".16"/><circle cx="-14" cy="-64" r="19" fill="#efc86a"/><g data-flat fill="#fff0c4"><path d="M-30-70q18-4 30 14l-3 2q-12-16-27-13zM-24-79q20 0 30 18l-3 1q-10-16-27-16z"/></g><path d="M-48-52h96l-12 52h-72z" fill="#c8956a"/><g data-flat fill="#a8744c">${[-34, -18, -2, 14, 30].map((x) => `<rect x="${x}" y="-48" width="5" height="46" rx="2.500"/>`).join("")}</g><rect x="-52" y="-58" width="104" height="11" rx="5" fill="#a8744c"/><path d="M-6-68q30-12 52 4q8 26 6 50q-14 8-30 0q2-24-4-34q-12-6-26-4z" fill="#b8323f"/><g data-flat>${knit(14, -58, 3, 5, "#f0b7ad")}</g><g fill="#fdf3e3">${[24, 31, 38, 45].map((x) => `<rect x="${x}" y="-13" width="3.500" height="12" rx="1.700"/>`).join("")}</g>`;
  }

  function plantArt() {
    return `<path d="M-2-22q-22-4-24-22q20 0 26 18zM2-22q4-26 24-28q0 22-22 32zM0-24q-10-18 0-34q10 18 2 34z" fill="#7f9d6c"/><path d="M-16-24h32l-5 24h-22z" fill="#fdf3e3"/><rect x="-19" y="-28" width="38" height="8" rx="4" fill="#e79a9a"/>`;
  }

  function potMarkup(form, id, color, pattern) {
    const top = 214 - form.high;
    const edge = form.wide[5];
    const side = form.wide[3];
    const middle = 214 - form.high * .52;
    const body = outline(form);
    const foot = 214 - Math.min(15, form.high * .22);
    const handle = form.handle > .02 ? `<path opacity="${form.handle}" d="M${150 + side - 10} ${middle - 38}h16q34 0 34 36t-38 40l-12 1v-18l10-1q22-2 22-22t-20-18h-12z" fill="${color}"/>` : "";
    const low = 214 - form.high * .38;
    const spout = form.spout > .02 ? `<path opacity="${form.spout}" d="M${150 - form.wide[2] + 14} ${low + 14}q-34-4-38-34q-2-24-22-36l8-10q28 12 32 40q2 14 22 14z" fill="${color}"/>` : "";
    const rim = form.rim > .02 ? `<g opacity="${form.rim}"><ellipse cx="150" cy="${top}" rx="${edge}" ry="${Math.max(3, edge * .2)}" fill="${blend(color, "#ffffff", .22)}"/><ellipse cx="150" cy="${top + 1}" rx="${edge * .84}" ry="${Math.max(2, edge * .14)}" fill="${blend(color, "#3b1a14", .38)}"/></g>` : "";
    const lid = form.lid > .02 ? `<g opacity="${form.lid}"><ellipse cx="150" cy="${top + 2}" rx="${edge + 6}" ry="9" fill="${blend(color, "#3b1a14", .2)}"/><path d="M${150 - edge - 2} ${top}q${edge + 2} -26 ${2 * edge + 4} 0q-${edge + 2} 10 -${2 * edge + 4} 0z" fill="${blend(color, "#ffffff", .16)}"/><circle cx="150" cy="${top - 17}" r="9" fill="${color}"/></g>` : "";
    const face = form.name === "plate" ? plateFace(pattern, edge, top + 1, color) : "";
    return `<g data-flat>${handle}${spout}<clipPath id="${id}"><path d="${body}"/></clipPath><g clip-path="url(#${id})"><rect x="0" y="0" width="300" height="250" fill="${color}"/>${decor(pattern, form, color, foot)}<rect x="0" y="${foot}" width="300" height="50" fill="${raw}"/><g class="cy-shine" fill="#fff"><rect x="96" width="22" height="250" opacity=".2"/><rect x="128" width="9" height="250" opacity=".16"/></g><rect x="${150 + form.wide[2] * .5}" width="100" height="250" fill="#3b1a14" opacity=".13"/></g>${rim}${face}${lid}</g>`;
  }

  function inkFor(color) {
    return ["#f4e3c4", "#efc86a"].includes(color) ? "#b8323f" : "#fdf3e3";
  }

  function stampFor(pattern, ink) {
    return {
      dots: (x, y) => `<circle cx="${x}" cy="${y}" r="6.500" fill="${ink}"/>`,
      hearts: (x, y) => heart(x, y - 2, .8, ink),
      daisies: (x, y) => daisy(x, y, .8, ink === "#b8323f" ? "#e79a9a" : "#fffaf0", "#efbd4f"),
      cherries: (x, y) => `<circle cx="${x}" cy="${y}" r="11" fill="#fdf3e3"/>${twin(x, y - 1, .65)}`
    }[pattern];
  }

  function plateFace(pattern, edge, y, color) {
    if (pattern === "plain") return "";
    const ink = inkFor(color);
    const art = pattern === "stripes"
      ? `<circle r="${edge * .66}" fill="${ink}"/><circle r="${edge * .5}" fill="${blend(color, "#3b1a14", .38)}"/><circle r="${edge * .28}" fill="${ink}"/><circle r="${edge * .14}" fill="${blend(color, "#3b1a14", .38)}"/>`
      : `<g transform="scale(2.200)">${stampFor(pattern, ink)(0, 0)}</g>${repeat(8, (n) => stampFor(pattern, ink)(Math.round(Math.cos((n / 8) * Math.PI * 2) * edge * .6), Math.round(Math.sin((n / 8) * Math.PI * 2) * edge * .6)))}`;
    return `<g transform="translate(150 ${y}) scale(1 .2)">${art}</g>`;
  }

  function decor(pattern, form, color, foot) {
    if (pattern === "plain" || form.name === "lump" || form.name === "plate") return "";
    const ink = inkFor(color);
    const top = 214 - form.high + Math.min(14, form.high * .16);
    const space = Math.max(8, foot - top);
    const rows = Math.max(1, Math.floor(space / 34));
    const gap = space / rows;
    if (pattern === "stripes") return repeat(Math.max(1, Math.floor(space / 22)), (n) => `<rect x="0" y="${top + 6 + n * 22}" width="300" height="9" fill="${ink}"/>`);
    const stamp = stampFor(pattern, ink);
    return `<g class="cy-motif">${repeat(rows, (row) => repeat(12, (col) => stamp(150 + (col - 5) * 36 + (row % 2) * 18, top + gap * (row + .5))))}</g>`;
  }

  function miniPot(pot, id, x, y, size) {
    const form = shapes[pot.shape] || shapes.mug;
    return `<g transform="translate(${x} ${y}) scale(${size}) translate(-150 -214)">${potMarkup(form, id, pot.tone, pot.motif)}</g>`;
  }

  function build() {
    const at = places[small.matches ? "narrow" : "wide"];
    scene.setAttribute("viewBox", at.view);
    const floor = at.floor;
    const stripes = repeat(46, (n) => `<rect x="${n * 58 - 900}" y="-200" width="22" height="${floor + 200}" fill="#fbe6d6"/>`);
    const planks = repeat(8, (row) => {
      const top = floor + 8 + row * 24 + row * row * 3;
      return repeat(8, (col) => `<rect x="${col * 430 - 1100 + (row % 3) * 140}" y="${top}" width="427" height="${22 + row * 6}" rx="3" fill="${(row + col) % 2 ? "#ead6b4" : "#e5cea9"}"/>`);
    });
    const note = `<rect x="-62" y="-52" width="124" height="108" rx="6" fill="#fff3c9" transform="rotate(-4)"/><circle cx="0" cy="-50" r="8" fill="${cherry}"/>${heart(0, -20, 1.3, cherry)}<g data-flat fill="#c9a36a"><rect x="-40" y="2" width="82" height="6" rx="3"/><rect x="-40" y="18" width="70" height="6" rx="3"/><rect x="-40" y="34" width="54" height="6" rx="3"/></g>${label("How it started", 66, small.matches ? 1.15 : 1)}`;
    const plank = `<rect x="-122" y="-12" width="244" height="14" rx="6" fill="#a8683f"/><path d="M-96 2h12l-12 22zM96 2h-12l12 22z" fill="#8d5232"/>`;
    const shelf = `<g transform="translate(-84 -12) scale(.62)">${piece("mug")}</g><g transform="translate(-30 -12) scale(.62)">${piece("vase")}</g><g transform="translate(30 -12) scale(.66)">${piece("dish")}</g><g transform="translate(86 -12) scale(.58)">${piece("drops")}</g>${plank}${label("My works", 14, small.matches ? 1.25 : 1)}`;
    const ghosts = [["mug", -82], ["vase", -28], ["bowl", 32], ["jar", 88]].map(([key, x], i) => miniPot({ shape: key, tone: "#f0d5bb", motif: "plain" }, `cy-ghost-${i}`, x, -12, .27)).join("");
    const made = pots.slice(0, 4).map((pot, i) => miniPot(pot, `cy-mini-${i}`, -86 + i * 58, -12, .27)).join("");
    const kiln = `${pots.length ? made : ghosts}${plank}${label("From my wheel", 14, small.matches ? 1.25 : 1)}`;
    const board = `<rect x="-84" y="-68" width="168" height="132" rx="10" fill="#a8683f"/><rect x="-74" y="-58" width="148" height="112" rx="5" fill="#d9ab7c"/>${[[-42, -26, -6, "#fffaf0"], [28, -30, 5, "#f6c9c4"], [-28, 26, 4, "#fde3a7"], [40, 22, -5, "#fffaf0"]].map(([x, y, turn, fill]) => `<g transform="translate(${x} ${y}) rotate(${turn})"><rect x="-26" y="-20" width="52" height="42" rx="3" fill="${fill}"/><circle cx="0" cy="-19" r="5" fill="${cherry}"/><rect x="-17" y="-4" width="34" height="5" rx="2.500" fill="#b98a63"/><rect x="-17" y="7" width="24" height="5" rx="2.500" fill="#b98a63"/></g>`).join("")}${label("Want to try", 74, small.matches ? 1.3 : 1)}`;
    const wheel = `<ellipse data-flat cx="0" cy="-2" rx="80" ry="10" fill="#5a2c1c" opacity=".18"/><path d="M-48-52l-14 52h14l10-52zM48-52l14 52h-14l-10-52z" fill="#8d5232"/><path d="M-66-80h132l-10 30q-2 8-12 8h-88q-10 0-12-8z" fill="${cherry}"/><ellipse cx="0" cy="-80" rx="66" ry="14" fill="#d4606a"/><ellipse cx="0" cy="-84" rx="44" ry="10" fill="#fdf3e3"/><path d="M-30-86q-2-34 14-48q16-12 32 0q16 14 14 48q-30 10-60 0z" fill="${raw}"/><ellipse data-flat cx="-12" cy="-116" rx="6" ry="16" fill="#fff" opacity=".3"/>${label("Pottery wheel")}`;
    const jar = (x, tone, other) => `<g transform="translate(${x} -90)"><path data-flat d="M-19-40q0-7 7-7h24q7 0 7 7v34q0 6-7 6h-24q-7 0-7-6z" fill="#fff" opacity=".62"/><rect x="-15" y="-55" width="30" height="10" rx="4" fill="#a8683f"/>${[[-9, -9], [6, -8], [-2, -21], [10, -24], [-10, -31], [3, -36]].map(([bx, by], i) => `<circle cx="${bx}" cy="${by}" r="7" fill="${i % 2 ? other : tone}"/>`).join("")}</g>`;
    const table = `<ellipse data-flat cx="0" cy="-2" rx="98" ry="10" fill="#5a2c1c" opacity=".18"/><rect x="-84" y="-78" width="12" height="78" rx="4" fill="#8d5232"/><rect x="72" y="-78" width="12" height="78" rx="4" fill="#8d5232"/><rect x="-98" y="-92" width="196" height="18" rx="7" fill="#b6744a"/>${jar(-62, cherry, "#e98f98")}${jar(-14, "#efbd4f", "#94bcd6")}${jar(34, "#9fb57e", cherry)}<g transform="translate(66 -97)">${[-18, -6, 6, 18].map((x, i) => bead("round", i % 2 ? cream : cherry, x, 0, .55)).join("")}</g>${label("Bead jars")}`;
    const boxes = `<ellipse data-flat cx="0" cy="-2" rx="68" ry="9" fill="#5a2c1c" opacity=".18"/>${gift(-6, 0, 104, 58, "#f4e3c4", cherry)}${gift(6, -66, 82, 46, cherry, cream)}<g class="cy-top">${gift(-4, -120, 58, 36, "#e79a9a", cream)}<path d="M-4-164q-26-22-26-4q4 10 26 4q22 6 26-4q0-18-26 4z" fill="${cream}"/></g>${label("Blind box")}`;
    const journal = `<ellipse data-flat cx="0" cy="-2" rx="74" ry="10" fill="#5a2c1c" opacity=".18"/><path d="M-46-46l-10 46h11l8-46zM46-46l10 46h-11l-8-46z" fill="#8d5232"/><rect x="-68" y="-60" width="136" height="16" rx="7" fill="#b6744a"/><path d="M-26-60h52v22l-13-7l-13 7l-13-7l-13 7z" fill="${cherry}"/><rect x="-62" y="-72" width="46" height="12" rx="3" fill="${cherry}"/><rect x="-58" y="-83" width="42" height="11" rx="3" fill="${cream}"/><rect x="-61" y="-94" width="44" height="11" rx="3" fill="#d79a62"/><path d="M-12-63q17-11 30-2q13-9 30 2l-3-22q-13-9-27 0q-14-9-27 0z" fill="#fffaf0"/><g data-flat fill="#e0a8a0"><rect x="-6" y="-80" width="18" height="2.6" rx="1.3"/><rect x="-7" y="-73" width="14" height="2.6" rx="1.3"/><rect x="24" y="-80" width="18" height="2.6" rx="1.3"/><rect x="24" y="-73" width="14" height="2.6" rx="1.3"/></g><path d="M30-94l26-30l7 6l-27 29l-8 3z" fill="#efbd4f"/><path d="M-44-96h20l-3-20h-14z" fill="#c9555e"/><path data-flat d="M-34-114q-2-14-8-20M-34-114q3-12 9-16" stroke="#7f9d6c" stroke-width="2.4" fill="none"/>${daisy(-43, -136, .7, "#f2a7b0", "#fff0b0")}${daisy(-25, -132, .6, "#fffaf0", "#efbd4f")}${label("My journals")}`;
    const girl = { high: at.girl[2], wide: (at.girl[2] * 440) / 827 };
    const pup = { high: at.pup[2], wide: (at.pup[2] * 400) / 623 };
    const [rugX, rugY, rugWide] = at.rug;
    const still = ([x, y, size], art) => `<g transform="translate(${x} ${y}) scale(${size})">${art}</g>`;
    scene.innerHTML = `<defs><linearGradient id="cy-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfdcea"/><stop offset=".5" stop-color="#fbe4d4"/><stop offset=".8" stop-color="#fff1dc"/></linearGradient><radialGradient id="cy-sun"><stop offset="0" stop-color="#fffdf0"/><stop offset=".26" stop-color="#ffecae"/><stop offset=".55" stop-color="#ffe2a0" stop-opacity=".45"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient></defs>
      <rect data-flat x="-900" y="-200" width="2700" height="${floor + 200}" fill="#fdf1e4"/><g data-flat opacity=".6">${stripes}</g>
      <rect data-flat x="-900" y="${floor}" width="2700" height="420" fill="#d5ba93"/><g data-flat>${planks}</g>
      <rect data-flat x="-900" y="${floor - 10}" width="2700" height="16" fill="#c99a72"/><rect data-flat x="-900" y="${floor - 10}" width="2700" height="5" fill="#fff6e9"/>
      ${archway(at.window)}
      ${still(at.plant, plantArt())}
      ${spot("note", "Read how it started", at.note, [-70, -62, 140, 154], note)}
      ${spot("shelf", "Look at my works", at.shelf, [-124, -88, 248, 128], shelf)}
      ${spot("board", "See what I want to try", at.board, [-86, -70, 172, 170], board)}
      ${spot("kiln", "See the pieces from my wheel", at.kiln, [-124, -80, 248, 120], kiln)}
      ${spot("radio", radio ? "Turn the music off" : "Turn the music on", at.radio, [-38, -48, 76, 76], `${radioArt()}${label(radio ? "Music on" : "Music off", 22)}`)}
      <ellipse data-flat cx="${rugX}" cy="${rugY}" rx="${rugWide}" ry="26" fill="#c9555e"/><ellipse data-flat cx="${rugX}" cy="${rugY}" rx="${rugWide - 14}" ry="21" fill="#fdf3e3"/><ellipse data-flat cx="${rugX}" cy="${rugY}" rx="${rugWide - 30}" ry="15" fill="#f4c9c2"/>
      ${spot("journal", "Open my journals", at.cushions, [-74, -132, 148, 164], journal)}
      ${still(at.basket, basketArt())}
      <ellipse data-flat cx="${at.girl[0]}" cy="${at.girl[1] - 6}" rx="${girl.wide * .5}" ry="9" fill="#5a2c1c" opacity=".2"/>
      <g class="cy-girl" role="button" tabindex="0" aria-label="Say hi to Salsa"><image href="img/salsa-clay.webp" x="${at.girl[0] - girl.wide / 2}" y="${at.girl[1] - girl.high}" width="${girl.wide}" height="${girl.high}"/></g>
      <ellipse data-flat cx="${at.pup[0]}" cy="${at.pup[1] - 6}" rx="${pup.wide * .48}" ry="8" fill="#5a2c1c" opacity=".2"/>
      <g class="cy-pup" role="button" tabindex="0" aria-label="Say hi to Cora"><image href="img/cora-box.webp" x="${at.pup[0] - pup.wide / 2}" y="${at.pup[1] - pup.high}" width="${pup.wide}" height="${pup.high}"/></g>
      ${spot("wheel", "Play with the pottery wheel", at.wheel, [-72, -138, 144, 172], wheel)}
      ${spot("beads", "Make a bracelet", at.beads, [-98, -148, 196, 182], table)}
      ${spot("boxes", "Open a blind box", at.boxes, [-68, -186, 136, 220], boxes)}`;
    paint(scene);
  }

  function outline(form) {
    const base = 214;
    const right = form.wide.map((wide, index) => [150 + wide, base - (form.high * index) / 5]);
    const left = form.wide.map((wide, index) => [150 - wide, base - (form.high * index) / 5]).reverse();
    const curve = (points) => points.slice(1).map((point, index) => {
      const before = points[index - 1] || points[index];
      const from = points[index];
      const after = points[index + 2] || point;
      return `C${from[0] + (point[0] - before[0]) / 6} ${from[1] + (point[1] - before[1]) / 6} ${point[0] - (after[0] - from[0]) / 6} ${point[1] - (after[1] - from[1]) / 6} ${point[0]} ${point[1]}`;
    }).join("");
    return `M${right[0][0]} ${right[0][1]}${curve(right)}L${left[0][0]} ${left[0][1]}${curve(left)}Q150 ${base + 16} ${right[0][0]} ${right[0][1]}z`;
  }

  function sculpt(form) {
    dialogs.wheel.querySelector(".cy-pot-art").innerHTML = potMarkup(form, "cy-turn", form.tone, motif);
  }

  function settle(next, color) {
    const from = { ...drawn, wide: [...drawn.wide] };
    const began = performance.now();
    const time = still.matches ? 0 : 760;
    cancelAnimationFrame(morph);
    const tick = (now) => {
      const share = time ? Math.max(0, Math.min(1, (now - began) / time)) : 1;
      const eased = share < .5 ? 4 * share ** 3 : 1 - (-2 * share + 2) ** 3 / 2;
      const mix = (a, b) => a + (b - a) * eased;
      drawn = { name: next.name, high: mix(from.high, next.high), wide: from.wide.map((wide, index) => mix(wide, next.wide[index])), rim: mix(from.rim, next.rim), handle: mix(from.handle, next.handle), lid: mix(from.lid, next.lid), spout: mix(from.spout, next.spout), tone: blend(from.tone, color, eased) };
      sculpt(drawn);
      if (share < 1) morph = requestAnimationFrame(tick);
    };
    tick(began);
  }

  function throwPot(nextShape, nextTone) {
    shape = nextShape;
    tone = nextTone;
    settle(shape, tone);
    const glaze = glazes.find((item) => item[1] === tone);
    const pattern = motif === "plain" ? "" : ` with ${motif}`;
    dialogs.wheel.querySelector(".cy-made").textContent = shape === shapes.lump ? "A soft lump of clay. Pick a shape." : `A ${glaze ? glaze[0].toLowerCase() : "raw clay"} ${shape.name}${pattern}, fresh off the wheel.`;
    dialogs.wheel.querySelectorAll("[data-shape]").forEach((button) => button.setAttribute("aria-pressed", String(shapes[button.dataset.shape] === shape)));
    dialogs.wheel.querySelectorAll("[data-tone]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.tone === tone)));
    dialogs.wheel.querySelectorAll("[data-motif]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.motif === motif)));
    dialogs.wheel.querySelector(".cy-save").disabled = shape === shapes.lump;
  }

  function fire() {
    if (shape === shapes.lump) return;
    const key = Object.keys(shapes).find((name) => shapes[name] === shape);
    pots = [{ shape: key, tone, motif }, ...pots].slice(0, 9);
    keep("salsof-clay-pots", pots);
    build();
    dialogs.wheel.querySelector(".cy-made").textContent = "Saved. Look for it on the From my wheel shelf.";
    dialogs.wheel.querySelector(".cy-save").disabled = true;
    Sound.ding();
  }

  function racks() {
    const list = dialogs.kiln.querySelector(".cy-pots");
    list.innerHTML = pots.map((pot, index) => {
      const form = shapes[pot.shape] || shapes.mug;
      const glaze = glazes.find((item) => item[1] === pot.tone);
      return `<li><svg viewBox="0 30 300 205" aria-hidden="true">${potMarkup(form, `cy-rack-${index}`, pot.tone, pot.motif)}</svg><b>${glaze ? glaze[0] : "Raw"} ${form.name}</b><button type="button" data-drop="${index}">Remove</button></li>`;
    }).join("");
    dialogs.kiln.querySelector(".cy-empty").hidden = pots.length > 0;
  }

  function curvePoint(share) {
    return [30 + share * 300, 40 + Math.sin(share * Math.PI) * 58];
  }

  function thread(fresh = false) {
    const line = repeat(61, (n) => {
      const [x, y] = curvePoint(n / 60);
      return `<circle cx="${x}" cy="${y}" r="2.400" fill="#8a5340"/>`;
    });
    const hung = strand.map((index, at) => {
      const [, kind, fill] = beads[index];
      const [x, y] = curvePoint((at + 1) / 15);
      return `<g class="${fresh && at === strand.length - 1 ? "cy-drop" : ""}">${bead(kind, fill, x, y, 1.18)}</g>`;
    }).join("");
    dialogs.beads.querySelector(".cy-strand").innerHTML = line + hung;
    const name = dialogs.beads.querySelector("input").value.trim();
    dialogs.beads.querySelector(".cy-tie").disabled = strand.length < 4 || !name;
    dialogs.beads.querySelector(".cy-count").textContent = strand.length < 4 ? `${strand.length} beads. Add at least 4, then name your tag.` : `${strand.length} of 14 beads. Give it a name and tie the tag.`;
  }

  function wall() {
    const list = dialogs.beads.querySelector(".cy-tags");
    list.innerHTML = "";
    tags.forEach((tag) => {
      const picked = tag.beads.filter((index) => beads[index]);
      const ring = picked.map((index, at) => {
        const turn = (at / picked.length) * Math.PI * 2 - Math.PI / 2;
        const [, kind, fill] = beads[index];
        return bead(kind, fill, Math.cos(turn) * 34, Math.sin(turn) * 34, .7);
      }).join("");
      const card = document.createElement("li");
      card.innerHTML = `<svg viewBox="-48 -48 96 96" aria-hidden="true"><path fill-rule="evenodd" d="M0-35.500a35.500 35.500 0 1 1 0 71a35.500 35.500 0 1 1 0-71zm0 3a32.500 32.500 0 1 0 0 65a32.500 32.500 0 1 0 0-65z" fill="#8a5340"/>${ring}</svg><b></b>`;
      card.querySelector("b").textContent = tag.name;
      list.append(card);
    });
    dialogs.beads.querySelector(".cy-empty").hidden = tags.length > 0;
  }

  function showWork(index) {
    worked = (index + works.length) % works.length;
    const item = works[worked];
    dialogs.shelf.querySelector(".cy-leaf").innerHTML = `<p class="cy-from">My works<em>sample</em></p><svg viewBox="-60 -122 120 130" aria-hidden="true">${piece(item.art)}</svg><h4>${item.title}</h4><p class="cy-note">${item.note}</p><p class="cy-more">${item.story}</p><p class="cy-number">${worked + 1} of ${works.length}</p>`;
  }

  function shelfOfCharms(fresh) {
    const all = [...charms, ...(found.includes(secret[0]) ? [secret] : [])];
    dialogs.boxes.querySelector(".cy-found").innerHTML = all.map(([id, name]) => found.includes(id) ? `<li class="${id === fresh ? "fresh" : ""}">${charm(id)}<span>${name}</span></li>` : `<li class="unknown"><i>?</i><span>Still wrapped</span></li>`).join("");
    const normal = charms.filter(([id]) => found.includes(id)).length;
    dialogs.boxes.querySelector(".cy-score").textContent = `${normal} of ${charms.length} charms found${found.includes(secret[0]) ? ", plus the secret one" : ""}`;
  }

  function later(job, time) {
    timers.push(setTimeout(job, still.matches ? 0 : time));
  }

  function rest() {
    timers.forEach(clearTimeout);
    timers = [];
    opening = false;
    const stage = dialogs.boxes.querySelector(".cy-gift");
    stage.classList.remove("open", "shake", "rare");
    stage.querySelector(".cy-confetti").innerHTML = "";
    dialogs.boxes.querySelector(".cy-open").disabled = false;
  }

  function confetti() {
    const colors = ["#b8323f", "#efbd4f", "#e98f98", "#94bcd6", "#9fb57e", "#fffaf0"];
    dialogs.boxes.querySelector(".cy-confetti").innerHTML = repeat(54, (n) => {
      const turn = (n / 54) * Math.PI * 2 + Math.random() * .3;
      const reach = 60 + Math.random() * 120;
      return `<i style="--x:${Math.round(Math.cos(turn) * reach * 1.2)}px;--y:${Math.round(Math.sin(turn) * reach * .8 - 30)}px;--r:${Math.round(Math.random() * 720 - 360)}deg;--c:${colors[n % colors.length]};--w:${n % 3 === 0 ? 10 : 7}px;--h:${n % 3 === 1 ? 14 : 8}px;--o:${n % 4 === 0 ? "50%" : "2px"};animation-delay:${Math.random() * .12}s"></i>`;
    });
  }

  function unwrap() {
    if (opening) return;
    rest();
    opening = true;
    const stage = dialogs.boxes.querySelector(".cy-gift");
    const button = dialogs.boxes.querySelector(".cy-open");
    const prize = dialogs.boxes.querySelector(".cy-prize");
    const missing = charms.filter(([id]) => !found.includes(id));
    const hidden = !found.includes(secret[0]) && (!missing.length || Math.random() < .08);
    const pool = missing.length ? missing : charms;
    const [id, name] = hidden ? secret : pool[Math.floor(Math.random() * pool.length)];
    button.disabled = true;
    void stage.offsetWidth;
    stage.classList.add("shake");
    prize.textContent = "Something is moving in there...";
    Sound.pop();
    later(() => Sound.pop(), 450);
    later(() => {
      Sound.pop();
      prize.textContent = "Almost...";
    }, 900);
    later(() => {
      const fresh = !found.includes(id);
      stage.querySelector(".cy-inside").innerHTML = charm(id);
      stage.classList.remove("shake");
      stage.classList.add("open");
      stage.classList.toggle("rare", hidden);
      if (!still.matches) confetti();
      if (fresh) found = [...found, id];
      keep("salsof-clay-charms", found);
      shelfOfCharms(id);
      prize.textContent = hidden ? `SECRET! You got ${name}!` : fresh ? `Yay, new one! ${name}!` : `${name} again. Twins!`;
      Sound.bell();
      if (fresh) Sound.clap();
      button.disabled = false;
      opening = false;
    }, 1450);
  }

  function play() {
    clearInterval(player);
    Sound.hush(radio, 0);
    if (!radio) return;
    player = setInterval(() => {
      tunes[beat % tunes.length].forEach((key) => Sound.note(440 * 2 ** ((key - 69) / 12), key < 62 ? .05 : .075));
      beat += 1;
    }, 340);
  }

  function tune() {
    if (Sound.muted) return speak("The sound is off. Turn it on with the button up there.");
    radio = !radio;
    keep("salsof-clay-radio", [radio]);
    Sound.click();
    build();
    play();
    speak(radio ? "A little music box for slow afternoons." : "Quiet studio. Only the wheel now.");
    scene.querySelector('[data-open="radio"]').focus({ preventScroll: true });
  }

  function open(name) {
    if (name === "radio") return tune();
    const dialog = dialogs[name];
    if (name === "kiln") racks();
    if (name === "wheel") throwPot(shape, tone);
    if (name === "beads") {
      thread();
      wall();
    }
    if (name === "shelf") showWork(worked);
    if (name === "boxes") {
      rest();
      dialog.querySelector(".cy-prize").textContent = "Pick it up and see what is inside.";
      shelfOfCharms();
    }
    dialog.showModal();
    dialog.scrollTop = 0;
    Sound.zoomIn();
  }

  function act(event) {
    const target = event.target.closest("[data-open]");
    if (target) {
      if (target.dataset.open !== "journal") return open(target.dataset.open);
      Sound.click();
      return document.querySelector("#craft").scrollIntoView({ behavior: still.matches ? "auto" : "smooth", block: "start" });
    }
    if (event.target.closest(".cy-girl")) {
      Sound.pop();
      return speak(chatter[Math.floor(Math.random() * chatter.length)]);
    }
    if (event.target.closest(".cy-pup")) {
      const pup = scene.querySelector(".cy-pup");
      clearTimeout(wiggleTimer);
      pup.classList.remove("pop");
      void pup.getBoundingClientRect();
      pup.classList.add("pop");
      wiggleTimer = setTimeout(() => pup.classList.remove("pop"), 900);
      Sound.bark();
      return speak("Surprise! This box was too comfy.");
    }
  }

  function leave() {
    clearTimeout(sayTimer);
    clearTimeout(wiggleTimer);
    clearInterval(player);
    Sound.hush(false);
    rest();
    cancelAnimationFrame(morph);
    Object.values(dialogs).forEach((dialog) => dialog.open && dialog.close());
  }

  dialogs.wheel.querySelector(".cy-shapes").innerHTML = choices.map(([key, name]) => `<button type="button" data-shape="${key}" aria-pressed="false">${name}</button>`).join("");
  dialogs.wheel.querySelector(".cy-motifs").innerHTML = patterns.map(([key, name]) => `<button type="button" data-motif="${key}" aria-pressed="false">${name}</button>`).join("");
  dialogs.wheel.querySelector(".cy-glazes").innerHTML = glazes.map(([name, color]) => `<button type="button" data-tone="${color}" aria-pressed="false" style="--dot:${color}"><i></i>${name}</button>`).join("");
  dialogs.beads.querySelector(".cy-picks").innerHTML = beads.map(([name, kind, fill], index) => `<button type="button" data-bead="${index}" aria-label="Add a ${name.toLowerCase()} bead"><svg viewBox="-16 -16 32 32" aria-hidden="true">${bead(kind, fill, 0, 0, 1.15)}</svg><span>${name}</span></button>`).join("");
  build();

  dialogs.wheel.addEventListener("click", (event) => {
    const form = event.target.closest("[data-shape]");
    const color = event.target.closest("[data-tone]");
    const pattern = event.target.closest("[data-motif]");
    if (form) throwPot(shapes[form.dataset.shape], tone === raw ? glazes[0][1] : tone);
    if (color) throwPot(shape, color.dataset.tone);
    if (pattern) {
      motif = pattern.dataset.motif;
      throwPot(shape === shapes.lump ? shapes.mug : shape, tone === raw ? glazes[0][1] : tone);
    }
    if (form || color || pattern) Sound.pop();
    if (event.target.closest(".cy-save")) fire();
  });
  dialogs.beads.addEventListener("click", (event) => {
    const pick = event.target.closest("[data-bead]");
    if (pick) {
      if (strand.length >= 14) return;
      strand.push(Number(pick.dataset.bead));
      Sound.pop();
      return thread(true);
    }
    if (event.target.closest(".cy-undo")) {
      strand.pop();
      Sound.click();
      thread();
    }
    if (event.target.closest(".cy-clear")) {
      strand = [];
      Sound.click();
      thread();
    }
  });
  dialogs.beads.querySelector("input").addEventListener("input", () => thread());
  dialogs.beads.querySelector("form").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = dialogs.beads.querySelector("input");
    const name = input.value.trim().slice(0, 18);
    if (strand.length < 4 || !name) return;
    tags = [{ name, beads: [...strand] }, ...tags].slice(0, 6);
    keep("salsof-clay-bracelets", tags);
    strand = [];
    input.value = "";
    thread();
    wall();
    Sound.ding();
    dialogs.beads.querySelector(".cy-count").textContent = `Tagged. ${name}'s bracelet is on the tag wall.`;
  });
  dialogs.kiln.addEventListener("click", (event) => {
    const drop = event.target.closest("[data-drop]");
    if (!drop) return;
    pots = pots.filter((pot, index) => index !== Number(drop.dataset.drop));
    keep("salsof-clay-pots", pots);
    racks();
    build();
    Sound.click();
  });
  dialogs.shelf.querySelectorAll("[data-turn]").forEach((button) => button.addEventListener("click", () => {
    showWork(worked + Number(button.dataset.turn));
    Sound.click();
  }));
  dialogs.boxes.querySelector(".cy-open").addEventListener("click", unwrap);
  dialogs.note.querySelector(".cy-leaf").innerHTML = `<p class="cy-from">How it started<em>sample</em></p><svg viewBox="-60 -122 120 130" aria-hidden="true">${piece("vase")}</svg><h4>A small lump, a long afternoon</h4><p class="cy-more">I only wanted something quiet to do with my hands. The first cup leaned to one side, and I kept it because it was the first thing that looked like my afternoon.</p>`;
  dialogs.board.querySelector(".cy-wishes").innerHTML = wishes.map(([name, line]) => `<li><b>${name}</b><span>${line}</span></li>`).join("");
  Object.values(dialogs).forEach((dialog) => {
    dialog.querySelector(".cy-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => event.target === dialog && dialog.close());
  });
  scene.addEventListener("click", act);
  scene.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    act(event);
  });
  small.addEventListener("change", build);
  new MutationObserver(() => document.querySelector("#room").hidden && !box.hidden && leave()).observe(document.querySelector("#room"), { attributes: true, attributeFilter: ["hidden"] });

  return {
    open(room) {
      if (!box.hidden) leave();
      box.hidden = room !== "clay";
      if (box.hidden) return;
      say.textContent = idle;
      beat = 0;
      play();
    }
  };
})();
