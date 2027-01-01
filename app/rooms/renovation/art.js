export const idle = "Drag across the wall to paint it. Sideways works best on a phone.";

export const chatter = ["One more coat and it is perfect.", "I got paint on my cheek, didn't I?", "Come back soon, this room keeps changing."];

export const projects = [
  { name: "Salsof Space", share: 80, note: "This hotel. Most rooms are open, a few lights are still off.", tone: "blue" },
  { name: "Admin panel", share: 10, note: "So I can hang new things without touching the code.", tone: "yellow" },
  { name: "Study notes hub", share: 45, note: "One tidy place for every module I keep.", tone: "cream" },
  { name: "Photo zine", share: 30, note: "Small printed stories from my camera roll.", tone: "blue" },
  { name: "Yoga journal", share: 5, note: "A quiet log of what I felt on the mat.", tone: "yellow" }
];

export const starters = [
  { words: "A room for recipes you actually tried!", who: "sample", tone: "yellow" },
  { words: "Let the windows creak when they open.", who: "sample", tone: "blue" },
  { words: "Show your old doodles somewhere.", who: "sample", tone: "cream" }
];

export const tunes = [[60, 76], [], [67], [79], [64, 76], [], [67, 72], [], [55, 74], [], [62], [79], [59, 74], [], [62, 71], [], [57, 72], [], [64], [76], [60, 72], [], [64, 69], [], [53, 69], [], [60], [72], [57, 74], [], [60, 71], []];

export const columns = 24;

export const rows = 14;

export const repeat = (total, make) => Array.from({ length: total }, (_, index) => make(index)).join("");

export const floorShadow = (x, y, wide) => `<ellipse data-flat cx="${x}" cy="${y}" rx="${wide}" ry="${Math.max(4, wide * .11)}" fill="#4a3018" opacity=".17"/>`;

export function palette(x, y, scale) {
  return `<g transform="translate(${x} ${y}) scale(${scale})"><path fill-rule="evenodd" d="M-46 2C-46-28-14-40 14-34C40-29 52-10 44 6C36 22 18 8 10 20C2 34-20 34-34 24C-42 18-46 12-46 2zM18-3a8 7 0 1 0 16 0a8 7 0 1 0-16 0z" fill="#d9a874"/><circle cx="-28" cy="-6" r="7" fill="#e2574c"/><circle cx="-10" cy="-20" r="7" fill="#ffd25a"/><circle cx="12" cy="-23" r="7" fill="#2f5597"/><circle cx="-24" cy="13" r="7" fill="#7fae8a"/><circle cx="-4" cy="17" r="6" fill="#f2a0b5"/></g>`;
}

export function canvasArt(kind, wide, high) {
  const art = {
    hills: `<rect width="100" height="100" fill="#bfe0ee"/><circle cx="72" cy="26" r="14" fill="#ffd25a"/><path d="M0 70q24-30 52-6q24-24 48 0v36H0z" fill="#7fae8a"/><path d="M0 84q30-18 60 0q20-10 40-2v18H0z" fill="#5f9473"/>`,
    flower: `<rect width="100" height="100" fill="#fff1cc"/><rect x="47" y="46" width="6" height="34" rx="3" fill="#5f9473"/><path d="M50 66q-20-2-22-16q18-2 22 16z" fill="#7fae8a"/>${repeat(6, (n) => `<ellipse cx="50" cy="28" rx="8" ry="14" fill="#f2a0b5" transform="rotate(${n * 60} 50 42)"/>`)}<circle cx="50" cy="42" r="9" fill="#ffd25a"/><path d="M34 78h32l-5 18H39z" fill="#2f5597"/>`,
    hotel: `<rect width="100" height="100" fill="#2f5597"/><path d="M16 36L50 12l34 24z" fill="#ffd25a"/><rect x="22" y="36" width="56" height="54" rx="3" fill="#fff3d0"/>${repeat(6, (n) => `<rect x="${28 + (n % 3) * 17}" y="${44 + Math.floor(n / 3) * 20}" width="11" height="14" rx="5" fill="#ffb84d"/>`)}<rect y="90" width="100" height="10" fill="#1c386b"/>`,
    pup: `<rect width="100" height="100" fill="#f6c9d4"/><path d="M26 46L20 14l24 18zM74 46l6-32l-24 18z" fill="#f0a85c"/><ellipse cx="50" cy="56" rx="30" ry="28" fill="#f0a85c"/><path d="M46 30h8q2 18 16 30q2 22-20 24q-22-2-20-24q14-12 16-30z" fill="#fff6e8"/><circle cx="38" cy="52" r="4.500" fill="#3b2418"/><circle cx="62" cy="52" r="4.500" fill="#3b2418"/><ellipse cx="50" cy="64" rx="6" ry="4.500" fill="#3b2418"/><path d="M44 71q6 11 12 0z" fill="#e06d78"/>`,
    heart: `<rect width="100" height="100" fill="#dbe7ff"/><path d="M50 80C10 54 22 20 50 40C78 20 90 54 50 80z" fill="#e2574c"/><circle cx="24" cy="22" r="6" fill="#ffd25a"/><circle cx="80" cy="76" r="8" fill="#2f5597"/>`
  };
  return `<svg x="${-wide / 2}" y="0" width="${wide}" height="${high}" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><g data-flat>${art[kind]}</g></svg>`;
}

export function lamp() {
  return `<path data-flat d="M26 66L-6 150h102L64 66z" fill="#ffe8a3" opacity=".28"/><rect x="43" y="0" width="4" height="38" fill="#4a4a5c"/><path d="M14 68q2-36 31-36t31 36z" fill="#2f5597"/><rect x="11" y="63" width="68" height="9" rx="4.500" fill="#ffd25a"/><ellipse cx="45" cy="74" rx="14" ry="8" fill="#fff3c4"/>`;
}

export function framed() {
  return `<path d="M62 0L24 22h6L65 3l35 19h6L68 0z" fill="#8a6a4a"/><rect x="6" y="18" width="118" height="96" rx="7" fill="#c28f5c"/><rect x="14" y="26" width="102" height="80" rx="3" fill="#fffdf6"/><g transform="translate(65 30)">${canvasArt("hills", 94, 72)}</g>`;
}

export function art(kind) {
  const bars = (x, y, widths, fill, gap = 12) => widths.map((wide, n) => `<rect x="${x}" y="${y + n * gap}" width="${wide}" height="6" rx="3" fill="${fill}"/>`).join("");
  const hotel = (x, y, wide, lit) => `<rect x="${x}" y="${y + 20}" width="${wide}" height="112" rx="4" fill="#fff3d0"/><path d="M${x - 8} ${y + 22}l${wide / 2 + 8}-32l${wide / 2 + 8} 32z" fill="#ffd25a"/>${[0, 1, 2].map((row) => [0, 1, 2].map((column) => `<rect x="${x + 12 + column * ((wide - 24) / 3) + 4}" y="${y + 30 + row * 34}" width="${(wide - 24) / 3 - 8}" height="24" rx="8" fill="${lit(row, column) ? "#ffb84d" : "#2f5597"}"/>`).join("")).join("")}`;
  const art = {
    cv: `<rect x="78" y="14" width="124" height="142" rx="4" fill="#fff"/><circle cx="102" cy="40" r="13" fill="#b9bfc9"/>${bars(122, 32, [62, 44], "#9aa3b2")}${bars(92, 66, [96, 88, 92, 60], "#c7ccd6")}${bars(92, 122, [50, 96, 80], "#c7ccd6", 10)}`,
    hotel: hotel(86, 24, 108, (row, column) => row === 1 && column === 1),
    rooms: `${hotel(70, 24, 108, () => true)}<g transform="translate(190 70)"><image href="/demo/img/cora-reno-tail.webp" width="70" height="87"/><image href="/demo/img/cora-reno-body.webp" width="70" height="87"/></g>`,
    key: `<path fill-rule="evenodd" d="M96 54a34 34 0 1 1 0 68a34 34 0 1 1 0-68zm-6 22a12 12 0 1 0 0 24a12 12 0 1 0 0-24z" fill="#ffd25a"/><rect x="126" y="80" width="90" height="16" rx="8" fill="#ffd25a"/><rect x="186" y="92" width="12" height="24" rx="4" fill="#ffd25a"/><rect x="204" y="92" width="12" height="16" rx="4" fill="#ffd25a"/><path d="M214 30l6 14l15 2l-11 10l3 15l-13-8l-13 8l3-15l-11-10l15-2z" fill="#fff3d0"/>`
  };
  return `<svg viewBox="0 0 280 170" aria-hidden="true">${art[kind]}</svg>`;
}
