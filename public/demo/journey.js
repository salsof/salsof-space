const Journey = (() => {
  const box = document.querySelector("#journey");
  const scene = box.querySelector(".jn-scene");
  const shadeButton = box.querySelector(".jn-shade");
  const feedButton = box.querySelector(".jn-feed");
  const rail = box.querySelector(".jn-lanterns");
  const dialog = box.querySelector(".jn-dialog");
  const kindLabel = box.querySelector(".jn-kind");
  const heading = box.querySelector("#jn-heading");
  const story = box.querySelector(".jn-story");
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  const poses = {
    read: ["A little reading on the carpet", 169, 235, 508, 351],
    pray: ["A quiet dua", 130, 241, 538, 345],
    look: ["Looking up at the umbrellas", 126, 250, 540, 336]
  };

  const lanterns = [
    ["umrah", "First sight of the green dome", "Sample. I will write what this moment felt like once I am ready."],
    ["miracle", "Help I did not expect", "Sample. A small story about help that arrived right on time."],
    ["umrah", "The first tawaf", "Sample. What I asked for, and what I felt while walking."],
    ["miracle", "A little dua, answered", "Sample. Something tiny I asked for that found its way to me."],
    ["umrah", "Dawn in the courtyard", "Sample. The cool marble, the doves and the call to prayer."],
    ["miracle", "A door that opened late", "Sample. Why the delay turned out to be kind."]
  ];

  const label = { umrah: "Umrah", miracle: "Miracle story" };

  const spread = (count, draw) => Array.from({ length: count }, (_, n) => draw(n)).join("");

  const arches = () => spread(27, (n) => {
    const x = n * 76 - 420;
    return `<path d="M${x - 8} 412v-70q0-42 34-62q34 20 34 62v70z" class="jn-voussoir"/><path d="M${x - 8} 342q0-12 4-22l9 5q-3 8-3 17zM${x + 6} 298q7-9 16-15l4 9q-8 5-13 12zM${x + 30} 283q10 6 16 15l-7 6q-5-7-13-12zM${x + 56} 320q4 10 4 22h-10q0-9-3-17z" class="jn-stripe"/><path d="M${x} 412v-70q0-34 26-50q26 16 26 50v70z" class="jn-arch"/><rect x="${x + 25}" y="292" width="2" height="22" class="jn-gold"/><path d="M${x + 26} 312l8 9-4 13h-8l-4-13z" class="jn-lamp"/><rect x="${x + 60}" y="344" width="10" height="68" class="jn-pier"/><rect x="${x + 57}" y="340" width="16" height="7" rx="2" class="jn-gold"/>`;
  });

  const star = (x, y, r, cls) => `<path d="${spread(16, (n) => {
    const angle = n * Math.PI / 8;
    const radius = n % 2 ? r * .7 : r;
    return `${n ? "L" : "M"}${(x + radius * Math.cos(angle)).toFixed(1)} ${(y + radius * Math.sin(angle)).toFixed(1)}`;
  })}z" class="${cls}"/>`;

  const parapet = () => spread(41, (n) => {
    const x = n * 50 - 400;
    return `<path d="M${x} 276v-10q9-14 18 0v10z" class="jn-trim"/>${n % 3 ? "" : star(x + 34, 282, 5, "jn-wall")}`;
  });

  const palm = (x, size, index) => `<g transform="translate(${x} 300) scale(${size})"><path d="M-7 0q4-60-2-128h15q-2 66 4 128z" class="jn-trunk"/>${spread(7, (n) => `<path d="M-8 ${-16 - n * 16}l16-6v7l-16 6z" class="jn-bark"/>`)}<g transform="translate(-1 -128)"><g class="jn-fronds" style="animation-delay:-${index * 1.3}s">${[-168, -130, -95, -55, -12, 24, 204].map((turn, n) => `<path transform="rotate(${turn})" d="M0 0q36-24 84 6q-18-2-22 8q-6-12-14-4q-6-11-15-3q-8-9-14-1q-9-6-19-6z" class="${n % 2 ? "jn-leaf" : "jn-leaf-deep"}"/>`).join("")}<circle cx="-6" cy="8" r="6" class="jn-date"/><circle cx="7" cy="9" r="6" class="jn-date"/><circle cx="0" cy="15" r="6" class="jn-date"/></g></g></g>`;

  const cloud = (x, y, size, index) => `<g transform="translate(${x} ${y}) scale(${size})"><path class="jn-cloud" style="animation-delay:-${index * 9}s" d="M0 20a18 18 0 0 1 12-31a27 27 0 0 1 49-6a22 22 0 0 1 30 18a11 11 0 0 1-3 19z"/></g>`;

  const zamzam = (x) => `<g transform="translate(${x} 508)"><ellipse cy="1" rx="44" ry="7" class="jn-shadow"/><rect x="-32" y="-22" width="6" height="22" class="jn-gold"/><rect x="26" y="-22" width="6" height="22" class="jn-gold"/><rect x="-38" y="-28" width="76" height="8" rx="3" class="jn-trim"/>${[-18, 18].map((at) => `<g transform="translate(${at} -28)"><path d="M-15 0v-34q0-8 15-8t15 8v34z" class="jn-jug"/><rect x="-15" y="-27" width="30" height="7" class="jn-gold"/><rect x="-7" y="-48" width="14" height="7" rx="3" class="jn-green"/><rect x="-3" y="-14" width="6" height="9" rx="2" class="jn-gold"/></g>`).join("")}<path d="M-6-28v-13h12v13z" class="jn-cup"/></g>`;

  const planter = (x, y) => `<g transform="translate(${x} ${y})"><ellipse cy="2" rx="40" ry="7" class="jn-shadow"/>${[[-24, -46], [-8, -62], [12, -56], [26, -42], [0, -38]].map(([dx, dy]) => `<circle cx="${dx}" cy="${dy}" r="18" class="jn-leaf-deep"/>`).join("")}${[[-26, -50], [-6, -68], [16, -58], [28, -40], [4, -44], [-14, -36]].map(([dx, dy]) => `${star(dx, dy, 7, "jn-bloom")}<circle cx="${dx}" cy="${dy}" r="2.4" class="jn-gold"/>`).join("")}<path d="M-30-30h60l-9 30h-42z" class="jn-jug"/><rect x="-34" y="-34" width="68" height="9" rx="3" class="jn-gold"/>${star(0, -14, 8, "jn-green")}</g>`;

  const snack = () => `<g transform="translate(470 572)"><ellipse cy="6" rx="34" ry="9" class="jn-gold"/><ellipse cy="3" rx="28" ry="6" class="jn-trim"/>${[[-14, 0, -20], [0, -3, 8], [13, 1, -6], [-2, 4, 25]].map(([x, y, turn]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="5" transform="rotate(${turn} ${x} ${y})" class="jn-date"/>`).join("")}</g><g transform="translate(428 570)"><path d="M-9-20h18l-3 24h-12z" class="jn-cup"/><path d="M-7-9h14l-1.6 11h-10.8z" class="jn-water"/></g>`;

  const beads = () => `<g transform="translate(716 566)">${spread(17, (n) => `<circle cx="${(18 * Math.cos(n * Math.PI / 8.5)).toFixed(1)}" cy="${(8 * Math.sin(n * Math.PI / 8.5)).toFixed(1)}" r="3" class="jn-bead"/>`)}<circle cx="21" cy="0" r="4.5" class="jn-gold"/><path d="M24-2l13 4-3 5z" class="jn-gold"/></g>`;

  const minaret = (x, scale) => `<g transform="translate(${x} 412) scale(${scale})"><rect x="-16" y="-250" width="32" height="250" class="jn-wall"/><rect x="-25" y="-258" width="50" height="14" rx="3" class="jn-trim"/><rect x="-11" y="-318" width="22" height="62" class="jn-wall"/><rect x="-19" y="-324" width="38" height="10" rx="3" class="jn-trim"/><path d="M-10-324q0-22 10-34q10 12 10 34z" class="jn-wall"/><rect x="-2" y="-380" width="4" height="24" class="jn-gold"/><circle cy="-384" r="6" class="jn-gold"/></g>`;

  const dome = () => `<g class="jn-dome"><rect x="668" y="262" width="148" height="80" class="jn-wall"/><path d="M680 264q-4-76 62-106q66 30 62 106z" class="jn-green"/><path d="M712 262q-4-62 30-100q-10 42-8 100z" fill="#fff" opacity=".16"/><rect x="668" y="260" width="148" height="12" rx="3" class="jn-trim"/><rect x="738" y="130" width="8" height="30" class="jn-gold"/><path d="M742 108a13 13 0 1 0 12 19a11 11 0 1 1-12-19z" class="jn-gold"/></g>`;

  const shades = [[418, 452, 228, 200, 2], [782, 452, 228, 200, 3], [206, 520, 370, 310, 0], [994, 520, 370, 310, 1]];

  const umbrella = ([x, y, height, width, index]) => `<g class="jn-umbrella" role="button" tabindex="0" aria-label="Open or close the umbrellas" data-umbrella="${index}">
      <ellipse cx="${x}" cy="${y}" rx="${width * .42}" ry="${width * .055}" class="jn-cool"/>
      <rect x="${x - 7}" y="${y - height}" width="14" height="${height}" class="jn-pole"/>
      <rect x="${x + 1}" y="${y - height}" width="4" height="${height}" class="jn-shine"/>
      <rect x="${x - 15}" y="${y - 58}" width="30" height="58" rx="5" class="jn-wall"/>
      <rect x="${x - 19}" y="${y - 62}" width="38" height="9" rx="3" class="jn-gold"/>
      <rect x="${x - 19}" y="${y - 8}" width="38" height="8" rx="3" class="jn-gold"/>
      ${star(x, y - 34, 11, "jn-lamp")}
      <path class="jn-cloth"/><path class="jn-fold"/><path class="jn-hem"/><g class="jn-drops">${spread(7, () => '<circle r="4" class="jn-gold"/>')}</g>
      <circle class="jn-knob jn-gold" cx="${x}" r="7"/>
    </g>`;

  const mix = (from, to, t) => from + (to - from) * t;

  function unfold(group, [x, y, height, width], t) {
    const top = y - height;
    const half = width * mix(.068, .5, t);
    const apex = top - width * mix(.05, .15, t);
    const tip = top + width * mix(.58, -.04, t);
    const bend = top + width * mix(.06, -.035, t);
    const sag = width * mix(.03, .055, t);
    const step = half / 3;
    const points = Array.from({ length: 7 }, (_, n) => [x + half - n * step, tip + Math.sin(n / 6 * Math.PI) * width * .025 * t]);
    const scallop = points.slice(1).map(([px, py], n) => `Q${px + step / 2} ${(py + points[n][1]) / 2 + sag} ${px} ${py}`).join("");
    const back = points.slice(0, -1).map(([px, py], n) => [px, py, points[n + 1]]).reverse().map(([px, py, [qx, qy]]) => `Q${(px + qx) / 2} ${(py + qy) / 2 + sag + width * .03} ${px} ${py}`).join("");
    group.querySelector(".jn-cloth").setAttribute("d", `M${x} ${apex}Q${x + half * .55} ${bend} ${x + half} ${tip}${scallop}Q${x - half * .55} ${bend} ${x} ${apex}z`);
    group.querySelector(".jn-fold").setAttribute("d", [1, 3, 5].map((n) => `M${x} ${apex}L${points[n - 1][0]} ${points[n - 1][1]}Q${points[n][0] + step / 2} ${(points[n][1] + points[n - 1][1]) / 2 + sag} ${points[n][0]} ${points[n][1]}z`).join(""));
    group.querySelector(".jn-hem").setAttribute("d", `M${x + half} ${tip}${scallop}L${points[6][0]} ${points[6][1] + width * .012}${back}z`);
    [...group.querySelector(".jn-drops").children].forEach((drop, n) => {
      drop.setAttribute("cx", points[n][0]);
      drop.setAttribute("cy", points[n][1] + width * .03);
      drop.setAttribute("opacity", mix(0, 1, t));
    });
    group.querySelector(".jn-knob").setAttribute("cy", apex - 4);
    group.querySelector(".jn-cool").setAttribute("opacity", t * .13);
  }

  const tiles = () => spread(5, (row) => {
    const y = 412 + [0, 24, 58, 104, 164][row];
    const h = [24, 34, 46, 60, 76][row];
    return spread(26, (n) => {
      if ((n + row) % 2) return "";
      const near = 1 + row * .32;
      const far = 1 + (row + 1) * .32;
      const at = (index, scale) => 600 + (index - 13) * 62 * scale;
      return `<path d="M${at(n, near)} ${y}L${at(n + 1, near)} ${y}L${at(n + 1, far)} ${y + h}L${at(n, far)} ${y + h}z" class="jn-tile"/>`;
    });
  });

  const carpet = () => `<path d="M448 520h304l54 74H394z" class="jn-rug"/><path d="M462 527h276l43 60H419z" class="jn-rug-trim"/><path d="M470 531h260l37 52H433z" class="jn-rug-in"/>${spread(6, (n) => star(478 + n * 49, 575, 7, "jn-rug-trim"))}${spread(17, (n) => `<rect x="${398 + n * 25}" y="594" width="6" height="11" rx="3" class="jn-rug-trim"/>`)}`;

  const inlay = () => [[300, 556], [900, 556], [100, 520], [1100, 520]].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(1 .34)">${star(0, 0, 46, "jn-inlay")}${star(0, 0, 24, "jn-floor")}</g>`).join("");

  const dove = (x, y, size, side, index) => `<g transform="translate(${x} ${y}) scale(${side * size} ${size})"><g class="jn-dove" role="button" tabindex="0" aria-label="Let the doves fly" style="--fx:${70 + index * 22}px;--fy:${-150 - (index % 3) * 70}px;--delay:${(index % 4) * .12}s;--beat:${3.2 + index * .45}s">
      <ellipse cx="0" cy="17" rx="22" ry="4" class="jn-shadow"/>
      <g class="jn-walk">
        <rect x="-5" y="8" width="3" height="9" rx="1" class="jn-feet"/><rect x="5" y="8" width="3" height="9" rx="1" class="jn-feet"/>
        <rect x="-8" y="15" width="9" height="3" rx="1.5" class="jn-feet"/><rect x="2" y="15" width="9" height="3" rx="1.5" class="jn-feet"/>
        <path d="M-12-4L-37-9q4 6 0 9l4 7L-12 5z" class="jn-bird-dark"/>
        <path d="M-20 0q2-16 22-15q17 1 18 12q-3 15-20 15q-17 0-20-12z" class="jn-bird"/>
        <path d="M-2 9q14 2 18-9q2 12-13 12z" class="jn-belly"/>
        <g transform="translate(11 -7)"><g class="jn-head"><path d="M-9 6q-1-15 8-21l13 8q-6 5-7 17z" class="jn-bird"/><path d="M-6 1q6 5 13-1l-3 9q-6 2-10-1z" class="jn-neck"/><circle cx="5" cy="-12" r="9" class="jn-bird"/><path d="M12-14l10 4-10 3z" class="jn-beak"/><circle cx="8" cy="-13" r="2.2" fill="#35313a"/><circle cx="8.7" cy="-13.7" r=".8" fill="#fff"/></g></g>
        <g transform="translate(6 -5)"><g class="jn-wing"><path d="M0 0q-6-10-20-7q-12 3-20 1q9 17 28 15q12-1 12-9z" class="jn-bird-dark"/><path d="M-9 3l-17-2 3 3 16 2zM-7-2l-20-3 4 3 18 3z" class="jn-bar"/></g></g>
      </g></g></g>`;

  const flock = () => `<g class="jn-flock">${[[0, 0, 1], [-38, 16, .8], [-66, -6, .65]].map(([x, y, size], n) => `<g transform="translate(${x} ${y + 120}) scale(${size})"><ellipse rx="11" ry="5" class="jn-bird"/><circle cx="10" cy="-3" r="4" class="jn-bird"/><g class="jn-beat" style="animation-delay:-${n * .13}s"><path d="M-6 0q2-18 14-22q-2 14-4 22z" class="jn-bird-dark"/></g></g>`).join("")}</g>`;

  const figure = () => Object.entries(poses).map(([key, [alt, width, height, x, y]]) => `<image class="jn-pose" data-pose="${key}" href="img/salsa-journey-${key}.webp" x="${x}" y="${y}" width="${width}" height="${height}"><title>${alt}</title></image>`).join("");

  const narrow = matchMedia("(max-width: 700px)");
  const frame = () => scene.setAttribute("viewBox", narrow.matches ? "300 0 600 620" : "0 0 1200 620");
  narrow.addEventListener("change", frame);
  frame();

  scene.innerHTML = `
    <defs><linearGradient id="jn-sky" x1="0" y1="0" x2="0" y2="1"><stop class="jn-sky-top" offset="0"/><stop class="jn-sky-low" offset="1"/></linearGradient></defs>
    <rect x="-400" y="-200" width="2000" height="620" fill="url(#jn-sky)"/>
    <g class="jn-stars">${spread(46, (n) => `<circle cx="${(n * 197 + n * n * 31) % 1200}" cy="${(n * n * 53 + n * 17) % 250 + 8}" r="${n % 5 ? 1.6 : 2.6}" style="animation-delay:-${(n % 7) * .4}s"/>`)}</g>
    <circle cx="384" cy="86" r="30" class="jn-orb"/>
    <circle cx="398" cy="77" r="27" class="jn-bite"/>
    <g class="jn-clouds">${cloud(20, 90, 1, 0)}${cloud(410, 180, .7, 1)}${cloud(870, 70, 1.15, 2)}${cloud(1190, 170, .8, 3)}</g>
    ${flock()}
    ${palm(62, 1.12, 0)}${palm(352, .9, 1)}${palm(905, .96, 2)}${palm(1150, 1.15, 3)}
    ${minaret(150, .9)}${minaret(1050, .9)}${minaret(520, .72)}${dome()}
    ${[612, 866].map((x) => `<g transform="translate(${x} 278)"><path d="M-30 0q-2-38 30-52q32 14 30 52z" class="jn-trim"/><rect x="-2" y="-66" width="4" height="16" class="jn-gold"/></g>`).join("")}
    <rect x="-400" y="286" width="2000" height="126" class="jn-wall"/>
    <rect x="-400" y="276" width="2000" height="12" class="jn-trim"/>
    ${parapet()}
    ${arches()}
    <rect x="-400" y="410" width="2000" height="230" class="jn-floor"/>
    ${tiles()}
    ${inlay()}
    ${umbrella(shades[0])}${umbrella(shades[1])}
    ${zamzam(342)}${zamzam(858)}
    ${umbrella(shades[2])}${umbrella(shades[3])}
    ${planter(112, 566)}${planter(1088, 566)}
    ${carpet()}
    <ellipse cx="600" cy="580" rx="88" ry="11" class="jn-shadow"/>
    ${figure()}
    ${snack()}${beads()}
    <g class="jn-seeds">${spread(22, (n) => `<circle cx="${700 + (n * 37) % 160}" cy="${560 + (n * 23) % 44}" r="3.2" style="animation-delay:${(n % 6) * .08}s"/>`)}</g>
    ${[[754, 550, 1, -1], [846, 592, 1.15, -1], [366, 540, 1, 1], [322, 594, 1.2, 1], [880, 534, .82, -1], [420, 608, .9, 1]].map(([x, y, size, side], n) => dove(x, y, size, side, n)).join("")}
  `;

  const lamp = () => `<svg viewBox="0 0 80 134">
      <circle class="jn-halo" cx="40" cy="70" r="38"/>
      <circle cx="40" cy="6" r="6" fill="#c9a45c"/><circle cx="40" cy="6" r="2.6" class="jn-hole"/>
      <path d="M40 11a9 9 0 1 0 8 13a7 7 0 1 1-8-13z" fill="#e0c078"/>
      <path d="M19 40q1-16 21-19q20 3 21 19z" fill="#c9a45c"/><path d="M27 38q2-11 11-15q-4 8-4 15z" fill="#f1d99c"/>
      <rect x="13" y="39" width="54" height="7" rx="3" fill="#e0c078"/>
      ${spread(6, (n) => `<path d="M${15 + n * 8.4} 45q4.2 8 8.4 0z" fill="#e0c078"/>`)}
      <path d="M16 49h14v44H21L11 71z" class="jn-glass side"/><path d="M50 49h14l5 22-10 22h-9z" class="jn-glass side"/><path d="M30 49h20v44H30z" class="jn-glass"/>
      <path d="M35 90V64q0-7 5-11q5 4 5 11v26z" class="jn-flame"/>
      <path d="M18 85V66q0-5 4-8q4 3 4 8v19zM54 85V66q0-5 4-8q4 3 4 8v19z" class="jn-flame dim"/>
      <path d="M40 66l2.6 5.4 5.4 2.6-5.4 2.6-2.6 5.4-2.6-5.4-5.4-2.6 5.4-2.6z" fill="#c9a45c"/>
      <path d="M28.5 46h3v49h-3zM48.5 46h3v49h-3z" fill="#c9a45c"/>
      <rect x="17" y="92" width="46" height="7" rx="3" fill="#e0c078"/>
      <path d="M23 99h34q-4 10-17 12q-13-2-17-12z" fill="#c9a45c"/>
      <circle cx="40" cy="114" r="4.5" fill="#e0c078"/>
      <path d="M37 117h6l4 16-4-3-3 4-3-4-4 3z" class="jn-tassel"/>
    </svg>`;

  rail.innerHTML = lanterns.map(([kind, name], index) => `
    <button type="button" class="jn-lantern ${kind}" data-lantern="${index}" style="--drop:${[14, 50, 26, 62, 20, 44][index]}px;--delay:-${index * .6}s">
      <span class="jn-hang" aria-hidden="true">${lamp()}</span>
      <span class="jn-name">${name}</span>
      <span class="jn-tag">${label[kind]}</span>
    </button>`).join("");

  let shaded = false;
  let flying = 0;

  function pose(next) {
    scene.querySelectorAll(".jn-pose").forEach((image) => image.classList.toggle("on", image.dataset.pose === next));
  }

  const canopies = shades.map((spec) => [scene.querySelector(`[data-umbrella="${spec[4]}"]`), spec, 0]);
  let turning = 0;

  const ease = (t) => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

  function settle(goal, instant) {
    cancelAnimationFrame(turning);
    const began = performance.now();
    const from = canopies.map((canopy) => canopy[2]);
    const tick = (now) => {
      let busy = false;
      canopies.forEach((canopy, n) => {
        const [group, spec] = canopy;
        const passed = instant || still.matches ? 1 : Math.min(1, Math.max(0, now - began - spec[4] * 160) / 1900);
        const swell = goal ? Math.sin(passed * Math.PI) * passed * .06 : 0;
        canopy[2] = mix(from[n], goal, ease(passed));
        unfold(group, spec, canopy[2] + swell);
        busy ||= passed < 1;
      });
      if (busy) turning = requestAnimationFrame(tick);
    };
    tick(began);
  }

  function shade(next, instant) {
    shaded = next;
    scene.classList.toggle("shaded", shaded);
    shadeButton.textContent = shaded ? "Close the umbrellas" : "Open the umbrellas";
    shadeButton.setAttribute("aria-pressed", String(shaded));
    settle(shaded ? 1 : 0, instant);
  }

  function toggle() {
    Sound.click();
    shade(!shaded);
    pose("look");
  }

  function fly() {
    if (flying || still.matches) return;
    Sound.pop();
    scene.classList.add("flying");
    flying = setTimeout(() => {
      flying = 0;
      scene.classList.remove("flying");
    }, 4600);
  }

  function feed() {
    scene.classList.remove("fed");
    void scene.getBoundingClientRect();
    scene.classList.add("fed");
    pose("read");
    fly();
  }

  function open(index) {
    const [kind, name, text] = lanterns[index];
    kindLabel.textContent = label[kind];
    dialog.dataset.kind = kind;
    heading.textContent = name;
    story.textContent = text;
    rail.children[index].classList.add("lit");
    pose("pray");
    Sound.ding();
    dialog.showModal();
  }

  const act = (event) => {
    if (event.target.closest(".jn-umbrella")) toggle();
    else if (event.target.closest(".jn-dove")) fly();
  };
  scene.addEventListener("click", act);
  scene.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    act(event);
  });
  shadeButton.addEventListener("click", toggle);
  feedButton.addEventListener("click", feed);
  rail.addEventListener("click", (event) => {
    const button = event.target.closest("[data-lantern]");
    if (button) open(Number(button.dataset.lantern));
  });
  box.querySelector(".jn-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => event.target === dialog && dialog.close());

  return {
    open(key) {
      box.hidden = key !== "journey";
      if (dialog.open) dialog.close();
      clearTimeout(flying);
      flying = 0;
      scene.classList.remove("flying", "fed");
      shade(false, true);
      pose("read");
    }
  };
})();
