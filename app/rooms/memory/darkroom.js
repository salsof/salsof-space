import { swap } from "../../lib/swap";
import { sound } from "../../lib/sound";
import { idle, navy, amber, cream, repeat, salsaLines, coraLines, photos, zones, lampsAt, width, clips, dots, filters, formats, tunes, css, blend, glow, movie, sign, seeded, column, hanging, leaf, stem, orchid, bloom, rose, dot, flower, star } from "./darkArt";

export function createDarkroom(life, walls) {
  const { setTimeout, setInterval, requestAnimationFrame, listen, cleanup } = life;
  const box = document.querySelector("#darkroom");
  const strip = box.querySelector(".dk-strip");
  const scene = box.querySelector(".dk-scene");
  const say = box.querySelector(".dk-say");
  const places = [...box.querySelectorAll("[data-go]")];
  const dialogs = Object.fromEntries([...box.querySelectorAll("dialog")].map((node) => [node.dataset.name, node]));
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  if (walls) life.cleanup(swap(photos, walls[0] || []));
  const stroll = () => [
    { name: "The entrance", x: 0 },
    ...photos.map((photo) => ({ name: photo.title, x: photo.x })),
    { name: "The flowers", x: 2488 },
    { name: "The cinema", x: 2980 },
    { name: "Cora in marble", x: 3500 },
    { name: "Cora, the curator", x: 3680 },
    { name: "The photobooth", x: 4160 }
  ];
  let walk = stroll();
  const frames = [
    ["night", "Gallery night", navy, "#ffd27a"], ["marble", "Museum label", "#e7ebf2", navy], ["gold", "Golden frame", "#d9a441", navy],
    ["stars", "Starry night", "#161a3d", "#ffe9a8"], ["garden", "Flower garden", "#f8dde0", navy], ["cheers", "Cheers party", "#b8364a", "#fdf3e3"],
    ["amber", "Amber ticket", amber, navy], ["cream", "Cream film", cream, navy], ["film", "Film reel", "#14161f", "#fdf3e3"]
  ];
  let pick = { format: "strip", frame: "night", filter: "none" };
  let shots = [];
  let stream = null;
  let busy = false;
  let shown = 0;
  let clip = 0;
  let rolling = true;
  let music = false;
  let player;
  let beat = 0;
  let sayTimer;
  let flashTimer;
  let run = 0;
  let glide = 0;
  let spin = 0;
  let lamps = [];
  try {
    music = localStorage.getItem("salsof-dark-piano") !== "off";
  } catch {}
  function speak(words, time = 4200) {
    clearTimeout(sayTimer);
    say.textContent = words;
    sayTimer = setTimeout(() => (say.textContent = idle), time);
  }
  function paint(root) {
    const defs = box.querySelector(".dk-defs defs");
    root.querySelectorAll('[fill^="#"]').forEach((node) => {
      if (node.closest("[data-flat]") || node.closest("defs") || node.closest("text")) return;
      const hex = node.getAttribute("fill").toLowerCase();
      if (hex.length !== 7) return;
      const id = `dk-fill-${hex.slice(1)}`;
      if (!defs.querySelector(`#${id}`)) defs.insertAdjacentHTML("beforeend", `<linearGradient id="${id}" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="${blend(hex, "#ffffff", .2)}"/><stop offset=".5" stop-color="${hex}"/><stop offset="1" stop-color="${blend(hex, "#10152a", .22)}"/></linearGradient>`);
      node.setAttribute("fill", `url(#${id})`);
    });
  }
  function art(index, drawn) {
    const real = !drawn && photos[index]?.src;
    if (real) return `<image href="${real}" width="100" height="100" preserveAspectRatio="xMidYMid slice"/>`;
    const lamps = (list, color) => list.map(([x, y, r]) => glow(x, y, r, color)).join("");
    const drawings = [
      `<rect width="100" height="100" fill="#f39b5a"/><rect width="100" height="44" fill="#f7b96a"/>${glow(58, 50, 14, "#fff0b8")}<path d="M0 66q24-18 50-4q28-20 50-2v40H0z" fill="#b4566a"/><path d="M0 80q30-16 58 0q22-12 42 0v20H0z" fill="#5d3558"/><path d="M18 30q4-4 8 0q4-4 8 0q-4-2-8 2q-4-4-8-2z" fill="#7a3b52"/>`,
      `<rect width="100" height="100" fill="#27345c"/><path d="M4 62V30h16v32zM24 62V16h18v46zM46 62V36h14v26zM64 62V22h16v40zM84 62V40h14v22z" fill="#141c36"/><g fill="#ffd27a">${[[8, 36], [13, 46], [29, 22], [35, 32], [29, 44], [50, 42], [68, 28], [73, 40], [88, 46]].map(([x, y]) => `<rect x="${x}" y="${y}" width="3" height="4" rx="1"/>`).join("")}</g><rect y="62" width="100" height="38" fill="#3a4a78"/><g fill="#ffd27a" opacity=".65">${[[12, 68, 14], [30, 76, 10], [54, 70, 18], [70, 84, 12], [20, 90, 16]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="2.500" rx="1.200"/>`).join("")}</g>`,
      `<rect width="100" height="100" fill="#e9c99a"/><rect y="66" width="100" height="34" fill="#a8704c"/><ellipse cx="50" cy="74" rx="34" ry="8" fill="#fdf3e3"/><path d="M28 46h40v14q0 14-20 14t-20-14z" fill="#fdf3e3"/><path fill-rule="evenodd" d="M66 48a10 10 0 1 1 0 20v-5a5 5 0 1 0 0-10z" fill="#fdf3e3"/><ellipse cx="48" cy="47" rx="19" ry="4.500" fill="#6f4430"/><path d="M40 38q-7-8 0-18l4 2q-4 8 0 14zM55 38q-7-8 0-18l4 2q-4 8 0 14z" fill="#fff8ec"/>`,
      `<rect width="100" height="100" fill="#9fb58a"/><path d="M28 100q-4-30 4-56h4q-6 28-2 56zM52 100q4-40-2-66h4q8 30 2 66zM74 100q2-24-6-46h4q10 20 6 46z" fill="#5d7a55"/>${[[30, 42, "#fdf3e3"], [52, 30, "#f2b84b"], [70, 52, "#f6c3c8"], [18, 68, "#f2b84b"], [86, 76, "#fdf3e3"]].map(([x, y, fill]) => `<g transform="translate(${x} ${y})">${repeat(6, (n) => `<ellipse cy="-8" rx="5" ry="8" fill="${fill}" transform="rotate(${n * 60})"/>`)}<circle r="4.500" fill="#8a5340"/></g>`).join("")}`,
      `<rect width="100" height="100" fill="#bcd8ee"/>${glow(72, 26, 9, "#fff6d8")}<rect y="48" width="100" height="30" fill="#6a9cc4"/><rect y="74" width="100" height="26" fill="#f0d9b0"/><path d="M0 76q12-7 25 0t25 0t25 0t25 0v-6H0z" fill="#fdf8ee"/><path d="M30 56h22l-5 7H35z" fill="#1f2a4a"/><path d="M40 30v24H28zM43 36v18h10z" fill="#fdf3e3"/>`,
      `<rect width="100" height="100" fill="#2b2f55"/>${lamps([[14, 18, 4], [34, 26, 4], [56, 20, 4], [78, 28, 4]], "#ffd27a")}<path d="M8 44h38l4 10H4zM54 40h38l4 10H50z" fill="#c9555e"/><path d="M12 54h30v24H12zM58 50h30v28H58z" fill="#e39a5b"/><rect y="78" width="100" height="22" fill="#1a1f3b"/><g fill="#10152a"><circle cx="30" cy="70" r="7"/><path d="M20 96q0-20 10-20t10 20z"/><circle cx="70" cy="68" r="6"/><path d="M61 94q0-20 9-20t9 20z"/></g>`
    ];
    return drawings[index];
  }
  function lamp(x, index) {
    const motes = repeat(6, (n) => `<circle class="dk-mote" style="animation-delay:${-((n * 1.3 + index * .7) % 7)}s" cx="${((n * 37 + index * 11) % 90) - 45}" cy="${120 + ((n * 67 + index * 29) % 250)}" r="${1.4 + (n % 3) * .6}" fill="#fff3cf"/>`);
    return `<g class="dk-lamp" data-lamp="${index}" transform="translate(${x} 50)"><g class="dk-aim"><g class="dk-light" data-flat><path d="M-12 32L-124 428h248L12 32z" fill="url(#dk-beam)"/>${motes}</g><g class="dk-hit" data-act="lamp" data-index="${index}" role="button" tabindex="0" aria-label="Switch this spotlight" aria-pressed="true"><circle cy="20" r="30" fill="transparent"/><rect x="-4" y="-4" width="8" height="14" rx="3" fill="#8a6a34"/><path d="M-13 8h26l8 24h-42z" fill="#d9a441"/><ellipse class="dk-bulb" data-flat cy="32" rx="18" ry="4.500" fill="#fff3bf"/></g></g></g>`;
  }
  function placard(x, y, number, title, line, index = "") {
    const wide = Math.max(150, title.length * 8.4 + 52);
    return `<g data-flat ${index === "" ? "" : `class="dk-card" data-act="photo" data-index="${index}"`}><rect x="${x - wide / 2 + 3}" y="${y + 4}" width="${wide}" height="50" rx="6" fill="#0b1022" opacity=".35"/><rect x="${x - wide / 2}" y="${y}" width="${wide}" height="50" rx="6" fill="#f6f1e6"/><rect x="${x - wide / 2 + 6}" y="${y + 8}" width="24" height="34" rx="4" fill="#1f2a4a"/><text x="${x - wide / 2 + 18}" y="${y + 30}" text-anchor="middle" fill="#ffd27a" font-size="13">${number}</text><text x="${x + 14}" y="${y + 22}" text-anchor="middle" fill="#1f2a4a" font-size="16">${title}</text><text x="${x + 14}" y="${y + 40}" text-anchor="middle" fill="#6a7190" font-size="12">${line}</text></g>`;
  }
  function bouquet(x, seed) {
    const greens = [["#4f8168", "#7fae90"], ["#3f6f61", "#6f9d86"], ["#6c9a73", "#9cc29b"]];
    const leaves = [[-30, 118, -68, 0], [30, 112, 66, 1], [-14, 140, -34, 1], [16, 132, 38, 0], [-34, 84, -104, 2], [34, 80, 102, 2], [0, 156, -8, 2], [8, 140, 14, 0]].map(([dx, long, angle, tone]) => leaf(x + dx * .3, 382, long, angle, ...greens[tone])).join("");
    const sprig = (side) => `${stem(x, 380, x + side * 40, 300, x + side * 72, 262, 2.600)}${repeat(7, (n) => `<circle cx="${x + side * (22 + n * 8) + (n % 2 ? side * 9 : -side * 5)}" cy="${344 - n * 13}" r="${7 - n * .4}" fill="${n % 2 ? "#a9c7b4" : "#8fb39f"}"/>`)}`;
    const orchids = [[0, -1], [1, 1]].map(([, side]) => `${stem(x, 380, x + side * 6, 210, x + side * 54, 224)}${[[14, 258, .95], [28, 236, 1.05], [46, 226, .9], [62, 236, .7]].map(([dx, y, size]) => orchid(x + side * dx, y, size)).join("")}<circle cx="${x + side * 70}" cy="248" r="4" fill="#f3e9f7"/>`).join("");
    return `<g data-flat><g class="dk-sway" style="animation-delay:${-(seed % 5)}s">${leaves}${sprig(-1)}${sprig(1)}${orchids}${stem(x, 380, x - 4, 320, x - 2, 292)}${bloom(x - 34, 340, 27, ["#8ea6e0", "#a9bdf0", "#c3d0f6"], seed)}${bloom(x + 36, 334, 25, ["#c9a7e0", "#dbc0ee", "#b79ad8"], seed + 7)}${rose(x, 316, 1.5, "#fdf8f0", "#efe2cf")}${rose(x - 4, 366, 1.25, "#f2a7b4", "#e17d91")}${rose(x + 30, 374, 1, "#f7c15c", "#e79f2f")}${rose(x - 42, 376, .9, "#fdf8f0", "#efe2cf")}</g></g>`;
  }
  function urn(x, seed) {
    return `<ellipse data-flat cx="${x}" cy="562" rx="62" ry="10" fill="#0b1022" opacity=".35"/>${bouquet(x, seed)}<g><path d="M${x - 46} 378h92q4 34-20 52q-14 10-14 18h-24q0-8-14-18q-24-18-20-52z" fill="#f2ede2"/><rect x="${x - 52}" y="370" width="104" height="14" rx="7" fill="#d9a441"/><rect x="${x - 34}" y="402" width="68" height="9" rx="4" fill="#d9a441"/><rect x="${x - 22}" y="446" width="44" height="10" rx="4" fill="#d9a441"/></g><g data-flat><rect x="${x - 44}" y="456" width="88" height="14" rx="3" fill="#eef1f7"/><rect x="${x - 32}" y="470" width="64" height="74" fill="url(#dk-stone)"/><rect x="${x - 17}" y="480" width="7" height="56" rx="3" fill="#aeb9cd"/><rect x="${x + 10}" y="480" width="7" height="56" rx="3" fill="#aeb9cd"/><rect x="${x - 42}" y="544" width="84" height="18" rx="4" fill="#dfe4ee"/></g>`;
  }
  function statue(x) {
    return `<path data-flat d="M${x - 92} 466V240a92 92 0 0 1 184 0v226z" fill="#141c36"/><path data-flat d="M${x - 76} 466V244a76 76 0 0 1 152 0v222z" fill="#2b3866"/><ellipse data-flat cx="${x}" cy="562" rx="80" ry="11" fill="#0b1022" opacity=".35"/><g data-flat><rect x="${x - 66}" y="414" width="132" height="18" rx="4" fill="#eef1f7"/><rect x="${x - 52}" y="432" width="104" height="112" fill="url(#dk-stone)"/><rect x="${x - 64}" y="544" width="128" height="18" rx="4" fill="#dfe4ee"/></g><g class="dk-spot" data-act="statue" role="button" tabindex="0" aria-label="Look at the marble Cora"><image href="/demo/img/cora-sit.webp" x="${x - 66}" y="236" width="132" height="180" filter="url(#dk-marble-look)"/></g>${placard(x, 458, "07", "Cora, in marble", "Please do not touch")}`;
  }
  function marble() {
    const random = seeded(91);
    const rows = [[480, 30], [512, 46], [560, 66], [628, 90], [720, 90]];
    const vein = (x, y, run, drop, thick, fill, opacity) => `<path d="M${x} ${y}q${run * .2} ${drop * .55} ${run * .42} ${drop * .38}t${run * .3} ${drop * .42}t${run * .28} ${drop * .2}q${-run * .14} ${-drop * .04 + thick} ${-run * .3} ${-drop * .18 + thick * .4}t${-run * .3} ${-drop * .4}t${-run * .4} ${-drop * .42 - thick * .6}z" fill="${fill}" opacity="${opacity.toFixed(2)}"/>`;
    const tiles = rows.map(([y, high], row) => repeat(26, (col) => {
      const wide = 230 + row * 30;
      const x = -760 + col * wide + (row % 2) * wide / 2;
      if (x > width + 900) return "";
      const lean = 14 + row * 8;
      const dark = (row + col) % 2;
      const veins = [
        vein(x + 16 + random() * wide * .2, y + 3 + random() * high * .25, wide * (.45 + random() * .25), high * (.45 + random() * .2), 2.6 + random() * 2, dark ? "#f4f6fb" : "#7d8aa8", dark ? .85 : .5),
        vein(x + wide * .35 + random() * wide * .2, y + high * .45 + random() * high * .15, wide * (.2 + random() * .2), high * .3, 1.4, dark ? "#6f7c9c" : "#9aa6c0", .45),
        vein(x + 10 + random() * wide * .5, y + high * .6, wide * .18, high * .2, 1, "#ffffff", .8)
      ].join("");
      return `<path d="M${x + lean} ${y}h${wide - 2}l${-lean} ${high - 2}h${-wide + 2}z" fill="${dark ? "#bfc9dc" : "#eceff6"}"/>${veins}`;
    })).join("");
    const pools = lampsAt.map((x, index) => `<ellipse class="dk-pool" data-pool="${index}" cx="${x}" cy="530" rx="104" ry="20" fill="#fff6d8" opacity=".6"/>`).join("");
    const mirrors = [...photos.map((photo) => [photo.x, photo.size[0], "#d9a441"]), [2980, 590, "#d9a441"], [4160, 372, "#35467a"]].map(([x, wide, fill]) => `<rect x="${x - wide / 2}" y="482" width="${wide}" height="78" fill="url(#dk-mirror-${fill.slice(1)})"/>`).join("");
    const glints = repeat(34, (n) => `<path class="dk-glint" style="animation-delay:${-((n * .83) % 5)}s" transform="translate(${80 + n * 139} ${506 + ((n * 47) % 92)})" d="M0-7l1.600 5.400L7 0l-5.400 1.600L0 7l-1.600-5.400L-7 0l5.400-1.600z" fill="#ffffff"/>`);
    return `<g data-flat><rect x="-700" y="478" width="${width + 1400}" height="340" fill="#97a3bd"/>${tiles}${mirrors}${pools}<rect x="-700" y="478" width="${width + 1400}" height="160" fill="url(#dk-gloss)"/>${glints}</g>`;
  }
  function hall() {
    const dentils = repeat(Math.ceil((width + 1400) / 26), (n) => `<rect x="${-700 + n * 26}" y="30" width="14" height="10" rx="2" fill="#cbd3e2"/>`);
    const panels = [[120, 500], [690, 1700], [2420, 160], [2660, 650], [3380, 440], [3860, 620]].map(([x, wide]) => `<rect x="${x}" y="78" width="${wide}" height="366" rx="4" fill="#31407a" opacity=".55"/><rect x="${x + 10}" y="88" width="${wide - 14}" height="352" rx="3" fill="#19223f" opacity=".85"/><rect x="${x + 10}" y="88" width="${wide - 20}" height="346" rx="3" fill="#243056"/>`).join("");
    return `<defs>
      <linearGradient id="dk-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6ad" stop-opacity=".42"/><stop offset=".65" stop-color="#ffe6ad" stop-opacity=".13"/><stop offset="1" stop-color="#ffe6ad" stop-opacity="0"/></linearGradient>
      <linearGradient id="dk-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#182142"/><stop offset=".55" stop-color="#26335c"/><stop offset="1" stop-color="#1b2446"/></linearGradient>
      <linearGradient id="dk-stone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9c3d6"/><stop offset=".35" stop-color="#f6f8fc"/><stop offset="1" stop-color="#b4bed2"/></linearGradient>
      <linearGradient id="dk-gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f2a4a" stop-opacity=".42"/><stop offset=".3" stop-color="#ffffff" stop-opacity=".18"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
      ${["d9a441", "35467a"].map((hex) => `<linearGradient id="dk-mirror-${hex}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#${hex}" stop-opacity=".3"/><stop offset="1" stop-color="#${hex}" stop-opacity="0"/></linearGradient>`).join("")}
      <linearGradient id="dk-shine-down" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
      <filter id="dk-marble-look" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope=".62" intercept=".36"/><feFuncG type="linear" slope=".63" intercept=".37"/><feFuncB type="linear" slope=".66" intercept=".39"/></feComponentTransfer></filter>
    </defs>
    <g data-flat><rect x="-700" y="-80" width="${width + 1400}" height="560" fill="url(#dk-wall)"/>${panels}
    <rect x="-700" y="-80" width="${width + 1400}" height="102" fill="#10162c"/><rect x="-700" y="22" width="${width + 1400}" height="8" fill="#e9edf5"/>${dentils}<rect x="-700" y="40" width="${width + 1400}" height="6" fill="#9aa6bf"/><rect x="-700" y="48" width="${width + 1400}" height="6" rx="3" fill="#d9a441"/>
    <rect x="-700" y="450" width="${width + 1400}" height="10" fill="#e9edf5"/><rect x="-700" y="460" width="${width + 1400}" height="20" fill="#bcc6d9"/></g>${marble()}`;
  }
  function button(name, words, inside, extra = "") {
    return `<g class="dk-spot" data-act="${name}" ${extra} role="button" tabindex="0" aria-label="${words}">${inside}</g>`;
  }
  function lectern() {
    return `<g transform="translate(398 556)">${button("album", "Open my photo album", `<ellipse data-flat cx="0" cy="0" rx="46" ry="8" fill="#0b1022" opacity=".35"/><rect x="-6" y="-92" width="12" height="90" rx="5" fill="#d9a441"/><ellipse cx="0" cy="-3" rx="30" ry="7" fill="#d9a441"/><path d="M-44-102h88l-8 16h-72z" fill="#b97f2e"/><path d="M-48-112q24-12 48 0q24-12 48 0v10q-24-10-48 2q-24-12-48-2z" fill="#a8364a"/><path d="M-42-116q21-12 42 0q21-12 42 0l-3-26q-19-10-39 0q-20-10-39 0z" fill="#fdf8ee"/><rect x="-33" y="-137" width="24" height="17" rx="3" fill="#8fc0d2"/><rect x="10" y="-137" width="24" height="17" rx="3" fill="#f4b6bf"/><path data-flat d="M0-116v-26" stroke="#d9a441" stroke-width="2"/>`)}${sign(0, 14, "Photo album")}</g>`;
  }
  function frame(photo, index) {
    const [x, y, wide, high] = photo.at;
    return `${button("photo", `Look closer at ${photo.title}`, `<rect x="${x - 8}" y="${y}" width="${wide + 24}" height="${high + 24}" rx="6" fill="#0b1022" opacity=".35"/><rect x="${x - 14}" y="${y - 14}" width="${wide + 28}" height="${high + 28}" rx="5" fill="#d9a441"/><rect x="${x - 9}" y="${y - 9}" width="${wide + 18}" height="${high + 18}" rx="3" fill="#a9741c"/><rect x="${x - 6}" y="${y - 6}" width="${wide + 12}" height="${high + 12}" rx="3" fill="#fbf7ee"/><svg x="${x + 6}" y="${y + 6}" width="${wide - 12}" height="${high - 12}" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" data-flat>${art(index)}</svg>`, `data-index="${index}"`)}<rect class="dk-dim" data-dim="${index + 1}" data-flat x="${x - 14}" y="${y - 14}" width="${wide + 28}" height="${high + 28}" rx="5" fill="#0b1022"/>${placard(photo.x, 384, `0${index + 1}`, photo.title, "Photograph, 2026", index)}`;
  }
  function screen() {
    const bulbs = repeat(17, (n) => glow(1406 + n * 35.500, 70, 3.200)) + repeat(17, (n) => glow(1406 + n * 35.500, 394, 3.200));
    const chips = clips.map(([name], index) => {
      const x = 1493 + index * 196;
      const wide = 184;
      return button("clip", `Play ${name}`, `<rect x="${x - wide / 2}" y="420" width="${wide}" height="34" rx="17" fill="${index === clip ? amber : "#fdf3e3"}" data-flat/><text x="${x}" y="443" text-anchor="middle" fill="#1f2a4a" font-size="17">${name}</text>`, `data-index="${index}" aria-pressed="${index === clip}"`);
    }).join("");
    return `<rect x="1386" y="54" width="606" height="356" rx="22" fill="#10152a"/><rect x="1394" y="62" width="590" height="340" rx="18" fill="#d9a441"/>${bulbs}${button("screen", rolling ? "Pause the film" : "Play the film", `<rect x="1412" y="84" width="554" height="296" rx="6" fill="#0b1022"/><svg class="dk-film${rolling ? "" : " paused"}" x="1426" y="90" width="526" height="284" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" data-flat>${movie(clips[clip][1])}<rect x="6" y="84" width="148" height="2.500" rx="1.200" fill="#fdf3e3" opacity=".45"/><rect class="dk-timeline" x="6" y="84" width="148" height="2.500" rx="1.200" fill="#f2b84b"/></svg>${rolling ? "" : `<g data-flat><circle cx="1689" cy="232" r="36" fill="#fdf3e3" opacity=".9"/><path d="M1678 214l30 18l-30 18z" fill="#1f2a4a"/></g>`}`)}${chips}`;
  }
  function piano() {
    const notes = music ? `<g class="dk-notes" data-flat fill="#ffd27a">${[[-30, -172, 0], [22, -186, .9], [52, -160, 1.7]].map(([x, y, wait]) => `<path style="animation-delay:${wait}s" transform="translate(${x} ${y})" d="M0 0v-18l12-4v6l-9 3v13a6 5 0 1 1-3-4z"/>`).join("")}</g>` : "";
    return `<g transform="translate(528 508)">${button("piano", music ? "Turn the piano off" : "Turn the piano on", `<ellipse data-flat cx="0" cy="0" rx="82" ry="10" fill="#0b1022" opacity=".4"/><rect x="-68" y="-138" width="136" height="138" rx="12" fill="#6b3f30"/><rect x="-74" y="-148" width="148" height="18" rx="7" fill="#84503b"/><rect x="-50" y="-122" width="100" height="36" rx="8" fill="#53301f"/><path d="M-22-116h44l-4 26h-36z" fill="#fdf3e3"/><rect x="-78" y="-76" width="156" height="14" rx="5" fill="#84503b"/><rect data-flat x="-70" y="-64" width="140" height="18" rx="3" fill="#fdf8ee"/><g data-flat fill="#1b1f33">${[-60, -48, -28, -16, -4, 16, 28, 48, 60].map((x) => `<rect x="${x}" y="-64" width="7" height="11" rx="1.500"/>`).join("")}</g><rect x="-62" y="-46" width="12" height="46" fill="#53301f"/><rect x="50" y="-46" width="12" height="46" fill="#53301f"/>${notes}`)}${sign(0, 14, music ? "Piano on" : "Piano off")}</g>`;
  }
  function booth() {
    const bulbs = repeat(12, (n) => glow(2226 + n * 30, 92, 4));
    const pleats = repeat(5, (n) => `<path d="M${2236 + n * 30} 196q-12 120 4 300h16q-12-150 0-300z" fill="#e0a638"/>`);
    const sample = repeat(3, (n) => `<svg x="2606" y="${190 + n * 62}" width="64" height="54" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" data-flat>${art([4, 0, 3][n], true)}</svg>`);
    return `<g>${button("booth", "Step into the photobooth", `<ellipse data-flat cx="2390" cy="512" rx="210" ry="14" fill="#0b1022" opacity=".45"/><rect x="2204" y="120" width="372" height="388" rx="20" fill="#35467a"/><rect x="2190" y="62" width="400" height="92" rx="26" fill="#c9555e"/>${bulbs}<text class="dk-title" x="2390" y="138" text-anchor="middle" fill="#fdf3e3" font-size="38">Photobooth</text><rect x="2224" y="178" width="186" height="330" rx="14" fill="#10152a"/><rect x="2262" y="420" width="110" height="18" rx="8" fill="#c9555e"/><rect x="2306" y="436" width="22" height="72" fill="#8c93a8"/><g class="dk-curtain">${pleats.replace(/#e0a638/g, "#d99a2b")}<path d="M2224 190h120q-18 100-4 172q8 76-22 146h-94z" fill="#f2b84b"/><g data-flat fill="#c98d24" opacity=".5"><path d="M2250 196h12q-8 140 4 312h-12q-16-160-4-312zM2294 196h10q-20 110-6 190l-10 100q-6-170 6-290z"/></g></g><rect x="2214" y="170" width="206" height="24" rx="12" fill="#d9a441"/><rect x="2432" y="190" width="120" height="96" rx="12" fill="#fdf3e3"/><text x="2492" y="226" text-anchor="middle" fill="#1f2a4a" font-size="22">Step in</text><text x="2492" y="256" text-anchor="middle" fill="#1f2a4a" font-size="22">3, 2, 1!</text><circle cx="2492" cy="336" r="28" fill="#10152a"/><circle cx="2492" cy="336" r="17" fill="#6a9cc4"/><circle data-flat cx="2484" cy="328" r="6" fill="#fdf3e3" opacity=".8"/><rect x="2450" y="402" width="84" height="14" rx="7" fill="#10152a"/><rect x="2462" y="412" width="60" height="58" rx="4" fill="#fdf3e3"/><g data-flat fill="#6a9cc4"><rect x="2468" y="418" width="48" height="20" rx="2"/><rect x="2468" y="442" width="48" height="20" rx="2"/></g>`)}<rect x="2598" y="180" width="80" height="234" rx="8" fill="#fdf3e3" transform="rotate(3 2638 297)"/><g transform="rotate(3 2638 297)">${sample}</g><circle cx="2642" cy="178" r="9" fill="#c9555e"/></g>`;
  }
  function character(kind, name, image, x, y, wide, high) {
    return `<g data-who="${kind}"><g data-flat opacity=".16" transform="translate(0 ${2 * y - 10}) scale(1 -1)"><image href="/demo/img/${image}.webp" x="${x - wide / 2}" y="${y - high}" width="${wide}" height="${high}"/></g><ellipse data-flat cx="${x}" cy="${y - 5}" rx="${wide * .46}" ry="10" fill="#0b1022" opacity=".32"/><g class="dk-spot" data-act="${kind}" role="button" tabindex="0" aria-label="Say hi to ${name}"><image href="/demo/img/${image}.webp" x="${x - wide / 2}" y="${y - high}" width="${wide}" height="${high}"/></g></g>`;
  }
  function build() {
    const posts = [700, 945, 1240, 1540, 1840, 2135, 2390].map((x) => `<ellipse data-flat cx="${x}" cy="568" rx="20" ry="6" fill="#0b1022" opacity=".3"/><rect x="${x - 4}" y="500" width="8" height="66" rx="3" fill="#d9a441"/><circle cx="${x}" cy="498" r="9" fill="#e9bd62"/><ellipse cx="${x}" cy="565" rx="16" ry="5" fill="#c99442"/>`).join("");
    const rope = [[700, 945], [945, 1240], [1240, 1540], [1540, 1840], [1840, 2135], [2135, 2390]].map(([a, b]) => `<path d="M${a} 504q${(b - a) / 2} 34 ${b - a} 0v9q-${(b - a) / 2} 34 -${b - a} 0z" fill="#a8364a"/>`).join("");
    const bench = (x) => `<ellipse data-flat cx="${x}" cy="590" rx="112" ry="11" fill="#0b1022" opacity=".28"/><rect x="${x - 96}" y="544" width="18" height="44" rx="4" fill="#eef1f7"/><rect x="${x + 78}" y="544" width="18" height="44" rx="4" fill="#eef1f7"/><rect x="${x - 108}" y="534" width="216" height="16" rx="6" fill="#d9a441"/><rect x="${x - 104}" y="510" width="208" height="28" rx="14" fill="#a8364a"/><g data-flat fill="#7f2638">${[-64, -22, 22, 64].map((at) => `<circle cx="${x + at}" cy="522" r="3"/>`).join("")}</g>`;
    scene.innerHTML = `${hall()}
    ${lampsAt.map(lamp).join("")}
    ${column(40)}${column(640)}${column(2615)}${column(3350)}${column(4730)}
    <g data-hide><rect x="94" y="92" width="352" height="150" rx="22" fill="#fdf3e3"/><rect x="104" y="102" width="332" height="130" rx="15" fill="#10152a"/><text class="dk-title" x="270" y="164" text-anchor="middle" fill="#ffd27a" font-size="56">The Darkroom</text><text x="270" y="194" text-anchor="middle" fill="#fdf3e3" font-size="18">a night gallery of photos and films</text><text x="270" y="218" text-anchor="middle" fill="#aebbe0" font-size="14">Exhibition 01, by Salsabila Shofiyah</text></g>
    ${character("salsa", "Salsa", "salsa-dark", 270, 556, 138, 259)}
    ${lectern()}
    ${piano()}
    ${hanging(640, "Photos")}
    ${photos.map(frame).join("")}
    <g class="dk-rope">${posts}${rope}</g>
    ${urn(2488, 11)}
    ${hanging(2615, "Cinema")}
    <g transform="translate(1291 0)">${screen()}</g>
    ${bench(2840)}${bench(3120)}
    ${hanging(3350, "Curator")}
    ${statue(3500)}
    ${character("cora", "Cora", "cora-curator", 3680, 556, 132, 154)}
    ${sign(3668, 336, "Cora, curator", 16)}
    ${urn(3860, 23)}
    <g transform="translate(1770 0)">${booth()}</g>
    ${urn(4575, 37)}`;
    paint(scene);
    lamps = [...scene.querySelectorAll(".dk-lamp")].map((node, index) => ({ node, aim: node.querySelector(".dk-aim"), x: lampsAt[index], angle: 0, goal: 0, phase: index * 1.7, on: true }));
  }
  function switchLamp(index) {
    const lit = lamps[index];
    lit.on = !lit.on;
    lit.node.classList.toggle("off", !lit.on);
    lit.node.querySelector(".dk-hit").setAttribute("aria-pressed", String(lit.on));
    scene.querySelector(`[data-pool="${index}"]`).classList.toggle("off", !lit.on);
    scene.querySelector(`[data-dim="${index}"]`)?.classList.toggle("on", !lit.on);
    sound.click();
    speak(lit.on ? "Lights on. That is better." : "Lights off. Very mysterious.");
  }
  function sweepLamps(time) {
    if (box.hidden) return;
    lamps.forEach((item) => {
      const sway = still.matches ? 0 : Math.sin(time / 1500 + item.phase) * 3.2;
      item.angle += (item.goal + sway - item.angle) * (still.matches ? 1 : .07);
      item.aim.setAttribute("transform", `rotate(${item.angle.toFixed(2)})`);
    });
    spin = requestAnimationFrame(sweepLamps);
  }
  function aim(event) {
    const rect = scene.getBoundingClientRect();
    const x = (event.clientX - rect.left) / scale();
    const y = (event.clientY - rect.top) / scale();
    lamps.forEach((item) => {
      const dx = x - item.x;
      item.goal = Math.abs(dx) < 300 ? Math.max(-20, Math.min(20, -Math.atan2(dx, Math.max(y - 50, 90)) * 180 / Math.PI)) : 0;
    });
  }
  function rest() {
    lamps.forEach((item) => (item.goal = 0));
  }
  function browse() {
    sound.click();
    document.querySelector("#memory").scrollIntoView({ behavior: still.matches ? "auto" : "smooth", block: "start" });
  }
  function act(event) {
    if (strip.dataset.dragged === "yes") return;
    const target = event.target.closest("[data-act]");
    if (!target) return;
    const name = target.dataset.act;
    if (name === "lamp") return switchLamp(Number(target.dataset.index));
    if (name === "statue") {
      sound.ding();
      return speak("A very serious sculpture. It only moves for snacks.");
    }
    if (name === "photo") return look(Number(target.dataset.index));
    if (name === "booth") return openBooth();
    if (name === "album") return browse();
    if (name === "piano") return togglePiano();
    if (name === "clip" || name === "screen") {
      if (name === "clip") {
        clip = Number(target.dataset.index);
        rolling = true;
      } else rolling = !rolling;
      sound.click();
      build();
      scene.querySelector(name === "clip" ? `[data-act="clip"][data-index="${clip}"]` : '[data-act="screen"]').focus({ preventScroll: true });
      return speak(rolling ? `Now showing: ${clips[clip][0]} (sample).` : "Paused. Tap the screen to roll again.");
    }
    if (name === "salsa") {
      clearTimeout(flashTimer);
      box.classList.add("dk-flashing");
      flashTimer = setTimeout(() => box.classList.remove("dk-flashing"), 420);
      sound.click();
      sound.pop();
      return speak(salsaLines[Math.floor(Math.random() * salsaLines.length)]);
    }
    sound.bark();
    speak(coraLines[Math.floor(Math.random() * coraLines.length)]);
  }
  function look(index, turn = 0) {
    shown = (index + photos.length) % photos.length;
    const photo = photos[shown];
    const [, , wide, high] = photo.at;
    const stage = dialogs.photo.querySelector(".dk-stage");
    const card = document.createElement("div");
    card.className = "dk-leaf";
    card.innerHTML = `<svg class="dk-print" viewBox="0 0 ${wide} ${high}" role="img" aria-label="${photo.title}"><svg width="${wide}" height="${high}" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">${art(shown)}</svg></svg><h3>${photo.title}</h3><p>${photo.line}</p><p class="dk-small">No. 0${shown + 1} of 0${photos.length} &middot; Salsabila Shofiyah ${photo.src ? "" : " &middot; sample photograph"}</p>`;
    while (stage.children.length > 1) stage.firstElementChild.remove();
    const old = stage.firstElementChild;
    stage.append(card);
    if (old && turn && !still.matches) {
      const move = { duration: 560, easing: "cubic-bezier(.65, 0, .35, 1)", fill: "both" };
      old.animate([{ transform: "translateX(0)" }, { transform: `translateX(${-turn * 104}%)` }], move).onfinish = () => old.remove();
      card.animate([{ transform: `translateX(${turn * 104}%)` }, { transform: "translateX(0)" }], move);
    } else old?.remove();
    if (!dialogs.photo.open) {
      dialogs.photo.showModal();
      sound.zoomIn();
    }
  }
  function togglePiano() {
    if (sound.muted()) return speak("The sound is off. Turn it on with the button up there.");
    music = !music;
    try {
      localStorage.setItem("salsof-dark-piano", music ? "on" : "off");
    } catch {}
    sound.click();
    build();
    play();
    speak(music ? "A slow piano for a slow walk." : "Quiet gallery.");
    scene.querySelector('[data-act="piano"]').focus({ preventScroll: true });
  }
  function play() {
    clearInterval(player);
    sound.hush(music, 0);
    if (!music) return;
    player = setInterval(() => {
      tunes[beat % tunes.length].forEach((key) => sound.piano(440 * 2 ** ((key - 69) / 12), key < 62 ? .09 : .11));
      beat += 1;
    }, 430);
  }
  function scale() {
    return scene.getBoundingClientRect().width / width;
  }
  function spotFor(x) {
    return Math.max(0, Math.min(strip.scrollWidth - strip.clientWidth, x ? x * scale() - strip.clientWidth / 2 : 0));
  }
  function halt() {
    cancelAnimationFrame(glide);
    glide = 0;
  }
  function slide(left) {
    halt();
    const from = strip.scrollLeft;
    const distance = left - from;
    if (still.matches) return (strip.scrollLeft = left);
    const length = Math.min(1600, 750 + Math.abs(distance) * .45);
    const start = performance.now();
    const step = (now) => {
      const share = Math.min(1, Math.max(0, now - start) / length);
      strip.scrollLeft = from + distance * (share < .5 ? 4 * share ** 3 : 1 - (-2 * share + 2) ** 3 / 2);
      glide = share < 1 ? requestAnimationFrame(step) : 0;
    };
    glide = requestAnimationFrame(step);
  }
  function coast(speed) {
    halt();
    let last = performance.now();
    let pace = speed;
    const step = (now) => {
      const gap = Math.min(40, now - last);
      last = now;
      strip.scrollLeft -= pace * gap;
      pace *= .94 ** (gap / 16);
      glide = Math.abs(pace) > .03 ? requestAnimationFrame(step) : 0;
    };
    glide = requestAnimationFrame(step);
  }
  function ahead() {
    return walk.find((stop) => spotFor(stop.x) > strip.scrollLeft + 12);
  }
  function behind() {
    return [...walk].reverse().find((stop) => spotFor(stop.x) < strip.scrollLeft - 12);
  }
  function mark() {
    const middle = (strip.scrollLeft + strip.clientWidth / 2) / (scale() || 1);
    const atEnd = strip.scrollLeft >= strip.scrollWidth - strip.clientWidth - 4;
    const here = atEnd ? "booth" : strip.scrollLeft < 4 ? "entrance" : Object.keys(zones).reduce((found, name) => (middle >= zones[name][0] - 260 ? name : found), "entrance");
    places.forEach((place) => place.setAttribute("aria-current", String(place.dataset.go === here)));
    const next = ahead();
    const onward = box.querySelector(".dk-next");
    onward.querySelector("small").textContent = next ? "Up next, on your right" : "That was the last one";
    onward.querySelector("b").textContent = next ? next.name : "Walk back to the start";
    onward.classList.toggle("home", !next);
    box.querySelector(".dk-back").disabled = !behind();
  }
  function chips() {
    const setup = dialogs.booth;
    setup.querySelector(".dk-formats").innerHTML = Object.entries(formats).map(([key, format]) => `<button type="button" data-format="${key}" aria-pressed="${pick.format === key}">${format.label}</button>`).join("");
    setup.querySelector(".dk-frames").innerHTML = frames.map(([key, name]) => `<button type="button" data-frame="${key}" aria-pressed="${pick.frame === key}" style="--dot:${dots[key]}"><i></i>${name}</button>`).join("");
    setup.querySelector(".dk-filters").innerHTML = filters.map(([key, name]) => `<button type="button" data-filter="${key}" aria-pressed="${pick.filter === key}">${name}</button>`).join("");
    const view = setup.querySelector(".dk-view");
    const [wide, high] = formats[pick.format].shape;
    view.style.setProperty("--ratio", `${wide} / ${high}`);
    view.style.setProperty("--look", css[pick.filter]);
    view.style.setProperty("--rim", frames.find((item) => item[0] === pick.frame)[2]);
  }
  function note(words) {
    dialogs.booth.querySelector(".dk-note").textContent = words;
  }
  function stopCamera() {
    stream?.getTracks().forEach((track) => track.stop());
    stream = null;
    const video = dialogs.booth.querySelector("video");
    video.srcObject = null;
    dialogs.booth.classList.remove("live");
  }
  function reset() {
    run += 1;
    busy = false;
    shots = [];
    stopCamera();
    dialogs.booth.classList.remove("done", "working");
    dialogs.booth.querySelector(".dk-count").textContent = "";
    dialogs.booth.querySelector(".dk-count").classList.remove("cheese");
    dialogs.booth.querySelector(".dk-rain").innerHTML = "";
    dialogs.booth.querySelector(".dk-thumbs").innerHTML = "";
    note("Turn on the camera, or upload photos from your device. Nothing leaves your device.");
  }
  function openBooth() {
    reset();
    chips();
    dialogs.booth.showModal();
    dialogs.booth.scrollTop = 0;
    sound.zoomIn();
  }
  async function startCamera() {
    if (stream || busy) return;
    const ticket = run;
    note("Asking for your camera...");
    try {
      const found = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false });
      try {
        localStorage.removeItem("salsof-booth-return");
      } catch {}
      if (ticket !== run || !dialogs.booth.open) return found.getTracks().forEach((track) => track.stop());
      stream = found;
      const video = dialogs.booth.querySelector("video");
      video.srcObject = stream;
      await video.play();
      dialogs.booth.classList.add("live");
      note("The camera is on. Press Take photos when you are ready.");
    } catch {
      if (ticket === run) note("The camera isn't available here. Upload photos instead, the frames and filters work the same.");
    }
  }
  function snap(source, sourceWide, sourceHigh, mirror) {
    const [wide, high] = formats[pick.format].shape;
    const canvas = document.createElement("canvas");
    canvas.width = wide;
    canvas.height = high;
    const context = canvas.getContext("2d");
    const size = Math.max(wide / sourceWide, high / sourceHigh);
    if (mirror) {
      context.translate(wide, 0);
      context.scale(-1, 1);
    }
    context.drawImage(source, (wide - sourceWide * size) / 2, (high - sourceHigh * size) / 2, sourceWide * size, sourceHigh * size);
    return canvas;
  }
  function tone(canvas) {
    if (pick.filter === "none") return canvas;
    const copy = document.createElement("canvas");
    copy.width = canvas.width;
    copy.height = canvas.height;
    const context = copy.getContext("2d");
    context.drawImage(canvas, 0, 0);
    const picture = context.getImageData(0, 0, copy.width, copy.height);
    const data = picture.data;
    for (let at = 0; at < data.length; at += 4) {
      const [red, green, blue] = [data[at], data[at + 1], data[at + 2]];
      const light = red * .299 + green * .587 + blue * .114;
      if (pick.filter === "mono") {
        const grey = (light - 128) * 1.08 + 128;
        data[at] = data[at + 1] = data[at + 2] = grey;
      } else if (pick.filter === "sepia") {
        data[at] = light * 1.07 + 22;
        data[at + 1] = light * .93 + 10;
        data[at + 2] = light * .74;
      } else {
        data[at] = red * 1.08 + 12;
        data[at + 1] = green * 1.02 + 4;
        data[at + 2] = blue * .9;
      }
    }
    context.putImageData(picture, 0, 0);
    return copy;
  }
  function load(source) {
    return new Promise((done, fail) => {
      const image = new Image();
      image.onload = () => done(image);
      image.onerror = fail;
      image.src = source;
    });
  }
  function backing(context, wide, high) {
    const back = frames.find((item) => item[0] === pick.frame)[2];
    const random = seeded(7);
    context.fillStyle = back;
    context.fillRect(0, 0, wide, high);
    if (pick.frame === "gold") {
      const shine = context.createLinearGradient(0, 0, wide, high);
      ["#b8862c", "#f6d48a", "#c99434", "#f9e2a6", "#a9741c"].forEach((color, n) => shine.addColorStop(n / 4, color));
      context.fillStyle = shine;
      context.fillRect(0, 0, wide, high);
    }
    if (pick.frame === "marble") {
      context.fillStyle = "rgba(122, 136, 166, .28)";
      for (let n = 0; n < 46; n += 1) {
        const x = random() * wide;
        const y = random() * high;
        const run = 80 + random() * 260;
        const drop = 20 + random() * 90;
        context.beginPath();
        context.moveTo(x, y);
        context.quadraticCurveTo(x + run * .4, y + drop, x + run, y + drop * 1.2);
        context.quadraticCurveTo(x + run * .4, y + drop + 6, x, y + 1);
        context.fill();
      }
    }
    if (pick.frame === "stars") for (let n = 0; n < 150; n += 1) dot(context, random() * wide, random() * high, 1 + random() * 3, `rgba(255, 244, 205, ${.35 + random() * .65})`);
    if (pick.frame === "cream" || pick.frame === "film") {
      context.fillStyle = pick.frame === "cream" ? navy : "#f4f1e8";
      for (let y = 18; y < high; y += 46) [6, wide - 20].forEach((x) => context.fillRect(x, y, 14, 24));
    }
  }
  function trimmings(context, wide, high, tall) {
    const random = seeded(19);
    if (pick.frame === "garden") {
      const petals = ["#f28f9e", "#ffffff", "#b6a3e6", "#f7c15c", "#8ea6e0"];
      const spots = [[0, 0], [wide, 0], [0, high - tall - 20], [wide, high - tall - 20], [wide / 2, high - 18]];
      spots.forEach(([cx, cy], corner) => {
        for (let n = 0; n < 9; n += 1) {
          const x = Math.max(4, Math.min(wide - 4, cx + (random() - .5) * 130));
          const y = Math.max(4, Math.min(high - 4, cy + (random() - .5) * (corner === 4 ? 24 : 110)));
          dot(context, x + 12, y + 10, 9, "#7fae7a");
          flower(context, x, y, 9 + random() * 9, petals[(n + corner) % petals.length]);
        }
      });
    }
    if (pick.frame === "cheers") {
      const colors = ["#ffd27a", "#fdf3e3", "#8ea6e0", "#f6a5b4", "#a9d6b0"];
      for (let n = 0; n < 130; n += 1) {
        const side = n % 3;
        const x = side === 0 ? random() * 30 : side === 1 ? wide - random() * 30 : random() * wide;
        const y = side === 2 ? (n % 2 ? random() * 28 : high - random() * 26) : random() * high;
        context.save();
        context.translate(x, y);
        context.rotate(random() * Math.PI);
        context.fillStyle = colors[n % colors.length];
        context.fillRect(-9, -4, 18, 8);
        context.restore();
      }
    }
    if (pick.frame === "stars") {
      dot(context, wide - 70, high - tall + 6, 26, "#ffe9a8");
      dot(context, wide - 58, high - tall - 2, 24, "#161a3d");
      [[60, high - tall + 14, 16], [wide * .3, high - tall + 12, 12], [wide * .7, high - tall + 4, 14]].forEach(([x, y, r]) => star(context, x, y, r, "#ffe9a8"));
    }
    if (pick.frame === "night" || pick.frame === "amber") [[.26, 8, 5], [.42, 16, 7], [.6, 6, 4], [.74, 18, 6]].forEach(([share, down, r]) => dot(context, wide * share, high - tall + down - 14, r, pick.frame === "night" ? "#ffd27a" : "#fdf3e3"));
  }
  async function compose() {
    const format = formats[pick.format];
    const [, , , ink] = frames.find((item) => item[0] === pick.frame);
    const canvas = dialogs.booth.querySelector(".dk-result");
    const context = canvas.getContext("2d");
    const [salsa, cora] = await Promise.all([load("/demo/img/salsa-dark.webp"), load("/demo/img/cora-curator.webp")]);
    await Promise.all([document.fonts.load('80px "Pinyon Script"'), document.fonts.load('700 36px "Gaegu"')]).catch(() => {});
    canvas.width = format.width;
    canvas.height = format.height;
    backing(context, format.width, format.height);
    shots.forEach((shot, index) => {
      const [x, y] = format.spot(index);
      const [wide, high] = format.shape;
      if (pick.frame === "gold" || pick.frame === "marble") {
        context.fillStyle = pick.frame === "gold" ? "#8a5f17" : "#1f2a4a";
        context.fillRect(x - 9, y - 9, wide + 18, high + 18);
        context.fillStyle = pick.frame === "gold" ? "#fbf7ee" : "#d9a441";
        context.fillRect(x - 4, y - 4, wide + 8, high + 8);
      }
      context.drawImage(tone(shot), x, y, wide, high);
    });
    const base = format.height - 14;
    const tall = pick.format === "strip" ? 210 : 225;
    trimmings(context, format.width, format.height, tall);
    const salsaWide = (tall * salsa.width) / salsa.height;
    const coraHigh = tall * .7;
    const coraWide = (coraHigh * cora.width) / cora.height;
    context.drawImage(salsa, 24, base - tall, salsaWide, tall);
    context.drawImage(cora, format.width - coraWide - 24, base - coraHigh, coraWide, coraHigh);
    const middle = (24 + salsaWide + format.width - coraWide - 24) / 2;
    context.textAlign = "center";
    context.fillStyle = ink;
    context.font = `${pick.format === "strip" ? 68 : 90}px "Pinyon Script", cursive`;
    context.fillText("Salsof Space", middle, base - tall * .55);
    context.font = '700 32px "Gaegu", cursive';
    context.fillText(pick.frame === "cheers" ? "Cheers to us!" : pick.frame === "marble" ? "No. 08, you, in the gallery" : "The Darkroom", middle, base - tall * .55 + 52);
    context.fillText(new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }), middle, base - tall * .55 + 92);
  }
  function confetti() {
    if (still.matches) return;
    const rain = dialogs.booth.querySelector(".dk-rain");
    const colors = ["#f2b84b", "#c9555e", "#8ea6e0", "#f6a5b4", "#fdf3e3", "#7fae90"];
    rain.innerHTML = repeat(70, (n) => `<i style="left:${(n * 37) % 100}%;background:${colors[n % colors.length]};animation-delay:${(n % 14) * .05}s;--drift:${((n * 53) % 120) - 60}px;--turn:${360 + (n % 5) * 140}deg"></i>`);
    setTimeout(() => (rain.innerHTML = ""), 3400);
  }
  function blitz() {
    if (still.matches) return;
    dialogs.booth.querySelector(".dk-blitz").animate([{ opacity: 1 }, { opacity: .85, offset: .2 }, { opacity: 0 }], { duration: 620, easing: "ease-out" });
  }
  async function finish() {
    const ticket = run;
    stopCamera();
    try {
      await compose();
    } catch {
      note("The print got stuck. Try once more.");
      busy = false;
      dialogs.booth.classList.remove("working");
      return;
    }
    if (ticket !== run) return;
    busy = false;
    dialogs.booth.classList.remove("working");
    dialogs.booth.classList.add("done");
    dialogs.booth.scrollTop = 0;
    note("Cheers! Your print is ready.");
    confetti();
    sound.cheer();
  }
  const wait = (time) => new Promise((done) => setTimeout(done, time));
  async function shoot() {
    if (busy || !stream) return;
    busy = true;
    shots = [];
    const ticket = run;
    const video = dialogs.booth.querySelector("video");
    const count = dialogs.booth.querySelector(".dk-count");
    const total = formats[pick.format].shots;
    dialogs.booth.classList.add("working");
    dialogs.booth.querySelector(".dk-thumbs").innerHTML = "";
    for (let n = 0; n < total; n += 1) {
      note(`Photo ${n + 1} of ${total}. Look at the camera.`);
      for (const number of [3, 2, 1]) {
        count.textContent = number;
        sound.click();
        await wait(850);
        if (ticket !== run) return;
      }
      count.textContent = "Cheese!";
      count.classList.add("cheese");
      await wait(520);
      if (ticket !== run) return;
      shots.push(snap(video, video.videoWidth, video.videoHeight, true));
      count.textContent = "";
      count.classList.remove("cheese");
      blitz();
      sound.shutter();
      const thumb = tone(shots[n]);
      thumb.setAttribute("aria-label", `Photo ${n + 1}`);
      dialogs.booth.querySelector(".dk-thumbs").append(thumb === shots[n] ? snap(shots[n], shots[n].width, shots[n].height, false) : thumb);
      await wait(520);
      if (ticket !== run) return;
    }
    finish();
  }
  async function upload(files) {
    if (busy || !files.length) return;
    busy = true;
    const ticket = run;
    stopCamera();
    dialogs.booth.classList.add("working");
    note("Developing your photos...");
    try {
      const images = [];
      for (const file of [...files].slice(0, 4)) {
        const address = URL.createObjectURL(file);
        try {
          images.push(await load(address));
        } finally {
          URL.revokeObjectURL(address);
        }
      }
      if (ticket !== run) return;
      shots = Array.from({ length: formats[pick.format].shots }, (_, n) => {
        const image = images[n % images.length];
        return snap(image, image.naturalWidth, image.naturalHeight, false);
      });
      blitz();
      sound.shutter();
      finish();
    } catch {
      if (ticket !== run) return;
      busy = false;
      dialogs.booth.classList.remove("working");
      note("That file could not be opened. Try a JPG or PNG photo.");
    }
  }
  async function save() {
    const canvas = dialogs.booth.querySelector(".dk-result");
    const blob = await new Promise((done) => canvas.toBlob(done, "image/png"));
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "salsof-photobooth.png";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 4000);
    note("Saved. Enjoy your print.");
  }
  function keepByHand(canvas, words) {
    const picture = dialogs.booth.querySelector(".dk-keep");
    picture.src = canvas.toDataURL("image/png");
    dialogs.booth.classList.add("byhand");
    note(words);
  }
  function leave() {
    clearTimeout(sayTimer);
    clearTimeout(flashTimer);
    clearInterval(player);
    halt();
    cancelAnimationFrame(spin);
    sound.hush(false);
    reset();
    Object.values(dialogs).forEach((dialog) => dialog.open && dialog.close());
    box.classList.remove("dk-flashing");
  }
  build();
  if (walls?.length > 1) {
    let batch = 0;
    const more = document.createElement("button");
    more.type = "button";
    more.className = "dk-more";
    const name = () => (more.textContent = `More photos on the wall: ${batch + 1} of ${walls.length}`);
    name();
    listen(more, "click", () => {
      batch = (batch + 1) % walls.length;
      swap(photos, walls[batch]);
      walk = stroll();
      build();
      name();
      sound.click();
    });
    box.querySelector(".dk-say").before(more);
  }
  listen(scene, "click", act);
  listen(scene, "keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    strip.dataset.dragged = "no";
    act(event);
  });
  let grab = null;
  listen(strip, "pointerdown", (event) => {
    strip.dataset.dragged = "no";
    halt();
    aim(event);
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    grab = { x: event.clientX, left: strip.scrollLeft, last: event.clientX, when: event.timeStamp, speed: 0 };
  });
  listen(strip, "pointermove", aim);
  listen(strip, "pointerleave", rest);
  listen(strip, "wheel", halt, { passive: true });
  listen(window, "pointermove", (event) => {
    if (!grab) return;
    const moved = event.clientX - grab.x;
    if (Math.abs(moved) > 6) {
      strip.dataset.dragged = "yes";
      strip.classList.add("grabbing");
    }
    grab.speed = (event.clientX - grab.last) / Math.max(8, event.timeStamp - grab.when);
    grab.last = event.clientX;
    grab.when = event.timeStamp;
    strip.scrollLeft = grab.left - moved;
  });
  listen(window, "pointerup", (event) => {
    if (grab && strip.dataset.dragged === "yes" && event.timeStamp - grab.when < 90 && Math.abs(grab.speed) > .15) coast(Math.max(-3, Math.min(3, grab.speed)));
    grab = null;
    strip.classList.remove("grabbing");
  });
  listen(strip, "scroll", mark, { passive: true });
  places.forEach((place) => listen(place, "click", () => {
    sound.click();
    slide(spotFor(zones[place.dataset.go][0]));
  }));
  listen(box.querySelector("[data-album]"), "click", browse);
  listen(box.querySelector(".dk-next"), "click", () => {
    sound.click();
    slide(spotFor(ahead()?.x ?? 0));
  });
  listen(box.querySelector(".dk-back"), "click", () => {
    sound.click();
    slide(spotFor(behind()?.x ?? 0));
  });
  const flip = (turn) => {
    look(shown + turn, turn);
    sound.click();
  };
  dialogs.photo.querySelectorAll("[data-turn]").forEach((arrow) => listen(arrow, "click", () => flip(Number(arrow.dataset.turn))));
  listen(dialogs.photo, "keydown", (event) => {
    if (event.key === "ArrowRight") flip(1);
    if (event.key === "ArrowLeft") flip(-1);
  });
  let swipe = null;
  listen(dialogs.photo.querySelector(".dk-stage"), "pointerdown", (event) => (swipe = event.clientX));
  listen(dialogs.photo.querySelector(".dk-stage"), "pointerup", (event) => {
    if (swipe !== null && Math.abs(event.clientX - swipe) > 40) flip(event.clientX < swipe ? 1 : -1);
    swipe = null;
  });
  listen(dialogs.booth, "click", (event) => {
    const chosen = event.target.closest("[data-format], [data-frame], [data-filter]");
    if (chosen) {
      if (busy) return;
      pick = { ...pick, ...chosen.dataset };
      chips();
      sound.pop();
      if (dialogs.booth.classList.contains("done")) {
        if (shots.length === formats[pick.format].shots && !chosen.dataset.format) compose().then(() => {
          if (dialogs.booth.classList.contains("byhand")) dialogs.booth.querySelector(".dk-keep").src = dialogs.booth.querySelector(".dk-result").toDataURL("image/png");
        });
      }
      return;
    }
    if (event.target.closest(".dk-camera")) startCamera();
    if (event.target.closest(".dk-shoot")) shoot();
    if (event.target.closest(".dk-again")) {
      dialogs.booth.classList.remove("byhand");
      reset();
      chips();
    }
    if (event.target.closest(".dk-save")) save();
  });
  listen(dialogs.booth.querySelector("input"), "change", (event) => {
    upload(event.target.files).finally(() => (event.target.value = ""));
  });
  listen(dialogs.booth, "close", () => {
    dialogs.booth.classList.remove("byhand");
    reset();
  });
  Object.values(dialogs).forEach((dialog) => {
    listen(dialog.querySelector(".dk-close"), "click", () => dialog.close());
    listen(dialog, "click", (event) => event.target === dialog && dialog.close());
  });
  cleanup(leave);
  return {
    open(room) {
      if (!box.hidden) leave();
      box.hidden = room !== "memory";
      if (box.hidden) return;
      say.textContent = idle;
      beat = 0;
      strip.scrollLeft = 0;
      strip.dataset.dragged = "no";
      requestAnimationFrame(mark);
      cancelAnimationFrame(spin);
      spin = requestAnimationFrame(sweepLamps);
      play();
    }
  };
}
