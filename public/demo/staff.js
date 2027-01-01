const Staff = (() => {
  const box = document.getElementById("secret");
  const nook = document.getElementById("keynook");
  const room = document.getElementById("room");
  const narrow = matchMedia("(max-width: 700px)");
  const gold = "#d4ad5a";
  const white = "#fffdf8";
  const shade = "#e9e4ec";
  const leaf = "#93ab84";
  const deep = "#7d9773";

  const places = {
    cafe: "where it smells like coffee and receipts",
    lobby: "right where every guest says hello",
    study: "between my semesters and notes",
    mixtape: "where the songs keep spinning",
    trophy: "next to the things I'm proud of",
    reading: "inside a glass house full of pages",
    clay: "where my hands get a little messy",
    classroom: "where I love to teach",
    rooftop: "up high, close to the sky",
    yoga: "where you breathe in, and out",
    bites: "somewhere along the snack railway"
  };

  const names = {
    cafe: "the Café",
    lobby: "the Lobby",
    study: "The Study",
    mixtape: "the Mixtape room",
    trophy: "the Trophy Room",
    reading: "the Reading Nook",
    clay: "Clay and Beads",
    classroom: "the Little Classroom",
    rooftop: "the Rooftop",
    yoga: "the Yoga Deck",
    bites: "Bites and Miles"
  };

  const recall = (name) => {
    try {
      return localStorage.getItem(name);
    } catch {
      return null;
    }
  };

  const keep = (name, value) => {
    try {
      localStorage.setItem(name, value);
    } catch {}
  };

  const choices = Object.keys(places).filter((key) => key !== recall("salsof-key-place"));
  const visit = (name, value) => {
    try {
      if (value === undefined) return sessionStorage.getItem(name);
      sessionStorage.setItem(name, value);
    } catch {}
    return null;
  };

  const hiding = visit("salsof-key-now") || choices[Math.floor(Math.random() * choices.length)];
  if (!visit("salsof-key-now")) {
    visit("salsof-key-now", hiding);
    keep("salsof-key-place", hiding);
  }

  const sample = () => ({
    day: new Date().toDateString(),
    goals: [["Launch Salsof Space", 70], ["Read twelve books", 30], ["Save for a little trip", 45]],
    habits: [["Drink water", 5, false], ["Read ten pages", 2, false], ["Morning stretch", 0, false], ["Write a little", 7, false], ["Sleep on time", 1, false]],
    cake: [["Assignment report", "4 Jan"], ["Slide deck", "7 Jan"], ["Portfolio photos", "12 Jan"], ["Reply emails", "15 Jan"], ["Return a book", "20 Jan"]],
    journal: [["Sat, 26 Dec 2026, 08:05", "Sample page. Slow morning, warm drink, no rush at all."], ["Mon, 28 Dec 2026, 21:10", "Sample page. The garden was quiet today and I liked it."]],
    drafts: [["A cozy café by the corner", "Review", "Half written"], ["A letter to next year", "Writing", "Only the opening"]]
  });

  const load = () => {
    const fresh = sample();
    try {
      const saved = JSON.parse(recall("salsof-garden-demo"));
      if (!saved || !saved.goals) return fresh;
      if (saved.day !== fresh.day) {
        saved.day = fresh.day;
        saved.habits.forEach((habit) => (habit[2] = false));
      }
      return saved;
    } catch {
      return fresh;
    }
  };

  let data = load();
  let found = visit("salsof-key-found") === "yes";
  let inside = visit("salsof-staff-open") === "yes";
  let asking = false;
  let hint = 0;
  let opened = null;
  let page = 0;
  let timers = [];

  const save = () => keep("salsof-garden-demo", JSON.stringify(data));
  const later = (run, time) => timers.push(setTimeout(run, time));
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const press = (text, cls, run) => {
    const node = el("button", cls, text);
    node.type = "button";
    node.addEventListener("click", run);
    return node;
  };

  const flower = (x, y, r, petal = white, heart = gold) => {
    let out = "";
    for (let i = 0; i < 5; i++) {
      const angle = (i * 72 - 90) * Math.PI / 180;
      out += `<circle cx="${(x + Math.cos(angle) * r).toFixed(1)}" cy="${(y + Math.sin(angle) * r).toFixed(1)}" r="${(r * .72).toFixed(1)}" fill="${petal}"/>`;
    }
    return out + `<circle cx="${x}" cy="${y}" r="${(r * .55).toFixed(1)}" fill="${heart}"/>`;
  };

  const sprig = (x, y, turn) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="5.5" fill="${leaf}" transform="rotate(${turn} ${x} ${y})"/>`;

  const bush = (x, y, size) => {
    let out = `<g transform="translate(${x} ${y}) scale(${size})">`;
    [[-42, 6, 28], [42, 6, 28], [-16, -10, 34], [20, -12, 32], [0, 10, 36]].forEach(([cx, cy, r], i) => (out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${i % 2 ? deep : leaf}"/>`));
    [[-36, -4], [-6, -24], [28, -14], [8, 8], [46, 12], [-22, 18]].forEach(([cx, cy], i) => (out += flower(cx, cy, 6, i % 3 === 2 ? "#cfe0ef" : white)));
    return out + "</g>";
  };

  const tag = (x, y, text) => {
    const width = text.length * 7.4 + 34;
    return `<g class="st-tag"><rect x="${x - width / 2}" y="${y - 14}" width="${width}" height="28" rx="14" fill="${white}"/><circle cx="${x - width / 2 + 14}" cy="${y}" r="3.5" fill="${gold}"/><text x="${x + 6}" y="${y + 4.5}" text-anchor="middle">${text}</text></g>`;
  };

  const spot = (open, label, body, place = "") => `<g ${place}><g class="st-spot" data-open="${open}" tabindex="0" role="button" aria-label="${label}">${body}</g></g>`;

  const column = (x, top, bottom, fill) => `<rect x="${x - 8}" y="${top}" width="16" height="${bottom - top}" fill="${fill}"/><rect x="${x - 3}" y="${top + 10}" width="3" height="${bottom - top - 22}" rx="1.5" fill="${shade}"/><rect x="${x - 13}" y="${top}" width="26" height="9" rx="3" fill="${gold}"/><rect x="${x - 13}" y="${bottom - 10}" width="26" height="10" rx="3" fill="${gold}"/>`;

  const rose = (x, y, r, blush) => {
    const [soft, fold] = blush ? ["#f6dcde", "#e9bfc4"] : [white, "#ecdfc6"];
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${soft}"/><circle cx="${(x + r * .1).toFixed(1)}" cy="${(y - r * .08).toFixed(1)}" r="${(r * .66).toFixed(1)}" fill="${fold}"/><circle cx="${(x - r * .06).toFixed(1)}" cy="${(y + r * .02).toFixed(1)}" r="${(r * .42).toFixed(1)}" fill="${soft}"/><circle cx="${x}" cy="${y}" r="${(r * .18).toFixed(1)}" fill="${fold}"/>`;
  };

  const roses = (x, y, size) => {
    let out = `<g transform="translate(${x} ${y}) scale(${size})">`;
    [[-40, 10, 28], [38, 10, 28], [-14, -10, 34], [18, -12, 32], [0, 14, 36]].forEach(([cx, cy, r], i) => (out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${i % 2 ? deep : leaf}"/>`));
    [[-42, 2, 11], [-18, -26, 12], [16, -28, 10], [40, -4, 12], [-6, -2, 13], [22, 16, 10], [-30, 24, 9], [52, 22, 8]].forEach(([cx, cy, r], i) => (out += rose(cx, cy, r, i % 3 === 1)));
    return out + "</g>";
  };

  const lights = (x1, y1, x2, y2, sag) => {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2 + sag * 2;
    let out = `<path d="M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}Q${mx} ${my + 3} ${x1} ${y1}z" fill="#b79b63"/>`;
    const count = Math.max(4, Math.round(Math.abs(x2 - x1) / 36));
    for (let i = 1; i < count; i++) {
      const t = i / count;
      const x = ((1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2).toFixed(1);
      const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
      out += `<g class="st-bulb" style="animation-delay:-${(i % 5) * .45}s"><circle class="st-glow" cx="${x}" cy="${(y + 7).toFixed(1)}" r="11" fill="#ffe49a"/><rect x="${x - 1.5}" y="${y.toFixed(1)}" width="3" height="4" fill="${gold}"/><circle cx="${x}" cy="${(y + 7).toFixed(1)}" r="4" fill="#ffe08a"/></g>`;
    }
    return `<g class="st-lights">${out}</g>`;
  };

  const curl = (cx, cy, r, from, turn, thick) => {
    const outer = [];
    const inner = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const angle = from + turn * t * Math.PI * 2.5;
      const reach = r * (1 - t * .76);
      const half = thick * (1 - t * .55) / 2;
      outer.push(`${(cx + Math.cos(angle) * (reach + half)).toFixed(1)} ${(cy + Math.sin(angle) * (reach + half)).toFixed(1)}`);
      inner.unshift(`${(cx + Math.cos(angle) * (reach - half)).toFixed(1)} ${(cy + Math.sin(angle) * (reach - half)).toFixed(1)}`);
    }
    return `<path d="M${outer.join("L")}L${inner.join("L")}z" fill="${gold}"/>`;
  };

  const bird = (x, y, tone, way, place) => `<g transform="translate(${x} ${y}) scale(${way} 1)"><g class="st-touch" data-touch="bird" tabindex="0" role="button" aria-label="Little bird on the ${place}"><g class="st-bird"><rect x="-4" y="-5" width="2.500" height="6" fill="#b58b45"/><rect x="3" y="-5" width="2.500" height="6" fill="#b58b45"/><path d="M-11 -14l-13 -7 3 12z" fill="${tone}"/><ellipse cx="0" cy="-13" rx="13" ry="10" fill="${tone}"/><circle cx="9" cy="-20" r="8.500" fill="${tone}"/><ellipse cx="3" cy="-9" rx="8" ry="5.500" fill="${white}"/><ellipse class="st-wing" cx="-3" cy="-14" rx="8" ry="5" fill="#86a9cb"/><path d="M16 -22l9 3-9 4z" fill="${gold}"/><circle cx="11" cy="-22" r="1.800" fill="#4a3426"/></g><rect x="-26" y="-34" width="54" height="40" fill="transparent"/></g></g>`;

  const fountain = () => {
    let art = `<ellipse class="st-shade" cx="100" cy="236" rx="100" ry="14"/>`;
    art += `<path d="M8 186c2 34 42 48 92 48s90-14 92-48z" fill="${white}"/><ellipse cx="100" cy="186" rx="94" ry="20" fill="${gold}"/><ellipse cx="100" cy="183" rx="92" ry="19" fill="${white}"/><ellipse cx="100" cy="184" rx="80" ry="14" fill="#a9d4e6"/>`;
    [[52, 186], [76, 192], [132, 190], [150, 183]].forEach(([x, y], i) => (art += `<ellipse cx="${x}" cy="${y}" rx="6" ry="2.500" fill="${i % 2 ? "#ecd08a" : gold}"/>`));
    [[46, 212], [100, 220], [154, 212]].forEach(([x, y]) => (art += sprig(x - 13, y + 3, 24) + sprig(x + 13, y + 3, -24) + flower(x, y, 8, "#8fb0d4")));
    art += `<path d="M86 184c8-26 2-48 2-70h24c0 22-6 44 2 70z" fill="${shade}"/><path d="M48 112c4 20 28 28 52 28s48-8 52-28z" fill="${white}"/><ellipse cx="100" cy="113" rx="55" ry="11" fill="${gold}"/><ellipse cx="100" cy="111" rx="53" ry="10" fill="${white}"/><ellipse cx="100" cy="111" rx="44" ry="7" fill="#a9d4e6"/>`;
    art += `<rect x="94" y="66" width="12" height="46" rx="5" fill="${shade}"/><path d="M72 60c3 12 16 18 28 18s25-6 28-18z" fill="${white}"/><ellipse cx="100" cy="60" rx="29" ry="6" fill="${gold}"/><ellipse cx="100" cy="59" rx="26" ry="4.500" fill="#a9d4e6"/><rect x="97" y="40" width="6" height="18" fill="${gold}"/><circle cx="100" cy="38" r="8" fill="${gold}"/><circle cx="97" cy="35" r="2.500" fill="#f6e3b0"/>`;
    art += `<g fill="#b9e0f0" opacity=".65"><path class="st-stream" d="M74 61c-16 10-22 28-23 48h7c1-20 6-36 18-45z"/><path class="st-stream" d="M126 61c16 10 22 28 23 48h-7c-1-20-6-36-18-45z"/><path class="st-stream" d="M50 114c-18 14-25 40-25 66h9c1-26 7-48 20-62z"/><path class="st-stream" d="M150 114c18 14 25 40 25 66h-9c-1-26-7-48-20-62z"/></g>`;
    for (let i = 0; i < 10; i++) {
      const [x, y, way] = [[74, 62, -1], [126, 62, 1], [50, 114, -1], [150, 114, 1], [100, 34, -1], [100, 34, 1]][i % 6];
      art += `<ellipse class="st-jet ${way < 0 ? "west" : "east"}" style="animation-delay:-${(i * .23).toFixed(2)}s" cx="${x}" cy="${y}" rx="2.400" ry="3.800" fill="#8fc3df"/>`;
    }
    return art + `<rect x="6" y="28" width="188" height="208" fill="transparent"/>`;
  };

  const swing = () => {
    let art = `<ellipse class="st-shade" cx="115" cy="262" rx="112" ry="13"/>`;
    art += `<path d="M26 34h11l-9 228H12z" fill="${white}"/><path d="M193 34h11l14 228h-16z" fill="${white}"/><rect x="6" y="20" width="218" height="15" rx="7.500" fill="${white}"/><rect x="10" y="31" width="210" height="4" rx="2" fill="${gold}"/><circle cx="8" cy="27" r="9" fill="${gold}"/><circle cx="222" cy="27" r="9" fill="${gold}"/>`;
    for (let x = 30; x <= 200; x += 24) art += sprig(x + 10, 32, x) + rose(x, 22 + (x % 48 ? 6 : 0), x % 48 ? 7 : 10, x % 72 === 30);
    let seat = `<rect x="-47" y="4" width="3.500" height="150" fill="${gold}"/><rect x="43.500" y="4" width="3.500" height="150" fill="${gold}"/>`;
    seat += `<rect x="-52" y="106" width="104" height="48" rx="20" fill="${white}"/><path d="M0 146c-24-14-21-30-9-30 5 0 9 4 9 8 0-4 4-8 9-8 12 0 15 16-9 30z" fill="#f2c3c8"/><ellipse cx="0" cy="154" rx="52" ry="11" fill="#f6dcde"/><rect x="-64" y="154" width="128" height="15" rx="7.500" fill="${white}"/><rect x="-58" y="166" width="116" height="4" rx="2" fill="${gold}"/>`;
    [[-45, 36], [-46, 72], [45, 52], [46, 90]].forEach(([x, y], i) => (seat += sprig(x + (i % 2 ? 9 : -9), y + 6, i * 50) + rose(x, y, 8, i % 2 === 0)));
    seat += rose(-56, 152, 10, false) + rose(56, 152, 10, true);
    art += `<g transform="translate(115 30)"><g class="st-swinger">${seat}</g></g>`;
    return art + `<rect x="0" y="12" width="230" height="250" fill="transparent"/>`;
  };

  const chair = (x, way) => `<g transform="translate(${x} 0) scale(${way} 1)"><rect x="-22" y="64" width="44" height="66" rx="22" fill="${white}"/><path d="M0 108c-16-10-14-22-6-22 3 0 6 3 6 6 0-3 3-6 6-6 8 0 10 12-6 22z" fill="${gold}"/><rect x="-26" y="134" width="52" height="11" rx="5" fill="${white}"/><rect x="-20" y="145" width="6" height="56" rx="3" fill="${white}"/><rect x="14" y="145" width="6" height="56" rx="3" fill="${white}"/></g>`;

  const tea = () => {
    let art = `<ellipse class="st-shade" cx="115" cy="206" rx="108" ry="13"/>` + chair(32, 1) + chair(198, -1);
    art += `<rect x="109" y="130" width="12" height="68" fill="${shade}"/><ellipse cx="115" cy="200" rx="36" ry="8" fill="${white}"/><path d="M42 122h146l8 40c-10 8-20-8-32 0s-20-8-33 0-21-8-32 0-22-8-32 0-22-8-33 0z" fill="${white}"/><ellipse cx="115" cy="122" rx="74" ry="17" fill="${gold}"/><ellipse cx="115" cy="119" rx="73" ry="16" fill="${white}"/>`;
    [[66, 148], [115, 152], [164, 148]].forEach(([x, y]) => (art += flower(x, y, 5, "#8fb0d4")));
    art += `<g class="st-pot-tea"><path fill-rule="evenodd" d="M58 78c-20-2-20 30 4 30v-8c-12 0-13-15-3-14z" fill="${gold}"/><ellipse cx="80" cy="96" rx="25" ry="22" fill="${white}"/><path d="M100 94c12-2 12-16 22-20l4 5c-10 6-8 24-25 27z" fill="${white}"/><rect x="66" y="113" width="28" height="6" rx="3" fill="${gold}"/><ellipse cx="80" cy="76" rx="14" ry="5" fill="${gold}"/><circle cx="80" cy="69" r="5" fill="${gold}"/>${flower(80, 98, 6, "#8fb0d4")}</g>`;
    art += `<rect x="150" y="46" width="3" height="70" fill="${gold}"/><circle cx="151.500" cy="44" r="5" fill="${gold}"/>`;
    [[60, 18], [86, 25], [112, 31]].forEach(([y, wide], row) => {
      art += `<ellipse cx="151.500" cy="${y + 6}" rx="${wide}" ry="5" fill="${gold}"/><ellipse cx="151.500" cy="${y + 4}" rx="${wide - 1}" ry="4" fill="${white}"/>`;
      for (let i = -1; i <= row - 1 + (row ? 0 : 1); i++) {
        const x = 151.5 + i * 13 + (row === 1 ? 6.5 : 0);
        const tone = ["#f2b9c0", "#cfe0ef", "#f3dfa6"][(i + row + 3) % 3];
        art += `<ellipse cx="${x}" cy="${y - 4}" rx="6" ry="4" fill="${tone}"/><rect x="${x - 6}" y="${y - 3}" width="12" height="2.500" fill="${white}"/><ellipse cx="${x}" cy="${y + 1}" rx="6" ry="3" fill="${tone}"/>`;
      }
    });
    art += `<ellipse cx="116" cy="128" rx="17" ry="4.500" fill="${gold}"/><path d="M105 112h22c0 19-22 19-22 0z" fill="${white}"/><ellipse cx="116" cy="112" rx="11" ry="3" fill="#d9a06a"/><rect x="105" y="115" width="22" height="2.500" fill="${gold}"/>`;
    [[112, 100], [120, 94], [115, 86]].forEach(([x, y], i) => (art += `<ellipse class="st-steam" style="animation-delay:-${i * .9}s" cx="${x}" cy="${y}" rx="3.500" ry="5" fill="${white}"/>`));
    return art + `<rect x="6" y="40" width="218" height="164" fill="transparent"/>`;
  };

  const pad = (x, y, size) => `<path d="M${x} ${y}l${size * .9} ${-size * .2}A${size} ${size * .42} 0 1 0 ${x + size * .55} ${y + size * .36}z" fill="${leaf}"/><ellipse cx="${x - size * .3}" cy="${y - size * .08}" rx="${size * .34}" ry="${size * .12}" fill="#a9c09a"/>`;

  const lotus = (x, y, blush) => {
    const tone = blush ? "#f6cfd4" : white;
    let out = "";
    [-64, 64, -34, 34, 0].forEach((turn, i) => (out += `<path d="M${x} ${y}c-11-6-10-19 0-29 10 10 11 23 0 29z" fill="${i < 2 ? (blush ? "#edb9c0" : "#efe6d6") : tone}" transform="rotate(${turn} ${x} ${y})"/>`));
    return `<g class="st-lotus">${out}<ellipse cx="${x}" cy="${y - 3}" rx="7" ry="4" fill="${gold}"/></g>`;
  };

  const pond = () => {
    let art = `<ellipse class="st-shade" cx="260" cy="130" rx="262" ry="84"/><ellipse cx="260" cy="122" rx="250" ry="76" fill="${white}"/><ellipse cx="260" cy="124" rx="234" ry="66" fill="#9fcddd"/><ellipse cx="260" cy="132" rx="200" ry="48" fill="#b7dbe8"/>`;
    for (let i = 0; i < 26; i++) {
      const angle = i / 26 * Math.PI * 2;
      art += `<ellipse cx="${(260 + Math.cos(angle) * 243).toFixed(1)}" cy="${(122 + Math.sin(angle) * 71).toFixed(1)}" rx="13" ry="8" fill="${i % 2 ? shade : white}"/>`;
    }
    [[130, 138], [262, 160], [396, 130]].forEach(([x, y], i) => (art += `<path class="st-ripple" style="animation-delay:-${i * 1.3}s" fill-rule="evenodd" d="M${x - 34} ${y}a34 11 0 1 0 68 0a34 11 0 1 0-68 0zM${x - 30} ${y}a30 9 0 1 1 60 0a30 9 0 1 1-60 0z" fill="#e8f6fa"/>`));
    const curve = (t, rise) => [(1 - t) * (1 - t) * 118 + 2 * (1 - t) * t * 260 + t * t * 402, (1 - t) * (1 - t) * rise + 2 * (1 - t) * t * (rise - 108) + t * t * rise];
    art += `<path d="M118 108Q260 0 402 108v16Q260 24 118 124z" fill="${white}"/><path d="M118 121Q260 21 402 121v4Q260 27 118 125z" fill="${gold}"/>`;
    for (let i = 1; i < 12; i++) {
      const [x, y] = curve(i / 12, 110);
      art += `<rect x="${(x - 3).toFixed(1)}" y="${(y - 34).toFixed(1)}" width="6" height="36" rx="3" fill="${white}"/>`;
    }
    art += `<path d="M112 74Q260-34 408 74v8Q260-22 112 82z" fill="${gold}"/>`;
    [112, 408].forEach((x) => (art += `<rect x="${x - 6}" y="70" width="12" height="56" rx="4" fill="${white}"/><circle cx="${x}" cy="66" r="9" fill="${gold}"/>`));
    art += pad(96, 150, 34) + pad(190, 166, 26) + pad(334, 162, 30) + pad(430, 138, 36) + pad(58, 122, 22);
    art += lotus(100, 148, false) + lotus(336, 160, true) + lotus(436, 134, false) + lotus(232, 148, true);
    return art + `<rect x="10" y="40" width="500" height="160" fill="transparent"/>`;
  };

  const touch = (name, label, body, place) => `<g ${place}><g class="st-touch" data-touch="${name}" tabindex="0" role="button" aria-label="${label}">${body}</g></g>`;

  const gazebo = () => {
    let art = `<ellipse cx="170" cy="394" rx="178" ry="28" fill="#d9d3de"/><ellipse cx="170" cy="378" rx="166" ry="27" fill="${white}"/>`;
    art += column(92, 134, 356, shade) + column(248, 134, 356, shade);
    art += `<rect x="92" y="286" width="156" height="7" rx="3.5" fill="${white}"/>`;
    for (let x = 108; x < 240; x += 18) art += `<rect x="${x}" y="292" width="7" height="58" rx="3.5" fill="${white}"/>`;
    art += `<rect x="168.5" y="134" width="3" height="46" fill="${gold}"/><path d="M156 180h28l-5 26h-18z" fill="#fdeebc"/><rect x="153" y="176" width="34" height="7" rx="3.5" fill="${gold}"/><rect x="159" y="205" width="22" height="6" rx="3" fill="${gold}"/>`;
    art += column(38, 134, 374, white) + column(302, 134, 374, white);
    art += `<path d="M28 122C40 52 106 30 170 28s130 24 142 94z" fill="${white}"/><path d="M170 28c64-2 130 24 142 94h-58C250 70 214 36 170 28z" fill="${shade}"/><path d="M170 30c-30 14-52 46-56 92h5c6-46 24-76 51-92zm0 0c30 14 52 46 56 92h-5c-6-46-24-76-51-92z" fill="${gold}"/><rect x="167" y="8" width="6" height="24" fill="${gold}"/><circle cx="170" cy="9" r="9" fill="${gold}"/><circle cx="170" cy="26" r="6" fill="#ecd08a"/>`;
    for (let x = 34; x <= 306; x += 22.66) art += `<circle cx="${x.toFixed(1)}" cy="137" r="11" fill="${white}"/>`;
    art += `<rect x="20" y="118" width="300" height="18" rx="9" fill="${white}"/><rect x="24" y="132" width="292" height="4" rx="2" fill="${gold}"/>`;
    [[30, 150, -40], [46, 172, 30], [30, 204, -30], [46, 240, 40], [30, 276, -40], [310, 150, 40], [294, 176, -30], [310, 214, 30], [294, 250, -40], [310, 290, 30]].forEach(([x, y, turn], i) => {
      art += sprig(x, y, turn) + flower(x + (i % 2 ? 7 : -7), y + 12, 5, i % 3 === 1 ? "#cfe0ef" : white);
    });
    [[66, 120], [92, 112], [120, 117], [222, 117], [250, 112], [276, 120]].forEach(([x, y], i) => (art += sprig(x, y + 3, i * 40) + flower(x + 8, y, 6, i % 3 === 0 ? "#cfe0ef" : white)));
    art += `<path d="M158 318h24l14 56c-16 8-36 8-52 0z" fill="${shade}"/><ellipse cx="170" cy="318" rx="92" ry="20" fill="${gold}"/><ellipse cx="170" cy="313" rx="92" ry="19" fill="${white}"/>`;
    const book = `<path d="M104 288l26-10 24 8 26-7 2 24-27 9-24-8-25 9z" fill="#c29a48"/><path d="M107 285l23-9 23 8v22l-23-8-23 9z" fill="#fff6df"/><path d="M155 284l24-7 1 21-25 8z" fill="#f6ead0"/><path d="M152 284h5v32l-2.500-4-2.500 4z" fill="#8fa9c4"/><rect x="112" y="288" width="15" height="3" rx="1.500" fill="#d9c9a4" transform="rotate(-18 112 288)"/><rect x="113" y="295" width="15" height="3" rx="1.500" fill="#d9c9a4" transform="rotate(-18 113 295)"/><rect x="162" y="287" width="13" height="3" rx="1.500" fill="#d9c9a4" transform="rotate(-15 162 287)"/><rect x="96" y="250" width="92" height="70" fill="transparent"/>`;
    const letter = `<rect x="193" y="282" width="56" height="34" rx="4" fill="#f8ecd2" transform="rotate(7 221 299)"/><path d="M194 282l29 19 26-13-1-3-52-6z" fill="#ead7ac"/><circle cx="222" cy="299" r="7" fill="${gold}"/><circle cx="222" cy="299" r="3" fill="#ecd08a"/><rect x="190" y="250" width="66" height="70" fill="transparent"/>`;
    art += spot("journal", "Open the journal", book + tag(132, 250, "Journal"));
    art += spot("drafts", "Open the drafts", letter + tag(228, 250, "Drafts"));
    return art;
  };

  const arch = () => {
    let art = `<path d="M10 300V100a90 90 0 0 1 180 0v200h-18V100a72 72 0 0 0-144 0v200z" fill="${white}"/><rect x="4" y="290" width="30" height="14" rx="5" fill="${gold}"/><rect x="166" y="290" width="30" height="14" rx="5" fill="${gold}"/>`;
    for (let i = 0; i <= 12; i++) {
      const angle = (180 + i * 15) * Math.PI / 180;
      const x = 100 + Math.cos(angle) * 82;
      const y = 100 + Math.sin(angle) * 82;
      art += sprig(Math.round(x - 6), Math.round(y - 6), i * 31) + flower(Math.round(x), Math.round(y), i % 2 ? 6 : 8, i % 3 === 1 ? "#cfe0ef" : white);
    }
    [[20, 138, 8], [18, 176, 6], [21, 232, 7], [180, 130, 6], [182, 190, 8], [179, 250, 6]].forEach(([x, y, r]) => (art += sprig(x + 6, y + 10, x) + flower(x, y, r)));
    [["campus-1", 42, 84, -5, 30], ["comp-1", 104, 108, 5, 30], ["org-1", 70, 188, -3, 100]].forEach(([name, x, y, turn, from]) => {
      art += `<rect x="${x + 25}" y="${from}" width="2" height="${y - from + 4}" fill="${gold}"/><g transform="rotate(${turn} ${x + 26} ${y + 30})"><rect x="${x}" y="${y}" width="54" height="64" rx="5" fill="${gold}"/><rect x="${x + 3}" y="${y + 3}" width="48" height="58" rx="3" fill="${white}"/><image href="img/mem-${name}.webp" x="${x + 6}" y="${y + 6}" width="42" height="42" preserveAspectRatio="xMidYMid slice"/></g>`;
    });
    return art + `<rect x="0" y="0" width="200" height="300" fill="transparent"/>`;
  };

  const gate = () => {
    let art = bush(30, 112, .9) + bush(172, 116, .9);
    for (let x = 48; x <= 142; x += 19) art += `<path d="M${x} 190v-${x === 86 || x === 105 ? 104 : x === 67 || x === 124 ? 94 : 82}a6 6 0 0 1 12 0v${x === 86 || x === 105 ? 104 : x === 67 || x === 124 ? 94 : 82}z" fill="${white}"/>`;
    art += `<rect x="42" y="120" width="116" height="8" rx="4" fill="${gold}"/><rect x="42" y="166" width="116" height="8" rx="4" fill="${gold}"/>`;
    [28, 158].forEach((x) => (art += `<rect x="${x}" y="72" width="16" height="122" rx="4" fill="${white}"/><rect x="${x - 3}" y="68" width="22" height="9" rx="4" fill="${gold}"/><circle cx="${x + 8}" cy="60" r="9" fill="${gold}"/>`));
    art += `<circle cx="100" cy="144" r="17" fill="${gold}"/><circle cx="96" cy="142" r="6" fill="${white}"/><circle cx="96" cy="142" r="2.500" fill="${gold}"/><rect x="100" y="140.500" width="13" height="3" fill="${white}"/><rect x="108" y="143" width="3" height="5" fill="${white}"/>`;
    return art + `<rect x="0" y="40" width="200" height="160" fill="transparent"/>`;
  };

  const well = () => {
    let art = `<ellipse cx="100" cy="204" rx="92" ry="16" fill="#b9c9a8"/><rect x="34" y="48" width="10" height="100" fill="${white}"/><rect x="156" y="48" width="10" height="100" fill="${white}"/><path d="M14 56L100 6l86 50-6 9-80-44-80 44z" fill="${gold}"/><path d="M24 58l76-42 76 42z" fill="${white}"/><circle cx="100" cy="8" r="7" fill="${gold}"/><rect x="38" y="74" width="124" height="8" rx="4" fill="${gold}"/><rect x="99" y="82" width="2.500" height="26" fill="#b79b63"/><path d="M88 108h24l-4 22H92z" fill="${shade}"/><rect x="86" y="105" width="28" height="6" rx="3" fill="${gold}"/>`;
    art += `<path d="M26 148c0-12 33-20 74-20s74 8 74 20l-8 52c-4 10-30 17-66 17s-62-7-66-17z" fill="${white}"/>`;
    art += `<ellipse cx="100" cy="148" rx="74" ry="20" fill="${gold}"/><ellipse cx="100" cy="146" rx="70" ry="18" fill="${white}"/><ellipse cx="100" cy="147" rx="60" ry="13" fill="#a9b6c6"/><clipPath id="st-mouth"><ellipse cx="100" cy="147" rx="60" ry="13"/></clipPath><g clip-path="url(#st-mouth)"><g class="st-water"><ellipse cx="100" cy="147" rx="60" ry="13" fill="#b9dcea"/><ellipse cx="80" cy="144" rx="16" ry="3" fill="#e4f4f8"/><ellipse cx="118" cy="151" rx="6" ry="2.500" fill="${gold}"/><ellipse cx="96" cy="153" rx="6" ry="2.500" fill="#ecd08a"/></g></g>`;
    [[52, 180], [100, 190], [148, 180]].forEach(([x, y]) => (art += sprig(x - 12, y + 3, 24) + sprig(x + 12, y + 3, -24) + flower(x, y, 8, "#a9c4de")));
    art += `<rect x="40" y="204" width="120" height="4" rx="2" fill="${gold}"/>`;
    return art + `<circle class="st-coin" cx="100" cy="60" r="10" fill="#ecc766"/>`;
  };

  const bloom = (i, streak) => {
    const x = 44 + i * 38;
    const y = [34, 18, 40, 14, 30][i];
    const tone = ["#cfe0ef", white, "#f6dcde", white, "#cfe0ef"][i];
    let art = `<rect x="${x - 2}" y="${y}" width="4" height="${88 - y}" rx="2" fill="${deep}"/>${sprig(x - 9, y + 30, 32)}${sprig(x + 9, y + 40, -32)}`;
    if (!streak) return art + `<ellipse cx="${x}" cy="${y}" rx="7" ry="10" fill="${tone}"/><path d="M${x - 7} ${y}c2 14 12 14 14 0l-7 5z" fill="${deep}"/>`;
    if (streak < 4) return art + flower(x, y, 7 + streak * .6, tone);
    art += flower(x, y, 11.500, tone);
    if (streak >= 7) art += [[-15, -13], [16, -9], [3, -21]].map(([dx, dy]) => `<circle class="st-glint" cx="${x + dx}" cy="${y + dy}" r="3" fill="#ecc766"/>`).join("");
    return art;
  };

  const bed = () => {
    let art = `<ellipse cx="120" cy="144" rx="118" ry="13" fill="#b9c9a8"/>`;
    data.habits.slice(0, 5).forEach((habit, i) => (art += `<g class="st-bloom" data-bloom="${i}">${bloom(i, habit[1])}</g>`));
    art += `<path d="M14 86h212l-18 56H32z" fill="${white}"/><rect x="8" y="80" width="224" height="13" rx="6.500" fill="${gold}"/><rect x="28" y="128" width="184" height="4" rx="2" fill="${gold}"/>`;
    [62, 120, 178].forEach((x) => (art += flower(x, 111, 6.500, "#a9c4de")));
    return art + `<rect x="8" y="0" width="224" height="144" fill="transparent"/>`;
  };

  const slices = () => {
    const count = data.cake.length;
    const cx = 130;
    const cy = 58;
    const point = (angle, drop = 0) => `${(cx + Math.cos(angle) * 58).toFixed(1)} ${(cy + Math.sin(angle) * 24 + drop).toFixed(1)}`;
    const list = data.cake.map((item, i) => [-Math.PI / 2 + i * Math.PI / 4, -Math.PI / 2 + (i + 1) * Math.PI / 4]);
    list.sort((a, b) => Math.sin((a[0] + a[1]) / 2) - Math.sin((b[0] + b[1]) / 2));
    let art = "";
    list.forEach(([from, to]) => {
      const mid = (from + to) / 2;
      art += `<path d="M${cx} ${cy}L${point(from)}L${point(from, 30)}L${cx} ${cy + 30}z" fill="#ecd3a2"/><path d="M${cx} ${cy}L${point(to)}L${point(to, 30)}L${cx} ${cy + 30}z" fill="#f3dfb4"/>`;
      art += `<path d="M${point(from)}A58 24 0 0 1 ${point(to)}L${point(to, 30)}A58 24 0 0 0 ${point(from, 30)}z" fill="#fbeccb"/><path d="M${point(from, 13)}A58 24 0 0 1 ${point(to, 13)}L${point(to, 19)}A58 24 0 0 0 ${point(from, 19)}z" fill="#f3b9bd"/>`;
      art += `<path d="M${cx} ${cy}L${point(from)}A58 24 0 0 1 ${point(to)}z" fill="${white}"/>`;
      art += `<circle cx="${(cx + Math.cos(mid) * 39).toFixed(1)}" cy="${(cy + Math.sin(mid) * 16 - 4).toFixed(1)}" r="6" fill="#e8838f"/><circle cx="${(cx + Math.cos(mid) * 39 - 2).toFixed(1)}" cy="${(cy + Math.sin(mid) * 16 - 6).toFixed(1)}" r="1.800" fill="#fbd3d7"/>`;
    });
    if (count < 8) art += [[116, 92], [142, 89], [131, 98]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#e0c48a"/>`).join("");
    return art;
  };

  const picnic = () => {
    let art = `<path d="M34 46h192l32 112H2z" fill="#f7efdc"/>`;
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 8; col++) {
        if ((row + col) % 2) continue;
        const y = 46 + row * 28;
        const left = (at) => 34 - (at - 46) * 32 / 112;
        const span = (at) => 260 - 2 * left(at);
        art += `<path d="M${left(y) + span(y) * col / 8} ${y}h${span(y) / 8}L${left(y + 28) + span(y + 28) * (col + 1) / 8} ${y + 28}h-${span(y + 28) / 8}z" fill="#eadbb4"/>`;
      }
    }
    art += `<ellipse cx="130" cy="126" rx="46" ry="11" fill="#d9d3de"/><path d="M122 92h16l8 32h-32z" fill="${shade}"/><ellipse cx="130" cy="92" rx="72" ry="28" fill="${gold}"/><ellipse cx="130" cy="88" rx="71" ry="27" fill="${white}"/><g class="st-slices">${slices()}</g>`;
    [[36, 128], [226, 132]].forEach(([x, y]) => (art += `<ellipse cx="${x}" cy="${y + 15}" rx="25" ry="7" fill="${white}"/><circle cx="${x + 17}" cy="${y + 3}" r="8" fill="${white}"/><circle cx="${x + 17}" cy="${y + 3}" r="3.500" fill="#f7efdc"/><path d="M${x - 17} ${y - 6}h34c0 26-34 26-34 0z" fill="${white}"/><ellipse cx="${x}" cy="${y - 6}" rx="17" ry="5" fill="${gold}"/><ellipse cx="${x}" cy="${y - 6}" rx="13" ry="3.500" fill="#d9a06a"/>`));
    return art + `<rect x="0" y="34" width="260" height="126" fill="transparent"/>`;
  };

  const pup = (x, y) => `<ellipse cx="${x + 52}" cy="${y + 124}" rx="46" ry="9" fill="#b9c9a8"/><g class="st-pup"><image class="st-tail" href="img/cora-staff-crown-tail.webp" x="${x}" y="${y}" width="105" height="130"/><image href="img/cora-staff-crown-body.webp" x="${x}" y="${y}" width="105" height="130"/></g>`;

  const garden = () => {
    const small = narrow.matches;
    const [width, height] = small ? [390, 2040] : [880, 1350];
    const horizon = small ? 330 : 350;
    let art = `<rect class="st-ground" width="${width}" height="${height}"/><rect class="st-sky" width="${width}" height="${horizon}"/>`;
    let night = "";
    for (let i = 0; i < (small ? 26 : 48); i++) night += `<circle class="st-star" style="animation-delay:-${(i % 7) * .4}s" cx="${(i * 149 + 31) % width}" cy="${(i * 67 + 11) % (horizon - 90)}" r="${i % 4 ? 1.6 : 2.6}" fill="#fff2bd"/>`;
    const moon = small ? [352, 52, 22] : [806, 62, 30];
    night += `<circle class="st-glow" cx="${moon[0]}" cy="${moon[1]}" r="${moon[2] * 1.7}" fill="#ffe49a"/><circle cx="${moon[0]}" cy="${moon[1]}" r="${moon[2]}" fill="#fff0bd"/><circle cx="${moon[0] - moon[2] * .3}" cy="${moon[1] - moon[2] * .2}" r="${moon[2] * .18}" fill="#f2dc97"/><circle cx="${moon[0] + moon[2] * .25}" cy="${moon[1] + moon[2] * .3}" r="${moon[2] * .12}" fill="#f2dc97"/>`;
    art += `<g class="st-night">${night}</g>`;
    const cloud = (x, y, size, delay) => `<g transform="translate(${x} ${y}) scale(${size})"><g class="st-cloud" style="animation-delay:-${delay}s"><ellipse cx="0" cy="8" rx="54" ry="15"/><circle cx="-18" cy="1" r="17"/><circle cx="12" cy="-6" r="24"/></g></g>`;
    art += small ? cloud(48, 70, .7, 0) + cloud(300, 150, .55, 7) + cloud(40, 232, .45, 12) : cloud(108, 70, 1, 0) + cloud(690, 112, 1.1, 6) + cloud(668, 190, .6, 11) + cloud(196, 196, .5, 3);
    for (let x = -20; x < width + 40; x += 74) art += `<circle class="st-hill" cx="${x}" cy="${horizon - 6}" r="52"/>`;
    for (let x = 14; x < width; x += 37) art += rose(x, horizon - 22 + (x % 3) * 9, 6, x % 2 === 0);
    for (let x = 18; x < width; x += 74) art += `<circle class="st-ground" cx="${x}" cy="${horizon + 12}" r="42"/>`;
    art += `<rect class="st-ground" y="${horizon + 12}" width="${width}" height="${height - horizon - 12}"/>`;
    for (let i = 0; i < (small ? 70 : 90); i++) {
      const x = (i * 137 + 29) % width;
      const y = horizon + 40 + (i * 211) % (height - horizon - 60);
      art += i % 3 ? `<ellipse class="st-tuft" cx="${x}" cy="${y}" rx="7" ry="3"/>` : flower(x, y, 3.500);
    }
    const stones = small
      ? [[195, 446, 48], [198, 728, 36], [196, 1008, 44], [205, 1390, 34], [200, 1612, 40], [196, 1836, 38]]
      : [[440, 472, 62], [430, 784, 46], [440, 838, 54], [440, 1104, 50], [440, 1322, 40]];
    stones.forEach(([x, y, r]) => (art += `<ellipse class="st-stone" cx="${x}" cy="${y}" rx="${r}" ry="${r / 3.400}"/>`));
    if (small) {
      art += roses(2, 724, .7) + roses(388, 736, .7) + roses(2, 1368, .6) + roses(390, 1384, .6) + roses(0, 2004, .7) + roses(390, 2006, .7);
      art += spot("memories", "Open the memory arch", arch() + tag(100, 318, "Memories"), `transform="translate(8 432) scale(.9)"`);
      art += spot("admin", "Admin panel gate", gate() + tag(100, 214, "Admin panel"), `transform="translate(198 510) scale(.92)"`);
      art += `<g transform="translate(25 10)">${gazebo()}</g>`;
      art += touch("fountain", "Splash the fountain", fountain(), `transform="translate(95 752)"`);
      art += touch("pup", "Say hi to Cora", pup(143, 1080), "");
      art += spot("habits", "Open the habit garden", bed() + tag(120, 172, "Habit garden"), `transform="translate(142 1234)"`);
      art += spot("goals", "Open the wishing well", well() + tag(100, 238, "Goals well"), `transform="translate(2 1420) scale(.86)"`);
      art += spot("cake", "Open the deadline cake", picnic() + tag(130, 184, "Deadline cake"), `transform="translate(170 1466) scale(.83)"`);
      art += touch("swing", "Push the swing", swing(), `transform="translate(6 1650) scale(.74)"`);
      art += touch("tea", "Pour some tea", tea(), `transform="translate(186 1672) scale(.86)"`);
      art += touch("pond", "Make a ripple in the pond", pond(), `transform="translate(8 1864) scale(.72)"`);
      art += lights(-10, 724, 400, 724, 14) + lights(-10, 1630, 400, 1630, 16) + lights(-10, 1850, 400, 1850, 14);
      art += lights(-20, 190, 60, 142, 14) + lights(330, 142, 410, 190, 14);
      art += bird(98, 68, "#a9c4de", 1, "gazebo") + bird(52, 1446, "#f3c5c9", 1, "well") + bird(150, 1665, "#a9c4de", -1, "swing");
    } else {
      art += roses(24, 452, 1) + roses(866, 496, .9) + roses(16, 790, .9) + roses(866, 866, .9) + roses(26, 1140, 1) + roses(858, 1140, 1) + roses(90, 1300, 1.1) + roses(790, 1304, 1.1);
      art += spot("memories", "Open the memory arch", arch() + tag(100, 322, "Memories"), `transform="translate(36 128)"`);
      art += spot("admin", "Admin panel gate", gate() + tag(100, 214, "Admin panel"), `transform="translate(652 232)"`);
      art += `<g transform="translate(270 36)">${gazebo()}</g>`;
      art += spot("goals", "Open the wishing well", well() + tag(100, 238, "Goals well"), `transform="translate(34 494)"`);
      art += touch("pup", "Say hi to Cora", pup(224, 618), "");
      art += touch("fountain", "Splash the fountain", fountain(), `transform="translate(324 506)"`);
      art += spot("habits", "Open the habit garden", bed() + tag(120, 172, "Habit garden"), `transform="translate(634 654)"`);
      art += touch("swing", "Push the swing", swing(), `transform="translate(40 838)"`);
      art += spot("cake", "Open the deadline cake", picnic() + tag(130, 182, "Deadline cake"), `transform="translate(310 884)"`);
      art += touch("tea", "Pour some tea", tea(), `transform="translate(614 862)"`);
      art += touch("pond", "Make a ripple in the pond", pond(), `transform="translate(180 1134)"`);
      art += lights(-10, 40, 292, 156, 24) + lights(588, 156, 890, 40, 24) + lights(-10, 796, 318, 808, 22) + lights(560, 858, 890, 848, 8) + lights(-10, 1112, 430, 1120, 20) + lights(450, 1120, 890, 1112, 20);
      art += bird(342, 96, "#a9c4de", 1, "gazebo") + bird(96, 524, "#f3c5c9", 1, "well") + bird(214, 861, "#a9c4de", -1, "swing");
    }
    for (let i = 0; i < (small ? 20 : 24); i++) art += `<g transform="translate(${(i * 193 + 61) % width} ${(i * 157) % (height - 260)})"><ellipse class="st-petal" style="animation-delay:-${(i * 1.37 % 11).toFixed(1)}s" rx="6" ry="3.500" fill="${["#fffdf8", "#cfe0ef", "#f6dcde"][i % 3]}"/></g>`;
    return `<svg class="st-garden" viewBox="0 0 ${width} ${height}" role="group" aria-label="Secret garden">${art}<g class="st-say" transform="translate(${small ? "195 1062" : "276 600"})"></g></svg>`;
  };

  const wall = () => {
    let art = `<rect class="st-sky" x="-2000" y="-700" width="4400" height="1200"/><g class="st-night">`;
    for (let i = 0; i < 22; i++) art += `<circle class="st-star" style="animation-delay:-${(i % 7) * .4}s" cx="${(i * 149 + 31) % 400}" cy="${(i * 37 + 3) % 130 - 34}" r="${i % 4 ? 1.4 : 2.2}" fill="#fff2bd"/>`;
    art += `</g><circle class="st-hill" cx="135" cy="300" r="80"/><circle class="st-ground" cx="265" cy="296" r="86"/><rect class="st-ground" x="90" y="300" width="220" height="100"/><ellipse class="st-stone" cx="200" cy="392" rx="34" ry="60"/>` + flower(140, 330, 7) + flower(250, 342, 6, "#cfe0ef") + flower(166, 366, 5) + flower(268, 374, 7) + rose(128, 362, 10, true) + rose(276, 330, 9, false);
    art += `<path fill-rule="evenodd" d="M-2000 110h4400v290h-4400zM100 400V190a100 100 0 0 1 200 0v210z" fill="${white}"/>`;
    art += `<path d="M84 400V190a116 116 0 0 1 232 0v210h-16V190a100 100 0 0 0-200 0v210z" fill="${shade}"/><path d="M84 190a116 116 0 0 1 232 0h-6a110 110 0 0 0-220 0z" fill="${gold}"/>`;
    art += `<rect x="-2000" y="106" width="2090" height="10" fill="${gold}"/><rect x="310" y="106" width="2090" height="10" fill="${gold}"/>`;
    [-510, -170, 30, 370, 570, 910].forEach((x) => {
      art += `<rect x="${x - 16}" y="86" width="32" height="314" rx="6" fill="${shade}"/><rect x="${x - 21}" y="86" width="42" height="12" rx="5" fill="${gold}"/>`;
      art += sprig(x - 17, 46, 30) + sprig(x + 17, 46, -30) + sprig(x, 28, 90) + rose(x - 11, 44, 10, true) + rose(x + 11, 42, 10, false) + rose(x, 31, 11, false);
      art += `<path d="M${x - 17} 54h34c-1 10-7 14-9 20l5 12h-26l5-12c-2-6-8-10-9-20z" fill="${white}"/><rect x="${x - 19}" y="50" width="38" height="7" rx="3.500" fill="${gold}"/>` + flower(x, 67, 4.500, "#8fb0d4");
    });
    [[58, 1], [342, -1]].forEach(([x, way]) => {
      art += `<rect x="${way > 0 ? 44 : 338}" y="142" width="18" height="4" rx="2" fill="${gold}"/><rect x="${x - 1}" y="144" width="2" height="12" fill="${gold}"/><g class="st-lantern"><circle class="st-glow" cx="${x}" cy="178" r="30" fill="#ffe49a"/><path d="M${x - 13} 164h26l-13-10z" fill="${gold}"/><path d="M${x - 11} 164h22l-4 28h-14z" fill="#ffefb8"/><rect x="${x - 1.500}" y="164" width="3" height="28" fill="${gold}"/><rect x="${x - 10}" y="190" width="20" height="6" rx="3" fill="${gold}"/></g>`;
    });
    for (let i = 0; i <= 18; i++) {
      const angle = (180 + i * 10) * Math.PI / 180;
      const x = Math.round(200 + Math.cos(angle) * 122);
      const y = Math.round(190 + Math.sin(angle) * 122);
      art += sprig(x - 10, y - 6, i * 37) + sprig(x + 10, y + 7, i * 23) + sprig(x, y - 12, i * 51) + rose(x, y, i % 2 ? 9 : 13, i % 3 === 1);
      if (i % 2) art += flower(Math.round(200 + Math.cos(angle) * 137), Math.round(190 + Math.sin(angle) * 137), 4.500, "#cfe0ef");
    }
    [[80, 214, 10], [72, 236, 7], [86, 256, 9], [78, 282, 6], [320, 210, 9], [328, 236, 11], [314, 262, 6], [322, 292, 8]].forEach(([x, y, r], i) => (art += sprig(x + (i % 2 ? 10 : -10), y + 8, i * 44) + rose(x, y, r, i % 3 === 0)));
    art += `<rect x="150" y="34" width="3" height="36" fill="${gold}"/><rect x="247" y="34" width="3" height="36" fill="${gold}"/><rect x="116" y="-26" width="168" height="62" rx="31" fill="${gold}"/><rect x="120" y="-22" width="160" height="54" rx="27" fill="${white}"/><text class="st-plaque" x="200" y="13" text-anchor="middle">Secret Garden</text>`;
    art += rose(122, 30, 10, true) + rose(278, 30, 10, true) + sprig(136, 34, 10) + sprig(264, 34, -10);
    art += `<rect class="st-ground" x="-2000" y="398" width="4400" height="300"/>`;
    [-610, -420, -250, -80, 48, 356, 480, 650, 820, 1010].forEach((x, i) => (art += roses(x, 402 + (i % 2) * 2, .8 - (i % 3) * .08)));
    return `<svg viewBox="0 -40 400 480" aria-label="Secret Garden gate">${art}</svg>`;
  };

  const door = () => {
    let art = `<clipPath id="st-half"><path d="M100 400V190A100 100 0 0 1 200 90v310z"/></clipPath><g clip-path="url(#st-half)">`;
    for (let x = 114; x < 200; x += 23) art += `<rect x="${x}" y="90" width="5" height="180" rx="2.500" fill="${white}"/>`;
    art += `<rect x="100" y="196" width="100" height="7" fill="${gold}"/><rect x="100" y="258" width="100" height="10" fill="${gold}"/>`;
    art += curl(132, 232, 24, Math.PI / 2, 1, 6) + curl(172, 232, 20, Math.PI / 2, -1, 5) + curl(140, 172, 21, Math.PI / 2, -1, 5) + curl(160, 126, 14, Math.PI, 1, 4);
    art += `<path d="M200 144c-8-22-38-20-38 6 0 20 24 34 38 46v-12c-10-9-28-22-28-34 0-14 20-16 28 6z" fill="${gold}"/>`;
    art += `<rect x="100" y="268" width="100" height="132" fill="${white}"/><path fill-rule="evenodd" d="M112 278h80v112h-80zM115 281v106h74V281z" fill="${gold}"/>`;
    const blue = "#7d9fc6";
    art += curl(134, 300, 13, 0, 1, 2.600).replace(gold, blue) + curl(172, 368, 13, Math.PI, 1, 2.600).replace(gold, blue);
    [[152, 334, 36], [164, 316, -40], [138, 352, -30], [172, 344, 60], [128, 370, 20], [178, 296, 15]].forEach(([x, y, turn]) => (art += `<ellipse cx="${x}" cy="${y}" rx="9" ry="3.800" fill="#a9c4de" transform="rotate(${turn} ${x} ${y})"/>`));
    art += flower(153, 334, 9, blue, "#cfe0ef") + flower(177, 308, 5.500, blue, "#cfe0ef") + flower(131, 362, 5.500, blue, "#cfe0ef") + flower(174, 352, 3.500, "#a9c4de", blue) + flower(134, 322, 3.500, "#a9c4de", blue);
    art += `</g><path d="M100 400V190A100 100 0 0 1 200 90v10a90 90 0 0 0-90 90v210z" fill="${white}"/><rect x="192" y="90" width="8" height="310" fill="${white}"/><circle cx="196" cy="94" r="7" fill="${gold}"/>`;
    return `<svg viewBox="100 90 100 310" aria-hidden="true">${art}</svg>`;
  };

  const lock = `<svg viewBox="0 0 60 70" aria-hidden="true"><path d="M14 32V22a16 16 0 0 1 32 0v10h-7V22a9 9 0 0 0-18 0v10z" fill="#b8914a"/><rect x="6" y="30" width="48" height="36" rx="10" fill="${gold}"/><circle cx="30" cy="45" r="6" fill="${white}"/><rect x="27.500" y="46" width="5" height="12" rx="2.500" fill="${white}"/></svg>`;
  const keyart = `<svg viewBox="0 0 80 34" aria-hidden="true"><path fill-rule="evenodd" d="M17 2a15 15 0 1 1 0 30a15 15 0 0 1 0-30zm0 8a7 7 0 1 0 0 14a7 7 0 0 0 0-14z" fill="${gold}"/><rect x="28" y="13.500" width="50" height="7" rx="3" fill="${gold}"/><rect x="60" y="19" width="6" height="11" rx="2" fill="${gold}"/><rect x="70" y="19" width="6" height="8" rx="2" fill="${gold}"/><circle cx="12" cy="10" r="3" fill="#ecd08a"/></svg>`;

  function entrance() {
    box.replaceChildren();
    const stage = el("div", "st-entrance");
    stage.innerHTML = `<div class="st-zoom">${wall()}<div class="st-door left">${door()}</div><div class="st-door right">${door()}</div><div class="st-lock">${lock}</div><div class="st-key" hidden>${keyart}</div><div class="st-guard"><img class="st-tail" src="img/cora-staff-guard-tail.webp" alt=""><img src="img/cora-staff-guard-body.webp" alt="Cora the guard"></div></div>`;
    const card = el("div", "st-ask");
    box.append(stage, card);
    ask(card, stage);
  }

  function ask(card, stage) {
    card.replaceChildren();
    if (asking) {
      card.append(el("h3", "", "And who might you be?"), el("p", "", "Cora checks every name at the gate."));
      const form = el("div", "st-login");
      [["Email", "owner email"], ["Password", "••••••••••"]].forEach(([label, value]) => {
        const row = el("div", "st-field");
        row.append(el("span", "", label), el("b", "", value));
        form.append(row);
      });
      card.append(form, press("Sign in (demo)", "st-main", () => enterGarden(card, stage)), el("small", "", "Demo only, nothing to type. Real sign in arrives with the server."));
      return;
    }
    if (found) {
      card.append(el("h3", "", "Oh! The golden key."), el("p", "", "Cora lowers her paw. You may try the lock."));
      card.append(press("Unlock the gate", "st-main", (event) => {
        event.currentTarget.disabled = true;
        stage.querySelector(".st-key").hidden = false;
        stage.classList.add("unlocking");
        later(Sound.knock, 650);
        later(() => stage.classList.add("unlocked"), 1000);
        later(() => {
          asking = true;
          Sound.ding();
          ask(card, stage);
        }, 1600);
      }));
      return;
    }
    const lines = [
      "Staff only! No golden key, no entry. It hides in one of the rooms, and it moves every visit.",
      `Hmm, one little clue. Look ${places[hiding]}.`,
      `Fine, don't tell anyone. Try ${names[hiding]}, all the way at the bottom.`
    ];
    card.append(el("h3", "", "Halt!"), el("p", "", lines[hint]));
    const row = el("div", "st-row");
    if (hint < 2) row.append(press(hint ? "One more clue" : "Give me a clue", "st-soft", () => {
      hint += 1;
      Sound.bark();
      stage.querySelector(".st-guard").animate([{ translate: "0 0" }, { translate: "0 -14px" }, { translate: "0 0" }], 420);
      ask(card, stage);
    }));
    row.append(press("Go look for it", "st-main", () => (hint === 2 ? go(hiding) : leave())));
    card.append(row);
  }

  function enterGarden(card, stage) {
    card.querySelector("button").disabled = true;
    stage.classList.add("open");
    Sound.swish();
    const arrive = () => {
      inside = true;
      visit("salsof-staff-open", "yes");
      asking = false;
      show(true);
    };
    if (calm()) return arrive();
    later(() => stage.classList.add("through"), 900);
    later(arrive, 2050);
  }

  function show(entering) {
    box.replaceChildren();
    const stage = el("div", "st-stage");
    stage.innerHTML = garden();
    const panel = el("div", "st-card");
    panel.hidden = true;
    const foot = el("div", "st-foot");
    foot.append(el("small", "", "Sample data. Anything you add stays in this browser only."), press("Lock the garden", "st-soft", () => {
      inside = false;
      found = true;
      visit("salsof-staff-open", "no");
      visit("salsof-key-found", "yes");
      Sound.click();
      entrance();
      room.scrollTo({ top: 0, behavior: "smooth" });
    }));
    box.append(stage, foot, panel);
    level();
    stage.addEventListener("click", tap);
    stage.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      tap(event);
    });
    if (entering) {
      room.scrollTop = 0;
      if (!calm()) stage.animate([{ clipPath: "inset(34% 36% 12% 36% round 300px 300px 0 0)" }, { clipPath: "inset(0% 0% 0% 0% round 26px 26px 26px 26px)" }], { duration: 950, easing: "cubic-bezier(.65,0,.25,1)" });
      Sound.birds();
      later(() => say("Welcome home!"), 800);
    }
  }

  function say(text) {
    const bubble = box.querySelector(".st-say");
    if (!bubble) return;
    const width = text.length * 7 + 24;
    const at = bubble.transform.baseVal[0].matrix.e;
    const full = narrow.matches ? 390 : 880;
    const centre = Math.max(8 + width / 2 - at, Math.min(0, full - 8 - width / 2 - at));
    bubble.innerHTML = `<g class="st-bubble"><rect x="${centre - width / 2}" y="-14" width="${width}" height="28" rx="14" fill="${white}"/><path d="M-6 13h12l-6 8z" fill="${white}"/><text x="${centre}" y="4.500" text-anchor="middle">${text}</text></g>`;
    clearTimeout(say.timer);
    say.timer = setTimeout(() => (bubble.innerHTML = ""), 2400);
  }

  function replay(node, name) {
    if (!node) return;
    node.classList.remove(name);
    node.getBoundingClientRect();
    node.classList.add(name);
  }

  function play(thing) {
    const name = thing.dataset.touch;
    if (name === "bird") {
      replay(thing.querySelector(".st-bird"), "fly");
      Sound.birds();
      return;
    }
    const moves = { fountain: ["surge", Sound.splash, "Splash!"], swing: ["push", Sound.swish, "Wheee!"], tea: ["pouring", Sound.pour, "Tea time!"], pond: ["stir", Sound.splash, "So calm here."] };
    if (moves[name]) {
      const [move, sound, words] = moves[name];
      replay(thing, move);
      sound();
      return say(words);
    }
    replay(thing.querySelector(".st-pup"), "hop");
    Sound.bark();
    say(["Woof!", "Did you drink water?", "The cake looks yummy.", "Your flowers miss you."][Math.floor(Math.random() * 4)]);
  }

  function tap(event) {
    const thing = event.target.closest("[data-open], [data-touch]");
    if (!thing) return close();
    if (thing.dataset.touch) return play(thing);
    Sound.pop();
    if (thing.dataset.open === "admin") return Desk.open();
    opened = thing.dataset.open;
    page = data.journal.length - 1;
    fill(true);
    const at = thing.getBoundingClientRect();
    const panel = box.querySelector(".st-card");
    panel.classList.toggle("left", at.left + at.width / 2 > innerWidth / 2);
    if (narrow.matches) room.scrollBy({ top: at.top - Math.max(16, innerHeight * .36 - at.height), behavior: "smooth" });
  }

  function close() {
    opened = null;
    const panel = box.querySelector(".st-card");
    if (panel) panel.hidden = true;
  }

  function level() {
    const water = box.querySelector(".st-water");
    if (!water) return;
    const full = data.goals.length ? data.goals.reduce((sum, goal) => sum + goal[1], 0) / data.goals.length / 100 : 0;
    water.style.translate = `0 ${((1 - full) * 20).toFixed(1)}px`;
  }

  function entry(placeholder, run, extra) {
    const form = el("form", "st-add");
    const input = el(extra ? "textarea" : "input");
    input.placeholder = placeholder;
    input.maxLength = extra ? 600 : 60;
    input.setAttribute("aria-label", placeholder);
    const send = el("button", "st-main", "Add");
    send.type = "submit";
    form.append(input, send);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const text = input.value.trim();
      if (!text) return input.focus();
      run(text);
      save();
      fill(false);
    });
    return form;
  }

  function meter(value) {
    const bar = el("div", "st-meter");
    const inner = el("i");
    inner.style.width = `${value}%`;
    bar.append(inner);
    return bar;
  }

  const views = {
    goals: ["Wishing well", "Toss a coin every time you move closer. The water rises with you.", (body) => {
      data.goals.forEach((goal) => {
        const row = el("div", "st-item");
        const words = el("div");
        words.append(el("b", "", goal[0]), el("span", "", goal[1] >= 100 ? "Wish came true" : `${goal[1]}% there`), meter(goal[1]));
        const coin = press(goal[1] >= 100 ? "Done" : "Toss coin", "st-soft", () => {
          goal[1] = Math.min(100, goal[1] + 10);
          save();
          replay(box.querySelector(".st-coin"), "toss");
          later(Sound.splash, 620);
          later(level, 640);
          if (goal[1] === 100) later(Sound.cheer, 900);
          fill(false);
        });
        coin.disabled = goal[1] >= 100;
        row.append(words, coin);
        body.append(row);
      });
      body.append(entry("A new wish", (text) => data.goals.push([text, 0])));
    }],
    habits: ["Porcelain flower bed", "Water a habit once a day. Four days open a flower, seven make it sparkle.", (body) => {
      data.habits.forEach((habit, i) => {
        const row = el("div", "st-item");
        const words = el("div");
        const dots = el("div", "st-dots");
        for (let day = 0; day < 7; day++) dots.append(el("i", day < habit[1] ? "on" : ""));
        words.append(el("b", "", habit[0]), el("span", "", `${habit[1]} day streak`), dots);
        const pour = press(habit[2] ? "Watered" : "Water", "st-soft", () => {
          habit[2] = true;
          habit[1] += 1;
          save();
          Sound.pour();
          const flowerbed = box.querySelector(`[data-bloom="${i}"]`);
          if (flowerbed) later(() => (flowerbed.innerHTML = bloom(i, habit[1])), 600);
          fill(false);
        });
        pour.disabled = habit[2];
        row.append(words, pour);
        body.append(row);
      });
    }],
    cake: ["Deadline cake", "One slice for each task. Finish it, eat the slice.", (body) => {
      data.cake.forEach((task, i) => {
        const row = el("div", "st-item");
        const words = el("div");
        words.append(el("b", "", task[0]), el("span", "", task[1] ? `Due ${task[1]}` : "No date yet"));
        row.append(words, press("Done", "st-soft", () => {
          data.cake.splice(i, 1);
          save();
          box.querySelector(".st-slices").innerHTML = slices();
          Sound.pop();
          if (!data.cake.length) later(Sound.cheer, 200);
          say(data.cake.length ? "Yum, one slice gone!" : "All finished!");
          fill(false);
        }));
        body.append(row);
      });
      if (!data.cake.length) body.append(el("p", "st-empty", "The cake is gone. Nothing left to do today."));
      if (data.cake.length >= 8) body.append(el("p", "st-empty", "The cake has eight slices. Finish one first."));
      else body.append(entry("A new task", (text) => {
        data.cake.push([text, ""]);
        later(() => (box.querySelector(".st-slices").innerHTML = slices()), 0);
      }));
    }],
    journal: ["Journal", "Every page keeps its date and time.", (body) => {
      page = Math.max(0, Math.min(page, data.journal.length - 1));
      const sheet = el("div", "st-page");
      sheet.append(el("span", "", data.journal[page][0]), el("p", "", data.journal[page][1]));
      const turn = el("div", "st-row");
      const flip = (step) => {
        page += step;
        Sound.swish();
        fill(false);
        replay(box.querySelector(".st-page"), step > 0 ? "st-next" : "st-prev");
      };
      const before = press("Earlier", "st-soft", () => flip(-1));
      const after = press("Later", "st-soft", () => flip(1));
      before.disabled = page === 0;
      after.disabled = page === data.journal.length - 1;
      turn.append(before, el("span", "", `${page + 1} of ${data.journal.length}`), after);
      body.append(sheet, turn, entry("Write a new page", (text) => {
        data.journal.push([new Date().toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }), text]);
        page = data.journal.length - 1;
      }, true));
    }],
    drafts: ["Unsent drafts", "Writing and reviews that aren't ready to show yet.", (body) => {
      data.drafts.forEach((draft, i) => {
        const row = el("div", "st-item");
        const words = el("div");
        words.append(el("b", "", draft[0]), el("span", "", `${draft[1]}, ${draft[2].toLowerCase()}`));
        row.append(words, press("Remove", "st-soft", (event) => {
          if (event.currentTarget.textContent === "Remove") return (event.currentTarget.textContent = "Sure?");
          data.drafts.splice(i, 1);
          save();
          fill(false);
        }));
        body.append(row);
      });
      body.append(entry("A new draft title", (text) => data.drafts.push([text, "Writing", "Just started"])));
    }],
    memories: ["Private memories", "Only for me. Each photo remembers when it happened.", (body) => {
      const grid = el("div", "st-photos");
      [["campus-1", "Sample memory", "14 Aug 2026, 16:40"], ["comp-1", "Sample memory", "3 Oct 2026, 11:15"], ["org-1", "Sample memory", "21 Nov 2026, 19:02"], ["campus-2", "Sample memory", "12 Dec 2026, 09:30"]].forEach(([name, title, when]) => {
        const card = press("", "", () => {
          card.classList.toggle("big");
          Sound.click();
        });
        const img = el("img");
        img.src = `img/mem-${name}.webp`;
        img.alt = title;
        card.append(img, el("b", "", title), el("span", "", when));
        grid.append(card);
      });
      body.append(grid);
    }]
  };

  function fill(fresh) {
    const panel = box.querySelector(".st-card");
    if (!panel || !opened) return;
    const [title, lead, build] = views[opened];
    const top = fresh ? 0 : panel.scrollTop;
    const body = el("div");
    build(body);
    const shut = press("×", "st-close", close);
    shut.setAttribute("aria-label", "Close");
    panel.replaceChildren(shut, el("h3", "", title), el("p", "", lead), body);
    panel.hidden = false;
    panel.scrollTop = top;
    if (fresh) replay(panel, "slide");
  }

  function hideKey(key) {
    nook.replaceChildren();
    nook.hidden = key !== hiding || found;
    if (nook.hidden) return;
    const pot = press("", "st-pot", () => {
      found = true;
      visit("salsof-key-found", "yes");
      pot.disabled = true;
      pot.classList.add("tipped");
      Sound.ding();
      later(() => {
        const note = el("div", "st-gotit");
        note.append(el("b", "", "You found the golden key!"), press("Take it to Cora", "st-main", () => go("staff")));
        nook.append(note);
        note.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }, 500);
    });
    pot.setAttribute("aria-label", "Something shiny behind the flower pot");
    let art = `<ellipse cx="55" cy="92" rx="40" ry="6" fill="rgb(70 40 80 / .16)"/><g class="st-hidden">${keyart.replace("<svg", '<svg x="56" y="62" width="50" height="22"')}</g><g class="st-jar">`;
    art += sprig(40, 40, -40) + sprig(68, 38, 40) + sprig(54, 30, 90) + flower(42, 28, 8) + flower(66, 24, 9, "#cfe0ef") + flower(56, 40, 7);
    art += `<path d="M32 52h46l-7 40H39z" fill="${white}"/><rect x="28" y="46" width="54" height="11" rx="5.500" fill="${gold}"/>${flower(55, 72, 5, "#a9c4de")}</g><circle class="st-glint" cx="98" cy="58" r="3.500" fill="#ecc766"/>`;
    pot.innerHTML = `<svg viewBox="0 0 116 100" aria-hidden="true">${art}</svg>`;
    nook.append(pot);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !opened || room.hidden || box.hidden) return;
    event.stopPropagation();
    close();
  }, true);

  narrow.addEventListener("change", () => {
    if (box.hidden || !inside) return;
    opened = null;
    show(false);
  });

  return {
    data: () => data,
    commit: save,
    open(key) {
      timers.forEach(clearTimeout);
      timers = [];
      opened = null;
      asking = false;
      hideKey(key);
      box.hidden = key !== "staff";
      if (box.hidden) return box.replaceChildren();
      hint = 0;
      if (inside) show(false);
      else entrance();
    }
  };
})();
