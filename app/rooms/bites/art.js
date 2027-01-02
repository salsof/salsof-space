import { cities, criteria, land, places, rack } from "./data";

export function blend(hex, other, share) {
  const full = (value) => (value.length === 4 ? value.replace(/[0-9a-f]/gi, "$&$&") : value);
  const from = full(hex);
  return "#" + [1, 3, 5].map((at) => Math.round(parseInt(from.slice(at, at + 2), 16) * (1 - share) + parseInt(other.slice(at, at + 2), 16) * share).toString(16).padStart(2, "0")).join("");
}

export function repeat(count, make) {
  return Array.from({ length: count }, (_, index) => make(index)).join("");
}

export function landmark(id) {
  const tone = "#8d5163";
  const deep = "#73404f";
  const cream = "#f7dcc4";
  const shapes = {
    medan: `<path d="M350 306v-44h200v44z" fill="${tone}"/><path d="M414 262q0-20 36-42q36 22 36 42z" fill="${deep}"/><path d="M360 262q0-13 22-27q22 14 22 27zM496 262q0-13 22-27q22 14 22 27z" fill="${deep}"/><rect x="448" y="206" width="4" height="16" fill="${deep}"/><circle cx="450" cy="204" r="4" fill="#f4c77b"/>${repeat(7, (n) => `<path data-flat d="M${362 + n * 28} 306v-18q7-12 14 0v18z" fill="${cream}"/>`)}`,
    jakarta: `<path d="M342 306v-46h30v46zM378 306v-66h24v66zM500 306v-58h26v58zM532 306v-40h34v40z" fill="${deep}"/><path d="M414 306l6-16h60l6 16zM428 290v-14h44v14z" fill="${tone}"/><path d="M440 276l6-116h8l6 116z" fill="${cream}"/><rect x="436" y="156" width="28" height="7" rx="3" fill="${tone}"/><path d="M450 126q14 14 6 24q-3 6-6 6q-12-4-9-13q2-7 9-17z" fill="#f4b95a"/>`,
    bandung: `<path d="M300 306l98-92q24 12 40 0q16 14 40 6l112 86z" fill="${tone}"/><path d="M398 214q20 12 40 0q18 14 40 6l-12 16l-20-6l-18 10l-18-10z" fill="${deep}"/><rect x="496" y="264" width="112" height="42" fill="${cream}"/><path d="M490 266l20-20h84l20 20zM528 246l10-14h28l10 14z" fill="${deep}"/><rect x="550" y="212" width="4" height="22" fill="${deep}"/><circle cx="552" cy="226" r="6" fill="${deep}"/><circle cx="552" cy="217" r="4.5" fill="${deep}"/><circle cx="552" cy="210" r="3" fill="${deep}"/>${repeat(5, (n) => `<path data-flat d="M${506 + n * 20} 306v-22q6-8 12 0v22z" fill="${tone}"/>`)}`,
    yogyakarta: `${[[380, 82], [420, 104], [450, 150], [480, 104], [520, 82]].map(([x, tall]) => `<path d="M${x - 22} 306v-${tall * .34}l6-4v-${tall * .22}l6-4v-${tall * .2}l6-6q4-${tall * .2} 4-${tall * .24}q0 ${tall * .04} 4 ${tall * .24}l6 6v${tall * .2}l6 4v${tall * .22}l6 4v${tall * .34}z" fill="${x === 450 ? deep : tone}"/>`).join("")}<rect x="340" y="296" width="220" height="10" fill="${deep}"/>`,
    surabaya: `<path d="M318 268h264v12h-264z" fill="${deep}"/><path d="M388 306v-130h12v130zM500 306v-130h12v130z" fill="${tone}"/>${[388, 500].map((x) => repeat(4, (n) => `<path data-flat d="M${x + 6} ${186 + n * 14}L${x - 22 - n * 16} 270h5zM${x + 6} ${186 + n * 14}L${x + 34 + n * 16} 270h-5z" fill="${cream}" opacity=".85"/>`)).join("")}`,
    bali: `<path d="M436 306h-40v-24h8v-22h8v-24h8v-24h8v-28l8-18zM464 306h40v-24h-8v-22h-8v-24h-8v-24h-8v-28l-8-18z" fill="${deep}"/><path d="M340 306q4-46 14-74h6q-6 30-6 74zM566 306q0-40-8-66h6q10 24 12 66z" fill="${tone}"/>${[[357, 232], [561, 240]].map(([x, y]) => repeat(5, (n) => `<path d="M${x} ${y}q22-12 40 4q-22-6-40 2z" fill="${deep}" transform="rotate(${n * 72 - 150} ${x} ${y})"/>`)).join("")}`,
    labuan: `<path d="M306 292q34-54 70-40q22-44 62 6l24 34zM452 292q46-70 84-34q30-20 62 34z" fill="${tone}"/><rect x="300" y="290" width="300" height="20" fill="#b9707a"/><path d="M420 288h70q-6 14-18 14h-34q-14 0-18-14z" fill="${deep}"/><path d="M452 286v-56q28 20 34 52z" fill="${cream}"/><path d="M448 286v-44q-20 18-24 42z" fill="#e8a3a8"/>`,
    makassar: `<rect x="300" y="290" width="300" height="20" fill="#b9707a"/><path d="M368 268l26 6h112l40-22q-8 36-36 40h-112q-22-4-30-24z" fill="${deep}"/><rect x="424" y="166" width="5" height="108" fill="${deep}"/><rect x="480" y="184" width="5" height="90" fill="${deep}"/><path d="M431 172q34 28 42 84h-42zM487 190q28 22 36 62h-36z" fill="${cream}"/><path d="M421 180q-30 30-44 82q24-8 44-6zM478 198q-18 26-26 58h26z" fill="#e8a3a8"/>`
  };
  return shapes[id];
}

function poles() {
  return repeat(6, (n) => `<g transform="translate(${180 + n * 220} 0)"><rect x="0" y="232" width="7" height="128" fill="#4d2a22"/><rect x="-18" y="240" width="43" height="6" rx="3" fill="#4d2a22"/><circle cx="-13" cy="238" r="3.5" fill="#f7dcc4"/><circle cx="20" cy="238" r="3.5" fill="#f7dcc4"/></g>`);
}

function trees() {
  return repeat(10, (n) => {
    const x = 200 + Math.floor(n / 2) * 220 + (n % 2) * 96;
    const tall = 26 + (n % 3) * 12;
    return `<g transform="translate(${x} 0)"><rect x="-3" y="${352 - tall * .6}" width="6" height="${tall * .6 + 8}" fill="#4d2a22"/><ellipse cx="0" cy="${352 - tall}" rx="${tall * .52}" ry="${tall * .7}" fill="${n % 2 ? "#6f3d40" : "#7f4a44"}"/></g>`;
  });
}

function seat(x, flip) {
  const buttons = repeat(8, (n) => `<circle cx="${50 + (n % 4) * 56 + Math.floor(n / 4) * 22}" cy="${352 + Math.floor(n / 4) * 44}" r="4.5" fill="#a4566a"/>`);
  return `<g transform="translate(${x} 0) ${flip ? "scale(-1 1)" : ""}"><path d="M10 470V352q0-40 44-40h190q40 0 40 40v118z" fill="#6f3a2e"/><path d="M24 452V354q0-28 34-28h180q30 0 30 30v96z" fill="#cf8292"/><g data-flat>${buttons}</g><rect x="6" y="436" width="300" height="42" rx="20" fill="#d98c99"/><rect x="14" y="470" width="284" height="44" rx="8" fill="#6f3a2e"/><rect x="0" y="400" width="34" height="108" rx="14" fill="#7d4636"/><circle cx="17" cy="402" r="20" fill="#8d5240"/></g>`;
}

function curtain(x, flip) {
  return `<g transform="translate(${x} 0) ${flip ? "scale(-1 1)" : ""}"><g class="bt-drape"><path d="M0 68h78q-6 90-38 150q-14 26-6 44q14 44 24 100H0z" fill="#d98c99"/><g data-flat opacity=".3"><path d="M18 68h12q-4 100-22 150h-6q16-70 16-150zM48 68h10q-10 100-34 146h-4q26-66 28-146zM14 262q18 48 24 100h-10q-4-50-18-96z" fill="#7a2f45"/></g></g><rect x="0" y="234" width="42" height="18" rx="9" fill="#c99a57"/><circle cx="42" cy="243" r="9" fill="#e6bd77"/></g>`;
}

export function train() {
  const panels = repeat(27, (n) => `<rect x="${n * 100 - 890}" y="66" width="80" height="300" rx="14" fill="#66392c"/><rect x="${n * 100 - 890}" y="382" width="80" height="112" rx="12" fill="#66392c"/>`);
  const rug = repeat(46, (n) => `<path d="M${n * 60 - 872} 524l14 12l-14 12l-14-12z" fill="#d98c99"/>`);
  const steam = repeat(6, (n) => `<circle class="bt-puff" style="animation-delay:-${n * 1.1}s" cx="680" cy="${106 + (n % 3) * 9}" r="${17 + (n % 3) * 6}" fill="#fdeee4"/>`);
  return `<defs><linearGradient id="bt-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9b6a86"/><stop offset=".45" stop-color="#e49a98"/><stop offset=".8" stop-color="#ffc595"/><stop offset="1" stop-color="#ffe3b4"/></linearGradient><radialGradient id="bt-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".42"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></radialGradient><clipPath id="bt-pane"><path d="M248 366V140q0-62 72-62h260q72 0 72 62v226z"/></clipPath></defs>
    <rect data-flat x="-900" y="-60" width="2700" height="620" fill="#553025"/>
    <g>${panels}</g>
    <rect data-flat x="-900" y="-60" width="2700" height="116" fill="#f8e6e0"/><rect data-flat x="-900" y="52" width="2700" height="9" fill="#c99a57"/>
    <rect data-flat x="-900" y="368" width="2700" height="10" fill="#c99a57"/>
    <g data-flat><ellipse cx="450" cy="240" rx="390" ry="270" fill="url(#bt-glow)"/></g>
    <path d="M232 378V140q0-78 88-78h260q88 0 88 78v238z" fill="#c99a57"/>
    <g clip-path="url(#bt-pane)">
      <rect data-flat x="248" y="70" width="404" height="300" fill="url(#bt-sky)"/>
      <g data-flat><circle cx="572" cy="196" r="62" fill="#ffe6ae" opacity=".35"/><circle cx="572" cy="196" r="34" fill="#ffd98e"/></g>
      <g data-flat opacity=".85">${steam}</g>
      <g class="bt-far" data-flat>${repeat(5, (n) => `<path d="M${n * 220 + 40} 270q60-76 118-24q50-52 104 24z" fill="#c2848a"/>`)}</g>
      <g transform="translate(450 270) scale(.84) translate(-450 -306)"><g class="bt-mark" data-flat></g></g>
      <rect data-flat x="248" y="268" width="404" height="102" fill="#9a5c58"/><rect data-flat x="248" y="304" width="404" height="66" fill="#85494a"/>
      <g class="bt-near" data-flat>${trees()}</g>
      <rect data-flat x="248" y="354" width="404" height="16" fill="#5f362c"/>
      <g class="bt-poles" data-flat>${poles()}</g>
      <path data-flat d="M262 366L404 78h34L296 366zM452 366L594 78h12L464 366z" fill="#fff" opacity=".09"/>
    </g>
    <rect x="248" y="130" width="404" height="8" fill="#c99a57"/>
    <rect x="372" y="62" width="6" height="20" fill="#8c6434"/><rect x="522" y="62" width="6" height="20" fill="#8c6434"/>
    <g class="bt-sign"><rect x="350" y="80" width="200" height="40" rx="12" fill="#fbf0e4"/><circle cx="366" cy="100" r="4" fill="#c99a57"/><circle cx="534" cy="100" r="4" fill="#c99a57"/><text class="bt-station" data-flat x="450" y="108" text-anchor="middle" fill="#4a2a20"></text></g>
    ${curtain(206, false)}${curtain(694, true)}
    <rect x="196" y="58" width="508" height="12" rx="6" fill="#e6bd77"/>
    <rect x="220" y="366" width="460" height="20" rx="8" fill="#7d4636"/><rect x="220" y="362" width="460" height="7" rx="3.5" fill="#e6bd77"/>
    <rect x="318" y="6" width="264" height="44" rx="22" fill="#fbf0e4"/>
    <text class="bt-title" data-flat x="450" y="39" text-anchor="middle" fill="#7a2f45">Bites &amp; Miles</text>
    <rect x="130" y="128" width="112" height="9" rx="4.5" fill="#c99a57"/><path d="M142 136l14 24h-6l-16-24zM230 136l-14 24h6l16-24z" fill="#c99a57"/>
    <rect x="146" y="102" width="80" height="26" rx="6" fill="#d98c99"/><rect x="164" y="102" width="9" height="26" fill="#fbf0e4"/><rect x="200" y="102" width="9" height="26" fill="#fbf0e4"/>
    <rect x="658" y="128" width="112" height="9" rx="4.5" fill="#c99a57"/><path d="M670 136l14 24h-6l-16-24zM758 136l-14 24h6l16-24z" fill="#c99a57"/>
    <g class="bt-luggage" role="button" tabindex="0" aria-label="Open the sticker suitcase"><rect data-flat x="664" y="68" width="104" height="66" fill="transparent"/><path d="M698 84v-8q0-7 8-7h20q8 0 8 7v8h-8v-7h-20v7z" fill="#4a2a20"/><rect x="668" y="82" width="96" height="46" rx="10" fill="#9a6248"/><rect x="684" y="82" width="10" height="46" fill="#d98c99"/><rect x="738" y="82" width="10" height="46" fill="#d98c99"/><circle cx="716" cy="105" r="14" fill="#fbf0e4"/><path d="M716 114q-12-8-9-14q4-6 9 0q5-6 9 0q3 6-9 14z" fill="#c0657a"/></g>
    <g data-flat><circle cx="178" cy="226" r="62" fill="url(#bt-glow)"/></g>
    <rect x="171" y="240" width="14" height="30" rx="6" fill="#c99a57"/><circle cx="178" cy="270" r="9" fill="#c99a57"/><path d="M154 242l10-36h28l10 36z" fill="#f2b8bd"/><ellipse data-flat cx="178" cy="243" rx="22" ry="5" fill="#fff0c8"/>
    <rect data-flat x="-900" y="492" width="2700" height="68" fill="#6e2f3c"/><rect data-flat x="-900" y="492" width="2700" height="8" fill="#c99a57"/><g data-flat opacity=".5">${rug}</g>
    ${seat(78, false)}${seat(822, true)}
    <ellipse data-flat cx="450" cy="530" rx="96" ry="10" fill="#2a130c" opacity=".3"/>
    <path d="M438 444h24l6 72h-36z" fill="#5a3125"/><rect x="408" y="510" width="84" height="14" rx="7" fill="#5a3125"/>
    <ellipse cx="450" cy="440" rx="88" ry="17" fill="#a9684a"/><ellipse cx="450" cy="434" rx="88" ry="15" fill="#c4855f"/>
    <ellipse cx="478" cy="429" rx="34" ry="8" fill="#fbf0e4"/><path d="M460 428l36-12v12q-16 8-36 0z" fill="#f2c2a0"/><path d="M460 428l36-12l-4-7z" fill="#f7a7b0"/><circle cx="490" cy="410" r="6" fill="#b4374a"/>
    <g class="bt-mail" role="button" tabindex="0" aria-label="Send me a postcard"><rect data-flat x="370" y="398" width="72" height="48" fill="transparent"/><g class="bt-letter"><g transform="rotate(-8 406 422)"><rect x="376" y="406" width="60" height="36" rx="5" fill="#fbf0e4"/><path d="M376 410l30 20l30-20v-1q-2-3-5-3h-50q-3 0-5 3z" fill="#f2cfc6"/><circle cx="406" cy="428" r="7" fill="#c0657a"/></g></g></g>
    <ellipse data-flat cx="266" cy="488" rx="76" ry="9" fill="#2a130c" opacity=".26"/>
    <g class="bt-girl" role="button" tabindex="0" aria-label="Say hi to Salsa"><image href="/demo/img/salsa-train.webp" x="166" y="183" width="200" height="320"/></g>
    <ellipse data-flat cx="648" cy="458" rx="82" ry="8" fill="#2a130c" opacity=".26"/>
    <g class="bt-pup" role="button" tabindex="0" aria-label="Wake Cora"><g class="bt-breathe"><image href="/demo/img/cora-nap.webp" x="554" y="304" width="190" height="159"/></g></g>
    <g class="bt-zzz" data-flat fill="#7a2f45"><text x="582" y="322">z</text><text x="566" y="302">z</text><text x="548" y="280">z</text></g>`;
}

function loco() {
  return `<g class="bt-loco"><g class="bt-face"><circle data-flat cx="-3" cy="-42" r="6" fill="#fdf6ee"/><circle data-flat cx="-12" cy="-49" r="8" fill="#fdf6ee"/><rect x="4" y="-30" width="7" height="12" fill="#4a2a20"/><rect x="2" y="-33" width="11" height="5" rx="2" fill="#4a2a20"/><rect x="-18" y="-30" width="17" height="22" rx="3" fill="#7a2f45"/><rect x="-21" y="-34" width="23" height="6" rx="3" fill="#4a2a20"/><rect x="-15" y="-26" width="10" height="9" rx="2" fill="#ffe3b4"/><rect x="-3" y="-21" width="24" height="13" rx="6" fill="#c0657a"/><rect x="-21" y="-11" width="44" height="6" rx="3" fill="#4a2a20"/><path d="M20-10l9 8h-11z" fill="#c99a57"/><circle cx="-12" cy="-3" r="6.5" fill="#4a2a20"/><circle cx="4" cy="-2" r="5" fill="#4a2a20"/><circle cx="16" cy="-2" r="5" fill="#4a2a20"/><circle cx="-12" cy="-3" r="2" fill="#e6bd77"/></g></g>`;
}

export function chart() {
  const track = places.slice(1).map((place, index) => {
    const from = cities[places[index].id];
    const to = cities[place.id];
    const steps = Math.max(1, Math.floor(Math.hypot(to[0] - from[0], to[1] - from[1]) / 10));
    return repeat(steps, (n) => `<circle cx="${from[0] + ((to[0] - from[0]) * (n + .5)) / steps}" cy="${from[1] + ((to[1] - from[1]) * (n + .5)) / steps}" r="2.6" fill="#5a2436"/>`);
  }).join("");
  const pins = places.map((place, index) => {
    const [x, y] = cities[place.id];
    const [dx, dy, side] = place.label;
    return `<g class="bt-pin" role="button" tabindex="0" aria-label="Ride to ${place.city}" data-index="${index}"><g transform="translate(${x} ${y})"><circle data-flat r="17" fill="transparent"/><g class="bt-drop"><circle r="10.5" fill="#fbf0e4"/><circle class="bt-core" r="6.5" fill="#c99a57"/></g></g><text data-flat x="${x + dx}" y="${y + dy}" text-anchor="${side}">${place.city}</text></g>`;
  }).join("");
  return `<path data-flat d="${land}" fill="#7d4c3a" transform="translate(0 6)"/><path d="${land}" fill="#c99074"/><g data-flat>${track}</g>${pins}${loco()}`;
}

function cup(full) {
  return `<svg viewBox="0 0 28 26" aria-hidden="true" fill="${full ? "#7a3f30" : "#ead3c4"}"><path d="M3 9h17v6q0 8-8.5 8T3 15z"/><path fill-rule="evenodd" d="M20 10h2q5 0 5 4.5T21 19h-2l1-3h1q3 0 3-2t-3-2h-1z"/><rect x="2" y="23" width="20" height="3" rx="1.5"/><path d="M9 7q-3-3 0-6q-1 3 2 6zM15 7q-3-3 0-6q-1 3 2 6z" fill="${full ? "#d98c99" : "#ead3c4"}"/></svg>`;
}

function badge(shape, tone) {
  const shapes = {
    round: `<circle r="52" fill="${tone}"/><circle r="43" fill="#fbf0e4" opacity=".18"/>`,
    ticket: `<path d="M-58-38H58v26a12 12 0 0 0 0 24v26H-58V12a12 12 0 0 0 0-24z" fill="${tone}"/><rect x="-46" y="-28" width="92" height="56" rx="6" fill="#fbf0e4" opacity=".18"/>`,
    stamp: `<rect x="-46" y="-52" width="92" height="104" rx="4" fill="#fbf0e4"/>${repeat(7, (n) => `<circle cx="${-39 + n * 13}" cy="-52" r="4.5" fill="#8a5a44"/><circle cx="${-39 + n * 13}" cy="52" r="4.5" fill="#8a5a44"/>`)}<rect x="-38" y="-43" width="76" height="86" rx="3" fill="${tone}"/>`,
    arch: `<path d="M-46 50V-10q0-44 46-44t46 44v60z" fill="${tone}"/><path d="M-37 41V-10q0-35 37-35t37 35v51z" fill="#fbf0e4" opacity=".18"/>`
  };
  return shapes[shape];
}

export function suitcase(stamps, fresh) {
  const stickers = places.map((place, index) => {
    const [x, y] = rack[index];
    const done = stamps.includes(place.id);
    const turn = (index % 2 ? 1 : -1) * (4 + (index % 3) * 3);
    const words = place.city.split(" ");
    const name = words.map((word, row) => `<tspan x="0" y="${(words.length > 1 ? 14 : 24) + row * 19}">${word}</tspan>`).join("");
    const inside = done ? `${badge(place.shape, place.tone)}<g transform="translate(0 -18) scale(.2) translate(-450 -236)">${landmark(place.id).replace(/fill="#[0-9a-f]{6}"/gi, 'fill="#fbf0e4"')}</g><text fill="#fbf0e4" text-anchor="middle">${name}</text>` : `<circle r="42" fill="#6f4433" opacity=".55"/><text class="bt-unknown" y="13" text-anchor="middle" fill="#e8c9b4">?</text>`;
    return `<g transform="translate(${x} ${y}) rotate(${turn})"><g class="bt-sticker${done ? " done" : ""}${fresh === place.id ? " fresh" : ""}" role="button" tabindex="0" aria-label="${done ? `Open the luggage tag for ${place.city}` : `Not visited yet: ${place.city}`}" data-index="${index}"><circle cy="0" r="56" fill="transparent"/>${inside}</g></g>`;
  }).join("");
  return `<path d="M232 70V36q0-22 24-22h88q24 0 24 22v34h-26V42q0-4-6-4h-72q-6 0-6 4v28z" fill="#4a2a20"/><rect x="14" y="62" width="572" height="286" rx="38" fill="#6f3f2e"/><rect x="26" y="72" width="548" height="266" rx="30" fill="#8a5a44"/><rect x="148" y="62" width="30" height="286" fill="#d98c99"/><rect x="422" y="62" width="30" height="286" fill="#d98c99"/>${[148, 422].map((x) => `<rect x="${x - 5}" y="66" width="40" height="18" rx="5" fill="#c99a57"/><rect x="${x - 5}" y="326" width="40" height="18" rx="5" fill="#c99a57"/>`).join("")}<path d="M26 118V102q0-30 30-30h16zM574 118V102q0-30-30-30h-16zM26 292v16q0 30 30 30h16zM574 292v16q0 30-30 30h-16z" fill="#c99a57"/>${stickers}`;
}

export function label(city, place, real, page, total) {
  if (!place) return `<p class="bt-city">${city}</p><h4>No bites noted here yet</h4>`;
  const turner = total > 1 ? `<div class="bt-turn"><button type="button" data-find="${page - 1}" aria-label="Previous place"${page === 0 ? " disabled" : ""}>&#8249;</button><span>${page + 1} of ${total}</span><button type="button" data-find="${page + 1}" aria-label="Next place"${page === total - 1 ? " disabled" : ""}>&#8250;</button></div>` : "";
  return `<p class="bt-city">${city}${real ? "" : "<em>sample</em>"}</p><h4>${place.name}</h4><p class="bt-had">${place.dish}</p><p class="bt-story">${place.story}</p>${criteria.map((label, at) => `<div class="bt-score"><span>${label}</span><span role="img" aria-label="${place.scores[at]} out of 5 cups">${repeat(5, (n) => cup(n < place.scores[at]))}</span></div>`).join("")}${turner}`;
}
