const Reading = (() => {
  const box = document.querySelector("#reading");
  const stage = box.querySelector(".rn-stage");
  const scene = box.querySelector(".rn-scene");
  const petals = box.querySelector(".rn-petals");
  const say = box.querySelector(".rn-say");
  const card = box.querySelector(".rn-card-dialog");
  const form = box.querySelector(".rn-form");
  const count = box.querySelector(".rn-count");
  const birdButton = box.querySelector(".rn-birds");
  const lampButton = box.querySelector(".rn-lamp");
  const pourButton = box.querySelector(".rn-pour");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const idle = "Pull a bookmark from the jar and see which book comes with it.";
  const books = [
    { title: "The Quiet Garden", kind: "Reflective", rating: 5, tone: "#8fb3d9", learned: "Slow mornings are not wasted mornings.", tea: "Chamomile, for a gentle start." },
    { title: "Small Systems, Big Days", kind: "Nonfiction", rating: 4, tone: "#e3bd6a", learned: "Fix the habit around the problem, not only the problem.", tea: "Black tea, to stay sharp." },
    { title: "Letters by the Window", kind: "Novel", rating: 5, tone: "#c4dcf0", learned: "People often love quietly, so look twice.", tea: "Jasmine, soft and a little sweet." },
    { title: "A Slower Tuesday", kind: "Reflective", rating: 4, tone: "#f3dfa8", learned: "Rest is part of the plan, not a reward after it.", tea: "Mint, to clear the head." },
    { title: "The Map of Maybe", kind: "Novel", rating: 3, tone: "#6f98c4", learned: "Not knowing yet is also a place to stand.", tea: "Earl grey, for a cloudy chapter." },
    { title: "Notes on Paying Attention", kind: "Nonfiction", rating: 5, tone: "#fdf1d3", learned: "Ask one more question before giving advice.", tea: "Oolong, one slow refill at a time." }
  ];
  const wishes = [
    { title: "The Paper Orchard", why: "A friend cried at chapter nine.", tone: "#8fb3d9" },
    { title: "How Cities Listen", why: "For my curious side about design.", tone: "#e3bd6a" },
    { title: "Sunday Constellations", why: "The kind of novel for a long ride.", tone: "#b9d3ea" },
    { title: "Kind Questions", why: "I want to get better at asking.", tone: "#f3dfa8" }
  ];
  let last = -1;
  let birdsOn = true;
  let birdTimer = 0;
  let pourTimer = 0;
  let sayTimer = 0;
  let sent = 0;

  const flower = (x, y, r, petal, heart) => `<g transform="translate(${x} ${y})"><g fill="${petal}">${[0, 72, 144, 216, 288].map((turn) => `<ellipse cx="0" cy="${-r * .62}" rx="${r * .56}" ry="${r * .66}" transform="rotate(${turn})"/>`).join("")}</g><circle r="${r * .38}" fill="${heart}"/></g>`;
  const leaf = (x, y, turn, size = 1, tone = "#8fb59a") => `<path d="M0 0q9-9 20 0q-11 9-20 0z" fill="${tone}" transform="translate(${x} ${y}) rotate(${turn}) scale(${size})"/>`;

  function wisteria(x, y, length, size) {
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

  function bush(x, y, scale, flowers = true) {
    let out = `<g transform="translate(${x} ${y}) scale(${scale})"><g fill="#8fb59a"><circle cx="-34" cy="-18" r="30"/><circle cx="34" cy="-16" r="28"/><circle cx="0" cy="-40" r="36"/><circle cx="2" cy="-8" r="32"/></g><g fill="#a9c9ae"><circle cx="-22" cy="-40" r="17"/><circle cx="20" cy="-50" r="15"/><circle cx="34" cy="-24" r="13"/></g>`;
    if (flowers) out += [[-40, -22], [-14, -52], [18, -36], [40, -12], [-8, -16], [6, -66]].map(([px, py], index) => flower(px, py, 9, index % 2 ? "#fdf6e6" : "#b9d3ea", "#e3bd6a")).join("");
    return out + "</g>";
  }

  function pot(x, y, scale) {
    return bush(x, y - 56 * scale, scale * .9) + `<g transform="translate(${x} ${y}) scale(${scale})"><path d="M-38 -62h76l-10 56q-2 6-9 6h-38q-7 0-9-6z" fill="#b9d3ea"/><rect x="-44" y="-70" width="88" height="14" rx="7" fill="#d4e6f6"/><rect x="-33" y="-40" width="66" height="6" rx="3" fill="#e3bd6a"/></g>`;
  }

  function bookmark(book, index) {
    const turn = -30 + index * 12;
    const rise = index % 2 ? 6 : 0;
    return `<g transform="translate(${596 + index * 5} 358) rotate(${turn})"><g class="rn-mark" data-index="${index}" role="button" tabindex="0" aria-label="Pull the bookmark for ${book.title}"><rect x="-7" y="${-84 - rise}" width="14" height="78" rx="3.5" fill="${book.tone}"/><rect data-flat x="-4.5" y="${-70 - rise}" width="9" height="3" rx="1.5" fill="#e3bd6a"/>${flower(0, -55 - rise, 5, index % 2 ? "#fdf6e6" : "#5f85b4", "#e3bd6a")}<circle data-flat cx="0" cy="${-78 - rise}" r="2.4" fill="#5b6f93" opacity=".6"/><path d="M-1 ${-78 - rise}c-1-11 8-16 12-9l-2.500 1c-3-4-8-1-7 8z" fill="#d9a94f"/><path d="M7 ${-88 - rise}q7 1 7 17q-4 3-9 0q-1-11 2-17z" fill="#d9a94f"/></g></g>`;
  }

  function build() {
    const stars = Array.from({ length: 40 }, (_, index) => `<circle data-flat cx="${(index * 137) % 900}" cy="${(index * 53) % 250}" r="${index % 3 ? 1.4 : 2.4}" fill="#fff4cf"/>`).join("");
    const hedge = Array.from({ length: 40 }, (_, index) => `<circle cx="${index * 70 - 910}" cy="${322 + (index % 3) * 12}" r="${52 + (index % 2) * 14}" fill="${index % 2 ? "#9fc1a6" : "#b3cfb5"}"/>`).join("");
    const blooms = Array.from({ length: 22 }, (_, index) => flower(18 + (index * 97) % 880, 300 + (index * 31) % 60, 6, index % 2 ? "#fdf6e6" : "#d4e6f6", "#e3bd6a")).join("");
    const columns = [34, 174, 314, 576, 716, 856].map((x) => `<rect x="${x}" y="112" width="12" height="290" rx="3" fill="#fdf6e6"/><rect data-flat x="${x + 8}" y="112" width="3" height="290" fill="#c9b48c" opacity=".4"/><rect x="${x - 4}" y="106" width="20" height="14" rx="4" fill="#e3bd6a"/><rect x="${x - 4}" y="388" width="20" height="14" rx="4" fill="#e3bd6a"/>`).join("");
    const rays = [120, 250, 380, 450, 520, 650, 780].map((x) => {
      const top = 130 - 220 * ((x - 40) / 820) * (1 - (x - 40) / 820) * 1;
      return `<path d="M446 134L${x - 3} ${top}h7L454 134z" fill="#fdf6e6"/>`;
    }).join("");
    const panels = [46, 186, 326, 456, 588, 728].map((x, index) => `<rect x="${x + 8}" y="348" width="${index === 2 || index === 3 ? 114 : 112}" height="42" rx="8" fill="#b9d3ea"/><rect x="${x + 18}" y="356" width="${index === 2 || index === 3 ? 94 : 92}" height="26" rx="6" fill="#cde0f2"/>`).join("");
    const tiles = Array.from({ length: 4 }, (_, row) => {
      const top = 402 + [0, 20, 48, 82][row];
      const height = [20, 28, 34, 44][row];
      const wide = 70 + row * 22;
      return Array.from({ length: Math.ceil(2700 / wide) + 2 }, (_, index) => index - Math.ceil(900 / wide)).map((col) => `<path d="M${450 + (col - Math.ceil(450 / wide) - .5) * wide + 2} ${top + 2}h${wide - 4}l${(col - Math.ceil(450 / wide)) * 5 + 4} ${height - 4}h${-wide - 1}z" fill="${Math.abs(row + col) % 2 ? "#f6ead0" : "#eddcb8"}"/>`).join("");
    }).join("");
    const chair = `<g class="rn-chair" aria-hidden="true"><ellipse data-flat cx="300" cy="484" rx="140" ry="13" fill="#5b4a2e" opacity=".18"/><image href="img/salsa-reading.webp" x="156" y="212" width="292" height="285" preserveAspectRatio="xMidYMax meet"/></g>`;
    const scallops = Array.from({ length: 9 }, (_, index) => `<circle cx="${459 + index * 22}" cy="446" r="11" fill="#b9d3ea"/>`).join("");
    const table = `<g aria-hidden="true"><ellipse data-flat cx="547" cy="482" rx="92" ry="10" fill="#5b4a2e" opacity=".18"/><path d="M539 440h16v30q22 4 34 14h-84q12-10 34-14z" fill="#d9a94f"/><path d="M448 366h198l0 80h-198z" fill="#b9d3ea"/>${scallops}<path d="M466 372l-7 74h20l5-72zM522 376l-3 70h20l1-69zM574 376l1 70h20l-3-70zM628 372l5 74h13v-72z" fill="#cde0f2"/><rect x="448" y="420" width="198" height="5" fill="#e3bd6a"/><ellipse cx="547" cy="368" rx="100" ry="19" fill="#e3bd6a"/><ellipse cx="547" cy="364" rx="100" ry="18" fill="#fdf6e6"/></g>`;
    const teapot = `<g class="rn-pot" role="button" tabindex="0" aria-label="Pour a cup of tea"><ellipse data-flat cx="486" cy="368" rx="34" ry="6" fill="#5b4a2e" opacity=".16"/><path d="M455 334c-22-4-24 28 2 28l2-7c-16 0-15-17-3-15z" fill="#e3bd6a"/><path d="M509 352q12-2 14-20l9-4q0 32-22 36z" fill="#8fb3d9"/><ellipse cx="483" cy="345" rx="30" ry="24" fill="#8fb3d9"/><rect x="464" y="362" width="38" height="8" rx="4" fill="#e3bd6a"/><ellipse cx="483" cy="323" rx="19" ry="6" fill="#e3bd6a"/><path d="M468 322q15-15 30 0z" fill="#b9d3ea"/><circle cx="483" cy="312" r="5" fill="#e3bd6a"/>${flower(483, 345, 9, "#fdf6e6", "#e3bd6a")}${leaf(492, 350, 25, .7)}${leaf(474, 350, 155, .7)}<ellipse data-flat cx="468" cy="336" rx="4" ry="9" fill="#fff" opacity=".45" transform="rotate(30 468 336)"/></g>`;
    const cup = `<g aria-hidden="true"><ellipse cx="549" cy="368" rx="25" ry="7" fill="#e3bd6a"/><ellipse cx="549" cy="366" rx="25" ry="6" fill="#fdf6e6"/><path d="M564 351c16-2 15 15-2 14l1-4c10 1 10-7 1-6z" fill="#e3bd6a"/><path d="M532 348h34q-1 17-12 19h-10q-11-2-12-19z" fill="#fffaf0"/><ellipse data-flat cx="549" cy="348" rx="17" ry="4" fill="#e9dcc0"/><ellipse class="rn-tea" data-flat cx="549" cy="349" rx="13" ry="2.8" fill="#c98a4b"/><rect x="535" y="355" width="28" height="3" fill="#b9d3ea"/></g>`;
    const stream = `<path class="rn-stream" data-flat d="M533 304q19 5 18 45h-5q1-34-16-40z" fill="#c98a4b" aria-hidden="true"/>`;
    const steam = `<g class="rn-steam" aria-hidden="true">${[540, 549, 558].map((x, index) => `<path data-flat style="animation-delay:${index * -.8}s" d="M${x} 342c-8-8 7-13 0-22c-3-5-1-9 2-12c0 6 8 8 6 15c-2 6-10 10-5 19z" fill="#fff" opacity=".85"/>`).join("")}</g>`;
    const jar = `<g class="rn-jar"><ellipse data-flat cx="608" cy="370" rx="30" ry="6" fill="#5b4a2e" opacity=".16"/>${books.map(bookmark).join("")}<g class="rn-glass" role="button" tabindex="0" aria-label="Pick a random bookmark from the jar"><path data-flat d="M581 304q0-8 8-8h38q8 0 8 8v56q0 10-10 10h-34q-10 0-10-10z" fill="#dff0ff" opacity=".55"/><rect x="583" y="291" width="50" height="9" rx="4.5" fill="#e3bd6a"/><rect x="590" y="328" width="36" height="24" rx="6" fill="#fdf6e6"/>${flower(608, 340, 7, "#8fb3d9", "#e3bd6a")}<rect data-flat x="586" y="306" width="5" height="56" rx="2.5" fill="#fff" opacity=".75"/></g></g>`;
    const tag = `<g class="rn-tag" aria-hidden="true"><rect x="566" y="376" width="84" height="22" rx="11" fill="#fdf6e6"/><text x="608" y="392" text-anchor="middle" font-family="Gaegu" font-size="14" fill="#2f4a6b">pick one</text></g>`;
    const lantern = `<g class="rn-lantern" role="button" tabindex="0" aria-label="Switch the reading lamp"><circle class="rn-glow" data-flat cx="520" cy="206" r="130" fill="url(#rn-halo)"/><rect x="518" y="0" width="4" height="168" fill="#d9a94f"/><path d="M498 190q22-34 44 0z" fill="#e3bd6a"/><circle cx="520" cy="168" r="6" fill="#e3bd6a"/><path class="rn-glass-light" data-flat d="M502 190h36l-6 40h-24z" fill="#e8eef2"/><path d="M501 190h5l5 40h-4zM539 190h-5l-5 40h4zM518 190h4v40h-4z" fill="#d9a94f"/><rect x="504" y="228" width="32" height="8" rx="4" fill="#e3bd6a"/><path d="M514 236h12l-6 12z" fill="#e3bd6a"/></g>`;
    const desk = `<g class="rn-desk" role="button" tabindex="0" aria-label="Sit at my writing desk" transform="translate(728 482)"><ellipse data-flat cx="0" cy="0" rx="82" ry="9" fill="#5b4a2e" opacity=".18"/><path d="M-62-66q10 34-4 66h9q10-30 6-66zM62-66q-10 34 4 66h-9q-10-30-6-66z" fill="#d9a94f"/><rect x="-70" y="-92" width="140" height="30" rx="8" fill="#fdf6e6"/><rect x="-62" y="-86" width="58" height="18" rx="5" fill="#b9d3ea"/><rect x="4" y="-86" width="58" height="18" rx="5" fill="#b9d3ea"/><circle cx="-33" cy="-77" r="3.5" fill="#e3bd6a"/><circle cx="33" cy="-77" r="3.5" fill="#e3bd6a"/><rect x="-78" y="-102" width="156" height="12" rx="6" fill="#e3bd6a"/><rect x="-70" y="-113" width="34" height="11" rx="3" fill="#8fb3d9"/><rect x="-67" y="-123" width="30" height="10" rx="3" fill="#fdf6e6"/><rect x="-71" y="-132" width="32" height="9" rx="3" fill="#5f85b4"/><path d="M-28-103q16-10 29-2q13-8 29 2l-3-22q-13-8-26 0q-13-8-26 0z" fill="#fffaf0"/><path data-flat d="M1-105v-21" stroke="#e3bd6a" stroke-width="2"/><g data-flat fill="#b9d3ea"><rect x="-21" y="-121" width="16" height="2.4" rx="1.2"/><rect x="-22" y="-115" width="18" height="2.4" rx="1.2"/><rect x="7" y="-121" width="16" height="2.4" rx="1.2"/><rect x="6" y="-115" width="12" height="2.4" rx="1.2"/></g><rect x="40" y="-118" width="22" height="16" rx="6" fill="#5f85b4"/><rect x="45" y="-123" width="12" height="7" rx="3" fill="#e3bd6a"/><path d="M50-121q-2-32 24-48q6 24-18 44z" fill="#cde0f2"/><path data-flat d="M51-119q6-24 20-44" stroke="#5f85b4" stroke-width="1.6" fill="none"/><g class="rn-plate"><rect x="-47" y="-58" width="94" height="22" rx="11" fill="#fdf6e6"/><text x="0" y="-42" text-anchor="middle" font-family="Gaegu" font-size="14" fill="#2f4a6b">my writing</text></g></g>`;
    const cora = `<text class="rn-z" x="418" y="300" font-family="Gaegu" font-size="20" fill="#2f4a6b" aria-hidden="true">z</text>`;
    scene.innerHTML = `<defs><linearGradient id="rn-day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfdcf5"/><stop offset="1" stop-color="#fdf4de"/></linearGradient><linearGradient id="rn-night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26345c"/><stop offset="1" stop-color="#6d7fae"/></linearGradient><radialGradient id="rn-halo"><stop offset="0" stop-color="#ffe4a0" stop-opacity=".85"/><stop offset="1" stop-color="#ffe4a0" stop-opacity="0"/></radialGradient></defs>
      <rect class="rn-sky" data-flat x="-900" y="-60" width="2700" height="580" fill="url(#rn-day)"/>
      <g class="rn-stars">${stars}</g>
      <circle class="rn-sun" data-flat cx="248" cy="96" r="26" fill="#fff0b8"/>
      <g class="rn-outside">${hedge}${blooms}</g>
      <path data-flat d="M40 140Q450-80 860 140V388H40z" fill="#fff" opacity=".12"/>
      <path data-flat d="M70 350L190 130h34L104 350zM250 370L400 110h18L268 370zM620 370L760 150h40L660 370z" fill="#fff" opacity=".16"/>
      ${rays}
      <path d="M36 140Q450-86 864 140v13Q450-66 36 153z" fill="#fdf6e6"/>
      <rect x="-900" y="130" width="2700" height="11" fill="#fdf6e6"/>
      ${[1, 2, 3, 4, 5, 6].map((n) => [34 - 140 * n, 856 + 140 * n].map((x) => `<rect x="${x}" y="141" width="12" height="261" rx="3" fill="#fdf6e6"/><rect x="${x - 4}" y="388" width="20" height="14" rx="4" fill="#e3bd6a"/>`).join("")).join("")}
      <rect data-flat x="36" y="138" width="828" height="3" fill="#c9b48c" opacity=".4"/>
      ${columns}
      <rect x="-900" y="340" width="2700" height="62" fill="#fdf6e6"/>
      <rect x="-900" y="336" width="2700" height="10" fill="#e3bd6a"/>
      ${[1, 2, 3, 4, 5, 6].map((n) => [46 - 140 * n, 728 + 140 * n].map((x) => `<rect x="${x + 8}" y="348" width="112" height="42" rx="8" fill="#b9d3ea"/><rect x="${x + 18}" y="356" width="92" height="26" rx="6" fill="#cde0f2"/>`).join("")).join("")}
      ${panels}
      <rect data-flat x="-900" y="402" width="2700" height="118" fill="#e2cda0"/>
      ${tiles}
      ${wisteria(86, 96, 150, 1.1)}${wisteria(148, 70, 92, .85)}${wisteria(242, 48, 116, .95)}${wisteria(330, 36, 66, .75)}${wisteria(428, 30, 92, .8)}${wisteria(628, 40, 108, .95)}${wisteria(704, 56, 74, .75)}${wisteria(790, 78, 156, 1.1)}${wisteria(852, 98, 94, .85)}
      <g>${[60, 120, 190, 270, 350, 450, 550, 630, 710, 780, 840].map((x, index) => { const share = (x - 40) / 820; const y = 146 - 450 * share * (1 - share); return leaf(x - 18, y + 4, -20, 1.2) + leaf(x + 6, y - 6, 200, 1, "#a9c9ae") + flower(x, y, index % 2 ? 10 : 13, index % 2 ? "#fdf6e6" : "#b9d3ea", "#e3bd6a"); }).join("")}</g>
      ${pot(96, 470, 1.05)}${pot(868, 470, 1.05)}${bush(188, 430, .6)}${bush(820, 430, .6)}
      ${lantern}
      ${chair}
      ${table}
      ${teapot}${cup}${stream}${steam}
      ${jar}${tag}
      ${desk}
      ${cora}
      <rect class="rn-dusk" data-flat x="-900" y="-60" width="2700" height="580" fill="#1d2747"/>
      <ellipse class="rn-warm" data-flat cx="520" cy="300" rx="250" ry="200" fill="url(#rn-halo)"/>`;
  }

  function blend(hex, other, share) {
    const full = (value) => (value.length === 4 ? value.replace(/[0-9a-f]/gi, "$&$&") : value);
    const from = full(hex);
    const to = full(other);
    return "#" + [1, 3, 5].map((at) => Math.round(parseInt(from.slice(at, at + 2), 16) * (1 - share) + parseInt(to.slice(at, at + 2), 16) * share).toString(16).padStart(2, "0")).join("");
  }

  function paint(root) {
    const defs = box.querySelector(".rn-defs defs");
    root.querySelectorAll('[fill^="#"]').forEach((node) => {
      if (node.closest("[data-flat]") || node.closest("defs") || node.closest("text")) return;
      const hex = node.getAttribute("fill").toLowerCase();
      const id = `rn-fill-${hex.slice(1)}`;
      if (!defs.querySelector(`#${id}`)) defs.insertAdjacentHTML("beforeend", `<linearGradient id="${id}" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="${blend(hex, "#ffffff", .45)}"/><stop offset=".48" stop-color="${hex}"/><stop offset="1" stop-color="${blend(hex, "#3b4a6b", .26)}"/></linearGradient>`);
      node.setAttribute("fill", `url(#${id})`);
    });
  }

  const blossom = (filled) => `<svg viewBox="-12 -12 24 24" class="${filled ? "on" : ""}" aria-hidden="true">${flower(0, 0, 10, filled ? "#8fb3d9" : "#e6e1d2", filled ? "#e3bd6a" : "#cfc7b2")}</svg>`;

  function speak(words, time = 3600) {
    clearTimeout(sayTimer);
    say.textContent = words;
    sayTimer = setTimeout(() => (say.textContent = idle), time);
  }

  function show(index) {
    const book = books[index];
    last = index;
    card.querySelector(".rn-ribbon").style.background = book.tone;
    card.querySelector(".rn-kind").textContent = `Sample book · ${book.kind}`;
    card.querySelector("h3").textContent = book.title;
    const rating = card.querySelector(".rn-rating");
    rating.setAttribute("aria-label", `${book.rating} out of 5 flowers`);
    rating.innerHTML = Array.from({ length: 5 }, (_, at) => blossom(at < book.rating)).join("");
    paint(rating);
    card.querySelector(".rn-learned").textContent = book.learned;
    card.querySelector(".rn-tea-match").textContent = book.tea;
    if (!card.open) card.showModal();
    const paper = card.querySelector(".rn-paper");
    paper.classList.remove("in");
    void paper.offsetWidth;
    paper.classList.add("in");
    card.scrollTop = 0;
  }

  function pull(index) {
    const mark = scene.querySelector(`.rn-mark[data-index="${index}"]`);
    Sound.pop();
    mark.classList.add("pulled");
    setTimeout(() => {
      mark.classList.remove("pulled");
      if (!box.hidden && !document.querySelector("#room").hidden) show(index);
    }, still.matches ? 0 : 520);
  }

  function random() {
    let index = Math.floor(Math.random() * books.length);
    if (index === last) index = (index + 1) % books.length;
    return index;
  }

  function pour() {
    if (stage.classList.contains("pouring")) return;
    stage.classList.remove("steaming");
    stage.classList.add("pouring");
    Sound.pour();
    speak("Warm tea coming right up.");
    pourTimer = setTimeout(() => {
      stage.classList.remove("pouring");
      stage.classList.add("full", "steaming");
      speak("Your cup is ready. Careful, it is warm.");
    }, 2100);
  }

  function lamp(on, quiet) {
    stage.classList.toggle("lit", on);
    lampButton.setAttribute("aria-pressed", String(on));
    lampButton.textContent = on ? "Reading lamp: on" : "Reading lamp: off";
    if (quiet) return;
    Sound.click();
    speak(on ? "Lamp on. One more chapter." : "Lamp off. Resting your eyes.");
  }

  function chirp() {
    clearTimeout(birdTimer);
    birdTimer = setTimeout(() => {
      if (box.hidden || document.querySelector("#room").hidden || !birdsOn) return;
      if (!document.hidden) Sound.birds();
      chirp();
    }, 2600 + Math.random() * 3600);
  }

  function singing(on) {
    birdsOn = on;
    birdButton.setAttribute("aria-pressed", String(on));
    birdButton.textContent = on ? "Birdsong: on" : "Birdsong: off";
    clearTimeout(birdTimer);
    if (on) chirp();
  }

  function shower() {
    petals.replaceChildren(...Array.from({ length: 22 }, (_, index) => {
      const petal = document.createElement("i");
      petal.style.left = `${(index * 47) % 100}%`;
      petal.style.animationDelay = `${-(index * 1.3) % 11}s`;
      petal.style.animationDuration = `${8 + (index % 5)}s`;
      petal.style.background = ["#b9d3ea", "#fdf6e6", "#d4e6f6", "#f7e3b0"][index % 4];
      petal.style.scale = String(.7 + (index % 3) * .22);
      return petal;
    }));
  }

  build();
  paint(scene);
  shower();

  box.querySelector(".rn-wishes").innerHTML = wishes.map((wish) => `<li><span class="rn-cover" style="--tone:${wish.tone}"><b>${wish.title}</b></span><p>${wish.why}</p></li>`).join("");

  function visit() {
    Sound.click();
    document.querySelector("#writer").scrollIntoView({ behavior: still.matches ? "auto" : "smooth", block: "start" });
  }

  function act(event) {
    const mark = event.target.closest(".rn-mark");
    if (mark) return pull(Number(mark.dataset.index));
    if (event.target.closest(".rn-glass, .rn-tag")) return pull(random());
    if (event.target.closest(".rn-pot")) return pour();
    if (event.target.closest(".rn-desk")) return visit();
    if (event.target.closest(".rn-lantern") && !event.target.classList.contains("rn-glow")) return lamp(!stage.classList.contains("lit"));
  }

  scene.addEventListener("click", act);
  scene.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    act(event);
  });
  box.querySelector(".rn-pick").addEventListener("click", () => pull(random()));
  pourButton.addEventListener("click", pour);
  lampButton.addEventListener("click", () => lamp(!stage.classList.contains("lit")));
  birdButton.addEventListener("click", () => {
    singing(!birdsOn);
    if (birdsOn) Sound.birds();
    speak(birdsOn ? (Sound.muted ? "Sound is off. Turn it on to hear the birds." : "The birds are back.") : "Quiet now.");
  });

  card.querySelector(".rn-again").addEventListener("click", () => {
    Sound.pop();
    show(random());
  });
  card.querySelector(".rn-close").addEventListener("click", () => card.close());
  card.addEventListener("click", (event) => event.target === card && card.close());

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = form.elements.title.value.trim();
    if (!title) return form.elements.title.focus();
    const from = form.querySelector("button").getBoundingClientRect();
    form.reset();
    sent += 1;
    stage.scrollIntoView({ behavior: still.matches ? "auto" : "smooth", block: "center" });
    Sound.pop();
    setTimeout(() => {
      const to = scene.querySelector(".rn-glass").getBoundingClientRect();
      const flyer = document.createElement("span");
      flyer.className = "rn-flyer";
      flyer.setAttribute("aria-hidden", "true");
      box.append(flyer);
      const startY = Math.min(innerHeight - 60, from.top);
      const flight = flyer.animate([
        { transform: `translate(${from.left + 20}px, ${startY}px) rotate(0deg)` },
        { transform: `translate(${(from.left + to.left) / 2}px, ${Math.min(startY, to.top) - 90}px) rotate(200deg)`, offset: .55 },
        { transform: `translate(${to.left + to.width / 2 - 6}px, ${to.top - 8}px) rotate(360deg)` }
      ], { duration: still.matches ? 1 : 1100, easing: "ease-in-out", fill: "both" });
      flight.finished.then(() => {
        flyer.remove();
        const jar = scene.querySelector(".rn-jar");
        jar.classList.remove("wiggle");
        void jar.getBoundingClientRect();
        jar.classList.add("wiggle");
        Sound.ding();
        count.textContent = `${sent} ${sent === 1 ? "recommendation" : "recommendations"} tucked into the jar. Demo only, nothing is sent.`;
        speak("Thank you, I will look it up.");
      });
    }, still.matches ? 0 : 650);
  });

  return {
    open(key) {
      box.hidden = key !== "reading";
      if (card.open) card.close();
      clearTimeout(birdTimer);
      clearTimeout(pourTimer);
      clearTimeout(sayTimer);
      box.querySelectorAll(".rn-flyer").forEach((flyer) => flyer.remove());
      stage.classList.remove("pouring", "full", "steaming");
      if (box.hidden) return;
      lamp(document.documentElement.dataset.theme === "night", true);
      singing(true);
      say.textContent = idle;
    }
  };
})();
