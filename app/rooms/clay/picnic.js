function repeat(count, make) {
  return Array.from({ length: count }, (_, index) => make(index)).join("");
}

export function blend(hex, other, share) {
  const full = (value) => (value.length === 4 ? value.replace(/[0-9a-f]/gi, "$&$&") : value);
  const from = full(hex);
  return "#" + [1, 3, 5].map((at) => Math.round(parseInt(from.slice(at, at + 2), 16) * (1 - share) + parseInt(other.slice(at, at + 2), 16) * share).toString(16).padStart(2, "0")).join("");
}

function bloom(x, y, size, tone, heart) {
  return `<g transform="translate(${x} ${y}) scale(${size})">${repeat(6, (n) => `<ellipse cx="0" cy="-12" rx="8" ry="12" fill="${tone}" transform="rotate(${n * 60})"/>`)}<circle r="7" fill="${heart}"/></g>`;
}

function tulip(x, y, size, tone) {
  return `<g transform="translate(${x} ${y}) scale(${size})"><path d="M-14-14l8 8l6-12l6 12l8-8v14q0 14-14 14t-14-14z" fill="${tone}"/></g>`;
}

function flower(x, base, tall, kind, tone, heart, delay) {
  const head = kind === "tulip" ? tulip(x, base - tall, 1.1, tone) : bloom(x, base - tall, kind === "small" ? .7 : 1.05, tone, heart);
  return `<g class="cf-sway" style="animation-delay:-${delay}s"><rect x="${x - 2.5}" y="${base - tall}" width="5" height="${tall}" rx="2.5" fill="#5f8a5a"/><ellipse cx="${x - 10}" cy="${base - tall * .4}" rx="12" ry="5" fill="#79a46c" transform="rotate(28 ${x - 10} ${base - tall * .4})"/><ellipse cx="${x + 10}" cy="${base - tall * .55}" rx="12" ry="5" fill="#79a46c" transform="rotate(-28 ${x + 10} ${base - tall * .55})"/>${head}</g>`;
}

function cloud(y, size, pace, delay, rest) {
  return `<g transform="translate(0 ${y})"><g class="cf-cloud" style="--rest:${rest}px;animation-duration:${pace}s;animation-delay:-${delay}s"><g transform="scale(${size})" data-flat><ellipse cx="0" cy="0" rx="62" ry="18" fill="#fff"/><ellipse cx="-18" cy="-12" rx="28" ry="20" fill="#fff"/><ellipse cx="18" cy="-9" rx="24" ry="15" fill="#fff"/></g></g></g>`;
}

function sunlight(x, y) {
  const rays = repeat(11, (n) => `<path d="M-7-44Q0-${n % 2 ? 104 : 138} 7-44z" fill="#ffe7a3" opacity="${n % 2 ? .55 : .4}" transform="rotate(${(n * 360) / 11})"/>`);
  return `<g data-flat transform="translate(${x} ${y})"><circle r="118" fill="url(#cf-glow)"/><g class="cf-rays">${rays}</g><circle r="58" fill="url(#cf-core)"/></g>`;
}

export function art(kind) {
  const shapes = {
    kit: `<rect x="10" y="30" width="112" height="84" rx="12" fill="#c4955f"/><rect x="18" y="38" width="96" height="68" rx="8" fill="#f4e4c4"/><path d="M24 46h38v12q-5 9-9.500 0q-5 9-9.500 0q-5 9-9.500 0q-5 9-9.500 0z" fill="#fff"/>${[30, 39.5, 49, 58].map((x) => `<circle cx="${x - 1}" cy="52" r="2.4" fill="#d9bd8c"/>`).join("")}${[["76", "#6f8fc4"], ["91", "#d98068"], ["106", "#f6c65a"]].map(([x, tone]) => `<circle cx="${x}" cy="52" r="7" fill="${tone}"/><circle cx="${x}" cy="52" r="2" fill="#f4e4c4"/>`).join("")}<circle cx="40" cy="86" r="15" fill="#a9bfe3"/><circle cx="34" cy="82" r="2.600" fill="#33507a"/><circle cx="46" cy="82" r="2.600" fill="#33507a"/><circle cx="34" cy="91" r="2.600" fill="#33507a"/><circle cx="46" cy="91" r="2.600" fill="#33507a"/><rect x="66" y="72" width="40" height="8" rx="4" fill="#8a6440"/><rect x="70" y="80" width="32" height="18" fill="#d98068"/><rect x="66" y="98" width="40" height="8" rx="4" fill="#8a6440"/>`,
    lace: `<path d="M12 34h108v30q-9 16-18 0q-9 16-18 0q-9 16-18 0q-9 16-18 0q-9 16-18 0q-9 16-18 0z" fill="#fff"/>${[21, 39, 57, 75, 93, 111].map((x) => `<circle cx="${x}" cy="58" r="4" fill="#d9bd8c"/><circle cx="${x}" cy="44" r="2.600" fill="#d9bd8c"/>`).join("")}<path d="M16 92q50 30 102-2l2 5q-52 36-106 3z" fill="#8a6440"/>${[["28", "103", "#6f8fc4"], ["46", "109", "#d98068"], ["66", "111", "#f6c65a"], ["86", "108", "#8fb675"], ["104", "101", "#a9bfe3"]].map(([x, y, tone]) => `<circle cx="${x}" cy="${y}" r="10" fill="${tone}"/>`).join("")}`,
    flowers: `${bloom(46, 52, 1.2, "#6f8fc4", "#f6d77a")}${bloom(100, 40, .9, "#d98068", "#f6d77a")}${bloom(96, 86, 1, "#a9bfe3", "#fff4dc")}<path d="M44 66q6 30 20 44l-5 3q-18-18-20-46zM96 54q-14 30-30 56l-5-3q18-26 29-56z" fill="#5f8a5a"/><rect x="48" y="96" width="34" height="14" rx="3" fill="#c9a877" transform="rotate(-14 65 103)"/>`,
    collage: `<rect x="16" y="26" width="62" height="52" rx="4" fill="#6f8fc4" transform="rotate(-9 47 52)"/><rect x="62" y="20" width="56" height="66" rx="4" fill="#e9b36b" transform="rotate(8 90 53)"/><circle cx="58" cy="80" r="28" fill="#d98068"/><path d="M78 74l40 44H64z" fill="#8fb675"/>${bloom(56, 80, .7, "#fff4dc", "#e0a24a")}`,
    doodle: `<path d="M34 16l8 20l22 2l-17 14l6 22l-19-12l-19 12l6-22L4 38l22-2z" fill="#f6c65a"/><circle cx="96" cy="44" r="24" fill="#6f8fc4"/><circle cx="102" cy="38" r="20" fill="#fdf8ee"/><ellipse cx="72" cy="94" rx="30" ry="22" fill="#e9b36b"/><path d="M48 82l2-22l18 14zM96 82l-2-22l-18 14z" fill="#e9b36b"/><ellipse cx="72" cy="102" rx="16" ry="12" fill="#fff4dc"/><circle cx="62" cy="90" r="4" fill="#4a3428"/><circle cx="82" cy="90" r="4" fill="#4a3428"/><circle cx="72" cy="98" r="4" fill="#4a3428"/>`,
    bookmark: `${[["28", "#6f8fc4", -8], ["56", "#d98068", 3], ["86", "#c9a877", 10]].map(([x, tone, turn]) => `<g transform="rotate(${turn} ${Number(x) + 11} 66)"><path d="M${x} 24h22v94l-11-12l-11 12z" fill="${tone}"/><circle cx="${Number(x) + 11}" cy="36" r="5" fill="#fdf8ee"/><path d="M${Number(x) + 9} 32q-10-22 6-20q-6 4-2 20z" fill="#8a6440"/></g>`).join("")}`,
    card: `<path d="M24 28l42 8v86l-42-12z" fill="#a9bfe3"/><path d="M66 36l44-12v86l-44 12z" fill="#e9eef6"/><path d="M89 82q-20-13-15-25q7-10 15 1q8-12 15-1q5 12-15 25z" fill="#d98068"/>${bloom(44, 70, .6, "#fff4dc", "#e0a24a")}`,
    tea: `<ellipse cx="66" cy="108" rx="52" ry="10" fill="#c9a877"/><path d="M30 56h70v18q0 32-35 32t-35-32z" fill="#6f8fc4"/><path fill-rule="evenodd" d="M98 62h8q16 0 16 15t-18 17h-8l3-10h5q9 0 9-7t-9-6h-6z" fill="#6f8fc4"/><path d="M52 46q-12-14 2-28q-5 14 6 24zM74 46q-12-14 2-28q-5 14 6 24z" fill="#b9c4d4"/>`,
    star: `<path d="M66 14l14 34l37 3l-28 24l9 37l-32-20l-32 20l9-37L25 51l37-3z" fill="#f6c65a"/><circle cx="54" cy="72" r="5" fill="#4a3428"/><circle cx="78" cy="72" r="5" fill="#4a3428"/><path d="M56 82h20q-2 10-10 10t-10-10z" fill="#d98068"/>`,
    rain: `<ellipse cx="66" cy="48" rx="48" ry="22" fill="#8fa3c2"/><circle cx="50" cy="36" r="22" fill="#8fa3c2"/><circle cx="80" cy="34" r="26" fill="#8fa3c2"/>${[[34, 80], [56, 94], [78, 80], [100, 94], [46, 110], [88, 112]].map(([x, y]) => `<path d="M${x} ${y}q9 12 0 16q-9-4 0-16z" fill="#5d7fae"/>`).join("")}`,
    letter: `<rect x="18" y="38" width="96" height="66" rx="6" fill="#e9d3ae"/><path d="M18 44l48 36l48-36v-1q-2-5-7-5H25q-5 0-7 5z" fill="#c9a877"/><circle cx="66" cy="80" r="13" fill="#6f8fc4"/><path d="M66 86q-10-7-7-12q3-4 7 0q4-4 7 0q3 5-7 12z" fill="#fdf8ee"/>`,
    heart: `<path d="M66 112C14 80 16 40 40 30q18-6 26 14q8-20 26-14c24 10 26 50-26 82z" fill="#d98068"/>${bloom(30, 100, .6, "#6f8fc4", "#f6d77a")}${bloom(106, 98, .7, "#f6d77a", "#e0a24a")}<circle cx="46" cy="52" r="8" fill="#fff" opacity=".5"/>`,
    ticket: `<g transform="rotate(-9 66 66)"><path d="M12 40h108v18a9 9 0 0 0 0 18v18H12V76a9 9 0 0 0 0-18z" fill="#e2c094"/><rect x="24" y="50" width="56" height="8" rx="4" fill="#33507a"/><rect x="24" y="66" width="40" height="6" rx="3" fill="#8a6440"/><rect x="24" y="78" width="48" height="6" rx="3" fill="#8a6440"/><circle cx="98" cy="68" r="12" fill="#d98068"/></g>`,
    photo: `<g transform="rotate(6 66 66)"><rect x="22" y="18" width="88" height="100" rx="4" fill="#fff"/><rect x="30" y="26" width="72" height="68" fill="#f2b98a"/><circle cx="80" cy="50" r="12" fill="#fff0bd"/><path d="M30 94l22-40l16 26l12-14l22 28z" fill="#6d87a8"/><rect x="46" y="102" width="40" height="6" rx="3" fill="#8a6440"/></g>`,
    receipt: `<path d="M34 14h64v104l-8-7l-8 7l-8-7l-8 7l-8-7l-8 7l-8-7l-8 7z" fill="#fff"/>${repeat(5, (n) => `<rect x="44" y="${30 + n * 14}" width="${n % 2 ? 30 : 44}" height="6" rx="3" fill="#b9c4d4"/>`)}<rect x="62" y="98" width="28" height="8" rx="4" fill="#33507a"/>`,
    shell: `<path d="M66 100L22 60q-8-24 18-24q4-20 26-12q22-8 26 12q26 0 18 24z" fill="#f2c2a0"/><path d="M66 98L34 46l8-3zM66 98L63 30h6zM66 98L90 43l8 3z" fill="#fdf1dc"/><rect x="50" y="94" width="32" height="14" rx="6" fill="#e9a981"/>${bloom(108, 106, .4, "#6f8fc4", "#f6d77a")}`,
    map: `<path d="M14 30l34-10l36 12l34-10v84l-34 10l-36-12l-34 10z" fill="#e9d3ae"/><path d="M48 20l36 12v84l-36-12z" fill="#d9bd8c"/>${[[30, 62], [62, 44], [74, 86], [100, 58]].map(([x, y]) => `<path d="M${x} ${y + 16}c-4-7-11-10-11-17a11 11 0 1 1 22 0c0 7-7 10-11 17z" fill="#33507a"/><circle cx="${x}" cy="${y - 1}" r="4" fill="#fdf8ee"/>`).join("")}`
  };
  return `<svg viewBox="0 0 132 132" aria-hidden="true">${shapes[kind]}</svg>`;
}

export function picnic() {
  const kinds = ["daisy", "tulip", "daisy", "small"];
  const tones = [["#6f8fc4", "#f6d77a"], ["#d98068", "#f6d77a"], ["#fff4dc", "#e0a24a"], ["#a9bfe3", "#fff4dc"], ["#e9b36b", "#8a5a44"]];
  const row = (count, start, step, base, tall, seed) => repeat(count, (n) => {
    const [tone, heart] = tones[(n + seed) % tones.length];
    return flower(start + n * step, base + (n % 3) * 7, tall + ((n * 37 + seed * 11) % 46), kinds[(n + seed) % kinds.length], tone, heart, (n % 5) * .8);
  });
  const fence = repeat(58, (n) => `<path d="M${n * 47 - 900} 330v-70l12-13l12 13v70z" fill="#e9d3ae"/>`);
  const tufts = repeat(70, (n) => `<path d="M${n * 39 - 900 + (n % 4) * 7} ${452 + (n % 4) * 13}l6-18l4 12l5-20l5 20l5-10l3 16z" fill="#8fb675"/>`);
  const petals = repeat(52, (n) => bloom(-880 + ((n * 131) % 2660), 468 + (n % 4) * 10, .26, tones[n % 5][0], tones[n % 5][1]));
  const gingham = repeat(17, (n) => `<rect x="${n * 46 + 76}" y="370" width="23" height="160" fill="#5d7fae"/>`) + repeat(4, (n) => `<rect x="60" y="${388 + n * 36}" width="800" height="18" fill="#5d7fae"/>`);
  return `<defs><linearGradient id="cf-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd8ef"/><stop offset=".55" stop-color="#dcecf3"/><stop offset="1" stop-color="#fdf1d8"/></linearGradient><radialGradient id="cf-glow"><stop offset="0" stop-color="#fff1b8" stop-opacity=".95"/><stop offset=".45" stop-color="#ffe9ae" stop-opacity=".45"/><stop offset="1" stop-color="#ffe9ae" stop-opacity="0"/></radialGradient><radialGradient id="cf-core"><stop offset="0" stop-color="#fffdf0"/><stop offset=".45" stop-color="#ffe79a"/><stop offset="1" stop-color="#ffdd8a" stop-opacity="0"/></radialGradient><clipPath id="cf-rug"><path d="M190 392h520q22 0 34 22l54 92q10 20-14 20H116q-24 0-14-20l54-92q12-22 34-22z"/></clipPath></defs>
    <rect data-flat x="-900" y="-60" width="2700" height="640" fill="url(#cf-sky)"/>
    ${sunlight(748, 112)}
    ${cloud(78, 1, 70, 8, 170)}${cloud(132, .62, 95, 40, 320)}${cloud(62, .76, 82, 52, 580)}${cloud(176, .5, 110, 88, 960)}${cloud(108, .9, 76, 34, 870)}${cloud(150, .7, 100, 70, -120)}
    <path data-flat d="M-900 268q150-50 300-8q160-62 340 4q140-48 260-2q140-70 290-20q170-70 340 4q130-42 270 6q150-60 320 6q180-58 360 4q120-40 220-6v340H-900z" fill="#b7d0a3"/>
    <g>${fence}<rect x="-900" y="272" width="2700" height="11" fill="#c9a877"/><rect x="-900" y="306" width="2700" height="11" fill="#c9a877"/></g>
    <g>${row(57, -900, 48, 362, 54, 0)}</g>
    <path data-flat d="M-900 344q300-20 600 0t600-6t470 0t500 6t530-4v240H-900z" fill="#a9c98c"/>
    <g>${row(36, -900, 30, 414, 50, 2)}${row(36, 850, 30, 414, 50, 4)}</g>
    <g>${tufts}</g><g>${petals}</g>
    <g transform="translate(134 -6)"><rect x="112" y="236" width="10" height="132" rx="4" fill="#8a6440"/><rect x="34" y="204" width="166" height="54" rx="15" fill="#b98c5c"/><rect x="42" y="211" width="150" height="40" rx="10" fill="#f4e4c4"/><text class="cf-title" data-flat x="117" y="240" text-anchor="middle" fill="#33507a">Craft Studio</text></g>
    <ellipse data-flat cx="450" cy="516" rx="350" ry="15" fill="#3f5a3a" opacity=".2"/>
    <g clip-path="url(#cf-rug)"><rect data-flat width="900" height="540" fill="#e9eef6"/><g data-flat opacity=".5">${gingham}</g></g>
    <g transform="translate(136 408) scale(.72)"><path d="M6 36q44-78 88 0h-12q-32-52-64 0z" fill="#8a6440"/><path d="M0 34h100l-12 52q-2 8-12 8H24q-10 0-12-8z" fill="#c4955f"/><rect x="-4" y="30" width="108" height="14" rx="7" fill="#a97c50"/><g data-flat opacity=".35">${repeat(5, (n) => `<rect x="${14 + n * 17}" y="46" width="6" height="42" rx="3" fill="#6f4a2c"/>`)}</g><path d="M62 30l14-30l20 10l-10 22z" fill="#f4e4c4"/><path d="M40 30l-6-28h16l6 28z" fill="#6f8fc4"/></g>
    <g transform="translate(724 448) scale(.66)"><ellipse cx="0" cy="34" rx="46" ry="14" fill="#c4955f"/><ellipse cx="0" cy="28" rx="46" ry="14" fill="#e2c094"/>${[["-22", "26", "#6f8fc4"], ["0", "22", "#d98068"], ["22", "27", "#f6d77a"], ["-6", "33", "#8fb675"]].map(([x, y, tone]) => `<circle cx="${x}" cy="${y}" r="7" fill="${tone}"/>`).join("")}<path d="M16 22l34-44l8 6l-32 44z" fill="#8a6440"/><path d="M50-22l10-12q6 2 4 10l-6 8z" fill="#33507a"/></g>
    <g transform="translate(722 494) rotate(-18) scale(.66)"><circle cx="-22" cy="0" r="12" fill="#33507a"/><circle cx="-22" cy="0" r="5" fill="#e9eef6"/><circle cx="-18" cy="22" r="12" fill="#33507a"/><circle cx="-18" cy="22" r="5" fill="#e9eef6"/><path d="M-14 4l56 16l-4 7l-54-14zM-10 18l52-24l3 7l-48 25z" fill="#b9c4d4"/></g>
    <ellipse data-flat cx="383" cy="472" rx="124" ry="10" fill="#2d3b52" opacity=".22"/>
    <g class="cf-girl" role="button" tabindex="0" aria-label="Say hi to Salsa"><image href="/demo/img/salsa-craft.webp" x="306" y="233" width="142" height="256"/></g>
    <ellipse data-flat cx="615" cy="473" rx="68" ry="8" fill="#2d3b52" opacity=".22"/>
    <g class="cf-pup" role="button" tabindex="0" aria-label="Say hi to Cora"><image href="/demo/img/cora-ribbon.webp" x="544" y="306" width="154" height="177"/></g>`;
}
