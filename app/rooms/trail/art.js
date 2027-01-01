import { finds, hikes, path, peaks, rivers, START, TOP, zones } from "./data";
import { repeat, ribbon, seed, xAt } from "./geometry";
import * as life from "./life";

export function pine(x, y, size, tone, alive) {
  const [light, dark] = tone;
  const tiers = [[-1, .5, -.6], [-.74, .4, -.4], [-.5, .3, -.18]];
  const open = alive ? `<g class="tl-sway" data-act="tree" style="animation-delay:${(-x / 190 - y / 900).toFixed(2)}s">` : "<g>";
  return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${(size / 100).toFixed(2)})">${open}<ellipse cx="4" cy="2" rx="34" ry="8" fill="#2f4a38" opacity=".18"/><path d="M-6 0L-4 -24H4L6 0Z" fill="#6b4a36"/>${tiers.map(([top, half, base]) => `<path d="M0 ${top * 130}Q${half * 40} ${base * 130 - 24} ${half * 100} ${base * 130}Q0 ${base * 130 + 12} ${-half * 100} ${base * 130}Q${-half * 40} ${base * 130 - 24} 0 ${top * 130}Z" fill="${light}"/><path d="M0 ${top * 130}Q${half * 40} ${base * 130 - 24} ${half * 100} ${base * 130}Q${half * 50} ${base * 130 + 8} 0 ${base * 130 + 6}Z" fill="${dark}"/>`).reverse().join("")}</g></g>`;
}

const band = (from, to, inner) => `<g class="tl-band" data-from="${Math.round(from)}" data-to="${Math.round(to)}">${inner}</g>`;

function forest() {
  const random = seed(20260);
  const tones = [["#4c7d62", "#3a664f"], ["#3f7259", "#2f5b47"], ["#5f8d6d", "#4a765a"], ["#739c7c", "#5d866a"]];
  const trees = [];
  for (let row = 690; row < 5200; row += 132) {
    for (let col = -420; col < 1440; col += 128) {
      const x = col + random() * 74 - 37 + ((row / 132) % 2) * 60;
      const y = row + random() * 76 - 38;
      const size = 62 + random() * 56;
      const keep = random();
      const tone = tones[Math.floor(random() * tones.length)];
      const gap = Math.min(Math.abs(x - xAt(y)), Math.abs(x - xAt(y - size * .8)));
      if (gap < 118 + size * .2 || keep < .2) continue;
      if (rivers.some((river) => y > river - 50 && y - size * 1.3 < river + 50)) continue;
      if (hikes.some((hike) => Math.abs(x - hike.board) < 150 && y > hike.y - 190 && y - size * 1.3 < hike.y + 30)) continue;
      if (finds.some((find) => Math.abs(x - (xAt(find.y) + find.side * 92)) < 80 && y > find.y - 50 && y - size * 1.3 < find.y + 20)) continue;
      if (y > START - 190 && y < START + 90 && x > 150 && x < 850) continue;
      if (zones.some(([zx, from, to, half]) => Math.abs(x - zx) < half + size * .3 && y > from - 20 && y - size * 1.3 < to + 10)) continue;
      trees.push({ x, y, size, tone });
    }
  }
  trees.sort((a, b) => a.y - b.y);
  return repeat(12, (n) => {
    const from = 500 + n * 400;
    return band(from - 170, from + 400, trees.filter((tree) => tree.y >= from && tree.y < from + 400).map((tree) => pine(tree.x, tree.y, tree.size, tree.tone, true)).join(""));
  });
}

function tufts() {
  const random = seed(911);
  return repeat(210, () => {
    const y = 620 + random() * 4500;
    const side = random() < .5 ? -1 : 1;
    const x = xAt(y) + side * (52 + random() * 110);
    const bloom = random();
    return bloom < .28
      ? `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><circle r="5" fill="${bloom < .1 ? "#f2c9c4" : bloom < .19 ? "#fdf3e3" : "#f4cf7a"}"/><circle r="2" fill="#c98a3f"/></g>`
      : `<path transform="translate(${x.toFixed(0)} ${y.toFixed(0)})" d="M-12 0Q-10 -12 -7 -14Q-6 -6 -3 -4Q-2 -18 1 -20Q3 -10 3 -4Q7 -13 11 -13Q10 -4 12 0Z" fill="${bloom < .65 ? "#7da277" : "#8fb286"}"/>`;
  });
}

function river(y, at) {
  const wave = (offset) => {
    let edge = `M-500 ${y - 34 + offset}`;
    for (let x = -500; x < 1500; x += 200) edge += "q50 -16 100 0t100 0";
    return edge;
  };
  const lean = Math.atan2(xAt(y - 60) - xAt(y + 60), 120) * 180 / Math.PI;
  return band(y - 180, y + 70, `<g class="tl-water" data-act="water" data-river="${at}"><path d="${wave(0)}V${y + 30}${repeat(10, () => "q-50 16 -100 0t-100 0")}Z" fill="#8fc3c6"/><path d="${wave(14)}V${y + 16}${repeat(10, () => "q-50 12 -100 0t-100 0")}Z" fill="#a9d6d5"/>
    <g class="tl-ripples" fill="#eef8f2">${repeat(14, (n) => `<ellipse cx="${-440 + n * 140 + (at ? 60 : 0)}" cy="${y - 10 + (n % 3) * 13}" rx="${18 + (n % 4) * 5}" ry="3"/>`)}</g></g>
    ${life.shore(y)}
    ${at ? life.falls(714, y - 22) + life.lily(290, y + 4, true) + life.fish(372, y + 4, 1) : life.lily(240, y + 6, false) + life.duck(665, y + 6, 1.05, 0) + life.duck(728, y + 16, .72, -1.4) + life.fish(295, y + 2, 0)}
    ${life.bridge(xAt(y), y, lean)}`);
}

function wildlife() {
  return [
    band(3600, 3900, life.deer(282, 3858, 1, .92, true) + life.deer(352, 3872, -1, .55, false) + life.butterfly(700, 3660, "#f2c9c4", 0) + life.mushrooms(690, 3745)),
    band(3200, 3400, life.rabbit(295, 3335, 1, 1.1) + life.squirrel(735, 3355, -1, 1.05)),
    band(2850, 3050, life.butterfly(640, 2940, "#f4cf7a", -1.5) + life.butterfly(690, 2985, "#fdf3e3", -3)),
    band(2260, 2560, life.camp(672, 2500)),
    band(2100, 2380, life.deer(296, 2318, 1, .9, false)),
    band(1700, 1980, life.rabbit(298, 1830, 1, 1) + life.mushrooms(705, 1935) + life.butterfly(300, 1760, "#c9b6e4", -2)),
    band(860, 1040, life.rabbit(696, 1000, -1, .95) + life.butterfly(660, 920, "#f2c9c4", -4) + life.butterfly(720, 955, "#f4cf7a", -.8))
  ].join("");
}

function marker(hike, index) {
  return `<g class="tl-sign" data-act="board" data-index="${index}" role="button" tabindex="0" aria-label="Open the story board at post ${index + 1}" transform="translate(${hike.board} ${hike.y})">
    <ellipse cx="0" cy="2" rx="62" ry="10" fill="#2f4a38" opacity=".2"/>
    <g class="tl-shake">
      <rect x="-52" y="-96" width="13" height="98" rx="5" fill="#6b4a36"/><rect x="39" y="-96" width="13" height="98" rx="5" fill="#6b4a36"/>
      <path d="M-92 -150L0 -176L92 -150L86 -140L0 -163L-86 -140Z" fill="#7a4f34"/>
      <rect x="-78" y="-146" width="156" height="92" rx="10" fill="#b98557"/>
      <rect x="-70" y="-138" width="140" height="76" rx="7" fill="#d6a878"/>
      <text x="0" y="-116" text-anchor="middle" font-family="Poppins" font-weight="600" font-size="12" letter-spacing="2" fill="#5a3a26">POST ${index + 1}</text>
      <text x="0" y="-93" text-anchor="middle" font-family="Gaegu" font-weight="700" font-size="${hike.peak.length > 15 ? 19 : 21}" fill="#3d2618">${hike.peak}</text>
      <text class="tl-tap" x="0" y="-72" text-anchor="middle" font-family="Gaegu" font-weight="700" font-size="17" fill="#5a3a26">knock knock</text>
    </g>
    <circle class="tl-flag" cx="70" cy="-146" r="15" fill="#c8643f"/><path class="tl-flag" d="M63 -146l5 5l10 -11l-3 -3l-7 8l-2 -2Z" fill="#fdf3e3"/>
  </g>`;
}

export function shape(find) {
  const c = find.color;
  if (find.kind === "maple") return `<path d="M0 -20L5 -9L15 -13L12 -2L21 2L10 7L12 15L2 11L1 21H-1L-2 11L-12 15L-10 7L-21 2L-12 -2L-15 -13L-5 -9Z" fill="${c}"/><path d="M0 -20L5 -9L15 -13L12 -2L21 2L10 7L12 15L2 11L0 20Z" fill="#a94b30"/>`;
  if (find.kind === "leaf") return `<path d="M0 -21C18 -10 17 9 0 17C-17 9 -18 -10 0 -21Z" fill="${c}"/><path d="M0 -21C18 -10 17 9 0 17Z" fill="#bd8630"/><path d="M-1.5 -12H1.5L2 22H-2Z" fill="#8a5f2a"/>`;
  if (find.kind === "fern") return `<g fill="${c}"><path d="M-2 22Q-4 0 4 -20L7 -19Q0 0 2 22Z"/>${repeat(5, (n) => `<ellipse cx="${-9 + n}" cy="${13 - n * 8}" rx="${10 - n}" ry="4" transform="rotate(28 ${-9 + n} ${13 - n * 8})"/><ellipse cx="${9 + n}" cy="${10 - n * 8}" rx="${10 - n}" ry="4" transform="rotate(-28 ${9 + n} ${10 - n * 8})"/>`)}</g>`;
  const rock = `<path d="M-20 6Q-19 -13 1 -15Q21 -14 21 4Q20 16 0 16Q-19 16 -20 6Z" fill="${c}"/><ellipse cx="-6" cy="-6" rx="8" ry="4" fill="#ffffff" opacity=".4"/>`;
  if (find.kind === "speck") return rock + [[-10, 5], [2, 1], [11, 7], [6, -7], [-2, 10], [13, -1]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#6f6152"/>`).join("");
  if (find.kind === "moss") return rock + `<path d="M-17 -6Q-8 -20 4 -16Q18 -14 19 -4Q10 -8 7 -2Q2 -10 -4 -5Q-8 -10 -17 -6Z" fill="#5f8f55"/>`;
  return rock;
}

const icons = {
  pine: `<path d="M0 -13L8 -2H4L11 8H2V13H-2V8H-11L-4 -2H-8Z"/>`,
  cloud: `<path d="M-13 6Q-14 -3 -5 -3Q-3 -12 5 -9Q11 -8 11 -1Q15 0 14 6Z"/>`,
  moon: `<path d="M4 -13Q-10 -11 -10 1Q-9 13 5 12Q11 11 13 6Q0 9 -1 -2Q-1 -9 4 -13Z"/>`,
  sun: `<circle r="7"/>${repeat(8, (n) => `<rect x="-1.6" y="-14" width="3.2" height="5" rx="1.6" transform="rotate(${n * 45})"/>`)}`,
  flag: `<path d="M-8 -13H-5V13H-8Z M-5 -12L11 -7L-5 -1Z"/>`
};

export const badge = (icon, fill = "#c8643f") => `<svg viewBox="-20 -20 40 40" aria-hidden="true"><circle r="19" fill="${fill}"/><circle r="15" fill="#fdf3e3" opacity=".16"/><g fill="#fdf3e3">${icons[icon]}</g></svg>`;

export function peakShape(x, base, wide, tall, color, cap) {
  return `<path d="M${x - wide} ${base}Q${x - wide * .35} ${base - tall * .7} ${x} ${base - tall}Q${x + wide * .35} ${base - tall * .7} ${x + wide} ${base}Z" fill="${color}"/>${cap ? `<path d="M${x - wide * .2} ${base - tall * .8}Q${x - wide * .08} ${base - tall * .96} ${x} ${base - tall}Q${x + wide * .08} ${base - tall * .96} ${x + wide * .2} ${base - tall * .8}L${x + wide * .08} ${base - tall * .83}L${x} ${base - tall * .76}L${x - wide * .1} ${base - tall * .84}Z" fill="#fdf3e3"/>` : ""}`;
}

export function cloud(x, y, size, fill = "#fdf8ee") {
  return `<g transform="translate(${x} ${y}) scale(${size})" fill="${fill}"><ellipse cx="0" cy="12" rx="92" ry="30"/><circle cx="-42" cy="4" r="32"/><circle cx="6" cy="-10" r="44"/><circle cx="50" cy="6" r="30"/></g>`;
}

function summit() {
  const veil = (side) => repeat(14, (n) => cloud(500 + side * (40 + (n % 4) * 190 + (n % 3) * 30), 40 + Math.floor(n / 4) * 105 + (n % 2) * 34, 1.55 + (n % 3) * .25, n % 3 ? "#f7f1e3" : "#fdf8ee"));
  return `<g data-flat>
      <rect x="-500" y="-900" width="2000" height="1540" fill="url(#tl-sky)"/>
      <g class="tl-sun"><circle cx="680" cy="300" r="78" fill="#ffe2a8" opacity=".45"/><circle cx="680" cy="300" r="48" fill="#ffd27a"/></g>
      ${peakShape(90, 470, 300, 230, "#a9bfb4", true)}${peakShape(440, 470, 230, 150, "#bccdbf")}${peakShape(900, 470, 330, 270, "#98b0ac", true)}${peakShape(1270, 470, 250, 180, "#b3c6ba")}${peakShape(-280, 470, 240, 170, "#b3c6ba")}
      ${repeat(15, (n) => cloud(-420 + n * 135, 432 + (n % 3) * 16, .85 + (n % 2) * .2))}
      <g class="tl-birds" fill="#3f5a4c">${[[250, 180], [292, 160], [318, 196]].map(([x, y]) => `<path d="M${x} ${y}q9 -10 17 0q8 -10 17 0q-9 -4 -17 5q-8 -9 -17 -5Z"/>`).join("")}</g>
      <g class="tl-veil left">${veil(-1)}</g><g class="tl-veil right">${veil(1)}</g>
    </g>`;
}

function crown() {
  return `<g>
      <path d="M70 ${TOP + 300}Q120 ${TOP + 96} 230 ${TOP + 34}Q500 ${TOP - 20} 770 ${TOP + 34}Q884 ${TOP + 100} 930 ${TOP + 300}Q500 ${TOP + 216} 70 ${TOP + 300}Z" fill="#b4c9a8" data-flat/>
      <path d="M150 ${TOP + 196}Q184 ${TOP + 70} 262 ${TOP + 30}L330 ${TOP + 44}Q262 ${TOP + 100} 262 ${TOP + 170}Z M850 ${TOP + 196}Q820 ${TOP + 70} 742 ${TOP + 30}L676 ${TOP + 44}Q742 ${TOP + 104} 744 ${TOP + 172}Z" fill="#9db592" data-flat/>
      <path d="${ribbon(9, TOP + 300)}" fill="#c3a67c" data-flat/><path d="${ribbon(0, TOP + 300)}" fill="#ead9b6" data-flat/>
      <path d="M176 ${TOP + 66}Q190 ${TOP + 6} 260 ${TOP - 6}Q500 ${TOP - 34} 740 ${TOP - 6}Q812 ${TOP + 8} 826 ${TOP + 70}Q500 ${TOP + 128} 176 ${TOP + 66}Z" fill="#9b9587"/>
      <path d="M188 ${TOP + 30}Q210 ${TOP - 2} 260 ${TOP - 8}Q500 ${TOP - 34} 740 ${TOP - 8}Q796 ${TOP} 812 ${TOP + 32}Q500 ${TOP + 74} 188 ${TOP + 30}Z" fill="#c3bca9"/>
      <g data-flat>
        ${pine(172, TOP + 178, 62, ["#5f8d6d", "#4a765a"])}${pine(226, TOP + 158, 48, ["#739c7c", "#5d866a"])}${pine(828, TOP + 176, 60, ["#5f8d6d", "#4a765a"])}${pine(778, TOP + 154, 46, ["#739c7c", "#5d866a"])}
        ${[[300, 96, 1], [356, 110, .6], [700, 100, .9], [640, 108, .55]].map(([x, y, size]) => `<g transform="translate(${x} ${TOP + y}) scale(${size})"><path d="M-44 14Q-40 -26 2 -30Q44 -26 46 14Q20 24 -44 14Z" fill="#aaa393"/><path d="M-36 2Q-28 -24 2 -28Q26 -26 36 -10Q0 -18 -36 2Z" fill="#c3bca9"/></g>`).join("")}
      </g>
      <g class="tl-goal" data-act="summit" role="button" tabindex="0" aria-label="Summit sign" transform="translate(300 ${TOP + 4})">
        <rect x="-7" y="-94" width="14" height="96" rx="5" fill="#6b4a36"/>
        <path d="M-70 -122H56L76 -100L56 -78H-70Q-78 -100 -70 -122Z" fill="#b98557"/>
        <text x="-2" y="-102" text-anchor="middle" font-family="Gaegu" font-weight="700" font-size="24" fill="#3d2618">Summit</text>
        <text x="-2" y="-86" text-anchor="middle" font-family="Poppins" font-weight="600" font-size="11" fill="#5a3a26">2,958 m</text>
      </g>
      <g class="tl-scope" data-act="scope" role="button" tabindex="0" aria-label="Look through the telescope" transform="translate(664 ${TOP + 8})">
        <ellipse cx="0" cy="2" rx="42" ry="8" fill="#4a463c" opacity=".3"/>
        <path d="M-4 -62L-30 2H-19L1 -46Z M4 -62L30 2H19L-1 -46Z M-4 -60H4L5 4H-5Z" fill="#5a3a26"/>
        <g transform="rotate(-18 0 -72)"><rect x="-40" y="-86" width="70" height="28" rx="9" fill="#3f7259"/><rect x="24" y="-91" width="30" height="38" rx="9" fill="#2f5b47"/><rect x="-54" y="-80" width="18" height="16" rx="6" fill="#d9a441"/><rect x="-8" y="-86" width="9" height="28" fill="#d9a441"/></g>
        <circle class="tl-glint" cx="50" cy="-96" r="7" fill="#fff8d8"/>
      </g>
    </g>`;
}

function trailhead() {
  return `<g transform="translate(318 ${START - 8})">
      <ellipse cx="0" cy="2" rx="60" ry="9" fill="#2f4a38" opacity=".2"/>
      <rect x="-8" y="-104" width="16" height="106" rx="6" fill="#6b4a36"/>
      <path d="M-94 -150H74L98 -122L74 -94H-94Q-104 -122 -94 -150Z" fill="#b98557"/>
      <text x="-6" y="-125" text-anchor="middle" font-family="Gaegu" font-weight="700" font-size="25" fill="#3d2618">The Little Trail</text>
      <text x="-6" y="-105" text-anchor="middle" font-family="Poppins" font-weight="600" font-size="11" fill="#5a3a26">scroll to climb</text>
    </g>`;
}

export function build(scene, pocket, shown) {
  scene.innerHTML = `<defs>
      <linearGradient id="tl-sky" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="#eef0e2"/><stop offset=".62" stop-color="#f6ead2"/><stop offset="1" stop-color="#fbe6c4"/></linearGradient>
      <linearGradient id="tl-ground" gradientUnits="userSpaceOnUse" x1="0" y1="${TOP}" x2="0" y2="5200"><stop offset="0" stop-color="#c3d5b6"/><stop offset=".45" stop-color="#a9c49c"/><stop offset="1" stop-color="#93b389"/></linearGradient>
      <radialGradient id="tl-mist"><stop offset="0" stop-color="#fdf5e4" stop-opacity=".9"/><stop offset="1" stop-color="#fdf5e4" stop-opacity="0"/></radialGradient>
    </defs>
    <g class="tl-world">
      ${summit()}
      <g data-flat>
        <path d="M-500 660Q-180 560 90 590Q300 500 500 500Q700 500 910 590Q1180 550 1500 650V5400H-500Z" fill="url(#tl-ground)"/>
        ${repeat(46, (n) => `<ellipse cx="${-380 + (n * 397) % 1760}" cy="${720 + (n * 631) % 4400}" rx="${90 + (n % 4) * 30}" ry="${30 + (n % 3) * 10}" fill="${n % 2 ? "#cbdcbd" : "#86a97d"}" opacity=".3"/>`)}
        <path d="${ribbon(9)}" fill="#c3a67c"/><path d="${ribbon(0)}" fill="#ead9b6"/>
        ${repeat(84, (n) => { const y = START + 800 - n * 54; return `<ellipse cx="${(xAt(y) + ((n % 3) - 1) * 13).toFixed(0)}" cy="${y}" rx="${8 + (n % 3) * 3}" ry="${5 + (n % 2) * 2}" fill="#d3bd93"/>`; })}
        ${tufts()}
        ${rivers.map(river).join("")}
        <g class="tl-prints"></g>
        ${forest()}
        <g class="tl-haze">${repeat(11, (n) => `<ellipse cx="${n % 2 ? 90 : 920}" cy="${820 + n * 390}" rx="${330 + (n % 3) * 60}" ry="${64 + (n % 2) * 20}" fill="url(#tl-mist)" style="animation-delay:${-n * 3}s"/>`)}</g>
        ${wildlife()}
      </g>
      ${crown()}
      ${trailhead()}
      ${hikes.map(marker).join("")}
      ${finds.map((find, index) => `<g transform="translate(${(xAt(find.y) + find.side * 92).toFixed(0)} ${find.y})"><g class="tl-find" data-act="find" data-index="${index}" role="button" tabindex="-1" aria-label="Pick up the ${find.name.toLowerCase()}"><circle r="34" fill="#fff6dc" opacity="0"/><ellipse cx="0" cy="20" rx="20" ry="5" fill="#2f4a38" opacity=".22"/><g class="tl-bob"><circle r="28" fill="url(#tl-mist)" data-flat/><g transform="scale(1.15)">${shape(find)}</g><path class="tl-spark" d="M22 -26l3 8l8 3l-8 3l-3 8l-3 -8l-8 -3l8 -3Z" fill="#fff3c4"/></g></g></g>`).join("")}
      <g class="tl-cora"><ellipse cx="0" cy="0" rx="46" ry="8" fill="#2f4a38" opacity=".22"/><g class="tl-face" data-act="cora" role="button" tabindex="0" aria-label="Pet Cora"><g class="tl-hop"><g class="tl-nose"><g class="tl-tail"><image href="/demo/img/cora-trail-tail.webp" x="-53" y="-83" width="106" height="85.5"/></g><image class="tl-torso" href="/demo/img/cora-trail-body.webp" x="-53" y="-83" width="106" height="85.5"/></g></g></g><g class="tl-bark"><rect x="-58" y="-128" width="116" height="30" rx="15" fill="#fdf8ee"/><path d="M-6 -100L0 -88L8 -100Z" fill="#fdf8ee"/><text x="0" y="-108" text-anchor="middle" font-family="Gaegu" font-weight="700" font-size="17" fill="#3d2618">sniff sniff</text></g></g>
      <g class="tl-salsa"><ellipse cx="0" cy="-86" rx="96" ry="118" fill="url(#tl-mist)" data-flat/><ellipse cx="0" cy="0" rx="42" ry="8" fill="#2f4a38" opacity=".25"/><g class="tl-face" data-act="salsa" role="button" tabindex="0" aria-label="Say hi to Salsa"><g class="tl-hop"><g class="tl-step"><image href="/demo/img/salsa-trail.webp" x="-51" y="-170" width="102" height="171"/></g></g></g></g>
      <g class="tl-fx" data-flat></g>
    </g>`;
  const parts = {
    world: scene.querySelector(".tl-world"),
    salsa: scene.querySelector(".tl-salsa"),
    cora: scene.querySelector(".tl-cora"),
    faces: [scene.querySelector(".tl-salsa .tl-face"), scene.querySelector(".tl-cora .tl-face")],
    step: scene.querySelector(".tl-step"),
    nose: scene.querySelector(".tl-nose"),
    finds: [...scene.querySelectorAll(".tl-find")],
    bands: [...scene.querySelectorAll(".tl-band")],
    prints: scene.querySelector(".tl-prints"),
    fx: scene.querySelector(".tl-fx"),
    hops: [scene.querySelector(".tl-salsa .tl-hop"), scene.querySelector(".tl-cora .tl-hop")],
    signs: [...scene.querySelectorAll(".tl-sign")]
  };
  pocket.forEach((index) => {
    const node = parts.finds[index];
    if (!node) return;
    shown.add(index);
    node.classList.add("out", "taken");
    node.setAttribute("tabindex", "-1");
  });
  return parts;
}

export const wind = `<svg style="top:16%;animation-delay:0s;scale:1;opacity:0.75" viewBox="0 0 150 34"><path d="M0 26Q50 16 100 18Q138 20 138 8Q137 1 128 3Q122 6 126 11Q120 6 124 1Q133 -3 142 3Q150 14 134 22Q118 27 90 23Q46 21 0 26Z"/></svg><svg style="top:37%;animation-delay:-5.2s;scale:0.7;opacity:0.6" viewBox="0 0 150 34"><path d="M0 26Q50 16 100 18Q138 20 138 8Q137 1 128 3Q122 6 126 11Q120 6 124 1Q133 -3 142 3Q150 14 134 22Q118 27 90 23Q46 21 0 26Z"/></svg><svg style="top:58%;animation-delay:-2.4s;scale:0.9;opacity:0.7" viewBox="0 0 150 34"><path d="M0 26Q50 16 100 18Q138 20 138 8Q137 1 128 3Q122 6 126 11Q120 6 124 1Q133 -3 142 3Q150 14 134 22Q118 27 90 23Q46 21 0 26Z"/></svg><svg style="top:79%;animation-delay:-6.4s;scale:0.6;opacity:0.55" viewBox="0 0 150 34"><path d="M0 26Q50 16 100 18Q138 20 138 8Q137 1 128 3Q122 6 126 11Q120 6 124 1Q133 -3 142 3Q150 14 134 22Q118 27 90 23Q46 21 0 26Z"/></svg><i style="top:8%;animation-delay:-1s"></i><i style="top:24%;animation-delay:-7s"></i><i style="top:40%;animation-delay:-3.5s"></i><i style="top:55%;animation-delay:-9s"></i><i style="top:68%;animation-delay:-5s"></i><i style="top:82%;animation-delay:-10.5s"></i><i style="top:32%;animation-delay:-12s"></i>`;

function scenery(hike) {
  const [sky, far, near] = hike.tones;
  return `<svg viewBox="0 0 280 150" role="img" aria-label="Sample picture of ${hike.peak}"><rect width="280" height="150" fill="${sky}"/><circle cx="212" cy="40" r="20" fill="${hike.icon === "moon" ? "#fdf3e3" : "#ffd27a"}"/>${peakShape(96, 150, 130, 108, far, true)}${peakShape(214, 150, 112, 76, near)}<ellipse cx="120" cy="124" rx="130" ry="11" fill="#fdf8ee" opacity=".8"/>${repeat(9, (n) => pine(14 + n * 33, 156 + (n % 2) * 6, 30 + (n % 3) * 8, ["#3f7259", "#2f5b47"]))}</svg>`;
}

export function leaf(index, fresh) {
  const hike = hikes[index];
  return `${scenery(hike)}<p class="tl-when">Post ${index + 1} · ${hike.when}</p><h3>${hike.peak}</h3><p class="tl-height">${hike.height}</p><p class="tl-story">${hike.story}</p><div class="tl-stamp ${fresh ? "" : "old"}">${badge(hike.icon)}</div>`;
}

export function panorama() {
  return `<svg viewBox="0 0 2000 420" aria-hidden="true"><rect width="2000" height="420" fill="#f6e6c8"/><circle cx="1220" cy="120" r="56" fill="#ffd27a"/>
    ${repeat(9, (n) => peakShape(80 + n * 240, 420, 210, 150 + (n % 3) * 34, n % 2 ? "#c3d2c3" : "#b2c5bb"))}
    ${peaks.map((peak) => peakShape(peak.x, 420, 250, 420 - peak.top, peak.color, true)).join("")}
    ${repeat(17, (n) => cloud(n * 128, 372 + (n % 3) * 16, .9 + (n % 2) * .25))}
    ${[[520, 90], [1000, 60], [1500, 100], [90, 80]].map(([x, y]) => cloud(x, y, .5)).join("")}</svg>`;
}
