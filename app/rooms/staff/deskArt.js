import { rooms } from "../../lib/rooms";

export const floors = [
  ["f1", "1st floor", ["cafe", "lobby"]],
  ["f2", "2nd floor", ["study", "workshop", "team"]],
  ["f3", "3rd floor", ["screening", "reading", "mixtape", "treehouse", "clay", "bites", "yoga", "trail", "journey"]],
  ["f4", "4th floor", ["trophy", "about", "classroom"]],
  ["f5", "5th floor", ["memory", "bottles", "renovation"]],
  ["roof", "Rooftop", ["rooftop"]]
];

export const all = floors.flatMap((floor) => floor[2]);

export const field = (name, label, type = "text", options = []) => ({ name, label, type, options });

export const title = (label) => field("title", label);

export const story = (label) => field("story", label, "area");

export const photo = (label = "Photo") => field("file", label, "image");

export const day = field("date", "Date", "date");

export const stars = field("rating", "Rating", "select", ["5 stars", "4 stars", "3 stars", "2 stars", "1 star"]);

export const reach = field("reach", "Who can see it", "select", ["Public", "Private"]);

export const room = (noun, fields, samples) => ({ noun, fields, samples });

export const folder = (tone, mark) => `<svg viewBox="0 0 72 60" aria-hidden="true"><path d="M4 12a8 8 0 0 1 8-8h16l8 8h24a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H12a8 8 0 0 1-8-8z" fill="#b8934a"/><rect x="8" y="14" width="56" height="30" rx="4" fill="#fdf8ea"/><path d="M4 24a6 6 0 0 1 6-6h52a6 6 0 0 1 6 6v24a8 8 0 0 1-8 8H12a8 8 0 0 1-8-8z" fill="${tone}"/><text x="36" y="44" text-anchor="middle" font-family="Poppins" font-weight="600" font-size="17" fill="#fffdf8">${mark}</text></svg>`;

export const apps = {
  wardrobe: { name: "Wardrobe", icon: `<svg viewBox="0 0 72 60" aria-hidden="true"><rect x="12" y="2" width="48" height="52" rx="7" fill="#b8934a"/><rect x="16" y="6" width="19" height="44" rx="3" fill="#fdf8ea"/><rect x="37" y="6" width="19" height="44" rx="3" fill="#f3ead2"/><circle cx="31" cy="29" r="2.600" fill="#b8934a"/><circle cx="41" cy="29" r="2.600" fill="#b8934a"/><rect x="17" y="53" width="6" height="6" rx="2" fill="#b8934a"/><rect x="49" y="53" width="6" height="6" rx="2" fill="#b8934a"/></svg>` },
  mail: { name: "Messages", icon: `<svg viewBox="0 0 72 60" aria-hidden="true"><rect x="6" y="8" width="60" height="44" rx="9" fill="#d99aa6"/><path d="M9 13l27 22 27-22a9 9 0 0 0-6-4H15a9 9 0 0 0-6 4z" fill="#fdf0f2"/><circle cx="36" cy="33" r="7" fill="#b8934a"/></svg>` }
};

export const floorTone = ["#7f9fc4", "#8fae9a", "#d99aa6", "#a79bc9", "#c9a45c", "#46628c"];

export const floorMark = ["1F", "2F", "3F", "4F", "5F", "RT"];

const bloom = (x, y, r, tone, heart = "#e6c472") => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((turn) => `<ellipse cx="0" cy="${-r * .58}" rx="${r * .46}" ry="${r * .6}" fill="${tone}" transform="rotate(${turn})"/>`).join("")}<circle r="${r * .34}" fill="${heart}"/></g>`;

const leaf = (x, y, turn, size = 1) => `<ellipse cx="${x}" cy="${y}" rx="${13 * size}" ry="${6 * size}" fill="#8fae86" transform="rotate(${turn} ${x} ${y})"/>`;

export const wallpaper = () => {
  const vine = (side) => {
    let art = "";
    for (let n = 0; n < 12; n += 1) {
      const x = side < 0 ? 40 + (n % 3) * 26 : 1400 - (n % 3) * 26;
      const y = 150 + n * 58;
      art += leaf(x - 20, y + 12, 30) + leaf(x + 20, y - 6, -35, .9) + bloom(x, y, n % 2 ? 15 : 21, n % 3 === 0 ? "#f3c7cf" : "#fffdf8");
    }
    return art;
  };
  const arch = (x) => `<path d="M${x} 640V330a130 130 0 0 1 260 0v310h-26V332a104 104 0 0 0-208 0v308z" fill="#fffdf8"/><rect x="${x - 8}" y="420" width="42" height="12" rx="6" fill="#cbaa68"/><rect x="${x + 226}" y="420" width="42" height="12" rx="6" fill="#cbaa68"/><circle cx="${x + 130}" cy="196" r="12" fill="#cbaa68"/>`;
  const bush = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="120" ry="62" fill="#a9c49c"/><ellipse cx="-62" cy="18" rx="70" ry="44" fill="#97b58b"/><ellipse cx="66" cy="16" rx="76" ry="46" fill="#97b58b"/>${bloom(-54, -18, 17, "#fffdf8")}${bloom(8, -38, 20, "#f3c7cf")}${bloom(60, -10, 16, "#fffdf8")}${bloom(-8, 12, 13, "#cfe0ef")}</g>`;
  const tiles = Array.from({ length: 18 }, (_, n) => `<ellipse cx="${720 + (n % 2 ? 46 : -46) * (1 + n / 14)}" cy="${660 + n * 14}" rx="${34 + n * 3}" ry="${9 + n * .5}" fill="#fbf6e8"/>`).join("");
  return `<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect x="0" y="0" width="1440" height="900" fill="var(--dk-sky)"/><g class="dk-stars">${[[120, 90], [320, 150], [560, 70], [830, 130], [1040, 60], [1280, 120], [700, 200], [220, 250]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff6d8"/>`).join("")}</g><circle cx="1220" cy="150" r="52" fill="var(--dk-orb)"/><path d="M0 600Q360 520 720 590T1440 570V900H0z" fill="var(--dk-hill)"/><path d="M0 680Q420 620 760 680T1440 660V900H0z" fill="var(--dk-lawn)"/>${arch(200)}${arch(590)}${arch(980)}<rect x="150" y="626" width="1140" height="20" rx="10" fill="#fffdf8"/><rect x="150" y="646" width="1140" height="7" rx="3.500" fill="#cbaa68"/>${tiles}${bush(140, 760, 1.25)}${bush(1300, 770, 1.3)}${bush(420, 660, .7)}${bush(1050, 658, .7)}${vine(-1)}${vine(1)}</svg>`;
};

export const windows = new Map();

export const name = (key) => rooms[key].name;

export const bows = { maroon: "#8c3341", navy: "#3b4a78", sage: "#9fb596", mustard: "#d3a23f", pink: "#e4a7ae", sky: "#a9c4de", lilac: "#c3b4e2", black: "#38373e", cream: "#efe2cc", mocha: "#a88b76" };

export const boxes = {
  public: ["Public notes", "Visitors see these right away. Delete anything you do not want."],
  letters: ["Letters to Salsof", "Only you can read these."],
  questions: ["Class questions", "Only you can read these."],
  quiz: ["Quiz podium", "Scores from the About Me quiz in this browser."]
};
