const spread = (total, draw) => Array.from({ length: total }, (_, n) => draw(n)).join("");

const cloud = (x, y, size, index) => `<g transform="translate(${x} ${y}) scale(${size})"><g class="wk-cloud" style="animation-delay:-${index * 11}s"><path d="M0 20a18 18 0 0 1 14-30a28 28 0 0 1 50-6a22 22 0 0 1 36 16a14 14 0 0 1 6 27H12a14 14 0 0 1-12-7z" class="wk-white"/></g></g>`;

const plane = (cls) => `<g class="${cls}">
  <path d="M-20 6L22 52h20L22 6z" class="wk-wing-far"/>
  <path d="M-92-8l-26-46h22l40 42z" class="wk-navy"/>
  <path d="M-104-42h20l8 10h-23z" class="wk-gold"/>
  <path d="M-98-10q0-10 30-12h120q48 2 60 22q-8 16-48 16H-60q-30-6-38-26z" class="wk-body"/>
  <path d="M-92-2h196q4 2 6 4H-88z" class="wk-gold"/>
  ${spread(9, (n) => `<circle cx="${-56 + n * 15}" cy="-10" r="4" class="wk-glass"/>`)}
  <path d="M84-18q14 4 20 12H86z" class="wk-glass"/>
  <path d="M-6 6l-52 44h24L34 6z" class="wk-wing"/>
  <rect x="-24" y="24" width="30" height="14" rx="7" class="wk-navy"/>
</g>`;

const mullion = (x) => `<rect x="${x - 7}" y="72" width="14" height="362" class="wk-frame"/><rect x="${x - 12}" y="72" width="24" height="12" rx="3" class="wk-gold"/><rect x="${x - 12}" y="420" width="24" height="12" rx="3" class="wk-gold"/>`;

const lamp = (x) => `<rect x="${x - 2}" y="0" width="4" height="66" class="wk-gold"/><path d="M${x - 30} 92q2-28 30-28t30 28z" class="wk-navy"/><rect x="${x - 34}" y="90" width="68" height="8" rx="4" class="wk-gold"/><ellipse cx="${x}" cy="101" rx="14" ry="7" class="wk-bulb"/>`;

const plant = (x, y) => `<g transform="translate(${x} ${y})"><ellipse cy="2" rx="40" ry="7" class="wk-shadow"/>${[[-22, -76, -28], [20, -80, 26], [0, -100, 0], [-32, -52, -50], [30, -54, 48]].map(([dx, dy, turn]) => `<ellipse cx="${dx}" cy="${dy}" rx="11" ry="30" transform="rotate(${turn} ${dx} ${dy})" class="wk-leaf"/>`).join("")}<path d="M-26-48h52l-8 50h-36z" class="wk-pot"/><rect x="-30" y="-54" width="60" height="10" rx="4" class="wk-gold"/></g>`;

const post = (x) => `<g transform="translate(${x} 560)"><ellipse cy="2" rx="22" ry="5" class="wk-shadow"/><rect x="-14" y="-6" width="28" height="7" rx="3" class="wk-gold"/><rect x="-3" y="-78" width="6" height="74" class="wk-gold"/><circle cy="-80" r="7" class="wk-gold"/></g>`;

const bench = (x) => `<g transform="translate(${x} 556)"><ellipse cy="4" rx="96" ry="9" class="wk-shadow"/>${[-70, 0, 70].map((dx) => `<rect x="${dx - 32}" y="-92" width="62" height="54" rx="14" class="wk-navy"/><rect x="${dx - 34}" y="-42" width="66" height="20" rx="8" class="wk-navy-soft"/>`).join("")}<rect x="-104" y="-24" width="208" height="9" rx="4" class="wk-gold"/><rect x="-90" y="-16" width="9" height="18" class="wk-gold"/><rect x="81" y="-16" width="9" height="18" class="wk-gold"/></g>`;

const trunk = (x, y, width, height, cls) => `<g transform="translate(${x} ${y})"><rect x="${-width * .18}" y="${-height - 30}" width="7" height="34" class="wk-gold"/><rect x="${width * .18 - 7}" y="${-height - 30}" width="7" height="34" class="wk-gold"/><rect x="${-width * .22}" y="${-height - 36}" width="${width * .44}" height="11" rx="5" class="wk-navy"/><rect x="${-width / 2}" y="${-height}" width="${width}" height="${height}" rx="16" class="${cls}"/>${[-.24, 0, .24].map((at) => `<rect x="${width * at - 5}" y="${-height + 14}" width="10" height="${height - 28}" rx="5" class="wk-rib"/>`).join("")}${[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => `<circle cx="${sx * (width / 2 - 11)}" cy="${-height / 2 + sy * (height / 2 - 11)}" r="8" class="wk-gold"/>`).join("")}<circle cx="${-width * .3}" cy="2" r="9" class="wk-wheel"/><circle cx="${width * .3}" cy="2" r="9" class="wk-wheel"/></g>`;

export const terminal = `
  <defs><linearGradient id="wk-sky" x1="0" y1="0" x2="0" y2="1"><stop class="wk-sky-top" offset="0"/><stop class="wk-sky-low" offset="1"/></linearGradient></defs>
  <rect x="-400" y="-200" width="2000" height="660" fill="url(#wk-sky)"/>
  <g class="wk-sky-fx">${spread(40, (n) => `<circle cx="${(n * 197 + n * n * 31) % 1200}" cy="${90 + (n * n * 53 + n * 17) % 180}" r="${n % 5 ? 1.6 : 2.6}" class="wk-star"/>`)}</g>
  <circle cx="742" cy="134" r="26" class="wk-orb"/>
  <g class="wk-sky-fx">${cloud(40, 140, 1, 0)}${cloud(420, 112, .7, 1)}${cloud(880, 170, 1.1, 2)}${cloud(1200, 120, .8, 3)}</g>
  <g class="wk-far">
  ${[[-120, 90], [-40, 56], [30, 108], [104, 70], [176, 46], [250, 82], [330, 58], [900, 52], [1070, 74], [1150, 108], [1224, 60], [1300, 92]].map(([x, height]) => `<rect x="${x}" y="${392 - height}" width="62" height="${height}" rx="4" class="wk-city"/>${spread(Math.floor(height / 24), (n) => `<rect x="${x + 12}" y="${400 - height + n * 22}" width="10" height="8" class="wk-light"/><rect x="${x + 38}" y="${400 - height + n * 22}" width="10" height="8" class="wk-light"/>`)}`).join("")}
  <rect x="990" y="220" width="34" height="172" class="wk-tower"/>
  <path d="M968 186h78l-14 40h-50z" class="wk-navy"/>
  <rect x="976" y="192" width="62" height="18" class="wk-glass"/>
  <rect x="962" y="176" width="90" height="12" rx="5" class="wk-gold"/>
  <rect x="1004" y="146" width="6" height="32" class="wk-gold"/>
  <circle cx="1007" cy="144" r="7" class="wk-beacon"/>
  <rect x="-400" y="386" width="2000" height="56" class="wk-runway"/>
  ${spread(20, (n) => `<rect x="${n * 92 - 340}" y="410" width="46" height="7" rx="3" class="wk-stripe"/>`)}
  ${spread(28, (n) => `<circle cx="${n * 60 - 230}" cy="394" r="4" class="wk-light"/>`)}
  <g transform="translate(836 356)">${plane("wk-parked")}<rect x="-30" y="34" width="6" height="14" class="wk-wheel"/><circle cx="-27" cy="50" r="8" class="wk-wheel"/><rect x="58" y="14" width="6" height="34" class="wk-wheel"/><circle cx="61" cy="50" r="8" class="wk-wheel"/></g>
  </g>
  <g class="wk-plane"><g transform="translate(0 176) scale(.62) rotate(-6)">${plane("wk-flying")}</g></g>
  ${[-200, 0, 200, 400, 800, 1000, 1200, 1400].map(mullion).join("")}
  <rect x="-400" y="232" width="2000" height="8" class="wk-frame"/>
  <rect x="-400" y="-900" width="2000" height="962" class="wk-wall"/>
  <rect x="-400" y="60" width="2000" height="14" class="wk-gold"/>
  <rect x="-400" y="432" width="2000" height="20" class="wk-wall"/>
  <rect x="-400" y="430" width="2000" height="7" class="wk-gold"/>
  <rect x="-400" y="452" width="2000" height="288" class="wk-floor"/>
  <rect x="-400" y="452" width="2000" height="26" class="wk-floor-far"/>
  <path d="M520 520h164l58 100H462z" class="wk-gold"/>
  <path d="M530 526h144l52 94H478z" class="wk-carpet"/>
  <g class="wk-lamps">${[250, 600, 950].map(lamp).join("")}</g>
  <g transform="translate(600 30)"><rect x="-116" y="-22" width="232" height="44" rx="22" class="wk-navy"/><text y="7" text-anchor="middle" class="wk-sign">Gate SS1</text></g>
  ${bench(122)}
  ${plant(280, 554)}
  <g class="wk-officer" role="button" tabindex="0" aria-label="Ask Cora for a stamp">
    <ellipse cx="410" cy="584" rx="84" ry="10" class="wk-shadow"/>
    <image class="wk-dog up" href="/demo/img/cora-work.webp" x="340" y="322" width="140" height="166"/>
    <image class="wk-dog down" href="/demo/img/cora-work-press.webp" x="340" y="322" width="140" height="166"/>
    <rect x="342" y="482" width="136" height="100" rx="10" class="wk-navy"/>
    <rect x="354" y="498" width="112" height="70" rx="8" class="wk-navy-soft"/>
    <rect x="330" y="470" width="160" height="18" rx="7" class="wk-marble"/>
    <rect x="342" y="488" width="136" height="6" class="wk-gold"/>
    <rect x="362" y="516" width="96" height="30" rx="15" class="wk-gold"/>
    <text x="410" y="536" text-anchor="middle" class="wk-desk">Passports</text>
  </g>
  <g class="wk-pilot" role="button" tabindex="0" aria-label="Say hi to the pilot">
    <ellipse cx="602" cy="592" rx="62" ry="10" class="wk-shadow"/>
    <image class="wk-captain" href="/demo/img/salsa-work.webp" x="536" y="326" width="132" height="268"/>
  </g>
  <g class="wk-suitcase" role="button" tabindex="0" aria-label="Open the carry-on">
    <ellipse cx="790" cy="594" rx="86" ry="10" class="wk-shadow"/>
    ${trunk(826, 582, 76, 82, "wk-cream-case")}
    ${trunk(772, 582, 96, 126, "wk-case")}
    <g transform="translate(772 520)"><circle r="17" class="wk-sticker-a"/><path d="M-9 2l18-9-5 18-4-7z" class="wk-white"/></g>
    <rect x="742" y="542" width="38" height="20" rx="6" class="wk-sticker-b" transform="rotate(-8 761 552)"/>
  </g>
  ${post(900)}${post(984)}<path d="M900 482q42 30 84 0v10q-42 30-84 0z" class="wk-rope"/>
  ${plant(1064, 560)}
  <g class="wk-say" opacity="0"><rect class="wk-say-box" x="650" y="300" width="190" height="40" rx="20"/><path d="M670 336l-14 18 30-16z" class="wk-say-box"/><text class="wk-say-text" x="745" y="326" text-anchor="middle">Welcome aboard!</text></g>
`;
