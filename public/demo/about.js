const Vanity = (() => {
  const box = document.querySelector("#vanity");
  const room = document.querySelector("#room");
  const stage = box.querySelector(".vn-stage");
  const scene = box.querySelector(".vn-scene");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const cases = [
    { key: "traits", title: "Personality", note: "Quiet at first, then full of plans.", items: [["moon", "MBTI", "INFJ"], ["wand", "Hogwarts house", "Ravenclaw"], ["star", "Enneagram", "Type 3"]] },
    { key: "favorites", title: "Favorites", note: "Small things that fix a long day.", items: [["heart", "Color", "Blush pink"], ["bread", "Food", "Croissant"], ["cup", "Drink", "Iced matcha"], ["pin", "Place", "A quiet corner café"]] },
    { key: "idols", title: "I adore", note: "More in the Screening and Mixtape rooms.", items: [["music", "K-pop", "SEVENTEEN"], ["hat", "Character", "Hermione Granger"], ["film", "Film", "Little Women"], ["vinyl", "Singer", "Taylor Swift"]] },
    { key: "model", title: "Role model", note: "Success first, then sharing it.", items: [["portrait", "Who", "Warren Buffett"], ["book", "Why", "Patient, simple, and he keeps learning"], ["jar", "The goal", "Do well, then give generously"]] }
  ];
  const wear = [["beret", "Beret"], ["scarf", "Silk scarf"], ["brooch", "Brooch"], ["bag", "Handbag"], ["shoes", "Shoes"]];
  const duels = [
    ["Drink", "Matcha", "leaf", "Coffee", "cup", 0],
    ["Getaway", "Mountains", "peak", "Beach", "wave", 0],
    ["Best hours", "Morning", "sun", "Night", "moon", 1],
    ["Story time", "Book", "book", "Movie", "film", 0],
    ["Weekend", "Planned", "list", "Spontaneous", "wand", 0],
    ["Snack", "Sweet", "cake", "Savory", "bread", 0],
    ["Weather", "Rainy", "rain", "Sunny", "sun", 0],
    ["Message", "Text", "chat", "Call", "phone", 0],
    ["Free day", "Stay home", "house", "Go out", "pin", 0],
    ["Pet", "Dog", "paw", "Cat", "cat", 0],
    ["Study mood", "Quiet", "leaf", "With music", "music", 1],
    ["Notes", "Handwritten", "pen", "Typed", "keys", 0],
    ["Teamwork", "Lead it", "star", "Support it", "heart", 0],
    ["Night in", "Journal", "pen", "Scroll", "phone", 0],
    ["Gift", "Flowers", "flower", "Food", "cake", 0]
  ];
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
  const titles = ["Nice to meet you", "Getting there", "Getting there", "Close friend", "Close friend", "Certified bestie"];
  const sample = [{ name: "Momo", score: 5 }, { name: "Bunny", score: 4 }, { name: "Sunny", score: 3 }];
  const tunes = [[76], [83], [81], [79], [76], [], [79], [], [74], [81], [79], [78], [74], [], [72], [], [76], [79], [83], [88], [86], [], [83], [], [81], [79], [76], [74], [76], [], [], []];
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

  const shuffle = (list) => {
    const copy = list.slice();
    for (let n = copy.length - 1; n > 0; n -= 1) {
      const at = Math.floor(Math.random() * (n + 1));
      [copy[n], copy[at]] = [copy[at], copy[n]];
    }
    return copy;
  };

  const look = {
    em: "#8aa3c9", deep: "#5c75a0", leaf: "#b3c6e3", mint: "#e9eef9", white: "#fffdf9", cream: "#f7f3ea", gold: "#cbaa68", shine: "#efdfb0", wall: "#e9f0fa", panel: "#d8e3f3", floor: "#e6d8c2", tile: "#f2e8d8", glass: "#d9ebf5", ground: "#4f5b7a", petals: ["#b9a9dc", "#cbbfe8", "#aebfe4", "#ded5f0"]
  };
  const EM = look.em;
  const DEEP = look.deep;
  const LEAF = look.leaf;
  const MINT = look.mint;
  const WHITE = look.white;
  const CREAM = look.cream;
  const GOLD = look.gold;
  const SHINE = look.shine;

  const spread = (count, make) => Array.from({ length: count }, (_, n) => make(n)).join("");
  const box2 = (x, y, w, h, fill, r = 0, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"${extra}/>`;
  const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const oval = (x, y, rx, ry, fill, extra = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"${extra}/>`;
  const shade = (x, y, rx, ry = 9) => oval(x, y, rx, ry, look.ground, ' opacity=".16" data-flat');
  const trim = (x, y, w, h, t, fill, r = 0) => `<path fill="${fill}" fill-rule="evenodd" d="${frame(x, y, w, h, r)}${frame(x + t, y + t, w - t * 2, h - t * 2, Math.max(0, r - t))}"/>`;
  const frame = (x, y, w, h, r) => `M${x + r} ${y}h${w - r * 2}q${r} 0 ${r} ${r}v${h - r * 2}q0 ${r}-${r} ${r}h-${w - r * 2}q-${r} 0-${r}-${r}v-${h - r * 2}q0-${r} ${r}-${r}z`;
  const arch = (x, y, w, h) => `M${x} ${y + h}V${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y + h}z`;
  const bow = (x, y, s, fill) => `<path fill="${fill}" transform="translate(${x} ${y}) scale(${s})" d="M0 0C-6-12-24-14-22-2S-8 10 0 0C8 10 24 10 22-2S6-12 0 0zM-3 2l-9 20 7-3 3 7 4-22zM3 2l9 20-7-3-3 7-4-22z"/>`;
  const glint = (x, y, r, tone = SHINE) => `<path fill="${tone}" d="M${x} ${y - r}q${r * .18} ${r * .82} ${r} ${r}q-${r * .82} ${r * .18}-${r} ${r}q-${r * .18}-${r * .82}-${r}-${r}q${r * .82}-${r * .18} ${r}-${r}z"/>`;
  const bloom = (x, y, r, tone = WHITE, heart = GOLD) => `<g fill="${tone}">${spread(5, (n) => `<circle cx="${x}" cy="${y - r}" r="${r * .9}" transform="rotate(${n * 72} ${x} ${y})"/>`)}</g>${dot(x, y, r * .6, heart)}`;
  const blade = (x, y, spin, tone = LEAF, size = 13) => `<ellipse cx="${x}" cy="${y}" rx="${size}" ry="${size * .45}" fill="${tone}" transform="rotate(${spin} ${x} ${y})"/>`;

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

  function shelfArt() {
    const plank = (y) => `${box2(0, y, 240, 12, WHITE, 4)}${box2(0, y + 10, 240, 4, GOLD, 2)}<path d="M22 ${y + 14}v24q4-20 24-24zM218 ${y + 14}v24q-4-20-24-24z" fill="${GOLD}"/>`;
    const hatbox = (x, y, w, h, body, band) => `${box2(x, y - h, w, h, body, 6)}${box2(x - 4, y - h - 9, w + 8, 13, body, 5)}${box2(x - 4, y - h + 2, w + 8, 3, band)}${bow(x + w / 2, y - h - 9, .5, band)}`;
    return `${plank(138)}${plank(286)}
      ${hatbox(14, 138, 66, 34, WHITE, EM)}${hatbox(24, 95, 46, 24, LEAF, SHINE)}
      <path d="M100 126q0-42 34-42t34 42z" fill="#e6cf9a"/>${oval(134, 128, 54, 10, "#e6cf9a")}<path d="M102 116q32 11 64 0v10q-32 11-64 0z" fill="${DEEP}"/>${bow(166, 122, .5, WHITE)}
      ${oval(206, 122, 30, 16, EM)}${oval(206, 128, 27, 9, DEEP)}${box2(203, 102, 6, 8, EM, 3)}${glint(220, 116, 7)}
      <path d="M22 244q0-30 24-30t24 30h-6q-2-22-18-22t-18 22z" fill="${GOLD}"/>${box2(12, 240, 68, 46, SHINE, 12)}<path d="M12 252q34 18 68 0v-4q0-8-12-8H24q-12 0-12 8z" fill="${GOLD}"/>${box2(38, 254, 16, 12, WHITE, 3)}
      <path d="M100 232q28-44 56 0h-7q-21-30-42 0z" fill="${GOLD}"/><path d="M96 228h64l8 58H88z" fill="${WHITE}"/>${box2(94, 228, 68, 9, SHINE, 4)}${dot(128, 252, 9, GOLD)}${dot(128, 252, 4, EM)}
      <path d="M186 224q0-14 18-14t18 14h-5q-2-9-13-9t-13 9z" fill="${DEEP}"/>${box2(178, 222, 52, 64, "#e6cf9a", 18)}${box2(186, 252, 36, 28, CREAM, 8)}${box2(186, 260, 36, 3, GOLD)}${dot(204, 270, 4, EM)}`;
  }

  function rackArt() {
    const hanger = (x, body, kind, mark, n) => {
      const cloth = kind === "dress"
        ? `<path d="M${x - 9} 44h18l4 28 11 72q-24 10-48 0l11-72z" fill="${body}"/><path d="M${x - 13} 72q13 6 26 0v7q-13 6-26 0z" fill="${mark}"/>`
        : `<path d="M${x - 10} 44l-14 13 7 13 5-4v56q12 5 24 0V66l5 4 7-13-14-13q-10 10-20 0z" fill="${body}"/>${dot(x, 66, 2.4, mark)}${dot(x, 80, 2.4, mark)}${dot(x, 94, 2.4, mark)}`;
      return `<g class="vn-hang" style="animation-delay:-${n * .55}s"><path d="M${x} 24q7 0 6 7l-5 4v5h-2v-6l5-4q0-4-4-4z" fill="${GOLD}"/><path d="M${x} 37l20 11H${x - 20}z" fill="${GOLD}"/>${cloth}</g>`;
    };
    const set = [[WHITE, "top", GOLD], [LEAF, "dress", SHINE], [SHINE, "top", WHITE], [MINT, "top", EM], [WHITE, "dress", EM], [DEEP, "top", SHINE]];
    return `<rect x="0" y="8" width="300" height="190" fill="transparent"/>${shade(150, 200, 146)}
      ${box2(8, 14, 9, 178, GOLD, 4)}${box2(283, 14, 9, 178, GOLD, 4)}${box2(-6, 188, 38, 9, SHINE, 4)}${box2(268, 188, 38, 9, SHINE, 4)}
      ${set.map(([body, kind, mark], n) => hanger(42 + n * 43, body, kind, mark, n)).join("")}
      ${box2(8, 20, 284, 8, SHINE, 4)}${dot(12, 16, 9, SHINE)}${dot(288, 16, 9, SHINE)}`;
  }

  function boothArt(girl) {
    const drape = (x, flip) => `<g transform="translate(${x} 74) scale(${flip} 1)"><path d="M0 0h58q-8 130-30 190q-8 24 6 44q12 30 22 118q-16 12-30 0q-13 10-26 0z" fill="${LEAF}"/><path d="M12 6q-2 120-6 180h7q8-70 10-180zM34 6q-4 100-16 172l8 3q16-70 20-175z" fill="${DEEP}"/>${box2(-2, 190, 36, 12, SHINE, 6)}<path d="M26 200l-7 30h14z" fill="${GOLD}"/>${dot(26, 200, 6, SHINE)}</g>`;
    return `${shade(150, 434, 156, 12)}
      <path d="${arch(10, 6, 280, 418)}" fill="${GOLD}"/><path d="${arch(18, 14, 264, 410)}" fill="${WHITE}"/><path d="${arch(34, 30, 232, 394)}" fill="${CREAM}"/>
      ${spread(7, (n) => box2(48 + n * 32, 110 - (n % 2) * 4, 9, 300, "#e8dfc6", 4))}
      ${oval(150, 420, 138, 20, GOLD)}${oval(150, 413, 138, 19, WHITE)}${oval(150, 411, 108, 13, MINT)}
      <svg x="51" y="102" width="198" height="312" viewBox="0 0 520 820" overflow="visible" data-slot="girl">${girl}</svg>
      ${drape(20, 1)}${drape(280, -1)}
      ${box2(14, 66, 272, 12, GOLD, 6)}${dot(14, 72, 11, SHINE)}${dot(286, 72, 11, SHINE)}
      ${box2(46, 34, 208, 44, EM, 22)}${trim(51, 39, 198, 34, 2.5, SHINE, 17)}<text x="150" y="63" text-anchor="middle" fill="${WHITE}" font-family="Pinyon Script" font-size="23">Salsa's Fitting Room</text>`;
  }

  function mirrorArt(girl) {
    return `${shade(60, 288, 58)}
      <path d="M18 170L4 284h11l18-106zM102 170l14 114h-11L87 178z" fill="${GOLD}"/>${box2(22, 258, 76, 8, SHINE, 4)}
      ${oval(60, 132, 58, 128, GOLD)}${oval(60, 132, 52, 122, SHINE)}${oval(60, 132, 46, 115, look.glass)}
      <svg x="20" y="72" width="80" height="126" viewBox="0 0 520 820" overflow="visible" opacity=".92" data-slot="reflect">${girl}</svg>
      <path d="M28 92q10-48 34-62l8 3q-26 20-33 68zM24 140q0-14 2-24l7 1q-2 12-2 24z" fill="#fff" opacity=".65"/>
      ${bow(60, 14, .85, EM)}${dot(3, 140, 6, SHINE)}${dot(117, 140, 6, SHINE)}`;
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

  function chandelierArt() {
    return `<circle class="vn-halo" cx="120" cy="76" r="96" fill="#fff0bd" opacity=".16"/>${box2(117, -200, 6, 240, GOLD)}
      <path d="M120 58q-8 52-76 30l4-8q52 18 64-26zM120 58q8 52 76 30l-4-8q-52 18-64-26zM120 56q-4 34-42 22l3-7q27 8 31-18zM120 56q4 34 42 22l-3-7q-27 8-31-18z" fill="${GOLD}"/>
      ${dot(120, 40, 13, SHINE)}${box2(115, 48, 10, 50, GOLD, 5)}
      ${[[46, 84], [80, 74], [160, 74], [194, 84]].map(([x, y], n) => `${box2(x - 11, y, 22, 6, SHINE, 3)}${box2(x - 3.5, y - 20, 7, 21, WHITE, 2)}<path class="vn-flame" style="animation-delay:-${n * .3}s" d="M${x} ${y - 37}q9 11 0 16q-9-5 0-16z" fill="#ffd873"/><path class="vn-drop" style="animation-delay:-${n * .7}s" d="M${x} ${y + 9}l6 10q0 8-6 8t-6-8z" fill="#fff"/>`).join("")}
      <path class="vn-drop" d="M120 100l8 14q0 10-8 10t-8-10z" fill="#fff"/>`;
  }

  function plantArt() {
    return `${shade(40, 132, 40, 7)}${blade(18, 46, 60, LEAF, 24)}${blade(62, 40, -60, LEAF, 24)}${blade(40, 24, 90, EM, 28)}${blade(24, 70, 25, look.leaf, 22)}${blade(58, 66, -25, look.leaf, 22)}
      <path d="M16 80h48l-8 50H24z" fill="${WHITE}"/>${box2(12, 74, 56, 11, SHINE, 5)}${box2(21, 108, 38, 5, GOLD, 2)}`;
  }

  const put = (x, y, s, art) => `<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;

  function wall(floor, wide) {
    const panels = spread(Math.ceil(3600 / 150), (n) => {
      const x = -1090 + n * 150;
      return `<path d="${arch(x + 22, 86, 106, floor - 268)}" fill="${look.panel}" opacity=".7"/><path d="${arch(x + 30, 94, 90, floor - 284)}" fill="${look.wall}"/>${trim(x + 20, floor - 122, 110, 92, 3, GOLD, 8)}${bloom(x + 75, floor - 76, 7, WHITE, GOLD)}`;
    });
    const awning = spread(Math.ceil(3600 / 60), (n) => `<path d="M${-1100 + n * 60} -6h60v18a30 26 0 0 1-60 0z" fill="${n % 2 ? WHITE : LEAF}"/>${dot(-1070 + n * 60, 42, 3.5, GOLD)}`);
    const planks = spread(5, (row) => {
      const top = floor + [0, 22, 50, 86, 132][row];
      const high = [22, 28, 36, 46, 60][row];
      return `${box2(-1100, top, 3600, high, row % 2 ? look.tile : look.floor)}${spread(26, (n) => box2(-1100 + n * 140 + row * 52, top, 2, high, GOLD, 1, ' opacity=".28"'))}`;
    });
    return `<g data-flat>${box2(-1100, -900, 3600, 900 + floor, look.wall)}${panels}${box2(-1100, floor - 140, 3600, 140, WHITE)}${spread(24, (n) => trim(-1090 + n * 150 + 20, floor - 122, 110, 92, 3, GOLD, 8) + bloom(-1015 + n * 150, floor - 76, 7, look.mint, GOLD))}${box2(-1100, floor - 152, 3600, 12, WHITE)}${box2(-1100, floor - 142, 3600, 4, GOLD)}${box2(-1100, floor - 7, 3600, 7, GOLD)}
      ${planks}${box2(-1100, floor, 3600, 4, look.ground, 0, ' opacity=".18"')}
      ${box2(-1100, -900, 3600, 894, look.wall)}${box2(-1100, -12, 3600, 7, GOLD)}</g>${awning}`;
  }

  function vine(x, y, length, size = 1) {
    let art = box2(x - 1.5, y, 3, length * .8, LEAF, 1.5) + blade(x + 14, y + 10, 25, LEAF, 16) + blade(x - 14, y + 8, -25, LEAF, 16) + blade(x + 10, y + 30, 50, LEAF, 12);
    for (let row = 0, at = y + 20; at < y + length; row += 1, at += 14 * size) {
      const fade = (1 - ((at - y) / length) * .62) * size;
      art += bloom(x - 11 * fade, at, 8 * fade, look.petals[row % 4], GOLD) + bloom(x + 11 * fade, at + 7, 7.4 * fade, look.petals[(row + 2) % 4], GOLD) + bloom(x + (row % 2 ? 3 : -3), at + 4, 6.4 * fade, look.petals[(row + 1) % 4], GOLD);
    }
    return `<g class="vn-vine" style="transform-origin:${x}px ${y}px;animation-delay:-${(x % 9) * .5}s">${art}</g>`;
  }

  function shrub(x, y, s) {
    const crown = [[-30, -62, 26], [28, -60, 24], [0, -84, 32], [0, -52, 28]].map(([cx, cy, r]) => dot(cx, cy, r, LEAF)).join("");
    const flowers = [[-34, -66], [-12, -96], [16, -82], [34, -56], [-6, -62], [8, -108]].map(([cx, cy], n) => bloom(cx, cy, 7, look.petals[n % 4], GOLD)).join("");
    return `${shade(x, y, 52 * s, 8)}<g transform="translate(${x} ${y}) scale(${s})">${crown}${flowers}<path d="M-32 -46h64l-9 44q-2 4-8 4h-30q-6 0-8-4z" fill="${WHITE}"/>${box2(-37, -52, 74, 12, SHINE, 6)}${box2(-27, -26, 54, 5, GOLD, 2)}</g>`;
  }

  function blend(hex, other, share) {
    return "#" + [1, 3, 5].map((at) => Math.round(parseInt(hex.slice(at, at + 2), 16) * (1 - share) + parseInt(other.slice(at, at + 2), 16) * share).toString(16).padStart(2, "0")).join("");
  }

  function paint(shop) {
    const defs = shop.querySelector("defs");
    shop.querySelectorAll('[fill^="#"]').forEach((node) => {
      const hex = node.getAttribute("fill").toLowerCase();
      if (hex.length !== 7 || node.closest("[data-flat]") || node.closest("defs") || node.closest("text")) return;
      const id = `vn-fill-${hex.slice(1)}`;
      if (!defs.querySelector(`#${id}`)) defs.insertAdjacentHTML("beforeend", `<linearGradient id="${id}" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="${blend(hex, "#ffffff", .4)}"/><stop offset=".5" stop-color="${hex}"/><stop offset="1" stop-color="${blend(hex, "#4a4260", .2)}"/></linearGradient>`);
      node.setAttribute("fill", `url(#${id})`);
    });
  }

  function room3d() {
    const tall = stage.classList.contains("tall");
    const girl = Closet.inner();
    const pup = `img/${Closet.pupName()}.webp`;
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

  const obj = (art) => `<svg class="vn-obj" viewBox="0 0 100 96" aria-hidden="true">${oval(50, 90, 36, 4.5, look.ground, ' opacity=".2"')}${art}</svg>`;
  const goods = {
    moon: obj(`${box2(30, 38, 40, 50, look.glass, 14)}${box2(34, 56, 32, 28, look.leaf, 9)}${box2(41, 26, 18, 14, GOLD, 4)}${box2(37, 20, 26, 9, SHINE, 4)}<path d="M54 48a14 14 0 1 0 8 22c-13 1-18-12-8-22z" fill="${SHINE}"/>${glint(38, 48, 5, "#fff")}${glint(80, 24, 9)}${glint(18, 40, 6)}`),
    wand: obj(`${box2(8, 66, 84, 22, EM, 6)}${box2(8, 66, 84, 6, LEAF, 3)}${trim(14, 74, 72, 10, 2, SHINE, 3)}<path d="M20 60l52-38 4 5-50 41z" fill="#8a5a35"/><path d="M19 61l14-10 4 5-12 11q-6 2-6-6z" fill="#5f3b22"/>${glint(78, 18, 12)}${glint(90, 40, 5)}${glint(60, 10, 5)}`),
    star: obj(`${box2(14, 62, 72, 26, EM, 13)}${box2(14, 60, 72, 14, LEAF, 7)}${[18, 82].map((x) => dot(x, 88, 4, GOLD)).join("")}<path d="M50 14l9 20 22 3-16 15 4 22-19-11-19 11 4-22-16-15 22-3z" fill="${SHINE}"/><path d="M50 28l5 11 12 2-9 8 2 12-10-6-10 6 2-12-9-8 12-2z" fill="${GOLD}"/>${dot(50, 47, 5, WHITE)}${glint(84, 20, 7)}`),
    heart: obj(`${box2(20, 24, 26, 64, WHITE, 4)}${box2(24, 30, 18, 52, "#f1cfcb", 3)}${box2(42, 18, 26, 70, CREAM, 4)}${box2(46, 24, 18, 58, LEAF, 3)}${box2(64, 30, 24, 58, WHITE, 4)}${box2(68, 36, 16, 46, SHINE, 3)}${dot(33, 80, 3, GOLD)}${dot(55, 80, 3, GOLD)}${dot(76, 80, 3, GOLD)}${bow(55, 18, .7, GOLD)}`),
    bread: obj(`${oval(50, 76, 44, 13, GOLD)}${oval(50, 73, 44, 13, WHITE)}${oval(50, 72, 31, 8, MINT)}<path d="M14 66q4-28 36-30q32 2 36 30q-8 8-16-2q-6 14-20 14t-20-14q-8 10-16 2z" fill="#d99a4e"/><path d="M36 40q-6 14-4 26l6 3q-4-16 4-30zM64 40q6 14 4 26l-6 3q4-16-4-30z" fill="#b97a34"/><path d="M46 39h8q6 18 0 36h-8q-6-18 0-36z" fill="#e9b566"/>${glint(82, 34, 7)}`),
    cup: obj(`<path d="M28 30h44l-6 58H34z" fill="${look.mint}"/><path d="M31 48h38l-4 37H35z" fill="#8fbf6a"/><path d="M31 48h38l-1 11q-18 8-36 0z" fill="${CREAM}"/>${box2(37, 52, 12, 12, "#fff", 3, ' opacity=".75"')}${box2(51, 62, 11, 11, "#fff", 3, ' opacity=".65"')}${box2(24, 24, 52, 9, GOLD, 4)}<path d="M56 4l8 1-7 24h-7z" fill="${LEAF}"/>${blade(28, 22, -30, LEAF, 10)}${glint(82, 44, 7)}`),
    pin: obj(`${box2(16, 40, 68, 48, WHITE, 4)}${box2(12, 28, 76, 16, EM, 4)}${spread(5, (n) => `<path d="M${12 + n * 15.2} 42h15.2v4a7.6 8 0 0 1-15.2 0z" fill="${n % 2 ? WHITE : LEAF}"/>`)}${box2(24, 56, 24, 22, look.glass, 3)}${trim(24, 56, 24, 22, 2.5, GOLD, 3)}<path d="${arch(56, 54, 20, 34)}" fill="${EM}"/>${dot(71, 72, 2.2, SHINE)}<text x="50" y="39" text-anchor="middle" fill="${SHINE}" font-family="Gaegu" font-weight="700" font-size="13">café</text>${bloom(30, 79, 4, SHINE, WHITE)}${box2(12, 86, 76, 5, GOLD, 2)}`),
    music: obj(`${box2(44, 40, 12, 40, WHITE, 5)}${box2(42, 76, 16, 12, GOLD, 4)}${dot(50, 28, 22, look.glass)}${dot(50, 28, 15, WHITE)}<path d="M50 17l3 8 8 1-6 6 2 8-7-4-7 4 2-8-6-6 8-1z" fill="${SHINE}"/>${box2(38, 46, 24, 7, GOLD, 3)}${glint(20, 24, 8)}${glint(83, 18, 6)}<path d="M76 46l12-3v18a5 4 0 1 1-3-4v-8l-6 2v14a5 4 0 1 1-3-4z" fill="${GOLD}"/>`),
    hat: obj(`${box2(16, 70, 68, 9, "#8a5a35", 2)}${box2(20, 60, 60, 10, LEAF, 2)}${box2(14, 79, 72, 9, EM, 2)}${box2(22, 51, 56, 9, WHITE, 2)}${box2(26, 70, 6, 9, SHINE)}${box2(66, 60, 6, 10, SHINE)}<g fill="${GOLD}">${trim(24, 26, 22, 22, 3.5, GOLD, 11)}${trim(52, 26, 22, 22, 3.5, GOLD, 11)}${box2(45, 34, 8, 3, GOLD)}</g>${glint(82, 34, 8)}`),
    film: obj(`${dot(38, 50, 32, EM)}${dot(38, 50, 27, LEAF)}${spread(5, (n) => `<circle cx="38" cy="34" r="8" fill="${WHITE}" transform="rotate(${n * 72} 38 50)"/>`)}${dot(38, 50, 5, SHINE)}${box2(52, 56, 40, 32, WHITE, 4)}<path d="M52 56l38-10 3 9-40 10z" fill="${DEEP}"/><path d="M60 54l7 7 6-2-7-7zM74 50l7 7 6-2-7-7z" fill="${WHITE}"/>${box2(58, 68, 28, 4, GOLD, 2)}${box2(58, 77, 20, 4, GOLD, 2)}`),
    vinyl: obj(`${dot(62, 50, 32, "#1c2a26")}${trim(36, 24, 52, 52, 1.5, "#4b5e57", 26)}${dot(62, 50, 11, SHINE)}${dot(62, 50, 3, DEEP)}${box2(10, 24, 58, 62, WHITE, 5)}${trim(15, 29, 48, 52, 2.5, GOLD, 4)}${bloom(39, 52, 9, LEAF, SHINE)}${blade(24, 68, -35, EM, 9)}${blade(54, 68, 35, EM, 9)}`),
    portrait: obj(`${box2(20, 8, 60, 76, GOLD, 8)}${box2(25, 13, 50, 66, SHINE, 5)}${box2(29, 17, 42, 58, look.glass, 3)}${dot(50, 38, 11, "#e9c7a4")}<path d="M38 36q0-15 12-15t12 15q-6-8-12-7t-12 7z" fill="#d8d8d8"/>${trim(42, 34, 8, 8, 1.6, DEEP, 4)}${trim(51, 34, 8, 8, 1.6, DEEP, 4)}<path d="M31 75q2-24 19-24t19 24z" fill="${EM}"/><path d="M45 53l5 12 5-12z" fill="${WHITE}"/><path d="M48 57h4l2 14-4 4-4-4z" fill="${GOLD}"/>${box2(30, 84, 40, 6, GOLD, 3)}${bow(50, 8, .65, EM)}`),
    book: obj(`<path d="M6 34q24-12 44 2q20-14 44-2v48q-22-10-44 2q-22-12-44-2z" fill="${EM}"/><path d="M10 32q22-10 40 3v44q-20-11-40-3z" fill="${WHITE}"/><path d="M90 32q-22-10-40 3v44q20-11 40-3z" fill="${CREAM}"/>${spread(4, (n) => `<path d="M17 ${41 + n * 8}q13-4 26 2v3q-13-6-26-2zM83 ${41 + n * 8}q-13-4-26 2v3q13-6 26-2z" fill="${GOLD}" opacity=".75"/>`)}<path d="M62 30h9v38l-4.500-6-4.500 6z" fill="${LEAF}"/>${glint(50, 16, 10)}`),
    jar: obj(`${box2(24, 28, 52, 60, look.mint, 16)}${spread(5, (n) => `${oval(38 + (n % 3) * 12, 80 - n * 6, 11, 4.500, GOLD)}${oval(38 + (n % 3) * 12, 78 - n * 6, 11, 4.500, SHINE)}`)}${box2(30, 20, 40, 11, GOLD, 4)}${box2(26, 44, 48, 16, EM, 3)}<text x="50" y="56" text-anchor="middle" fill="${WHITE}" font-family="Gaegu" font-weight="700" font-size="12">share</text>${oval(82, 82, 11, 5, SHINE)}${blade(52, 12, -50, LEAF, 9)}${blade(64, 12, 50, LEAF, 9)}${box2(30, 34, 5, 34, "#fff", 2, ' opacity=".7"')}`)
  };

  function icon(name) {
    const shapes = {
      moon: '<path d="M27 6a18 18 0 1 0 15 27c-14 3-24-12-15-27z"/>',
      wand: '<rect x="4" y="27" width="34" height="8" rx="4" transform="rotate(-40 21 31)"/><path d="M36 4l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>',
      star: '<path d="M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z"/>',
      heart: '<path d="M24 43C-6 24 8 1 24 14C40 1 54 24 24 43z"/>',
      bread: '<path d="M6 34c0-14 8-22 18-22s18 8 18 22c-5 4-9 0-11-4c-3 6-11 6-14 0c-2 4-6 8-11 4z"/>',
      cup: '<path d="M10 14h28l-4 30H14zM8 8h32v5H8z"/><rect x="27" y="1" width="4" height="12" rx="2" transform="rotate(18 29 7)"/>',
      pin: '<path fill-rule="evenodd" d="M24 3c9 0 16 7 16 16c0 11-16 26-16 26S8 30 8 19C8 10 15 3 24 3zm0 10a6 6 0 1 0 0 12a6 6 0 0 0 0-12z"/>',
      music: '<path d="M18 8l24-5v29a7 6 0 1 1-5-6V13l-14 3v22a7 6 0 1 1-5-6z"/>',
      film: '<path fill-rule="evenodd" d="M4 10h40v30H4zm5 4v5h5v-5zm0 17v5h5v-5zm25-17v5h5v-5zm0 17v5h5v-5zM18 17v16h12V17z"/>',
      book: '<path d="M3 10q11-5 19 1v30q-8-6-19-1zM45 10q-11-5-19 1v30q8-6 19-1z"/>',
      leaf: '<path d="M8 40C4 18 18 6 42 6c2 24-10 38-28 34l-6 6z"/>',
      peak: '<path d="M2 42L18 12l8 14 6-9 14 25z"/>',
      wave: '<path d="M3 22q8-10 16 0t16 0q5-6 10-3v8q-8 8-16 0t-16 0q-5 6-10 3zM3 36q8-10 16 0t16 0q5-6 10-3v8q-8 8-16 0t-16 0q-5 6-10 3z"/>',
      sun: `<circle cx="24" cy="24" r="10"/>${spread(8, (n) => `<rect x="21.5" y="2" width="5" height="9" rx="2.5" transform="rotate(${n * 45} 24 24)"/>`)}`,
      list: '<circle cx="9" cy="12" r="4"/><circle cx="9" cy="24" r="4"/><circle cx="9" cy="36" r="4"/><rect x="17" y="9" width="27" height="6" rx="3"/><rect x="17" y="21" width="27" height="6" rx="3"/><rect x="17" y="33" width="27" height="6" rx="3"/>',
      cake: '<rect x="6" y="24" width="36" height="20" rx="4"/><path d="M6 24q4-10 9 0q4 8 9 0q5-8 9 0q5 9 9 0v-6H6z"/><rect x="21" y="6" width="6" height="12" rx="3"/>',
      rain: '<path d="M12 28a9 9 0 0 1 1-18a12 12 0 0 1 22 1a9 9 0 0 1 1 17z"/><rect x="13" y="32" width="5" height="12" rx="2.5" transform="rotate(16 15 38)"/><rect x="23" y="33" width="5" height="12" rx="2.5" transform="rotate(16 25 39)"/><rect x="33" y="32" width="5" height="12" rx="2.5" transform="rotate(16 35 38)"/>',
      chat: '<path d="M6 8h36v26H22L10 44v-10H6z"/>',
      phone: '<path d="M12 4l10 4-3 10q4 9 11 11l8-6 8 9-7 11C20 44 4 24 4 10z"/>',
      house: '<path d="M24 4l22 20h-6v20H29V30H19v14H8V24H2z"/>',
      paw: '<ellipse cx="24" cy="32" rx="13" ry="11"/><circle cx="9" cy="22" r="5.5"/><circle cx="18" cy="11" r="5.5"/><circle cx="31" cy="11" r="5.5"/><circle cx="39" cy="22" r="5.5"/>',
      cat: '<path d="M8 4l11 9h10L40 4l2 22c0 24-36 24-36 0z"/>',
      pen: '<path d="M32 4l12 12-24 24-15 5 3-15z"/>',
      keys: '<path fill-rule="evenodd" d="M3 12h42v26H3zm5 5v5h6v-5zm11 0v5h6v-5zm11 0v5h6v-5zM12 28v5h24v-5z"/>',
      flower: `${spread(5, (n) => `<circle cx="24" cy="12" r="9" transform="rotate(${n * 72} 24 24)"/>`)}<circle cx="24" cy="24" r="7" fill="#ffd36e"/>`
    };
    return `<svg viewBox="0 0 48 48" aria-hidden="true" fill="currentColor">${shapes[name]}</svg>`;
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
    box.querySelector(".vn-cases").innerHTML = cases.map((shop) => `<article class="vn-case" data-case="${shop.key}">
      <svg class="vn-pediment" viewBox="0 0 260 62" aria-hidden="true"><path d="M0 62V48q0-10 14-10h44q14-36 72-36t72 36h44q14 0 14 10v14z" fill="${GOLD}"/><path d="M10 62V52q0-6 8-6h46q10-34 66-34t66 34h46q8 0 8 6v10z" fill="${WHITE}"/><g class="vn-knot">${bow(130, 26, 1, EM).replace(/fill="[^"]*"/, "")}</g>${glint(40, 24, 9, GOLD)}${glint(220, 24, 9, GOLD)}</svg>
      <div class="vn-glasscase"><h3>${shop.title}</h3><ul>${shop.items.map(([mark, label, value]) => `<li><button type="button" class="vn-item">${goods[mark]}<span class="vn-price"><small>${label}</small><b>${value}</b></span></button></li>`).join("")}</ul><p class="vn-note">${shop.note}</p></div>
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
      Sound.ding();
    } else Sound.pop();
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
    Sound.bell();
  }

  function ranking() {
    return board.concat(sample.map((entry) => ({ ...entry, sample: true }))).sort((a, b) => b.score - a.score);
  }

  function cake(place) {
    const tiers = [[[20, 128, 160, 54], [42, 78, 116, 50], [64, 34, 72, 44]], [[28, 128, 144, 54], [54, 78, 92, 50]], [[36, 128, 128, 54]]][place];
    const tone = [[SHINE, "#fffdf7"], [LEAF, "#fffdf7"], ["#fbf6e8", GOLD]][place];
    const drip = (x, y, w) => `<path d="M${x} ${y + 8}q0-8 8-8h${w - 16}q8 0 8 8v5${spread(Math.floor(w / 18), (n) => `q-4 ${n % 2 ? 4 : 18}-9 ${n % 2 ? 2 : 3}t-9-4`)}z" fill="${tone[1]}"/>`;
    const layers = tiers.map(([x, y, w, h], level) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${level % 2 ? "#fbf6e8" : tone[0]}"/>${drip(x, y, w)}${spread(Math.floor(w / 17), (n) => `<rect x="${x + 9 + n * 17}" y="${y + h - 17 - (n % 2) * 9}" width="8" height="3.6" rx="1.8" fill="${[GOLD, EM, SHINE, LEAF][n % 4]}" transform="rotate(${n * 47 % 90 - 45} ${x + 13 + n * 17} ${y + h - 15 - (n % 2) * 9})"/>`)}<rect x="${x}" y="${y + h - 7}" width="${w}" height="7" rx="3.5" fill="${level % 2 ? GOLD : EM}"/>`).join("");
    const ledge = tiers[Math.max(0, tiers.length - 2)];
    const candles = [ledge[0] + 9, ledge[0] + ledge[2] - 15].map((x, n) => `<rect x="${x}" y="${ledge[1] - 22}" width="6" height="24" rx="2.5" fill="${n ? EM : GOLD}"/><g class="vn-flame" style="animation-delay:-${n * .3}s"><path d="M${x + 3} ${ledge[1] - 39}q8 10 0 16q-8-6 0-16z" fill="#ffd36e"/></g><circle cx="${x + 3}" cy="${ledge[1] - 30}" r="12" fill="#ffe29a" opacity=".25"/>`).join("");
    const badge = tiers[0][1] + 28;
    return `<svg class="vn-sweet" viewBox="0 -10 200 210" aria-hidden="true"><ellipse cx="100" cy="194" rx="96" ry="7" fill="${look.ground}" opacity=".2"/><path d="M78 182h44l8 12H70z" fill="#e0b04a"/><rect x="6" y="178" width="188" height="10" rx="5" fill="#f4cf7a"/>${layers}${candles}<circle cx="100" cy="${badge}" r="19" fill="#fff8ee"/><text x="100" y="${badge + 9}" text-anchor="middle">${place + 1}</text></svg>`;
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
      Sound.ding();
    } else Sound.pop();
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
    if (score >= 4) Sound.cheer();
    else Sound.bell();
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
    Sound.hush(music, 0);
    if (!music) return;
    player = setInterval(() => {
      if (document.hidden) return;
      tunes[beat % tunes.length].forEach((key) => Sound.note(440 * 2 ** ((key - 69) / 12), .055));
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
    scene.querySelector('[data-slot="pup"]').setAttribute("href", `img/${Closet.pupName()}.webp`);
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
    Sound.hush(false);
  }

  const scrollTo = (node, block) => node.scrollIntoView({ behavior: still.matches ? "auto" : "smooth", block });

  function act(node) {
    const what = node.dataset.act;
    if (what === "dress") {
      Sound.click();
      Closet.open();
    } else if (what === "pup") {
      Sound.bark();
      node.classList.remove("hop");
      void node.getBoundingClientRect();
      node.classList.add("hop");
      speak("Cora: woof! (This sofa is mine.)");
    } else if (what === "mirror") {
      Sound.ding();
      speak("Mirror check. Cute. Tap Try on to change.");
    } else if (what === "sign") {
      Sound.bell();
      const text = node.querySelector(".vn-open");
      text.textContent = text.textContent === "OPEN" ? "HELLO" : "OPEN";
      node.classList.remove("swing");
      void node.getBoundingClientRect();
      node.classList.add("swing");
    } else if (what === "till") {
      Sound.ding();
      node.classList.remove("hop");
      void node.getBoundingClientRect();
      node.classList.add("hop");
      speak("Ka-ching! Paid in compliments.");
    }
  }

  box.addEventListener("click", (event) => {
    const spot = event.target.closest("[data-act]");
    if (spot) return act(spot);
    if (event.target.closest('[data-slot="girl"]')) {
      Sound.pop();
      return speak(chatter[Math.floor(Math.random() * chatter.length)]);
    }
    const button = event.target.closest("button");
    if (!button) return;
    const data = button.dataset;
    if (button.classList.contains("vn-item")) {
      Sound.pop();
      button.classList.remove("lift");
      void button.offsetWidth;
      button.classList.add("lift");
      burst(button, "star", 8);
    } else if (data.go) {
      Sound.click();
      if (data.go === "dress") return Closet.open();
      scrollTo(box.querySelector(`[data-part="${data.go}"]`), "start");
      if (data.go === "quiz") rise();
    } else if (data.side !== undefined) match(Number(data.side), button);
    else if (button.classList.contains("vn-reset")) {
      Sound.click();
      compare();
    } else if (data.answer) answer(Number(data.answer));
    else if (button.classList.contains("vn-again")) {
      Sound.click();
      entry();
    } else if (button.classList.contains("vn-winner")) {
      Sound.cheer();
      burst(button, "heart", 9);
      party(24);
    } else if (button.classList.contains("vn-music")) {
      if (Sound.muted) return speak("The sound is off. Turn it on with the button up there.");
      music = !music;
      keep("salsof-about-music", [music]);
      label();
      play();
    }
  });
  box.addEventListener("keydown", (event) => {
    const spot = event.target.closest("[data-act]");
    if (!spot || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    act(spot);
  });
  box.querySelector(".vn-card").addEventListener("submit", (event) => {
    event.preventDefault();
    challenger = event.target.elements.player.value.trim() || "Guest";
    Sound.click();
    begin();
  });
  label();
  Closet.watch(() => !box.hidden && mirrorLook());
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => entries.some((seen) => seen.isIntersecting) && rise(), { threshold: .35 }).observe(box.querySelector(".vn-podium"));
  } else box.querySelector(".vn-podium").classList.add("up");
  window.addEventListener("resize", () => !box.hidden && fit() && room3d());
  new MutationObserver(() => room.hidden && !box.hidden && leave()).observe(room, { attributes: true, attributeFilter: ["hidden"] });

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
})();
