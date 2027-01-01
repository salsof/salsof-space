export const chatter = ["One more coat on this little mug.", "Careful, the paint is still wet.", "Make something, I will keep it safe."];

export const raw = "#b3a498";

export const glazes = [["Cherry", "#b8323f"], ["Cream", "#f4e3c4"], ["Blush", "#e79a9a"], ["Butter", "#efc86a"], ["Cocoa", "#8a5340"]];

const make = (name, high, wide, rim = 1, handle = 0, lid = 0, spout = 0) => ({ name, high, wide, rim, handle, lid, spout });

export const shapes = {
  lump: make("lump", 76, [66, 80, 76, 62, 42, 8], 0),
  mug: make("mug", 128, [52, 62, 64, 64, 64, 66], 1, 1),
  cup: make("tall cup", 146, [38, 40, 43, 47, 51, 56]),
  bowl: make("bowl", 86, [38, 62, 78, 88, 94, 98]),
  plate: make("plate", 36, [56, 76, 94, 106, 114, 120]),
  vase: make("vase", 168, [42, 66, 70, 44, 24, 36]),
  jar: make("jar", 128, [46, 66, 76, 74, 62, 50], 0, 0, 1),
  teapot: make("teapot", 112, [50, 76, 86, 76, 56, 36], 0, 1, 1, 1)
};

export const choices = [["mug", "Mug"], ["cup", "Tall cup"], ["bowl", "Bowl"], ["plate", "Plate"], ["vase", "Vase"], ["jar", "Jar"], ["teapot", "Teapot"]];

export const patterns = [["plain", "Plain"], ["dots", "Dots"], ["hearts", "Hearts"], ["daisies", "Daisies"], ["stripes", "Stripes"], ["cherries", "Cherries"]];

export const beads = [["Cherry", "round", "#b8323f"], ["Cream", "round", "#f7e6c6"], ["Blush", "heart", "#e98f98"], ["Butter", "star", "#efbd4f"], ["Cocoa", "round", "#8a5340"], ["Daisy", "flower", "#fffaf0"], ["Pearl", "pearl", "#fff4ea"], ["Matcha", "round", "#9fb57e"], ["Sky", "round", "#94bcd6"], ["Bow", "bow", "#b8323f"], ["Cherries", "cherry", "#b8323f"], ["Moon", "moon", "#efbd4f"]];

export const tunes = [[53, 72], [69], [76], [60], [72], [69], [52, 71], [67], [74], [59], [71], [67], [50, 69], [65], [72], [57], [77], [76], [48, 76], [67], [72], [55], [64], []];

export const works = [
  { art: "mug", title: "Cherry mug", note: "Painted slowly, two coats.", story: "The dots are not even, and that is why I like it." },
  { art: "dish", title: "Wavy ring dish", note: "For tiny things that get lost.", story: "I pinched the edge with two fingers until it looked like a ruffle." },
  { art: "vase", title: "One flower vase", note: "Holds exactly one stem.", story: "It came out a little crooked. It stays on my desk anyway." },
  { art: "keys", title: "Bead keychain", note: "A charm for a busy bag.", story: "I picked the beads by mood, mostly red on that day." },
  { art: "drops", title: "Clay earrings", note: "Light enough to forget.", story: "Baked, sanded, and tried on in front of the mirror three times." }
];

export const charms = [["cherry", "Cherry pair"], ["berry", "Strawberry"], ["star", "Sleepy star"], ["pup", "Mini Cora"], ["flower", "Daisy"], ["shroom", "Little mushroom"], ["bunny", "Soft bunny"], ["moon", "Dozy moon"], ["cloud", "Puffy cloud"], ["donut", "Pink donut"], ["yarn", "Yarn ball"], ["mug", "Tiny mug"]];

export const secret = ["gold", "Golden Cora"];

export const wishes = [["Kintsugi", "Mend a cracked bowl with gold."], ["Teapot", "Build one that really pours."], ["Resin charms", "Keep a tiny flower inside."], ["Beaded bag", "Small, shiny and very slow to make."]];

export const places = {
  wide: { view: "-60 0 1020 640", floor: 470, window: [450, 196, 1], note: [118, 106, 1], shelf: [128, 322, .9], board: [782, 140, 1], kiln: [772, 322, .9], radio: [566, 346, 1], plant: [330, 346, 1], wheel: [156, 576, 1], cushions: [8, 578, .92], beads: [648, 576, 1], boxes: [812, 576, 1], basket: [918, 576, .9], rug: [418, 566, 170], girl: [356, 576, 214], pup: [482, 572, 158] },
  narrow: { view: "0 0 420 944", floor: 660, window: [210, 152, .74], note: [106, 354, .8], shelf: [108, 508, .74], board: [312, 354, .7], kiln: [312, 508, .74], radio: [266, 263, .82], plant: [156, 263, .8], wheel: [72, 882, .84], cushions: [46, 746, .66], beads: [214, 882, .76], boxes: [354, 882, .84], basket: [380, 744, .66], rug: [210, 736, 140], girl: [150, 744, 196], pup: [272, 740, 146] }
};
