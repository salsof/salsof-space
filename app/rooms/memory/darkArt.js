export const idle = "Drag, swipe, or follow the arrow. Tap a spotlight to play with the light.";

export const navy = "#1f2a4a";

export const amber = "#f2b84b";

export const cream = "#fdf3e3";

export const repeat = (count, make) => Array.from({ length: count }, (_, index) => make(index)).join("");

export const salsaLines = ["Hold still, the light is perfect.", "One more frame, just in case.", "Every photo here has a small story."];

export const coraLines = ["As curator, I approve this wall.", "Please look with your eyes, not your paws.", "The booth is very good. I checked twice."];

export const photos = [
  { title: "Golden hour", line: "The sky turned amber for about five minutes.", x: 800, size: [180, 232] },
  { title: "City after rain", line: "Every puddle had its own set of lights.", x: 1090, size: [220, 164] },
  { title: "Slow coffee", line: "A quiet table and nowhere to be.", x: 1390, size: [164, 204] },
  { title: "Little blooms", line: "Found on the side of an ordinary road.", x: 1690, size: [164, 204] },
  { title: "Blue morning", line: "The sea before anyone else arrived.", x: 1990, size: [200, 200] },
  { title: "Night market", line: "Warm lamps, loud pans, good smells.", x: 2280, size: [200, 150] }
].map((photo) => ({ ...photo, at: [photo.x - photo.size[0] / 2, 234 - photo.size[1] / 2, ...photo.size] }));

export const zones = { entrance: [0, "The entrance"], photos: [800, "Golden hour"], cinema: [2980, "The cinema"], booth: [4160, "The photobooth"] };

export const lampsAt = [270, ...photos.map((photo) => photo.x), 2488, 3500, 3860, 4575];

export const width = 4760;

export const clips = [["Campus morning", "morning"], ["Weekend by the sea", "sea"], ["City lights", "city"]];

export const dots = { night: navy, marble: "#b9c2d3", gold: "#b8862c", stars: "#4a4f8f", garden: "#e9929c", cheers: "#b8364a", amber, cream: "#d9bf8c", film: "#14161f" };

export const filters = [["none", "Original"], ["mono", "Black and white"], ["sepia", "Sepia"], ["warm", "Warm"]];

export const formats = {
  strip: { label: "Strip of 4", shots: 4, width: 600, height: 1960, shape: [540, 405], spot: (n) => [30, 30 + n * 425] },
  grid: { label: "2 x 2", shots: 4, width: 1200, height: 1150, shape: [555, 416], spot: (n) => [30 + (n % 2) * 585, 30 + Math.floor(n / 2) * 446] },
  polaroid: { label: "Polaroid", shots: 1, width: 900, height: 1140, shape: [830, 830], spot: () => [35, 35] }
};

export const tunes = [[53, 69], [], [72], [76], [], [74], [57, 72], [], [76], [81], [], [79], [58, 74], [], [77], [74], [], [72], [55, 71], [], [74], [79], [], []];

export const css = { none: "none", mono: "grayscale(1) contrast(1.08)", sepia: "sepia(.85)", warm: "sepia(.28) saturate(1.25) brightness(1.04)" };

export function blend(hex, other, share) {
  return "#" + [1, 3, 5].map((at) => Math.round(parseInt(hex.slice(at, at + 2), 16) * (1 - share) + parseInt(other.slice(at, at + 2), 16) * share).toString(16).padStart(2, "0")).join("");
}

export function glow(x, y, r, color = "#ffd27a") {
  return `<circle cx="${x}" cy="${y}" r="${r * 2.4}" fill="${color}" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
}

export function movie(kind) {
  const cloud = (x, y, pace) => `<g class="dk-drift" style="animation-duration:${pace}s"><ellipse cx="${x}" cy="${y}" rx="17" ry="5" fill="#fff8ec"/><circle cx="${x - 5}" cy="${y - 4}" r="7" fill="#fff8ec"/></g>`;
  if (kind === "morning") return `<rect width="160" height="90" fill="#bfe0ee"/><g class="dk-rise">${glow(122, 34, 11, "#ffe59a")}</g>${cloud(30, 18, 14)}${cloud(84, 30, 20)}<path d="M0 62q40-18 80-4q40-16 80-2v34H0z" fill="#9fc08c"/><path d="M28 62V40h44v22zM24 40l26-13l26 13z" fill="#e8b98c"/><g fill="#1f2a4a">${[34, 46, 58].map((x) => `<rect x="${x}" y="46" width="7" height="10" rx="2"/>`).join("")}</g><rect y="68" width="160" height="22" fill="#6b7490"/><g class="dk-drive"><rect x="0" y="62" width="30" height="15" rx="5" fill="#f2b84b"/><rect x="4" y="65" width="8" height="6" rx="2" fill="#fdf3e3"/><rect x="16" y="65" width="8" height="6" rx="2" fill="#fdf3e3"/><circle cx="7" cy="78" r="4" fill="#1f2a4a"/><circle cx="23" cy="78" r="4" fill="#1f2a4a"/></g>`;
  if (kind === "sea") return `<rect width="160" height="90" fill="#f7c98f"/>${glow(80, 40, 15, "#fff0b8")}${cloud(24, 16, 18)}<g class="dk-drive slow"><path d="M6 14q4-4 7 0q3-4 7 0q-4-2-7 2q-3-4-7-2z" fill="#7a3b52"/><path d="M26 22q3-3 6 0q3-3 6 0q-3-1-6 2q-3-3-6-2z" fill="#7a3b52"/></g><rect y="48" width="160" height="42" fill="#5f93bd"/><g class="dk-bob"><path d="M54 62h36l-8 11H62z" fill="#1f2a4a"/><path d="M71 26v34H52zM74 34v26h16z" fill="#fdf3e3"/></g><g class="dk-wave"><path d="M-40 70${repeat(12, () => "q10-7 20 0t20 0")}v22H-40z" fill="#4a7ba8"/></g><g class="dk-wave back"><path d="M-40 80${repeat(12, () => "q10-6 20 0t20 0")}v12H-40z" fill="#3b668f"/></g>`;
  return `<rect width="160" height="90" fill="#1c2444"/>${glow(132, 16, 8, "#ffe9b0")}${repeat(14, (n) => `<circle class="dk-blink" style="animation-delay:${(n % 5) * .4}s" cx="${8 + n * 11}" cy="${6 + ((n * 7) % 19)}" r="1" fill="#fff6d8"/>`)}<path d="M4 68V36h22v32zM30 68V20h24v48zM58 68V42h18v26zM80 68V28h26v40zM110 68V46h18v22zM132 68V34h24v34z" fill="#2f3b66"/>${[[9, 42], [17, 52], [36, 28], [45, 40], [36, 52], [63, 50], [86, 36], [95, 48], [115, 52], [138, 42], [147, 54]].map(([x, y], i) => `<rect class="dk-blink" style="animation-delay:${(i % 4) * .55}s" x="${x}" y="${y}" width="5" height="6" rx="1" fill="#ffd27a"/>`).join("")}<rect y="68" width="160" height="22" fill="#141c36"/><g class="dk-drive"><path d="M0 80q2-8 10-8h10q6 0 8 6h2v7H0z" fill="#c9555e"/><circle cx="7" cy="85" r="3.500" fill="#fdf3e3"/><circle cx="23" cy="85" r="3.500" fill="#fdf3e3"/></g>`;
}

export function sign(x, y, words, size = 17) {
  const wide = words.length * size * .52 + 26;
  return `<g class="dk-sign" data-flat><rect x="${x - wide / 2}" y="${y}" width="${wide}" height="${size + 12}" rx="${(size + 12) / 2}" fill="#fdf3e3"/><text x="${x}" y="${y + size + 3}" text-anchor="middle" fill="#1f2a4a" font-size="${size}">${words}</text></g>`;
}

export function seeded(seed) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

export function column(x) {
  const flutes = [-18, -6, 6, 18].map((at) => `<rect x="${x + at - 3}" y="92" width="6" height="348" rx="3" fill="#aeb9cd"/>`).join("");
  return `<g data-flat><ellipse cx="${x}" cy="494" rx="54" ry="10" fill="#10152a" opacity=".3"/><rect x="${x - 29}" y="84" width="58" height="366" fill="url(#dk-stone)"/>${flutes}<rect x="${x - 40}" y="56" width="80" height="14" rx="3" fill="#e9edf5"/><path d="M${x - 36} 70h72l-8 18h-56z" fill="#cbd3e2"/><rect x="${x - 34}" y="88" width="68" height="8" rx="4" fill="#eef1f7"/><rect x="${x - 34}" y="440" width="68" height="14" rx="6" fill="#e9edf5"/><rect x="${x - 40}" y="454" width="80" height="16" rx="3" fill="#cbd3e2"/><rect x="${x - 46}" y="470" width="92" height="22" rx="4" fill="#dfe4ee"/><rect x="${x - 40}" y="496" width="80" height="40" fill="url(#dk-shine-down)" opacity=".35"/></g>`;
}

export function hanging(x, words) {
  const wide = words.length * 9.4 + 62;
  return `<g data-flat class="dk-way"><rect x="${x - wide / 2 + 14}" y="44" width="4" height="78" fill="#8a6a34"/><rect x="${x + wide / 2 - 18}" y="44" width="4" height="78" fill="#8a6a34"/><rect x="${x - wide / 2}" y="112" width="${wide}" height="40" rx="10" fill="#fdf3e3"/><text x="${x - 14}" y="138" text-anchor="middle" fill="#1f2a4a" font-size="18">${words}</text><path class="dk-nudge" d="M${x + wide / 2 - 34} 128h11v-7l13 11l-13 11v-7h-11z" fill="#d9921f"/></g>`;
}

export function leaf(x, y, long, angle, fill, vein) {
  const half = long * .26;
  return `<g transform="translate(${x} ${y}) rotate(${angle})"><path d="M0 0C${-half * 1.5} ${-long * .25} ${-half} ${-long * .78} 0 ${-long}C${half} ${-long * .78} ${half * 1.5} ${-long * .25} 0 0z" fill="${fill}"/><path d="M-1.200 0L0 ${-long * .86}L1.200 0z" fill="${vein}"/></g>`;
}

export function stem(x1, y1, cx, cy, x2, y2, thick = 3.2) {
  return `<path d="M${x1 - thick / 2} ${y1}Q${cx - thick / 2} ${cy} ${x2} ${y2}Q${cx + thick / 2} ${cy} ${x1 + thick / 2} ${y1}z" fill="#5f8a6b"/>`;
}

export function orchid(x, y, size) {
  const petal = (angle, long, wide) => `<ellipse cy="${-long * .6}" rx="${wide}" ry="${long * .62}" fill="#fbfaff" transform="rotate(${angle})"/>`;
  return `<g transform="translate(${x} ${y}) scale(${size})">${petal(0, 13, 6)}${petal(128, 12, 5)}${petal(-128, 12, 5)}${petal(72, 13, 9)}${petal(-72, 13, 9)}<path d="M-5 3q5 10 10 0l-5-4z" fill="#d86d8c"/><circle r="3" fill="#f2b84b"/></g>`;
}

export function bloom(x, y, radius, colors, seed) {
  const random = seeded(seed);
  const florets = repeat(20, (n) => {
    const far = Math.sqrt(random()) * radius;
    const turn = random() * Math.PI * 2;
    const fill = colors[n % colors.length];
    return `<g transform="translate(${x + Math.cos(turn) * far} ${y + Math.sin(turn) * far * .82}) rotate(${random() * 90})">${repeat(4, (p) => `<ellipse cy="-4.200" rx="3.600" ry="4.600" fill="${fill}" transform="rotate(${p * 90})"/>`)}<circle r="1.600" fill="#fdf3e3"/></g>`;
  });
  return `<ellipse cx="${x}" cy="${y}" rx="${radius}" ry="${radius * .82}" fill="${colors[0]}"/>${florets}`;
}

export function rose(x, y, size, outer, inner) {
  return `<g transform="translate(${x} ${y}) scale(${size})">${repeat(5, (n) => `<ellipse cy="-9" rx="10" ry="9" fill="${outer}" transform="rotate(${n * 72})"/>`)}<circle r="10" fill="${inner}"/><path d="M-7 0a7 7 0 0 1 14 0q-6-6-14 0z" fill="${outer}"/><path d="M-4 3a4 4 0 0 0 8 0q-4 3-8 0z" fill="${outer}"/><circle r="2.600" fill="${outer}"/></g>`;
}

export function dot(context, x, y, r, fill) {
  context.fillStyle = fill;
  context.beginPath();
  context.arc(x, y, r, 0, Math.PI * 2);
  context.fill();
}

export function flower(context, x, y, r, fill) {
  for (let n = 0; n < 6; n += 1) dot(context, x + Math.cos(n * Math.PI / 3) * r, y + Math.sin(n * Math.PI / 3) * r, r * .72, fill);
  dot(context, x, y, r * .6, "#f2b84b");
}

export function star(context, x, y, r, fill) {
  context.fillStyle = fill;
  context.beginPath();
  for (let n = 0; n < 8; n += 1) context.lineTo(x + Math.cos(n * Math.PI / 4) * (n % 2 ? r * .32 : r), y + Math.sin(n * Math.PI / 4) * (n % 2 ? r * .32 : r));
  context.fill();
}
