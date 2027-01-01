export const item = (id, name, tags, color = "") => ({ id, name, tags: tags.split(" "), color });

export const slots = {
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

export const tones = [["cream", "Cream", "#efe2cc"], ["maroon", "Maroon", "#9a4150"], ["navy", "Navy", "#46578a"], ["sage", "Sage", "#a5bb9a"], ["pink", "Pink", "#e7aab4"], ["lilac", "Lilac", "#c3b4e2"]];

slots.headTone.items = tones.map(([id, name]) => item(id, name, ""));

slots.neckTone.items = tones.map(([id, name]) => item(id, name, ""));

export const core = Object.keys(slots).filter((slot) => !slots[slot].extra);

export const views = { beanie: "40 -90 440 340", bucket: "20 -20 480 330", beret: "70 -70 440 300", phones: "20 -20 480 370", scarf: "130 355 260 200", cross: "170 400 270 260", handbag: "350 550 160 190", backpack: "120 370 280 250" };

export const makeup = [
  { id: "blush", name: "Blush", shades: [["Rose", "#f0718c"], ["Peach", "#f58c62"], ["Berry", "#cf4f7c"]] },
  { id: "lip", name: "Lip tint", shades: [["Pink", "#e4577a"], ["Coral", "#ea6450"], ["Berry", "#a52f55"]] },
  { id: "mascara", name: "Mascara", shades: [["Black", "#24140f"], ["Brown", "#7a4a30"], ["Plum", "#6b2363"]] },
  { id: "concealer", name: "Concealer", shades: [["Light", "#fff0de"], ["Peach", "#ffd2ae"], ["Honey", "#f7c58f"]] },
  { id: "glow", name: "Highlighter", shades: [["Pearl", "#ffffff"], ["Gold", "#ffe08a"], ["Pink", "#ffc8e4"]] }
];

export const themes = {
  campus: { name: "Campus day", asks: ["Morning class, then a division meeting.", "Lab assistant duty. Neat but comfy, please.", "A long organisation day on campus."] },
  cafe: { name: "Café date", asks: ["Iced matcha with a friend.", "Snack hunting all afternoon.", "A quiet corner table and a new book."] },
  party: { name: "Party, graduation, competition", asks: ["Graduation photos today!", "Final pitch at a case competition.", "A friend's birthday dinner."] },
  chill: { name: "Picnic, concert, home", asks: ["Picnic in the garden.", "Concert night with the girls.", "A slow day at home."] }
};

export const fresh = () => ({ hijab: "cream", top: "butter", outer: "maroon", bottom: "skirt-brown", shoes: "maryjane", head: "none", headTone: "cream", neck: "none", neckTone: "cream", bag: "none", face: {} });

export const outfits = new Set(["tweed", "beige", "bow", "alma", "shirt", "collar", "stripe", "vest", "hoodie", "apron", "gamis", "satin", "batik", "lilac", "trench", "puffer", "pajama"]);

export const dresses = new Set(["gamis", "satin", "pajama"]);

export const tidy = (worn, changed = "top") => {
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

export const picture = (name, extra = "") => `<image href="/demo/img/dg-${name}.webp" width="520" height="820"${name.startsWith("acc-") ? ' y="-100"' : ""}${extra}/>`;

export const none = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#cdbfa6" d="M24 6a18 18 0 1 1 0 36a18 18 0 0 1 0-36zm0 7a11 11 0 0 0-6 2l15 15a11 11 0 0 0-9-17zm-9 5a11 11 0 0 0 15 15z"/></svg>';

export const scenery = () => {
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

export const stars = (count) => [1, 2, 3].map((n) => `<svg viewBox="0 0 48 48" class="${n <= count ? "lit" : ""}" style="--n:${n}" aria-hidden="true"><path d="M24 3l6.400 13 14.300 2.100-10.400 10 2.500 14.300L24 35.600l-12.800 6.800 2.500-14.300-10.400-10L17.600 16z"/></svg>`).join("");
