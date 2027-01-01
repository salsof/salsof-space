const Closet = (() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = matchMedia("(max-width: 760px)");
  const item = (id, name, tags, color = "") => ({ id, name, tags: tags.split(" "), color });
  const slots = {
    hijab: {
      name: "Hijab",
      view: "30 0 460 470",
      items: [
        item("cream", "Cream", "campus cafe chill", "cream"),
        item("ivory", "Ivory drape", "cafe party", "cream"),
        item("navy", "Navy", "campus party", "navy"),
        item("black", "Black", "campus party", "black"),
        item("sage", "Sage", "campus chill", "sage"),
        item("pink", "Dusty pink", "cafe party chill", "pink"),
        item("sky", "Sky blue", "cafe chill", "sky"),
        item("mocha", "Mocha", "campus cafe", "mocha")
      ]
    },
    top: {
      name: "Tops",
      view: "80 390 360 270",
      items: [
        item("tweed", "Cream tweed", "campus party", "cream"),
        item("beige", "Beige blazer", "campus cafe", "mocha"),
        item("bow", "Black blazer and bow", "campus party", "black"),
        item("alma", "Almamater blazer", "campus party", "navy"),
        item("shirt", "Blue stripe shirt", "campus cafe chill", "sky"),
        item("collar", "Collared black knit", "campus cafe", "black"),
        item("stripe", "Striped zip knit", "cafe chill", "navy"),
        item("vest", "Denim vest", "campus cafe", "sky"),
        item("hoodie", "Sage hoodie", "chill cafe", "sage"),
        item("apron", "Denim apron", "chill cafe", "sky"),
        item("gamis", "Rose gamis", "party", "pink"),
        item("satin", "Navy satin dress", "party", "navy"),
        item("batik", "Batik shirt", "campus party", "mocha"),
        item("lilac", "Lilac varsity", "campus chill", "lilac"),
        item("trench", "Trench coat", "campus cafe", "mocha"),
        item("puffer", "Cream puffer", "cafe chill", "cream"),
        item("pajama", "Pink pajamas", "chill", "pink"),
        item("blouse", "Bow blouse", "cafe party campus", "butter"),
        item("white", "White knit", "campus party chill", "cream"),
        item("butter", "Butter knit", "cafe chill", "butter"),
        item("navy", "Navy knit", "campus party", "navy"),
        item("pink", "Pink knit", "cafe chill", "pink"),
        item("sage", "Sage knit", "campus chill", "sage"),
        item("lilac", "Lilac knit", "cafe chill", "lilac"),
        item("black", "Black knit", "campus party", "black")
      ]
    },
    outer: {
      name: "Outer",
      view: "80 390 360 270",
      items: [
        item("none", "No outer", "campus cafe party chill"),
        item("maroon", "Maroon cardigan", "cafe party", "maroon"),
        item("navy", "Navy cardigan", "campus party", "navy"),
        item("sage", "Sage cardigan", "campus cafe chill", "sage"),
        item("mustard", "Mustard cardigan", "cafe chill", "mustard")
      ]
    },
    bottom: {
      name: "Bottoms",
      view: "90 520 340 300",
      items: [
        item("low-jeans", "Jeans and sneakers", "campus cafe chill", "sky"),
        item("low-trousers", "Cream trousers", "campus cafe party", "cream"),
        item("low-widegrey", "Grey wide trousers", "campus party", "black"),
        item("low-jogger", "Joggers", "chill", "cream"),
        item("low-boots", "Wide pants and boots", "campus party", "black"),
        item("low-dotwhite", "White polka skirt", "cafe chill", "cream"),
        item("low-dotblack", "Black polka skirt", "campus party", "black"),
        item("low-floral", "Floral skirt", "cafe party chill", "pink"),
        item("low-pleat", "Blue pleated skirt", "campus cafe party", "sky"),
        item("skirt-brown", "Brown plaid", "cafe party", "mocha"),
        item("skirt-navy", "Navy plaid", "campus party", "navy"),
        item("skirt-grey", "Grey plaid", "campus party chill", "black"),
        item("skirt-rose", "Rose plaid", "cafe party", "pink"),
        item("pants-cream", "Cream pants", "campus cafe", "cream"),
        item("pants-denim", "Denim pants", "campus cafe chill", "sky"),
        item("pants-charcoal", "Charcoal pants", "campus chill", "black"),
        item("pants-khaki", "Khaki pants", "campus chill", "mocha"),
        item("pants-black", "Black pants", "campus party", "black")
      ]
    },
    shoes: {
      name: "Shoes",
      view: "120 690 280 140",
      items: [
        item("match", "Outfit pair", "campus cafe party chill"),
        item("maryjane", "Mary janes", "cafe party"),
        item("white", "White flats", "campus chill"),
        item("brown", "Brown flats", "campus cafe chill"),
        item("black", "Black flats", "campus party"),
        item("pink", "Pink flats", "cafe party")
      ]
    },
    head: {
      name: "Head",
      extra: true,
      items: [item("none", "Nothing", ""), item("beanie", "Beanie", ""), item("bucket", "Bucket hat", ""), item("beret", "Beret", ""), item("phones", "Headphones", "")]
    },
    headTone: { name: "Head color", extra: true, swatch: true, items: [] },
    neck: {
      name: "Neck",
      extra: true,
      items: [item("none", "Nothing", ""), item("scarf", "Knit scarf", "")]
    },
    neckTone: { name: "Scarf color", extra: true, swatch: true, items: [] },
    bag: {
      name: "Bag",
      extra: true,
      items: [item("none", "Nothing", ""), item("cross", "Sling bag", ""), item("handbag", "Blue handbag", ""), item("backpack", "Backpack", "")]
    }
  };
  const tones = [["cream", "Cream", "#efe2cc"], ["maroon", "Maroon", "#9a4150"], ["navy", "Navy", "#46578a"], ["sage", "Sage", "#a5bb9a"], ["pink", "Pink", "#e7aab4"], ["lilac", "Lilac", "#c3b4e2"]];
  slots.headTone.items = tones.map(([id, name]) => item(id, name, ""));
  slots.neckTone.items = tones.map(([id, name]) => item(id, name, ""));
  const core = Object.keys(slots).filter((slot) => !slots[slot].extra);
  const views = { beanie: "40 -90 440 340", bucket: "20 -20 480 330", beret: "70 -70 440 300", phones: "20 -20 480 370", scarf: "130 355 260 200", cross: "170 400 270 260", handbag: "350 550 160 190", backpack: "120 370 280 250" };
  const makeup = [
    { id: "blush", name: "Blush", shades: [["Rose", "#f0718c"], ["Peach", "#f58c62"], ["Berry", "#cf4f7c"]] },
    { id: "lip", name: "Lip tint", shades: [["Pink", "#e4577a"], ["Coral", "#ea6450"], ["Berry", "#a52f55"]] },
    { id: "mascara", name: "Mascara", shades: [["Black", "#24140f"], ["Brown", "#7a4a30"], ["Plum", "#6b2363"]] },
    { id: "concealer", name: "Concealer", shades: [["Light", "#fff0de"], ["Peach", "#ffd2ae"], ["Honey", "#f7c58f"]] },
    { id: "glow", name: "Highlighter", shades: [["Pearl", "#ffffff"], ["Gold", "#ffe08a"], ["Pink", "#ffc8e4"]] }
  ];
  const themes = {
    campus: { name: "Campus day", asks: ["Morning class, then a division meeting.", "Lab assistant duty. Neat but comfy, please.", "A long organisation day on campus."] },
    cafe: { name: "Café date", asks: ["Iced matcha with a friend.", "Snack hunting all afternoon.", "A quiet corner table and a new book."] },
    party: { name: "Party, graduation, competition", asks: ["Graduation photos today!", "Final pitch at a case competition.", "A friend's birthday dinner."] },
    chill: { name: "Picnic, concert, home", asks: ["Picnic in the garden.", "Concert night with the girls.", "A slow day at home."] }
  };
  const fresh = () => ({ hijab: "cream", top: "butter", outer: "maroon", bottom: "skirt-brown", shoes: "maryjane", head: "none", headTone: "cream", neck: "none", neckTone: "cream", bag: "none", face: {} });
  const outfits = new Set(["tweed", "beige", "bow", "alma", "shirt", "collar", "stripe", "vest", "hoodie", "apron", "gamis", "satin", "batik", "lilac", "trench", "puffer", "pajama"]);
  const dresses = new Set(["gamis", "satin", "pajama"]);
  const tidy = (worn, changed = "top") => {
    if (outfits.has(worn.top)) {
      if (changed === "outer" && worn.outer !== "none") worn.top = "white";
      else if (changed === "bottom" && dresses.has(worn.top)) worn.top = "white";
      else if (changed === "shoes" && worn.top === "pajama") worn.top = "white";
      else worn.outer = "none";
    }
    if (changed === "bottom" && worn.bottom.startsWith("low-")) worn.shoes = "match";
    if (worn.shoes === "match" && !worn.bottom.startsWith("low-")) worn.shoes = "maryjane";
    return worn;
  };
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
  const valid = (look) => {
    const safe = fresh();
    Object.keys(slots).forEach((slot) => {
      if (slots[slot].items.some((entry) => entry.id === look?.[slot])) safe[slot] = look[slot];
    });
    makeup.forEach((product) => {
      const shade = look?.face?.[product.id];
      if (product.shades[shade]) safe.face[product.id] = shade;
    });
    return tidy(safe);
  };

  const look = valid(read("salsof-closet-look"));
  let saved = read("salsof-closet-book", []).slice(0, 8).map(valid);
  let tab = "hijab";
  let mode = "free";
  let mission = null;
  let verdict = null;
  let sayTimer = 0;
  let serial = 0;
  let listener = () => {};

  const root = document.createElement("div");
  root.id = "closet";
  root.hidden = true;
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-modal", "true");
  root.setAttribute("aria-label", "Dress up game");

  const picture = (name, extra = "") => `<image href="img/dg-${name}.webp" width="520" height="820"${name.startsWith("acc-") ? ' y="-100"' : ""}${extra}/>`;

  const layers = (worn) => {
    const [kind, tone] = worn.bottom.split("-");
    const low = kind === "low";
    const full = outfits.has(worn.top);
    const long = dresses.has(worn.top);
    const slippers = worn.top === "pajama";
    const paired = worn.shoes === "match";
    const shoes = worn.shoes === "maryjane" ? "brown" : long && paired ? (worn.top === "satin" ? "black" : "white") : worn.shoes;
    const names = [full || low ? "bare" : "body"];
    if (!long) {
      if (full || low) names.push(`waist-${worn.bottom}`);
      if (low) names.push(worn.bottom);
      else names.push(`pants-${kind === "pants" ? tone : "cream"}`);
    }
    if (!slippers) names.push(paired && !long ? `foot-${tone}` : `shoes-${shoes}`);
    if (!long) {
      if (kind === "skirt") names.push(worn.bottom);
      if (worn.shoes === "maryjane") names.push("maryjane");
    }
    if (full) names.push(`wear-${worn.top}`);
    else {
      names.push(`top-${worn.top === "blouse" ? "butter" : worn.top}`);
      if (worn.top === "blouse") names.push("blouse");
      if (worn.outer !== "none") names.push(`cardigan-${worn.outer}`);
    }
    if (worn.bag === "backpack" || worn.bag === "cross") names.push(`acc-${worn.bag}`);
    names.push(`hijab-${worn.hijab === "ivory" ? "cream" : worn.hijab}`);
    if (worn.hijab === "ivory") names.push("ivory");
    if (worn.neck === "scarf") names.push(`acc-scarf-${worn.neckTone}`);
    if (worn.bag === "handbag") names.push("acc-handbag");
    return names;
  };

  const paint = (face) => {
    const id = (serial += 1);
    const parts = [];
    const shade = (key) => makeup.find((product) => product.id === key).shades[face[key]][1];
    const soft = (key, tone, peak) => `<radialGradient id="dg-${key}-${id}"><stop offset="0" stop-color="${tone}" stop-opacity="${peak}"/><stop offset=".6" stop-color="${tone}" stop-opacity="${peak * .65}"/><stop offset="1" stop-color="${tone}" stop-opacity="0"/></radialGradient>`;
    const oval = (key, x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#dg-${key}-${id})"/>`;
    if (face.concealer !== undefined) parts.push(soft("c", shade("concealer"), .8) + oval("c", 184, 298, 24, 7) + oval("c", 334, 298, 24, 7) + oval("c", 259, 172, 30, 17));
    if (face.blush !== undefined) parts.push(soft("b", shade("blush"), .85) + oval("b", 157, 325, 31, 18) + oval("b", 362, 325, 31, 18));
    if (face.lip !== undefined) parts.push(`<path d="M236 322q12-5 23 1q11-6 23-1q-6 16-23 16q-17 0-23-16z" fill="${shade("lip")}"/><ellipse cx="260" cy="331" rx="7" ry="2.4" fill="#fff" opacity=".5"/>`);
    if (face.mascara !== undefined) parts.push(`<g fill="${shade("mascara")}"><path d="M148 246q-12-4-19-15q12 4 24 7zM146 257q-12 0-21-8q13 0 23 1zM155 236q-9-8-12-19q9 9 20 13z"/><path d="M370 246q12-4 19-15q-12 4-24 7zM372 257q12 0 21-8q-13 0-23 1zM363 236q9-8 12-19q-9 9-20 13z"/></g>`);
    if (face.glow !== undefined) {
      const tone = shade("glow");
      const spark = (x, y, r) => `<path fill="#fff" d="M${x} ${y - r}q${r * .2} ${r * .8} ${r} ${r}q-${r * .8} ${r * .2}-${r} ${r}q-${r * .2}-${r * .8}-${r}-${r}q${r * .8}-${r * .2} ${r}-${r}z"/>`;
      parts.push(soft("g", tone, .9) + oval("g", 150, 321, 13, 6) + oval("g", 370, 321, 13, 6) + oval("g", 259, 289, 7, 8) + spark(143, 327, 5) + spark(378, 327, 6) + spark(262, 286, 4));
    }
    return parts.join("");
  };

  const inside = (worn) => layers(worn).map((name) => picture(name)).join("") + paint(worn.face) + `<g class="dg-lids">${picture("blink")}</g>` + (worn.head && worn.head !== "none" ? picture(`acc-${worn.head}-${worn.headTone}`) : "");
  const portrait = (worn = look) => `<svg class="dg-portrait" viewBox="${worn.head && worn.head !== "none" ? "0 -90 520 910" : "0 0 520 820"}" aria-hidden="true">${inside(worn)}</svg>`;

  const pupName = (worn = look) => {
    const key = worn.outer !== "none" ? worn.outer : slots.hijab.items.find((entry) => entry.id === worn.hijab).color;
    return `dg-cora-${key}`;
  };

  const none = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#cdbfa6" d="M24 6a18 18 0 1 1 0 36a18 18 0 0 1 0-36zm0 7a11 11 0 0 0-6 2l15 15a11 11 0 0 0-9-17zm-9 5a11 11 0 0 0 15 15z"/></svg>';

  const thumb = (slot, id) => {
    let names;
    let view = slots[slot].view;
    if (dresses.has(id)) view = "80 390 360 360";
    if (slot === "head" || slot === "neck" || slot === "bag") {
      if (id === "none") return none;
      const tone = slot === "head" ? look.headTone : look.neckTone;
      return `<svg viewBox="${views[id]}" aria-hidden="true">${picture(slot === "bag" ? `acc-${id}` : `acc-${id}-${tone}`)}</svg>`;
    }
    if (slot === "hijab") names = id === "ivory" ? ["body", "hijab-cream", "ivory"] : ["body", `hijab-${id}`];
    else if (slot === "top") names = id === "blouse" ? ["top-butter", "blouse"] : [outfits.has(id) ? `wear-${id}` : `top-${id}`];
    else if (slot === "outer") names = id === "none" ? [] : [`cardigan-${id}`];
    else if (slot === "bottom") names = [id];
    else if (id === "match") names = [`foot-${look.bottom.slice(4)}`];
    else names = [id === "maryjane" ? "maryjane" : `shoes-${id}`];
    if (!names.length) return none;
    return `<svg viewBox="${view}" aria-hidden="true">${names.map((name) => picture(name)).join("")}</svg>`;
  };

  const scenery = () => {
    const wood = "#d3bc98";
    const cream = "#fbf6ec";
    const deep = "#e4ebf8";
    const gold = "#cbaa68";
    const tones = ["#b9a9dc", "#aebfe4", "#efdfb0", "#8aa3c9", "#ded5f0", "#536b96", "#f7f1e6"];
    const hanger = (x, y, n, dress) => `<rect x="${x - 2}" y="${y - 14}" width="4" height="14" rx="2" fill="${gold}"/><path d="M${x - 24} ${y + 12}L${x} ${y - 3}L${x + 24} ${y + 12}z" fill="${gold}"/><path d="M${x - 23} ${y + 10}h46l${dress ? "14 150h-74" : "4 92h-54"}z" fill="${tones[n % tones.length]}"/><path d="M${x - 8} ${y + 10}h16l-8 13z" fill="${cream}"/>`;
    const bag = (x, y, tone) => `<path d="M${x - 17} ${y - 34}q0-22 17-22t17 22h-7q-1-14-10-14t-10 14z" fill="${gold}"/><rect x="${x - 30}" y="${y - 38}" width="60" height="38" rx="12" fill="${tone}"/><circle cx="${x}" cy="${y - 24}" r="5" fill="${gold}"/>`;
    const shoe = (x, y, tone) => [0, 34].map((d) => `<path d="M${x + d} ${y}v-13q0-6 6-6h5q2 8 12 10q6 2 4 9z" fill="${tone}"/>`).join("");
    const box = (x, y, w, h, tone) => `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="8" fill="${tone}"/><rect x="${x - 4}" y="${y - h - 9}" width="${w + 8}" height="13" rx="6" fill="${tone}"/><rect x="${x + w / 2 - 6}" y="${y - h}" width="12" height="${h}" fill="${cream}"/>`;
    const shelf = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="14" rx="6" fill="${wood}"/><rect x="${x + 6}" y="${y + 14}" width="${w - 12}" height="8" rx="4" fill="#000" opacity=".07"/>`;
    const cabinet = (x, inner) => `<rect x="${x - 10}" y="140" width="300" height="722" rx="22" fill="#000" opacity=".06"/><rect x="${x}" y="134" width="280" height="728" rx="20" fill="${cream}"/><rect x="${x + 16}" y="150" width="248" height="696" rx="14" fill="${deep}"/><rect x="${x - 8}" y="122" width="296" height="30" rx="14" fill="${wood}"/>${inner(x)}`;
    const drawers = (x) => [0, 1].map((row) => [0, 1].map((col) => `<rect x="${x + 24 + col * 118}" y="${700 + row * 70}" width="114" height="62" rx="10" fill="${cream}"/><rect x="${x + 63 + col * 118}" y="${726 + row * 70}" width="36" height="9" rx="4.5" fill="${gold}"/>`).join("")).join("");
    const rail = (x, shift) => shelf(x + 16, 262, 248) + box(x + 34, 262, 76, 52, "#b9a9dc") + box(x + 122, 262, 58, 70, "#aebfe4") + box(x + 194, 262, 54, 42, "#8aa3c9") + `<rect x="${x + 20}" y="318" width="240" height="11" rx="5.5" fill="${gold}"/>` + [0, 1, 2, 3].map((n) => hanger(x + 58 + n * 55, 344, n + shift, (n + shift) % 3 === 0)).join("") + shelf(x + 16, 650, 248) + bag(x + 74, 650, "#8a5a3c") + bag(x + 196, 650, "#b9a9dc") + drawers(x);
    const shelves = (x) => [262, 390, 518].map((y, n) => shelf(x + 16, y, 248) + (n === 1 ? bag(x + 72, y, "#aebfe4") + bag(x + 142, y, "#efdfb0") + bag(x + 212, y, "#536b96") : n === 0 ? box(x + 40, y, 90, 56, "#ded5f0") + box(x + 160, y, 70, 76, "#efdfb0") : shoe(x + 36, y, "#8a5a3c") + shoe(x + 114, y, "#f7f1e6") + shoe(x + 192, y, "#e3a6ae"))).join("") + shelf(x + 16, 646, 248) + shoe(x + 44, 646, "#36343a") + shoe(x + 156, 646, "#cbaa68") + drawers(x);
    const flowers = (x) => `<path d="M${x - 24} 862l-8-70h64l-8 70z" fill="${cream}"/><rect x="${x - 34}" y="784" width="68" height="14" rx="7" fill="${gold}"/>${[[-26, 750, "#b9a9dc"], [0, 728, "#fbf6ec"], [27, 752, "#efdfb0"], [-6, 766, "#ded5f0"]].map(([dx, y, tone]) => `<ellipse cx="${x + dx}" cy="${y + 20}" rx="9" ry="22" fill="#8aa3c9"/><circle cx="${x + dx}" cy="${y}" r="19" fill="${tone}"/><circle cx="${x + dx}" cy="${y}" r="7" fill="${gold}"/>`).join("")}`;
    const planks = Array.from({ length: 6 }, (_, n) => `<rect x="-3000" y="${884 + n * 34}" width="7000" height="3" fill="#000" opacity=".045"/>`).join("");
    const lamp = `<rect x="497" y="-3000" width="6" height="3062" fill="${gold}"/><path d="M452 104q48-62 96 0z" fill="${gold}"/><ellipse cx="500" cy="106" rx="52" ry="9" fill="#fff3c4"/><circle cx="500" cy="120" r="34" fill="#fff3c4" opacity=".55"/>`;
    return `<rect x="-3000" y="-3000" width="7000" height="3862" fill="#e9f0fa"/><rect x="-3000" y="860" width="7000" height="3000" fill="#e6d8c2"/>${planks}<rect x="-3000" y="846" width="7000" height="18" fill="${cream}"/>${cabinet(-290, shelves)}${cabinet(1010, (x) => rail(x, 2))}${cabinet(20, (x) => rail(x, 0))}${cabinet(700, shelves)}<path d="M336 862V346a164 164 0 0 1 328 0v516z" fill="${gold}"/><path d="M352 862V346a148 148 0 0 1 296 0v516z" fill="#dcebe6"/><path d="M386 330q14-74 82-100l-90 190zM376 520l74-154l22-3l-96 204zM606 760l30-68v-90l-62 158z" fill="#fff" opacity=".45"/>${lamp}<ellipse cx="500" cy="884" rx="236" ry="40" fill="#f6dfd9"/><ellipse cx="500" cy="882" rx="182" ry="29" fill="#fbf0ea"/>${flowers(318)}`;
  };

  const stars = (count) => [1, 2, 3].map((n) => `<svg viewBox="0 0 48 48" class="${n <= count ? "lit" : ""}" style="--n:${n}" aria-hidden="true"><path d="M24 3l6.400 13 14.300 2.100-10.400 10 2.500 14.300L24 35.600l-12.800 6.800 2.500-14.300-10.400-10L17.600 16z"/></svg>`).join("");

  function judge() {
    const theme = mission.theme;
    const covered = (slot) => (slot === "bottom" && dresses.has(look.top)) || (slot === "shoes" && look.top === "pajama");
    const picks = core.map((slot) => (covered(slot) ? item("none", "", "campus cafe party chill") : slots[slot].items.find((entry) => entry.id === look[slot])));
    const hits = picks.filter((entry) => entry.tags.includes(theme)).length;
    const calm = ["cream", "black", "navy", "mocha", ""];
    const visible = [picks[0], look.outer === "none" ? picks[1] : picks[2], picks[3]];
    const accents = new Set(visible.map((entry) => entry.color).filter((color) => !calm.includes(color)));
    const calmed = accents.size <= 1;
    const count = hits >= 4 && calmed ? 3 : hits >= 3 ? 2 : 1;
    const misses = core.filter((slot, n) => !picks[n].tags.includes(theme)).map((slot) => slots[slot].name.toLowerCase());
    let text = "Cora is spinning in circles. Perfect look!";
    if (count < 3 && hits >= 4) text = "Right mood. Try fewer strong colors together.";
    else if (count < 3 && misses.length) text = `Cora would try another pick for ${misses.slice(0, 2).join(" and ")}.`;
    else if (count < 3) text = "Lovely. Try fewer strong colors together.";
    return { count, text };
  }

  const newMission = () => {
    const keys = Object.keys(themes).filter((key) => key !== mission?.theme);
    const theme = keys[Math.floor(Math.random() * keys.length)];
    const asks = themes[theme].asks;
    mission = { theme, ask: asks[Math.floor(Math.random() * asks.length)] };
    verdict = null;
  };

  function board() {
    const card = root.querySelector(".dg-mission");
    card.hidden = mode !== "mission";
    if (card.hidden) return;
    card.innerHTML = verdict
      ? `<div class="dg-stars" role="img" aria-label="${verdict.count} of 3 stars">${stars(verdict.count)}</div><p>${verdict.text}</p><div><button type="button" data-act="again">Keep styling</button><button type="button" class="dg-main" data-act="next">Next mission</button></div>`
      : `<b>${themes[mission.theme].name}</b><p>${mission.ask}</p><div><button type="button" data-act="next">Another one</button><button type="button" class="dg-main" data-act="show">Show Cora</button></div>`;
  }

  function dressFigure(bounce) {
    const figure = root.querySelector(".dg-figure");
    figure.querySelector(".dg-clothes").innerHTML = inside(look);
    root.querySelector(".dg-pup image").setAttribute("href", `img/${pupName()}.webp`);
    if (!bounce || still.matches) return;
    figure.classList.remove("bounce");
    void figure.getBoundingClientRect();
    figure.classList.add("bounce");
    const spot = root.querySelector(".dg-sparks");
    spot.classList.remove("go");
    void spot.getBoundingClientRect();
    spot.classList.add("go");
  }

  function grid() {
    const list = root.querySelector(".dg-grid");
    root.querySelectorAll("[data-tab]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.tab === tab)));
    list.dataset.kind = tab;
    if (tab === "face") {
      list.innerHTML = makeup.map((product) => `<div class="dg-product"><b>${product.name}</b><span>${product.shades.map(([label, tone], n) => `<button type="button" data-make="${product.id}" data-shade="${n}" aria-label="${product.name} ${label}" title="${label}" aria-pressed="${look.face[product.id] === n}" style="--tone:${tone}"></button>`).join("")}</span></div>`).join("") + '<button type="button" class="dg-wipe" data-act="wipe">Wipe it all off</button>';
      return;
    }
    if (tab === "extra") {
      const tile = (slot, entry) => `<button type="button" class="dg-item" data-slot="${slot}" data-id="${entry.id}" aria-pressed="${look[slot] === entry.id}">${thumb(slot, entry.id)}<span>${entry.name}</span></button>`;
      const dots = (slot) => `<div class="dg-tones">${tones.map(([id, name, code]) => `<button type="button" data-slot="${slot}" data-id="${id}" aria-label="${slots[slot].name} ${name}" title="${name}" aria-pressed="${look[slot] === id}" style="--tone:${code}"></button>`).join("")}</div>`;
      const group = (slot) => `<b class="dg-group">${slots[slot].name}</b>${slots[slot].items.map((entry) => tile(slot, entry)).join("")}`;
      list.innerHTML = group("head") + (["none", undefined].includes(look.head) ? "" : dots("headTone")) + group("neck") + (look.neck === "scarf" ? dots("neckTone") : "") + group("bag");
      return;
    }
    if (tab === "book") {
      list.innerHTML = saved.length
        ? saved.map((entry, n) => `<div class="dg-page"><button type="button" data-wear="${n}" aria-label="Wear saved look ${n + 1}">${portrait(entry)}</button><button type="button" class="dg-remove" data-remove="${n}">Remove</button></div>`).join("")
        : '<p class="dg-empty">No saved looks yet. Tap “Save look” and it lands here.</p>';
      return;
    }
    list.innerHTML = slots[tab].items.filter((entry) => entry.id !== "match" || look.bottom.startsWith("low-")).map((entry) => `<button type="button" class="dg-item" data-slot="${tab}" data-id="${entry.id}" aria-pressed="${look[tab] === entry.id}">${thumb(tab, entry.id)}<span>${entry.name}</span></button>`).join("");
  }

  function say(text) {
    clearTimeout(sayTimer);
    const bubble = root.querySelector(".dg-say");
    bubble.textContent = text;
    bubble.classList.add("show");
    sayTimer = setTimeout(() => bubble.classList.remove("show"), 2600);
  }

  const commit = () => {
    keep("salsof-closet-look", look);
    listener();
  };

  const wear = (next, changed) => {
    Object.assign(look, next, { face: { ...(next.face || look.face) } });
    tidy(look, changed);
    Sound.swish();
    verdict = null;
    commit();
    dressFigure(true);
    board();
    grid();
  };

  const frame = () => {
    root.querySelector(".dg-scene").setAttribute("viewBox", narrow.matches ? "190 100 640 820" : "0 130 1000 800");
  };

  const build = () => {
    const tabs = [...core.map((key) => [key, slots[key].name]), ["extra", "Accessories"], ["face", "Makeup"], ["book", "Lookbook"]];
    root.innerHTML = `
      <div class="dg-stage">
        <svg class="dg-scene" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Salsa and Cora in the walk-in closet">
          <g aria-hidden="true">${scenery()}</g>
          <ellipse cx="500" cy="874" rx="104" ry="13" fill="#5b4630" opacity=".18"/>
          <ellipse cx="716" cy="876" rx="66" ry="10" fill="#5b4630" opacity=".18"/>
          <g transform="translate(310 280) scale(.7308)"><g class="dg-figure"><g class="dg-clothes"></g></g></g>
          <g class="dg-pup" transform="translate(618 672)"><image width="196" height="205"/></g>
          <g transform="translate(500 560)"><g class="dg-sparks">${[[-170, -190], [160, -150], [-140, 40], [180, 60], [-60, -300], [90, -290], [-190, -60], [150, 190]].map(([x, y], n) => `<path style="--x:${x}px;--y:${y}px;--n:${n}" d="M0-14Q3-3 14 0Q3 3 0 14Q-3 3-14 0Q-3-3 0-14z"/>`).join("")}</g></g>
        </svg>
        <div class="dg-bar">
          <button type="button" class="dg-back" data-act="close">Back to boutique</button>
          <div class="dg-modes">
            <button type="button" data-mode="free">Free play</button>
            <button type="button" data-mode="mission">Cora's mission</button>
          </div>
        </div>
        <div class="dg-mission" aria-live="polite" hidden></div>
        <p class="dg-say" aria-live="polite"></p>
      </div>
      <div class="dg-panel">
        <h3>Walk-in closet</h3>
        <div class="dg-tabs">${tabs.map(([key, name]) => `<button type="button" data-tab="${key}">${name}</button>`).join("")}</div>
        <div class="dg-grid"></div>
        <div class="dg-foot">
          <button type="button" data-act="shuffle">Surprise me</button>
          <button type="button" class="dg-main" data-act="save">Save look</button>
        </div>
        <small>Mix, match and save your favorite looks.</small>
      </div>`;
  };

  const actions = {
    close: () => close(),
    next: () => {
      Sound.click();
      newMission();
      board();
    },
    show: () => {
      verdict = judge();
      (verdict.count === 3 ? Sound.cheer : Sound.ding)();
      board();
    },
    again: () => {
      Sound.click();
      verdict = null;
      board();
    },
    wipe: () => {
      Sound.swish();
      look.face = {};
      commit();
      dressFigure();
      grid();
    },
    shuffle: () => {
      const next = {};
      Object.keys(slots).forEach((slot) => {
        const items = slots[slot].items;
        const bare = slots[slot].extra && !slots[slot].swatch && Math.random() < .6;
        next[slot] = bare ? "none" : items[Math.floor(Math.random() * items.length)].id;
      });
      wear(next);
    },
    save: () => {
      const entry = JSON.stringify(look);
      if (saved.some((other) => JSON.stringify(other) === entry)) return say("That one is already in the lookbook.");
      saved = [JSON.parse(entry), ...saved].slice(0, 8);
      keep("salsof-closet-book", saved);
      Sound.ding();
      say("Saved to the lookbook!");
      if (tab === "book") grid();
    }
  };

  root.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const data = button.dataset;
    if (data.act) actions[data.act]();
    else if (data.tab) {
      Sound.click();
      tab = data.tab;
      root.querySelector(".dg-grid").scrollTop = 0;
      grid();
    } else if (data.slot) wear({ [data.slot]: data.id }, data.slot);
    else if (data.make) {
      const shade = Number(data.shade);
      if (look.face[data.make] === shade) delete look.face[data.make];
      else look.face[data.make] = shade;
      Sound.pop();
      commit();
      dressFigure();
      grid();
    } else if (data.wear !== undefined) wear(saved[Number(data.wear)]);
    else if (data.remove !== undefined) {
      Sound.pop();
      saved.splice(Number(data.remove), 1);
      keep("salsof-closet-book", saved);
      grid();
    } else if (data.mode) {
      Sound.click();
      mode = data.mode;
      root.querySelectorAll("[data-mode]").forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
      if (mode === "mission" && !mission) newMission();
      board();
    }
  });

  const close = () => {
    if (root.hidden) return;
    root.hidden = true;
    clearTimeout(sayTimer);
    Sound.click();
    listener();
  };

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || root.hidden) return;
    event.stopImmediatePropagation();
    close();
  }, true);
  narrow.addEventListener("change", () => !root.hidden && frame());
  build();
  document.body.append(root);

  return {
    portrait,
    inner: (worn = look) => inside(worn),
    pupName,
    close,
    watch(callback) {
      listener = callback;
    },
    slots,
    tidy,
    valid,
    open() {
      root.hidden = false;
      tab = "hijab";
      mode = "free";
      mission = null;
      verdict = null;
      root.querySelectorAll("[data-mode]").forEach((other) => other.setAttribute("aria-pressed", String(other.dataset.mode === mode)));
      frame();
      dressFigure();
      board();
      grid();
      say("Dress me up! Cora will match her bow.");
      root.querySelector(".dg-back").focus({ preventScroll: true });
    }
  };
})();
