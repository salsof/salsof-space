export const idle = "Pull a bookmark from the jar and see which book comes with it.";

export const books = [
  { title: "The Quiet Garden", kind: "Reflective", rating: 5, tone: "#8fb3d9", learned: "Slow mornings are not wasted mornings.", tea: "Chamomile, for a gentle start." },
  { title: "Small Systems, Big Days", kind: "Nonfiction", rating: 4, tone: "#e3bd6a", learned: "Fix the habit around the problem, not only the problem.", tea: "Black tea, to stay sharp." },
  { title: "Letters by the Window", kind: "Novel", rating: 5, tone: "#c4dcf0", learned: "People often love quietly, so look twice.", tea: "Jasmine, soft and a little sweet." },
  { title: "A Slower Tuesday", kind: "Reflective", rating: 4, tone: "#f3dfa8", learned: "Rest is part of the plan, not a reward after it.", tea: "Mint, to clear the head." },
  { title: "The Map of Maybe", kind: "Novel", rating: 3, tone: "#6f98c4", learned: "Not knowing yet is also a place to stand.", tea: "Earl grey, for a cloudy chapter." },
  { title: "Notes on Paying Attention", kind: "Nonfiction", rating: 5, tone: "#fdf1d3", learned: "Ask one more question before giving advice.", tea: "Oolong, one slow refill at a time." }
];

export const wishes = [
  { title: "The Paper Orchard", why: "A friend cried at chapter nine.", tone: "#8fb3d9" },
  { title: "How Cities Listen", why: "For my curious side about design.", tone: "#e3bd6a" },
  { title: "Sunday Constellations", why: "The kind of novel for a long ride.", tone: "#b9d3ea" },
  { title: "Kind Questions", why: "I want to get better at asking.", tone: "#f3dfa8" }
];

export const flower = (x, y, r, petal, heart) => `<g transform="translate(${x} ${y})"><g fill="${petal}">${[0, 72, 144, 216, 288].map((turn) => `<ellipse cx="0" cy="${-r * .62}" rx="${r * .56}" ry="${r * .66}" transform="rotate(${turn})"/>`).join("")}</g><circle r="${r * .38}" fill="${heart}"/></g>`;

export const leaf = (x, y, turn, size = 1, tone = "#8fb59a") => `<path d="M0 0q9-9 20 0q-11 9-20 0z" fill="${tone}" transform="translate(${x} ${y}) rotate(${turn}) scale(${size})"/>`;

export function wisteria(x, y, length, size) {
  let out = `<g class="rn-sway" style="transform-origin:${x}px ${y}px;animation-delay:${-(x % 7)}s"><rect data-flat x="${x - 1.2}" y="${y}" width="2.4" height="${length * .7}" rx="1.2" fill="#8fb59a"/>`;
  out += leaf(x, y + 4, 160, 1.1) + leaf(x, y + 6, 20, 1.1) + leaf(x, y + 16, 140, .8, "#a9c9ae");
  const tones = ["#8fb3d9", "#b9d3ea", "#a3c2e3", "#d4e6f6"];
  for (let row = 0, at = y + 14; at < y + length; row += 1, at += 7 * size) {
    const share = (at - y) / length;
    const wide = 13 * size * (1 - share * .75);
    out += `<circle cx="${x - wide * .7}" cy="${at}" r="${5.6 * size * (1 - share * .5)}" fill="${tones[row % 4]}"/><circle cx="${x + wide * .7}" cy="${at + 3}" r="${5.6 * size * (1 - share * .5)}" fill="${tones[(row + 1) % 4]}"/><circle cx="${x + (row % 2 ? 2 : -2)}" cy="${at + 1}" r="${6 * size * (1 - share * .5)}" fill="${tones[(row + 2) % 4]}"/>`;
  }
  return out + "</g>";
}

export function bush(x, y, scale, flowers = true) {
  let out = `<g transform="translate(${x} ${y}) scale(${scale})"><g fill="#8fb59a"><circle cx="-34" cy="-18" r="30"/><circle cx="34" cy="-16" r="28"/><circle cx="0" cy="-40" r="36"/><circle cx="2" cy="-8" r="32"/></g><g fill="#a9c9ae"><circle cx="-22" cy="-40" r="17"/><circle cx="20" cy="-50" r="15"/><circle cx="34" cy="-24" r="13"/></g>`;
  if (flowers) out += [[-40, -22], [-14, -52], [18, -36], [40, -12], [-8, -16], [6, -66]].map(([px, py], index) => flower(px, py, 9, index % 2 ? "#fdf6e6" : "#b9d3ea", "#e3bd6a")).join("");
  return out + "</g>";
}

export function pot(x, y, scale) {
  return bush(x, y - 56 * scale, scale * .9) + `<g transform="translate(${x} ${y}) scale(${scale})"><path d="M-38 -62h76l-10 56q-2 6-9 6h-38q-7 0-9-6z" fill="#b9d3ea"/><rect x="-44" y="-70" width="88" height="14" rx="7" fill="#d4e6f6"/><rect x="-33" y="-40" width="66" height="6" rx="3" fill="#e3bd6a"/></g>`;
}

export function bookmark(book, index) {
  const turn = -30 + index * 12;
  const rise = index % 2 ? 6 : 0;
  return `<g transform="translate(${596 + index * 5} 358) rotate(${turn})"><g class="rn-mark" data-index="${index}" role="button" tabindex="0" aria-label="Pull the bookmark for ${book.title}"><rect x="-7" y="${-84 - rise}" width="14" height="78" rx="3.5" fill="${book.tone}"/><rect data-flat x="-4.5" y="${-70 - rise}" width="9" height="3" rx="1.5" fill="#e3bd6a"/>${flower(0, -55 - rise, 5, index % 2 ? "#fdf6e6" : "#5f85b4", "#e3bd6a")}<circle data-flat cx="0" cy="${-78 - rise}" r="2.4" fill="#5b6f93" opacity=".6"/><path d="M-1 ${-78 - rise}c-1-11 8-16 12-9l-2.500 1c-3-4-8-1-7 8z" fill="#d9a94f"/><path d="M7 ${-88 - rise}q7 1 7 17q-4 3-9 0q-1-11 2-17z" fill="#d9a94f"/></g></g>`;
}

export function blend(hex, other, share) {
  const full = (value) => (value.length === 4 ? value.replace(/[0-9a-f]/gi, "$&$&") : value);
  const from = full(hex);
  const to = full(other);
  return "#" + [1, 3, 5].map((at) => Math.round(parseInt(from.slice(at, at + 2), 16) * (1 - share) + parseInt(to.slice(at, at + 2), 16) * share).toString(16).padStart(2, "0")).join("");
}

export const blossom = (filled) => `<svg viewBox="-12 -12 24 24" class="${filled ? "on" : ""}" aria-hidden="true">${flower(0, 0, 10, filled ? "#8fb3d9" : "#e6e1d2", filled ? "#e3bd6a" : "#cfc7b2")}</svg>`;
