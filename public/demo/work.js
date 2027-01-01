const Work = (() => {
  const box = document.querySelector("#work");
  const scene = box.querySelector(".wk-scene");
  const list = box.querySelector(".wk-rows");
  const clock = box.querySelector(".wk-clock");
  const passBox = box.querySelector(".wk-pass");
  const stub = box.querySelector(".wk-stub");
  const tear = box.querySelector(".wk-tear");
  const story = box.querySelector(".wk-story");
  const slots = box.querySelector(".wk-slots");
  const count = box.querySelector(".wk-count");
  const soon = box.querySelector(".wk-soon");
  const bag = box.querySelector(".wk-bag");
  const bagButton = box.querySelector(".wk-unpack");
  const bagItems = box.querySelector(".wk-items");
  const note = box.querySelector(".wk-note");
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  const flights = [
    {
      code: "SS101", place: "LAB ASSISTANT", year: "2026", status: "ON BOARD", gate: "A1", seat: "01S", stamp: "LAB", color: "#2d4374",
      from: "Student seat", to: "Lab assistant desk",
      role: ["Guide practicum sessions", "Proctor exams and run tutorials", "Grade practicum work and big assignments"],
      result: [["120", "students guided (sample)"], ["14", "sessions run (sample)"]],
      lesson: "Sample: explaining something twice in two different ways taught me more than studying it once.",
      photos: ["First tutorial", "Lab team"], links: ["Module", "Certificate"]
    },
    {
      code: "SS205", place: "INTERNSHIP", year: "2026", status: "LANDED", gate: "B2", seat: "12A", stamp: "INTERN", color: "#a8503c",
      from: "Classroom", to: "Real office",
      role: ["Mapped how a process really runs", "Turned findings into a small dashboard", "Presented it to the team"],
      result: [["1", "dashboard shipped (sample)"], ["30%", "less manual work (sample)"]],
      lesson: "Sample: ask the boring questions early. They save the most time later.",
      photos: ["Day one", "Final presentation"], links: ["Report", "Company"]
    },
    {
      code: "SS309", place: "PLATFORM ADMIN", year: "2026", status: "ON BOARD", gate: "C3", seat: "07F", stamp: "ADMIN", color: "#4f7a62",
      from: "Spreadsheets everywhere", to: "One tidy platform",
      role: ["Look after a digital platform", "Fix small things before they grow", "Help members find what they need"],
      result: [["5", "pages rebuilt (sample)"], ["200", "members served (sample)"]],
      lesson: "Sample: good systems are quiet. Nobody notices until they break.",
      photos: ["Release night", "Sketches"], links: ["Website", "Notes"]
    },
    {
      code: "SS412", place: "TUTOR", year: "2026", status: "LANDED", gate: "D4", seat: "03C", stamp: "TUTOR", color: "#7a4a86",
      from: "Learner", to: "Tutor",
      role: ["Prepared exam review tutorials", "Wrote practice questions", "Stayed for one more question"],
      result: [["3", "tutorials held (sample)"], ["45", "juniors joined (sample)"]],
      lesson: "Sample: a calm example beats a long slide.",
      photos: ["Whiteboard", "Thank you notes"], links: ["Slides", "Exercises"]
    }
  ];

  const tools = [
    ["Excel", "Where most of my first drafts live"],
    ["Figma", "Sketching screens before building"],
    ["Python", "For the data that will not behave"],
    ["SQL", "Asking the database nicely"],
    ["BPMN", "Drawing how work really flows"],
    ["Listening", "The one I use every single day"],
    ["Notes", "Nothing survives without them"],
    ["Coffee", "Strictly for morning shifts"]
  ];

  const store = "salsof-stamps";
  let stamped = [];
  try {
    stamped = JSON.parse(localStorage.getItem(store) || "[]").filter((code) => flights.some((flight) => flight.code === code));
  } catch {}
  let chosen = null;
  let timers = [];

  const later = (run, time) => timers.push(setTimeout(run, still.matches ? 0 : time));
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

  scene.innerHTML = `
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
      <image class="wk-dog up" href="img/cora-work.webp" x="340" y="322" width="140" height="166"/>
      <image class="wk-dog down" href="img/cora-work-press.webp" x="340" y="322" width="140" height="166"/>
      <rect x="342" y="482" width="136" height="100" rx="10" class="wk-navy"/>
      <rect x="354" y="498" width="112" height="70" rx="8" class="wk-navy-soft"/>
      <rect x="330" y="470" width="160" height="18" rx="7" class="wk-marble"/>
      <rect x="342" y="488" width="136" height="6" class="wk-gold"/>
      <rect x="362" y="516" width="96" height="30" rx="15" class="wk-gold"/>
      <text x="410" y="536" text-anchor="middle" class="wk-desk">Passports</text>
    </g>
    <g class="wk-pilot" role="button" tabindex="0" aria-label="Say hi to the pilot">
      <ellipse cx="602" cy="592" rx="62" ry="10" class="wk-shadow"/>
      <image class="wk-captain" href="img/salsa-work.webp" x="536" y="326" width="132" height="268"/>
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

  const narrow = matchMedia("(max-width: 700px)");
  const frame = () => scene.setAttribute("viewBox", narrow.matches ? "300 0 600 620" : "0 0 1200 620");
  narrow.addEventListener("change", frame);
  frame();

  const cells = (text) => [...text].map((letter) => letter === " " ? `<i class="gap">&nbsp;</i>` : `<i data-letter="${letter}">${letter}</i>`).join("");
  const cell = (name, text) => `<span class="wk-${name} c3-skip" aria-hidden="true">${cells(text)}</span>`;

  list.innerHTML = [...flights, { code: "SS999", place: "DREAM JOB", year: "SOON", status: "WAITING" }].map((flight, n) => `
    <button type="button" class="wk-row" data-flight="${n}" aria-label="Flight ${flight.code}, ${flight.place.toLowerCase()}, ${flight.year.toLowerCase()}, ${flight.status.toLowerCase()}">
      ${cell("code", flight.code)}${cell("place", flight.place)}${cell("year", flight.year)}${cell("status", flight.status)}
    </button>`).join("");

  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  function flip(row) {
    if (still.matches) return;
    row.querySelectorAll("[data-letter]").forEach((tile, n) => {
      const goal = tile.dataset.letter;
      let turns = 4 + (n % 9);
      const spin = () => {
        if (turns-- <= 0) {
          tile.textContent = goal;
          return;
        }
        tile.textContent = letters[(n * 7 + turns * 11) % letters.length];
        tile.animate([{ transform: "rotateX(-80deg)" }, { transform: "rotateX(0)" }], 60);
        later(spin, 62);
      };
      spin();
    });
  }

  function tick() {
    clock.textContent = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  }

  function passport() {
    slots.innerHTML = flights.map((flight, n) => {
      const done = stamped.includes(flight.code);
      return `<li class="${done ? "done" : ""}" style="--ink:${flight.color};--turn:${[-9, 7, -4, 10][n]}deg">${done ? `<span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12q0 1.6-2 1.6h-5L10 22H7.6l2.6-8.4H6l-2 2.6H2l1.2-4.2L2 7.8h2l2 2.6h4.2L7.6 2H10l5 8.4h5q2 0 2 1.6z"/></svg><b>${flight.stamp}</b><small>${flight.code}</small></span>` : `<em>${flight.code}</em>`}</li>`;
    }).join("");
    count.textContent = stamped.length === flights.length ? "All stamped. Frequent flyer!" : `${stamped.length} of ${flights.length} stamped`;
  }

  function press() {
    scene.classList.add("pressing");
    Sound.pop();
    later(() => scene.classList.remove("pressing"), 900);
  }

  function stamp(flight) {
    if (stamped.includes(flight.code)) return;
    stamped.push(flight.code);
    try {
      localStorage.setItem(store, JSON.stringify(stamped));
    } catch {}
    press();
    passport();
    slots.children[flights.indexOf(flight)].classList.add("fresh");
  }

  const picture = (caption, n) => `<figure style="--turn:${n ? 4 : -4}deg"><svg viewBox="0 0 120 90" aria-hidden="true"><rect width="120" height="90" fill="${n ? "#f3dcc4" : "#cfe0f4"}"/><circle cx="${n ? 30 : 90}" cy="24" r="12" fill="#f4cf6a"/><path d="M0 90V66q30-28 62 0q26-18 58 0v24z" fill="${n ? "#8fa67a" : "#2d4374"}"/></svg><figcaption>${caption}</figcaption></figure>`;

  function reveal(flight) {
    story.innerHTML = `
      <section><h4>What I did</h4><ul>${flight.role.map((line) => `<li>${line}</li>`).join("")}</ul></section>
      <section><h4>What changed</h4><div class="wk-numbers">${flight.result.map(([big, small]) => `<p><b>${big}</b><span>${small}</span></p>`).join("")}</div></section>
      <section><h4>What stayed with me</h4><p class="wk-lesson">${flight.lesson}</p></section>
      <section><h4>Photos and links</h4><div class="wk-photos">${flight.photos.map(picture).join("")}</div><div class="wk-links">${flight.links.map((link) => `<button type="button" data-link="${link}">${link}</button>`).join("")}</div><p class="wk-linknote" role="status"></p></section>`;
    story.hidden = false;
    stamp(flight);
    Sound.ding();
  }

  function rip() {
    if (!chosen || passBox.classList.contains("torn")) return;
    const flight = chosen;
    passBox.classList.add("torn");
    tear.disabled = true;
    tear.textContent = "Enjoy your flight";
    Sound.click();
    later(() => reveal(flight), 560);
  }

  function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
    scene.classList.remove("pressing");
  }

  function choose(n) {
    clearTimers();
    list.querySelectorAll("[data-letter]").forEach((tile) => (tile.textContent = tile.dataset.letter));
    list.querySelectorAll(".wk-row").forEach((row) => row.classList.toggle("on", Number(row.dataset.flight) === n));
    flip(list.children[n]);
    Sound.click();
    story.hidden = true;
    const flight = flights[n];
    chosen = flight || null;
    soon.hidden = Boolean(flight);
    passBox.hidden = !flight;
    if (!flight) return later(() => soon.scrollIntoView({ block: "nearest", behavior: "smooth" }), 80);
    passBox.classList.remove("torn");
    passBox.style.setProperty("--ink", flight.color);
    tear.disabled = false;
    tear.textContent = "Tear here";
    stub.style.transform = "";
    box.querySelector(".wk-from").textContent = flight.from;
    box.querySelector(".wk-to").textContent = flight.to;
    box.querySelectorAll("[data-pass]").forEach((field) => (field.textContent = flight[field.dataset.pass]));
    passBox.classList.remove("in");
    void passBox.offsetWidth;
    passBox.classList.add("in");
    later(() => passBox.scrollIntoView({ block: "nearest", behavior: "smooth" }), 120);
  }

  list.addEventListener("click", (event) => {
    const row = event.target.closest("[data-flight]");
    if (row) choose(Number(row.dataset.flight));
  });
  tear.addEventListener("click", rip);

  let dragFrom = null;
  stub.addEventListener("pointerdown", (event) => {
    if (passBox.classList.contains("torn") || event.target.closest("button")) return;
    dragFrom = [event.clientX, event.clientY];
    stub.setPointerCapture(event.pointerId);
  });
  stub.addEventListener("pointermove", (event) => {
    if (!dragFrom) return;
    const pull = Math.hypot(event.clientX - dragFrom[0], event.clientY - dragFrom[1]);
    stub.style.transform = `rotate(${Math.min(8, pull / 9)}deg) translateY(${Math.min(20, pull / 4)}px)`;
    if (pull > 70) {
      dragFrom = null;
      stub.style.transform = "";
      rip();
    }
  });
  const release = () => {
    if (!dragFrom) return;
    dragFrom = null;
    stub.style.transform = "";
  };
  stub.addEventListener("pointerup", release);
  stub.addEventListener("pointercancel", release);

  story.addEventListener("click", (event) => {
    const link = event.target.closest("[data-link]");
    if (!link) return;
    Sound.click();
    story.querySelector(".wk-linknote").textContent = `The ${link.dataset.link.toLowerCase()} link is coming soon.`;
  });

  bagItems.innerHTML = tools.map(([name, text], n) => `<li style="--delay:${n * 70}ms;--turn:${[-3, 2, 3, -2][n % 4]}deg"><b>${name}</b><span>${text}</span></li>`).join("");

  function unpack(open) {
    bag.classList.toggle("open", open);
    bagButton.textContent = open ? "Pack it up" : "Unpack the carry-on";
    bagButton.setAttribute("aria-expanded", String(open));
  }

  bagButton.addEventListener("click", () => {
    Sound.pop();
    unpack(!bag.classList.contains("open"));
  });

  let chatter = 0;

  function salute() {
    const bubble = scene.querySelector(".wk-say");
    const words = ["Welcome aboard!", "Ready for takeoff", "Pick a flight below"];
    bubble.querySelector("text").textContent = words[chatter++ % words.length];
    bubble.setAttribute("opacity", "1");
    scene.classList.remove("saluting");
    void scene.getBoundingClientRect();
    scene.classList.add("saluting");
    Sound.ding();
    later(() => bubble.setAttribute("opacity", "0"), 2200);
  }

  const act = (event) => {
    if (event.target.closest(".wk-officer")) press();
    else if (event.target.closest(".wk-pilot")) salute();
    else if (event.target.closest(".wk-suitcase")) {
      Sound.pop();
      unpack(true);
      box.querySelector(".wk-carry").scrollIntoView({ block: "center", behavior: "smooth" });
    }
  };
  scene.addEventListener("click", act);
  scene.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    act(event);
  });

  box.querySelector(".wk-team").addEventListener("click", () => go("team"));
  box.querySelector(".wk-reset").addEventListener("click", () => {
    Sound.click();
    stamped = [];
    try {
      localStorage.removeItem(store);
    } catch {}
    passport();
  });

  setInterval(() => !box.hidden && tick(), 10000);

  return {
    open(key) {
      box.hidden = key !== "work";
      clearTimers();
      chosen = null;
      passBox.hidden = true;
      story.hidden = true;
      soon.hidden = true;
      unpack(false);
      scene.querySelector(".wk-say").setAttribute("opacity", "0");
      list.querySelectorAll("[data-letter]").forEach((tile) => (tile.textContent = tile.dataset.letter));
      list.querySelectorAll(".wk-row").forEach((row) => row.classList.remove("on"));
      note.hidden = false;
      passport();
      tick();
      if (key === "work") list.querySelectorAll(".wk-row").forEach((row, n) => later(() => flip(row), 250 + n * 160));
    }
  };
})();
