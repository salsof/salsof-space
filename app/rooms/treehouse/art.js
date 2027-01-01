const spread = (count, draw) => Array.from({ length: count }, (_, n) => draw(n)).join("");

const heart = (x, y, size, cls) => `<path transform="translate(${x} ${y}) scale(${size})" d="M0 5C-14-4-8-15 0-7C8-15 14-4 0 5z" class="${cls}"/>`;

const piece = (name, [x, y, width, height], cls = "") => `<image href="/demo/img/tree-${name}.webp" x="${x}" y="${y}" width="${width}" height="${height}" class="${cls}"/>`;

const lantern = (x, y, length, index) => `<g transform="translate(${x} ${y})"><g class="th-hang" style="animation-delay:-${index * 1.1}s"><rect x="-1.4" y="0" width="2.8" height="${length}" class="th-rope"/><g transform="translate(0 ${length})"><g class="th-lamp" role="button" tabindex="0" aria-label="Turn a lantern on or off"><circle cy="30" r="62" fill="url(#th-warm)" class="th-halo"/>${piece("lamp-off", [-26, -14, 52, 79])}${piece("lamp-on", [-26, -14, 52, 79], "th-lit")}</g></g></g></g>`;

const bulbs = () => [[230, 600], [600, 962]].map(([from, to]) => spread(9, (n) => {
  const t = (n + 1) / 10;
  return `<circle cx="${(from + (to - from) * t).toFixed(1)}" cy="${(161 + 168 * t * (1 - t)).toFixed(1)}" r="17" fill="url(#th-warm)" class="th-bulb" style="animation-delay:-${((n * 7) % 9) * .32}s"/>`;
})).join("");

const shade = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#th-soft)"/>`;

const figure = () => [["hug", "Salsa hugging a cushion and listening", 156, 256, 522, 392], ["wave", "Salsa waving hello", 154, 280, 523, 366]].map(([key, alt, width, height, x, y]) => `<image class="th-pose" data-pose="${key}" href="/demo/img/salsa-tree-${key}.webp" x="${x}" y="${y}" width="${width}" height="${height}"><title>${alt}</title></image>`).join("");

const envelope = () => `<g class="th-envelope"><rect x="-22" y="-13" width="44" height="30" rx="5" fill="#d9c094"/><rect x="-22" y="-16" width="44" height="30" rx="5" fill="#fbf0d8"/><path d="M-21-14L0 4L21-14v3L0 9L-21-11z" fill="#e6d0a4"/><circle cy="4" r="7.5" fill="#d85a68"/>${heart(0, 5, .42, "th-paper")}</g>`;

export const scenery = {
  __html: `
  <defs>
    <mask id="th-crescent" maskUnits="userSpaceOnUse" x="434" y="68" width="80" height="80"><rect x="434" y="68" width="80" height="80" fill="#fff"/><circle cx="488" cy="98" r="26" fill="#000"/></mask>
    <linearGradient id="th-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#323a6e"/><stop offset=".7" stop-color="#515e98"/><stop offset="1" stop-color="#7a74a6"/></linearGradient>
    <radialGradient id="th-warm"><stop offset="0" stop-color="#ffe9bd" stop-opacity=".24"/><stop offset=".45" stop-color="#ffdca3" stop-opacity=".08"/><stop offset="1" stop-color="#ffb457" stop-opacity="0"/></radialGradient>
    <radialGradient id="th-spark"><stop offset="0" stop-color="#fffbd0"/><stop offset=".25" stop-color="#fbee84" stop-opacity=".75"/><stop offset="1" stop-color="#f6e24a" stop-opacity="0"/></radialGradient>
    <radialGradient id="th-soft"><stop offset="0" stop-color="#3a2440" stop-opacity=".18"/><stop offset=".65" stop-color="#3a2440" stop-opacity=".08"/><stop offset="1" stop-color="#12060f" stop-opacity="0"/></radialGradient>
    <radialGradient id="th-moonlight"><stop offset="0" stop-color="#fff3c8" stop-opacity=".5"/><stop offset="1" stop-color="#fff3c8" stop-opacity="0"/></radialGradient>
  </defs>
  <rect x="-400" y="-200" width="2000" height="900" fill="url(#th-sky)"/>
  <g class="th-stars">${spread(70, (n) => `<circle cx="${(n * 197 + n * n * 31) % 1400 - 100}" cy="${(n * n * 53 + n * 17) % 330 + 6}" r="${n % 6 ? 1.4 : 2.4}" style="animation-delay:-${(n % 7) * .4}s"/>`)}</g>
  <circle cx="474" cy="108" r="86" fill="url(#th-moonlight)"/><circle cx="474" cy="108" r="30" class="th-moon" mask="url(#th-crescent)"/>
  <image href="/demo/img/tree-back.webp" x="-400" y="-200" width="2000" height="900" preserveAspectRatio="none"/>
  ${bulbs()}
  <circle cx="600" cy="470" r="150" fill="url(#th-warm)" class="th-porch"/>
  ${lantern(388, 92, 168, 0)}${lantern(826, 98, 174, 1)}${lantern(180, 160, 140, 2)}${lantern(1030, 190, 142, 3)}
  <g transform="translate(130 236)"><g class="th-swing">${piece("swing", [-56, -7, 111, 356])}</g></g>
  <g class="th-owl" role="button" tabindex="0" aria-label="Wake the little owl">${piece("owl-sleep", [909, 252, 71, 90])}${piece("owl-awake", [909, 252, 71, 90], "th-awake")}</g>
  ${shade(600, 644, 122, 24)}${shade(424, 650, 66, 14)}
  <g class="th-mail" role="button" tabindex="0" aria-label="Write an anonymous letter">${shade(344, 638, 50, 11)}${piece("mail", [295, 472, 97, 179])}<g transform="translate(388 512)"><g class="th-flag">${piece("flag", [-10, -47, 43, 60])}</g></g></g>
  <g class="th-salsa" role="button" tabindex="0" aria-label="Say hi to Salsa"><g class="th-nod">${figure()}</g></g>
  <g class="th-jar" role="button" tabindex="0" aria-label="Pull a little note from the jar"><circle cx="775" cy="545" r="66" fill="url(#th-warm)" class="th-halo"/><g transform="translate(775 590)"><g class="th-jiggle">${piece("jar", [-38, -102, 77, 104])}</g></g></g>
  <g transform="translate(372 520)"><g class="th-cora" role="button" tabindex="0" aria-label="Cora, the letter carrier"><g class="th-walk"><g class="th-breathe"><image href="/demo/img/cora-post.webp" x="0" y="0" width="103" height="132"/></g></g></g></g>
  <g class="th-trail">${spread(7, () => `<circle r="7" fill="url(#th-spark)" opacity="0"/>`)}</g>
  <g class="th-fly" opacity="0">${envelope()}</g>
  <g class="th-love">${spread(5, (n) => `<g opacity="0">${heart(0, 0, [2.2, 1.6, 1.9, 1.3, 1.5][n], "th-heart")}</g>`)}</g>
  <g class="th-pop" opacity="0"><rect x="-17" y="-12" width="34" height="24" rx="4" fill="#ffe29a"/><rect x="-11" y="-5" width="22" height="3" rx="1.5" fill="#d9a84e"/><rect x="-11" y="2" width="15" height="3" rx="1.5" fill="#d9a84e"/></g>
  <g class="th-fireflies">${spread(30, (n) => `<g transform="translate(${(n * 241 + n * n * 17) % 1180 + 10} ${(n * n * 37 + n * 59) % 420 + 170})"><g class="th-fire" style="--dx:${(n % 2 ? 1 : -1) * (14 + (n * 7) % 30)}px;--dy:${-10 - (n * 11) % 34}px;animation-duration:${6 + (n % 6)}s;animation-delay:-${n * .7}s"><circle r="11" fill="url(#th-spark)"/></g></g>`)}</g>
`
};
