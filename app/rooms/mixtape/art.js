import { icons, tapes } from "./data";

const glyph = (name) => icons[name].split("|").map((shape) => `<path fill-rule="evenodd" d="${shape}"/>`).join("");

const reel = (x) => `
  <g class="mx-reel">
    <circle cx="${x}" cy="98" r="19" fill="#fff8e8"/>
    <circle cx="${x}" cy="98" r="10.500" fill="#2a1d24"/>
    ${[0, 60, 120, 180, 240, 300].map((angle) => `<rect x="${x - 2}" y="87" width="4" height="6" rx="1" fill="#fff8e8" transform="rotate(${angle} ${x} 98)"/>`).join("")}
  </g>`;

const screw = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#d9d2c6"/><path d="M${x - 2.500} ${y - 2.500}l5 5M${x + 2.500} ${y - 2.500}l-5 5" stroke="#7d746b" stroke-width="1.200"/>`;

const face = (tape, flipped, id) => {
  const [first, second] = tape.band;
  return `<svg viewBox="0 0 320 200" aria-hidden="true">
    <defs>
      <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".32" stop-color="#fff" stop-opacity=".04"/><stop offset=".68" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>
      <clipPath id="${id}w"><rect x="76" y="74" width="168" height="48" rx="24"/></clipPath>
      <clipPath id="${id}l"><rect x="24" y="18" width="272" height="124" rx="10"/></clipPath>
    </defs>
    <rect width="320" height="200" rx="11" fill="${tape.shell}"/>
    <g clip-path="url(#${id}l)">
      <rect x="24" y="18" width="272" height="124" fill="#fff8e6"/>
      <rect x="24" y="66" width="272" height="44" fill="${first}"/>
      <rect x="24" y="110" width="272" height="13" fill="${second}"/>
      <rect x="24" y="123" width="272" height="5" fill="${first}"/>
    </g>
    <path d="M62 44h212M62 57h212" stroke="#d9c9ae" stroke-width="1"/>
    <rect x="33" y="28" width="22" height="22" rx="5" fill="${tape.ink}"/>
    <text x="44" y="45" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="600" font-size="14" fill="#fff8e6">${flipped ? "B" : "A"}</text>
    <text x="66" y="42" font-family="Gaegu, cursive" font-weight="700" font-size="22" fill="${tape.ink}">${flipped ? "made by salsof" : tape.name}</text>
    <g transform="translate(262 24) scale(1.050)" fill="${tape.ink}">${glyph(tape.icon)}</g>
    <rect x="76" y="74" width="168" height="48" rx="24" fill="#2a1d24"/>
    <g clip-path="url(#${id}w)">
      <circle cx="108" cy="98" r="${flipped ? 27 : 38}" fill="#6a4636"/>
      <circle cx="212" cy="98" r="${flipped ? 38 : 27}" fill="#6a4636"/>
      <rect x="134" y="82" width="52" height="32" rx="4" fill="#e9e1d4" fill-opacity=".22"/>
      <path d="M140 108v5M148 108v5M156 106v7M164 108v5M172 108v5M180 108v5" stroke="#fff8e8" stroke-width="1" stroke-opacity=".7"/>
    </g>
    ${reel(108)}${reel(212)}
    <text x="34" y="139" font-family="Poppins, sans-serif" font-size="7" letter-spacing="2" fill="#3e2723">SALSOF MIX</text>
    <text x="286" y="139" text-anchor="end" font-family="Poppins, sans-serif" font-size="7" letter-spacing="2" fill="#3e2723">60 MIN</text>
    <path d="M58 200l15-44h174l15 44z" fill="#000" fill-opacity=".16"/>
    <g fill="#2a1d24"><circle cx="100" cy="180" r="7"/><circle cx="220" cy="180" r="7"/><rect x="126" y="178" width="10" height="11" rx="2"/><rect x="184" y="178" width="10" height="11" rx="2"/></g>
    ${screw(13, 13)}${screw(307, 13)}${screw(13, 187)}${screw(307, 187)}${screw(160, 169)}
    <rect width="320" height="200" rx="11" fill="url(#${id}g)"/>
    <path d="M36 0h46L30 200H2z" fill="#fff" opacity=".09"/>
  </svg>`;
};

const cassette = (tape, name) => `
  <span class="mx-tape" style="--shell:${tape.shell}">
    <span class="mx-core"></span><span class="mx-core two"></span><span class="mx-core three"></span>
    <span class="mx-edge top"></span><span class="mx-edge bottom"></span><span class="mx-edge left"></span><span class="mx-edge right"></span>
    <span class="mx-face front">${face(tape, false, `${name}a`)}</span>
    <span class="mx-face back">${face(tape, true, `${name}b`)}</span>
  </span>`;

export const shelfArt = tapes.map((tape, index) => ({ __html: cassette(tape, `mxs${index}`) }));

export const deckArt = tapes.map((tape, index) => ({ __html: cassette(tape, `mxd${index}`) }));
