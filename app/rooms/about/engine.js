import { sound } from "../../lib/sound";
import { cases, wear, duels, titles, sample, tunes, shuffle, look, EM, DEEP, LEAF, MINT, WHITE, CREAM, GOLD, SHINE, spread, box2, dot, oval, shade, trim, arch, bow, glint, bloom, blade, shelfArt, rackArt, boothArt, mirrorArt, chandelierArt, plantArt, put, wall, vine, shrub, paint, goods, icon, cake } from "./art";

export function createVanity(box, life, Closet, real = []) {
  const shelves = real.length
    ? cases.map((shop) => {
      const own = [...real].reverse().filter((item) => item.kind === shop.title);
      return { ...shop, note: own.length ? "" : "Coming soon.", items: own.map((item, at) => [shop.items[at % shop.items.length][0], item.label || "", item.title]) };
    })
    : cases;
  const { setTimeout, setInterval, requestAnimationFrame, listen, cleanup } = life;
  const room = document.querySelector("#room");
  const stage = box.querySelector(".vn-stage");
  const scene = box.querySelector(".vn-scene");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const bank = [
    ["What would I order first?", "Iced matcha", "Americano", "Lemon tea"],
    ["Which Hogwarts house am I in?", "Ravenclaw", "Gryffindor", "Hufflepuff"],
    ["Pick my color.", "Blush pink", "Sage green", "Navy"],
    ["Who is my role model?", "Warren Buffett", "Steve Jobs", "Marie Curie"],
    ["Which group is on my playlist?", "SEVENTEEN", "NCT", "ENHYPEN"],
    ["My MBTI is...", "INFJ", "ENFP", "ISTJ"],
    ["My enneagram type?", "Type 3", "Type 7", "Type 9"],
    ["Which character do I adore?", "Hermione Granger", "Luna Lovegood", "Elizabeth Bennet"],
    ["My comfort film?", "Little Women", "La La Land", "Inside Out"],
    ["Which singer do I love?", "Taylor Swift", "Olivia Rodrigo", "Adele"],
    ["My go-to snack?", "Croissant", "Cimol", "Dark chocolate"],
    ["My favorite kind of place?", "A quiet corner café", "A busy mall", "A loud arcade"],
    ["Where would I rather be?", "Mountains", "Beach", "Big city"],
    ["When do I feel most alive?", "Late at night", "Early morning", "Right after lunch"],
    ["My ideal weekend is...", "Planned in advance", "Totally random", "Sleeping all day"],
    ["What is Cora?", "A corgi", "A cat", "A rabbit"],
    ["What do I study?", "Information systems", "Architecture", "Medicine"],
    ["How do I take notes?", "Neatly by hand", "Voice memos", "I never do"],
    ["When I am stressed, I...", "Make a to-do list", "Go skydiving", "Call everyone"],
    ["After success, I want to...", "Give generously", "Buy a yacht", "Disappear"]
  ];
  const chatter = ["Does this look okay?", "Cora says emerald suits me.", "Peek into my display cases.", "New outfit, new mood.", "One more try-on, then we go."];
  const read = (key, fallback) => {
    try {
      return JSON.parse(localStorage.getItem(key)) || fallback;
    } catch {
      return fallback;
    }
  };
  const keep = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  };
  let music = read("salsof-about-music", [true])[0];
  let board = read("salsof-about-quiz", []);
  let history = [];
  let round = [];
  let turn = 0;
  let agreed = 0;
  let quiz = [];
  let step = 0;
  let score = 0;
  let player = 0;
  let beat = 0;
  let challenger = "";
  let sayTimer = 0;
  let nextTimer = 0;
  let duelTimer = 0;
  let serial = 0;
  function windowArt() {
    return `${shade(130, 332, 128)}
    <path d="${arch(0, 0, 260, 322)}" fill="${WHITE}"/><path d="${arch(10, 10, 240, 304)}" fill="${GOLD}"/><path d="${arch(16, 16, 228, 292)}" fill="${look.glass}"/>
    <path d="M36 290L120 60h28L64 290zM104 290l72-200h12l-72 200z" fill="#fff" opacity=".34"/>
    <path d="M128 16h5v292h-5zM16 132h228v5H16z" fill="${GOLD}" opacity=".85"/>
    <g class="vn-form"><path d="M72 290h54l-3-10h-48z" fill="${GOLD}"/>${box2(96, 222, 6, 60, GOLD)}
    <path d="M80 126q19 10 38 0q14 6 12 28q-2 16-10 28l24 58q-45 16-90 0l24-58q-8-12-10-28q-2-22 12-28z" fill="${EM}"/>
    <path d="M80 180q19 8 38 0v10q-19 8-38 0z" fill="${SHINE}"/>${bow(99, 188, .55, SHINE)}
    ${box2(92, 112, 14, 16, CREAM, 5)}${oval(99, 113, 11, 4, GOLD)}
    <path d="M70 108q4-26 29-26t29 26z" fill="${WHITE}"/>${oval(99, 108, 46, 8, WHITE)}<path d="M71 100q28 10 56 0l2 8q-30 10-60 0z" fill="${GOLD}"/></g>
    <g data-act="sign" class="vn-sign" role="button" tabindex="0" aria-label="Flip the shop sign"><path d="M183 136l22 36h-4l-18-30-18 30h-4z" fill="${GOLD}"/>${dot(183, 137, 5, SHINE)}${box2(144, 170, 80, 44, EM, 12)}${trim(148, 174, 72, 36, 2.5, SHINE, 9)}<text class="vn-open" x="184" y="199" text-anchor="middle" fill="${WHITE}" font-family="Poppins" font-weight="600" font-size="17">OPEN</text></g>
    ${box2(-10, 308, 280, 16, WHITE, 5)}${box2(-10, 320, 280, 5, GOLD, 2)}
    ${[30, 224].map((x) => `${blade(x - 12, 272, 40)}${blade(x + 12, 268, -40)}${blade(x, 260, 90, EM)}${bloom(x - 8, 258, 6)}${bloom(x + 10, 264, 5, SHINE, WHITE)}<path d="M${x - 16} 278h32l-5 30h-22z" fill="${GOLD}"/>${box2(x - 19, 274, 38, 8, SHINE, 3)}`).join("")}`;
  }
  function sofaArt(pup) {
    return `${shade(170, 196, 172, 12)}
    <path d="M36 168l-8 28h10l12-26zM304 168l8 28h-10l-12-26z" fill="${GOLD}"/>
    <path d="M30 120V66q0-34 46-40q94-22 188 0q46 6 46 40v54z" fill="${LEAF}"/>
    ${spread(5, (n) => dot(76 + n * 47, 62 + (n % 2) * 2, 4.5, SHINE))}${spread(4, (n) => dot(99 + n * 47, 92, 4.5, SHINE))}
    ${box2(14, 106, 312, 44, EM, 18)}${box2(20, 146, 300, 26, DEEP, 10)}${box2(20, 166, 300, 5, GOLD, 2)}
    ${[-2, 290].map((x) => `${box2(x, 80, 52, 90, EM, 24)}${oval(x + 26, 94, 20, 12, LEAF)}${dot(x + 26, 130, 6, SHINE)}`).join("")}
    <g transform="rotate(-10 78 92)">${box2(52, 66, 54, 50, WHITE, 16)}${trim(58, 72, 42, 38, 2.5, GOLD, 10)}${glint(79, 91, 9, GOLD)}</g>
    <g transform="rotate(8 252 96)">${box2(228, 70, 50, 46, SHINE, 16)}${bow(253, 90, .8, WHITE)}</g>
    <image class="vn-pup" data-act="pup" role="button" tabindex="0" aria-label="Say hi to Cora" href="${pup}" x="112" y="8" width="128" height="134" data-slot="pup"/>`;
  }
  function counterArt() {
    const bag = (x, y, w, h, body, band, handle) => `<path d="M${x + w * .25} ${y}q0-26 ${w * .25}-26t${w * .25} 26h-5q0-19-${w * .25 - 5} -19t-${w * .25 - 5} 19z" fill="${handle}"/><path d="M${x + 4} ${y}h${w - 8}l4 ${h}H${x}z" fill="${body}"/><path d="M${x + 3} ${y}h${w - 6}v9H${x + 3}z" fill="${band}"/>${bow(x + w / 2, y + h * .42, .55, band)}`;
    return `${shade(132, 270, 140, 11)}
    ${box2(8, 126, 250, 142, WHITE, 8)}${box2(0, 112, 266, 18, SHINE, 7)}${box2(0, 126, 266, 5, GOLD, 2)}
    ${box2(24, 146, 218, 104, EM, 8)}${trim(32, 154, 202, 88, 3, SHINE, 6)}
    <text x="133" y="194" text-anchor="middle" fill="${SHINE}" font-family="Pinyon Script" font-size="34">Salsof</text><text x="133" y="220" text-anchor="middle" fill="${WHITE}" font-family="Poppins" font-weight="600" font-size="11" letter-spacing="4">BOUTIQUE</text>
    <g data-act="till" class="vn-till" role="button" tabindex="0" aria-label="Ring the register">${box2(22, 84, 92, 28, GOLD, 6)}<path d="M30 84l8-34h60l8 34z" fill="${SHINE}"/>${box2(44, 28, 48, 22, DEEP, 5)}<text x="68" y="44" text-anchor="middle" fill="${SHINE}" font-family="Gaegu" font-weight="700" font-size="15">thank you</text>${spread(8, (n) => dot(46 + (n % 4) * 15, 60 + Math.floor(n / 4) * 13, 4.6, WHITE))}${box2(52, 94, 32, 6, DEEP, 3)}</g>
    <path d="M126 112q0-22 20-22t20 22z" fill="${GOLD}"/>${dot(146, 88, 5, SHINE)}${box2(122, 108, 48, 5, DEEP, 2)}
    ${bag(176, 52, 48, 60, WHITE, EM, GOLD)}${bag(216, 68, 42, 44, LEAF, SHINE, GOLD)}
    ${bag(268, 204, 56, 64, EM, SHINE, GOLD)}`;
  }
  function room3d() {
    const tall = stage.classList.contains("tall");
    const girl = Closet.inner();
    const pup = `/demo/img/${Closet.pupName()}.webp`;
    const rug = (x, y, rx) => `${oval(x, y, rx, rx * .16, GOLD)}${oval(x, y, rx - 10, rx * .16 - 3, WHITE)}${oval(x, y, rx - 42, rx * .16 - 11, LEAF)}${oval(x, y, rx - 60, rx * .16 - 17, MINT)}`;
    const tag = (x, y, label, act) => `<g class="vn-chip" data-act="${act}" role="button" tabindex="0" aria-label="${label}">${box2(x - 52, y - 16, 104, 32, WHITE, 16)}${trim(x - 49, y - 13, 98, 26, 2, GOLD, 13)}<text x="${x}" y="${y + 5}" text-anchor="middle" fill="${DEEP}" font-family="Poppins" font-weight="600" font-size="13">${label}</text></g>`;
    const parts = tall
      ? `${wall(596, 420)}${vine(8, 20, 130, .8)}${vine(208, 20, 80, .8)}${vine(414, 20, 140, .8)}${put(30, 52, .56, windowArt())}${put(232, 56, .66, shelfArt())}
      ${rug(210, 608, 170)}${put(60, 214, .9, boothArt(girl))}<g data-act="mirror" role="button" tabindex="0" aria-label="Look in the mirror">${put(334, 420, .66, mirrorArt(girl))}</g>${put(6, 522, .72, plantArt())}
      <g data-act="dress" class="vn-rack" role="button" tabindex="0" aria-label="Open the walk-in closet">${put(60, 654, 1, rackArt())}</g>${tag(210, 884, "Try on", "dress")}
      ${put(4, 910, .66, sofaArt(pup))}${put(236, 890, .55, counterArt())}${shrub(404, 902, .55)}`
      : `${wall(510, 1440)}${[[20, 240], [62, 130], [330, 170], [532, 230], [906, 170], [1384, 150], [1426, 260]].map(([x, long]) => vine(x, 24, long)).join("")}${rug(720, 562, 215)}${put(600, -2, 1, chandelierArt())}${put(34, 108, .95, windowArt())}
      <g data-act="dress" class="vn-rack" role="button" tabindex="0" aria-label="Open the walk-in closet">${put(308, 358, .86, rackArt())}</g>${tag(437, 560, "Try on", "dress")}
      ${put(570, 128, .99, boothArt(girl))}<g data-act="mirror" role="button" tabindex="0" aria-label="Look in the mirror">${put(886, 256, 1, mirrorArt(girl))}</g>
      ${put(1062, 76, .94, shelfArt())}${put(1014, 430, .94, plantArt())}${put(1140, 396, .8, counterArt())}${put(44, 456, .84, sofaArt(pup))}${shrub(12, 618, .9)}${shrub(1426, 612, .9)}`;
    scene.innerHTML = `<svg class="vn-shop" viewBox="${tall ? "0 0 420 1060" : "0 0 1440 640"}" preserveAspectRatio="xMidYMax meet"><defs></defs>${parts}</svg><p class="vn-say" aria-live="polite"></p>`;
    paint(scene.querySelector(".vn-shop"));
  }
  function burst(host, shape = "heart", count = 8) {
    if (still.matches) return;
    const tones = [SHINE, "#ffffff", "#8fd0b4", GOLD];
    const group = document.createElement("span");
    group.className = "vn-burst";
    group.innerHTML = spread(count, (n) => {
      const angle = n / count * Math.PI * 2;
      return `<i style="--x:${Math.cos(angle) * (34 + Math.random() * 40)}px;--y:${Math.sin(angle) * (30 + Math.random() * 34) - 24}px;color:${tones[n % tones.length]}">${icon(shape)}</i>`;
    });
    host.append(group);
    setTimeout(() => group.remove(), 1000);
  }
  function speak(text) {
    clearTimeout(sayTimer);
    const bubble = scene.querySelector(".vn-say");
    bubble.textContent = text;
    bubble.classList.add("show");
    sayTimer = setTimeout(() => bubble.classList.remove("show"), 2800);
  }
  function display() {
    box.querySelector(".vn-cases").innerHTML = shelves.map((shop) => `<article class="vn-case" data-case="${shop.key}">
    <svg class="vn-pediment" viewBox="0 0 260 62" aria-hidden="true"><path d="M0 62V48q0-10 14-10h44q14-36 72-36t72 36h44q14 0 14 10v14z" fill="${GOLD}"/><path d="M10 62V52q0-6 8-6h46q10-34 66-34t66 34h46q8 0 8 6v10z" fill="${WHITE}"/><g class="vn-knot">${bow(130, 26, 1, EM).replace(/fill="[^"]*"/, "")}</g>${glint(40, 24, 9, GOLD)}${glint(220, 24, 9, GOLD)}</svg>
    <div class="vn-glasscase"><h3>${shop.title}</h3><ul>${shop.items.map(([mark, label, value], at) => `<li${at > 3 ? " hidden" : ""}><button type="button" class="vn-item">${goods[mark]}<span class="vn-price"><small>${label}</small><b>${value}</b></span></button></li>`).join("")}</ul>${shop.items.length > 4 ? `<button type="button" class="vn-more" data-page="0">Next ones</button>` : ""}<p class="vn-note">${shop.note}</p></div>
    <span class="vn-plinth" aria-hidden="true"></span>
  </article>`).join("");
  }
  function mannequin(who, dress, trimTone, label) {
    const acc = {
      beret: `<path d="M52 36q2-24 32-24q34 0 30 24q-28 12-62 0z" fill="${who === "me" ? LEAF : GOLD}"/>${dot(84, 11, 5, who === "me" ? SHINE : EM)}`,
      scarf: `<path d="M56 70q24 18 48 0l6 9q-30 28-60 0z" fill="${SHINE}"/><path d="M76 88l-10 42 12-6 8 10 0-45z" fill="${GOLD}"/>`,
      brooch: `${bloom(101, 104, 6.500, who === "me" ? WHITE : GOLD, who === "me" ? GOLD : EM)}${blade(94, 113, -35, LEAF, 7)}`,
      bag: `<path d="M122 148q0-24 16-24t16 24h-5q-1-18-11-18t-11 18z" fill="${GOLD}"/>${box2(116, 146, 44, 36, who === "me" ? WHITE : EM, 9)}${box2(116, 153, 44, 5, SHINE)}${dot(138, 166, 4.500, GOLD)}`,
      shoes: [42, 86].map((x) => `<path d="M${x} 292v-12q0-6 6-6h8q3 7 15 9q7 3 5 9z" fill="${who === "me" ? GOLD : EM}"/>${bow(x + 20, 281, .35, WHITE)}`).join("")
    };
    return `<figure class="vn-model ${who}">
    <svg viewBox="0 0 164 312" aria-hidden="true">${shade(80, 298, 66, 8)}${box2(76, 210, 8, 78, GOLD)}${oval(80, 290, 34, 8, SHINE)}
      ${box2(70, 50, 20, 26, CREAM, 8)}${oval(80, 34, 25, 27, CREAM)}
      <path d="M56 70q24 18 48 0q26 8 24 36q-2 22-14 38q-10 20 4 44l14 40q-52 20-104 0l14-40q14-24 4-44q-12-16-14-38q-2-28 24-36z" fill="${dress}"/>
      <path d="M46 186q34 12 68 0l3 9q-37 13-74 0z" fill="${trimTone}"/><path d="M28 220q52 18 104 0l3 9q-55 20-110 0z" fill="${trimTone}"/>
      ${wear.map(([key], n) => `<g class="vn-acc" data-acc="${n}">${acc[key]}</g>`).join("")}
    </svg><figcaption>${label}</figcaption></figure>`;
  }
  function dresses() {
    box.querySelector(".vn-me").innerHTML = mannequin("me", EM, SHINE, "Salsa");
    box.querySelector(".vn-you").innerHTML = mannequin("you", "#fffdf7", GOLD, "You");
  }
  function pips(done = []) {
    box.querySelector(".vn-pips").innerHTML = spread(5, (n) => `<i class="${n < done.length ? (done[n] ? "hit" : "miss") : ""}"></i>`);
  }
  function duel() {
    const [topic, a, iconA, b, iconB] = round[turn];
    const arena = box.querySelector(".vn-arena");
    const previous = arena.lastElementChild;
    const card = document.createElement("div");
    card.className = previous ? "vn-duel in" : "vn-duel";
    card.innerHTML = `<p>${turn + 1} of ${round.length}</p><h4>${topic}</h4><div>${[[a, iconA], [b, iconB]].map(([label, mark], side) => `<button type="button" data-side="${side}">${icon(mark)}<span>${label}</span></button>`).join("")}</div><em></em>`;
    arena.append(card);
    if (!previous) return;
    previous.classList.remove("in");
    previous.classList.add("out");
    setTimeout(() => previous.remove(), still.matches ? 0 : 800);
  }
  function compare() {
    clearTimeout(duelTimer);
    round = shuffle(duels).slice(0, 5);
    turn = 0;
    agreed = 0;
    box.querySelector(".vn-result").hidden = true;
    box.querySelector(".vn-arena").hidden = false;
    box.querySelector(".vn-match").classList.remove("done");
    history = [];
    dresses();
    pips();
    box.querySelector(".vn-arena").replaceChildren();
    duel();
  }
  function match(side, button) {
    const card = button.closest(".vn-duel");
    if (card.dataset.locked) return;
    card.dataset.locked = "yes";
    const [, a, , b, , mine] = round[turn];
    const same = side === mine;
    agreed += same ? 1 : 0;
    card.querySelectorAll("button").forEach((node) => node.classList.add(Number(node.dataset.side) === side ? "picked" : "passed"));
    card.querySelector(`[data-side="${mine}"]`).insertAdjacentHTML("beforeend", '<i class="vn-mine">me</i>');
    if (same) {
      burst(button, "heart", 10);
      sound.ding();
    } else sound.pop();
    history.push(same);
    pips(history);
    box.querySelector(`.vn-me [data-acc="${turn}"]`).classList.add("on");
    if (same) box.querySelector(`.vn-you [data-acc="${turn}"]`).classList.add("on");
    card.querySelector("em").textContent = same ? `Same! You get the ${wear[turn][1].toLowerCase()}.` : `I would pick ${mine ? b : a}`;
    duelTimer = setTimeout(() => {
      turn += 1;
      if (turn < round.length) return duel();
      verdict();
    }, 1600);
  }
  function verdict() {
    const share = agreed * 100 / round.length;
    const result = box.querySelector(".vn-result");
    box.querySelector(".vn-arena").hidden = true;
    box.querySelector(".vn-match").classList.add("done");
    result.hidden = false;
    result.querySelector("p").textContent = share === 100 ? "Are you me? Cora is confused." : share >= 60 ? "We would get along so well." : "Opposites make good stories.";
    const big = result.querySelector("b");
    const began = performance.now();
    const count = (now) => {
      const part = still.matches ? 1 : Math.min(1, Math.max(0, now - began) / 900);
      big.textContent = `${Math.round(share * part)}% match`;
      if (part < 1) requestAnimationFrame(count);
    };
    count(began);
    if (share >= 60) burst(box.querySelector(".vn-match"), "heart", 16);
    sound.bell();
  }
  function ranking() {
    return board.concat(sample.map((entry) => ({ ...entry, sample: true }))).sort((a, b) => b.score - a.score);
  }
  function podium() {
    const list = ranking();
    box.querySelector(".vn-podium").replaceChildren(...[1, 0, 2].map((place) => {
      const entry = list[place];
      const item = document.createElement("li");
      item.className = `p${place + 1}${!entry.sample && entry.name === challenger ? " you" : ""}`;
      item.innerHTML = `<button type="button" class="vn-winner" aria-label="Cheer">${place ? "" : `<i class="vn-crown"><svg viewBox="0 0 60 44" aria-hidden="true"><path d="M5 40L2 9l16 14L30 3l12 20L58 9l-3 31z" fill="#f4cf7a"/><rect x="5" y="33" width="50" height="8" rx="3" fill="#e0b04a"/><circle cx="30" cy="27" r="4.5" fill="#155240"/></svg></i>`}<span class="vn-flag"><b></b><span></span></span><i class="vn-pole"></i></button>${cake(place)}`;
      item.querySelector("b").textContent = entry.name;
      item.querySelector(".vn-flag span").textContent = `${entry.score}/5${entry.sample ? " · sample" : ""}`;
      return item;
    }));
  }
  function party(count = 46) {
    const host = box.querySelector(".vn-confetti");
    if (still.matches) return;
    host.innerHTML = spread(count, (n) => `<i style="left:${Math.random() * 100}%;animation-delay:${Math.random() * .7}s;animation-duration:${1.8 + Math.random() * 1.4}s;background:${[SHINE, GOLD, WHITE, "#8fd0b4", LEAF][n % 5]};border-radius:${n % 3 ? "2px" : "50%"};--sway:${Math.random() * 70 - 35}px"></i>`);
    setTimeout(() => (host.innerHTML = ""), 4200);
  }
  function ask() {
    const card = box.querySelector(".vn-card");
    const item = quiz[step];
    card.innerHTML = `<p class="vn-dots">${quiz.map((_, n) => `<i class="${n < step ? "done" : n === step ? "now" : ""}"></i>`).join("")}</p><h4>${item.q}</h4><div class="vn-options">${item.options.map((label, n) => `<button type="button" data-answer="${n}" style="--n:${n}">${label}</button>`).join("")}</div>`;
    card.classList.remove("slide");
    void card.offsetWidth;
    card.classList.add("slide");
  }
  function begin() {
    quiz = shuffle(bank).slice(0, 5).map(([q, right, ...wrong]) => {
      const options = shuffle([right, ...wrong]);
      return { q, options, right: options.indexOf(right) };
    });
    step = 0;
    score = 0;
    ask();
  }
  function answer(choice) {
    const card = box.querySelector(".vn-card");
    if (card.dataset.locked) return;
    card.dataset.locked = "yes";
    const item = quiz[step];
    const right = choice === item.right;
    score += right ? 1 : 0;
    card.querySelector(`[data-answer="${item.right}"]`).classList.add("right");
    if (!right) card.querySelector(`[data-answer="${choice}"]`).classList.add("wrong");
    if (right) {
      burst(card.querySelector(`[data-answer="${choice}"]`), "star", 8);
      sound.ding();
    } else sound.pop();
    nextTimer = setTimeout(() => {
      delete card.dataset.locked;
      step += 1;
      if (step < quiz.length) return ask();
      finish();
    }, 950);
  }
  function finish() {
    const card = box.querySelector(".vn-card");
    const best = board.find((entry) => entry.name === challenger);
    if (!best) board.unshift({ name: challenger, score });
    else if (score > best.score) best.score = score;
    board = board.sort((a, b) => b.score - a.score).slice(0, 10);
    keep("salsof-about-quiz", board);
    const place = ranking().findIndex((entry) => !entry.sample && entry.name === challenger) + 1;
    card.innerHTML = `<h4>${score} out of 5</h4><p class="vn-title">${titles[score]}</p><p>${place <= 3 ? "You made the cake podium!" : `You are number ${place} on my list.`}</p><button type="button" class="vn-again">Play again</button>`;
    card.classList.remove("slide");
    void card.offsetWidth;
    card.classList.add("slide");
    podium();
    rise();
    if (place <= 3) party();
    if (score >= 4) sound.cheer();
    else sound.bell();
  }
  function rise() {
    const list = box.querySelector(".vn-podium");
    list.classList.remove("up");
    void list.offsetWidth;
    list.classList.add("up");
  }
  function entry() {
    clearTimeout(nextTimer);
    const card = box.querySelector(".vn-card");
    delete card.dataset.locked;
    card.innerHTML = '<h4>Who knows me well?</h4><p>Five questions, shuffled every time. Peek into my display cases first if you like.</p><form><input type="text" name="player" maxlength="14" placeholder="Your name" autocomplete="off"><button type="submit">Start</button></form>';
  }
  function play() {
    clearInterval(player);
    sound.hush(music, 0);
    if (!music) return;
    player = setInterval(() => {
      if (document.hidden) return;
      tunes[beat % tunes.length].forEach((key) => sound.note(440 * 2 ** ((key - 69) / 12), .055));
      beat += 1;
    }, 300);
  }
  function label() {
    const button = box.querySelector(".vn-music");
    button.textContent = music ? "Music on" : "Music off";
    button.setAttribute("aria-pressed", String(music));
  }
  function fit() {
    if (box.hidden) return false;
    const wide = room.clientWidth || window.innerWidth;
    const tall = wide < 760;
    const free = window.innerHeight - (stage.getBoundingClientRect().top + room.scrollTop);
    const high = tall ? wide * 1060 / 420 : Math.min(wide * 640 / 1440, Math.max(430, free));
    stage.style.height = `${Math.round(tall ? high : Math.max(high, Math.min(free, 700, Math.max(430, wide * .6))))}px`;
    if (stage.classList.contains("tall") === tall) return false;
    stage.classList.toggle("tall", tall);
    return true;
  }
  function mirrorLook() {
    const art = Closet.inner();
    scene.querySelectorAll('[data-slot="girl"], [data-slot="reflect"]').forEach((node) => (node.innerHTML = art));
    scene.querySelector('[data-slot="pup"]').setAttribute("href", `/demo/img/${Closet.pupName()}.webp`);
  }
  function hearts(node) {
    node.classList.remove("hop");
    void node.getBoundingClientRect();
    node.classList.add("hop");
    burst(scene, "heart", 9);
  }
  function leave() {
    [sayTimer, nextTimer, duelTimer].forEach(clearTimeout);
    clearInterval(player);
    sound.hush(false);
  }
  const scrollTo = (node, block) => node.scrollIntoView({ behavior: still.matches ? "auto" : "smooth", block });
  function act(node) {
    const what = node.dataset.act;
    if (what === "dress") {
      sound.click();
      Closet.open();
    } else if (what === "pup") {
      sound.bark();
      node.classList.remove("hop");
      void node.getBoundingClientRect();
      node.classList.add("hop");
      speak("Cora: woof! (This sofa is mine.)");
    } else if (what === "mirror") {
      sound.ding();
      speak("Mirror check. Cute. Tap Try on to change.");
    } else if (what === "sign") {
      sound.bell();
      const text = node.querySelector(".vn-open");
      text.textContent = text.textContent === "OPEN" ? "HELLO" : "OPEN";
      node.classList.remove("swing");
      void node.getBoundingClientRect();
      node.classList.add("swing");
    } else if (what === "till") {
      sound.ding();
      node.classList.remove("hop");
      void node.getBoundingClientRect();
      node.classList.add("hop");
      speak("Ka-ching! Paid in compliments.");
    }
  }
  listen(box, "click", (event) => {
    const spot = event.target.closest("[data-act]");
    if (spot) return act(spot);
    if (event.target.closest('[data-slot="girl"]')) {
      sound.pop();
      return speak(chatter[Math.floor(Math.random() * chatter.length)]);
    }
    const more = event.target.closest(".vn-more");
    if (more) {
      const rows = [...more.closest(".vn-glasscase").querySelectorAll("li")];
      const page = (Number(more.dataset.page) + 1) % Math.ceil(rows.length / 4);
      more.dataset.page = page;
      rows.forEach((row, at) => (row.hidden = Math.floor(at / 4) !== page));
      return sound.click();
    }
    const button = event.target.closest("button");
    if (!button) return;
    const data = button.dataset;
    if (button.classList.contains("vn-item")) {
      sound.pop();
      button.classList.remove("lift");
      void button.offsetWidth;
      button.classList.add("lift");
      burst(button, "star", 8);
    } else if (data.go) {
      sound.click();
      if (data.go === "dress") return Closet.open();
      scrollTo(box.querySelector(`[data-part="${data.go}"]`), "start");
      if (data.go === "quiz") rise();
    } else if (data.side !== undefined) match(Number(data.side), button);
    else if (button.classList.contains("vn-reset")) {
      sound.click();
      compare();
    } else if (data.answer) answer(Number(data.answer));
    else if (button.classList.contains("vn-again")) {
      sound.click();
      entry();
    } else if (button.classList.contains("vn-winner")) {
      sound.cheer();
      burst(button, "heart", 9);
      party(24);
    } else if (button.classList.contains("vn-music")) {
      if (sound.muted()) return speak("The sound is off. Turn it on with the button up there.");
      music = !music;
      keep("salsof-about-music", [music]);
      label();
      play();
    }
  });
  listen(box, "keydown", (event) => {
    const spot = event.target.closest("[data-act]");
    if (!spot || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    act(spot);
  });
  listen(box.querySelector(".vn-card"), "submit", (event) => {
    event.preventDefault();
    challenger = event.target.elements.player.value.trim() || "Guest";
    sound.click();
    begin();
  });
  label();
  Closet.watch(() => !box.hidden && mirrorLook());
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => entries.some((seen) => seen.isIntersecting) && rise(), { threshold: .35 }).observe(box.querySelector(".vn-podium"));
  } else box.querySelector(".vn-podium").classList.add("up");
  listen(window, "resize", () => !box.hidden && fit() && room3d());
  cleanup(leave);
  return {
    open(key) {
      if (!box.hidden) leave();
      Closet.close();
      box.hidden = key !== "about";
      if (box.hidden) return;
      stage.classList.remove("tall");
      fit();
      room3d();
      display();
      compare();
      entry();
      podium();
      play();
    }
  };
}
