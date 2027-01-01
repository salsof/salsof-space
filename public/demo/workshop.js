const Workshop = (() => {
  const room = document.querySelector("#workshop");
  const shelves = room.querySelector(".ws-shelves");
  const dialog = room.querySelector(".ws-dialog");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = matchMedia("(max-width: 640px)");
  const gentle = "cubic-bezier(.3,.9,.3,1)";

  const shade = (hex, amount) => {
    const target = amount < 0 ? 40 : 255;
    const mix = Math.abs(amount);
    return `#${[1, 3, 5].map((at) => {
      const value = parseInt(hex.slice(at, at + 2), 16);
      return Math.round(value + (target - value) * mix).toString(16).padStart(2, "0");
    }).join("")}`;
  };
  const iso = (x, y, z) => [(x - y) * .866, (x + y) * .5 - z];
  const soft = (points, fill) => `<polygon points="${points.map((point) => iso(...point).join(",")).join(" ")}" fill="${fill}" stroke="${fill}" stroke-width="2.4" stroke-linejoin="round"/>`;
  const box = (x, y, z, w, d, h, color) =>
    soft([[x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z]], shade(color, -.08)) +
    soft([[x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z]], shade(color, -.18)) +
    soft([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], shade(color, .16));
  const front = (x, y, z, w, h, color) => soft([[x, y, z + h], [x + w, y, z + h], [x + w, y, z], [x, y, z]], color);
  const side = (x, y, z, d, h, color) => soft([[x, y, z + h], [x, y + d, z + h], [x, y + d, z], [x, y, z]], color);
  const pole = (x, y, z, r, h, color) => {
    const [px, py] = iso(x, y, z);
    const rx = r * 1.22;
    const ry = r * .71;
    return `<path d="M${px - rx} ${py - h}V${py}A${rx} ${ry} 0 0 0 ${px + rx} ${py}V${py - h}Z" fill="${shade(color, -.14)}"/><ellipse cx="${px}" cy="${py - h}" rx="${rx}" ry="${ry}" fill="${shade(color, .12)}"/>`;
  };
  const ball = (x, y, z, r, color) => {
    const [px, py] = iso(x, y, z);
    return `<circle cx="${px}" cy="${py}" r="${r}" fill="${color}"/><circle cx="${px - r * .3}" cy="${py - r * .34}" r="${r * .38}" fill="${shade(color, .34)}"/>`;
  };
  const line = (from, to, color, width) => {
    const [a, b] = iso(...from);
    const [c, d] = iso(...to);
    return `<path d="M${a} ${b}L${c} ${d}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
  };
  const pin = (x, y, z, color) => {
    const [px, py] = iso(x, y, z);
    return `<path d="M${px} ${py + 22}C${px - 3} ${py + 12} ${px - 13} ${py + 9} ${px - 13} ${py - 1}a13 13 0 0 1 26 0c0 10-10 13-13 23z" fill="${color}"/><circle cx="${px}" cy="${py - 1}" r="5" fill="#fffaf0"/>`;
  };

  const hotel = () => [
    box(-32, -26, 0, 64, 52, 4, "#bfd8b8"),
    box(-24, -20, 4, 46, 36, 44, "#ffd0db") +
      [-18, -4, 10].map((x) => front(x, 16, 28, 8, 12, "#fffaeb")).join("") +
      [-18, 10].map((x) => front(x, 16, 9, 8, 12, "#fffaeb")).join("") +
      front(-5, 16, 4, 10, 17, "#9a6a3c") +
      [-13, 3].map((y) => side(22, y, 28, 9, 12, "#fffaeb") + side(22, y, 9, 9, 12, "#fffaeb")).join("") +
      ball(30, 20, 9, 8, "#8fbf88") + ball(-28, 22, 8, 7, "#8fbf88"),
    box(-28, -24, 48, 54, 44, 6, "#fffaeb") + box(-19, -15, 54, 36, 26, 16, "#cdb9e8") +
      [-13, 2].map((x) => front(x, 11, 58, 8, 9, "#fffaeb")).join(""),
    box(-23, -19, 70, 44, 34, 5, "#a78bd4") + line([0, -2, 75], [0, -2, 98], "#7a4f2c", 2.4) + soft([[0, -2, 98], [16, -2, 93], [0, -2, 88]], "#f7a8bd")
  ];
  const cafes = () => [
    box(-38, -34, 0, 76, 68, 4, "#c9e3b8") + box(-38, 6, 4, 76, 12, 1, "#efe3cf") + box(10, -34, 4, 12, 68, 1, "#efe3cf"),
    box(-32, -28, 4, 34, 26, 24, "#ffe6a3") + front(-26, -2, 5, 9, 15, "#9a6a3c") + front(-13, -2, 10, 11, 10, "#fffaf0") + side(2, -22, 10, 14, 10, "#fffaf0"),
    box(-34, -30, 28, 38, 30, 6, "#e98a7a") + box(-32, -2, 21, 34, 7, 4, "#f7a8bd") +
      pole(30, -20, 4, 2.4, 12, "#9a6a3c") + ball(30, -20, 24, 11, "#8fbf88") + pole(-22, 28, 4, 2.4, 9, "#9a6a3c") + ball(-22, 28, 19, 9, "#8fbf88"),
    pin(18, 18, 46, "#e8688a")
  ];
  const board = () => [
    box(-38, -30, 0, 76, 60, 6, "#e9c79a"),
    box(-15, -20, 6, 10, 9, 14, "#7b8ba3") + box(-36, -20, 18, 54, 6, 40, "#3d5a80") + front(-32, -14, 22, 46, 32, "#eaf3ff") +
      [[-28, 10, "#bfd8b8"], [-17, 17, "#ffd27a"], [-6, 24, "#f7a8bd"]].map(([x, h, color]) => front(x, -14, 26, 7, h, color)).join(""),
    box(-26, 7, 6, 13, 13, 12, "#bfd8b8") + box(-8, 7, 6, 13, 13, 22, "#ffe6a3") + box(10, 7, 6, 13, 13, 34, "#f7a8bd"),
    [0, 5, 10, 15].map((z) => pole(29, -12, 6 + z, 8, 4, "#f2c14e")).join("") + ball(-10, -4, 74, 7, "#ffd27a")
  ];
  const plant = () => [
    box(-36, -32, 0, 72, 64, 4, "#e4d3b8"),
    box(-28, -20, 4, 36, 36, 18, "#e39a7b") + box(-25, -17, 22, 30, 30, 2, "#7a533b"),
    line([-10, -2, 24], [-10, -2, 46], "#6f9d62", 3) + ball(-20, 6, 34, 10, "#8fbf88") + ball(-1, -9, 38, 10, "#a9d39b") + ball(-10, -2, 49, 12, "#8fbf88"),
    box(18, 4, 4, 15, 15, 22, "#f5f2ea") + front(22, 19, 14, 7, 6, "#3d5a80") + line([25, 11, 26], [25, 11, 42], "#7b8ba3", 2.4) + ball(25, 11, 44, 4, "#f28f8f") +
      (([px, py]) => `<path d="M${px} ${py - 13}C${px + 8} ${py - 2} ${px + 8} ${py + 7} ${px} ${py + 7}S${px - 8} ${py - 2} ${px} ${py - 13}z" fill="#8cc7ee"/>`)(iso(-10, -2, 76))
  ];
  const buddy = () => [
    box(-36, -32, 0, 72, 64, 4, "#d9cdf0"),
    box(-28, -16, 4, 34, 9, 70, "#3d5a80") + front(-25, -7, 10, 28, 58, "#eef6ff"),
    front(-22, -7, 52, 18, 9, "#f7a8bd") + front(-17, -7, 38, 17, 9, "#bfd8b8") + front(-22, -7, 24, 15, 9, "#ffe6a3"),
    box(10, 8, 4, 25, 19, 7, "#f7a8bd") + box(12, 9, 11, 22, 17, 6, "#bfd8b8") + box(11, 8, 17, 23, 18, 6, "#ffe6a3") + line([-22, 24, 7], [2, 27, 7], "#f2c14e", 4)
  ];
  const parcel = () => [
    box(-40, -32, 0, 80, 64, 4, "#c4d0e0") + box(-40, -4, 4, 80, 24, 1, "#9aa9bf"),
    box(-32, 0, 9, 52, 17, 3, "#4b5870") + box(-32, -1, 12, 33, 19, 25, "#fffaeb") + box(3, -1, 12, 17, 19, 18, "#f28f8f") + side(20, 2, 20, 13, 8, "#eaf3ff") +
      [-23, 11].map((x) => ball(x, 19, 10, 6.5, "#39435a")).join("") + front(-26, 18, 20, 20, 8, "#f7a8bd"),
    box(-28, -30, 4, 17, 16, 14, "#d9b07a") + box(-8, -29, 4, 14, 14, 10, "#c99c66") + box(-25, -28, 18, 11, 11, 10, "#e5c08e"),
    line([30, -18, 4], [30, -18, 36], "#7b8ba3", 2.6) + soft([[30, -18, 36], [44, -18, 32], [30, -18, 27]], "#ffd27a")
  ];

  const projects = [
    { name: "Salsof Space", model: hotel, purpose: "Personal project", sample: false, stack: ["HTML", "CSS", "JavaScript"],
      problem: "A portfolio that reads like a CV pasted on a website does not show who I am.",
      solution: "A little hotel where every window opens into one side of me, with Cora the corgi as the guide.",
      role: "Concept, art direction and every decision. Built solo, coding with AI help." },
    { name: "Cafe Finder", model: cafes, purpose: "Personal project", sample: true, stack: ["Maps", "Web app"],
      problem: "Picking a place to work or catch up takes longer than the visit itself.",
      solution: "A sample map that suggests a cafe from your mood, budget and distance.",
      role: "Sample role: product and front end, in a team of three." },
    { name: "Insight Board", model: board, purpose: "Coursework", sample: true, stack: ["Python", "Dashboard"],
      problem: "Weekly numbers live in many sheets, so nobody sees the trend in time.",
      solution: "A sample dashboard that gathers them and points at what changed.",
      role: "Sample role: data cleaning and charts, in a team of four." },
    { name: "Green Corner", model: plant, purpose: "Coursework", sample: true, stack: ["Sensor", "IoT"],
      problem: "Plants on a shared desk get watered twice or not at all.",
      solution: "A sample soil sensor that sends one gentle reminder when the soil is dry.",
      role: "Sample role: system design, in a team of five." },
    { name: "Study Buddy", model: buddy, purpose: "Coursework", sample: true, stack: ["Figma", "Mobile"],
      problem: "Long modules are hard to revisit the night before a quiz.",
      solution: "A sample app that turns each chapter into small cards and quick checks.",
      role: "Sample role: user research and interface, in a team of four." },
    { name: "Parcel Puzzle", model: parcel, purpose: "Personal project", sample: true, stack: ["Optimization", "Python"],
      problem: "Packing many parcels by hand wastes space and trips.",
      solution: "A sample solver that arranges the load and shows the order to place it.",
      role: "Sample role: algorithm and testing, in a team of three." }
  ];

  const dome = '<g class="ws-dome"><path d="M-80 6V-60C-80-148 80-148 80-60V6C80 56-80 56-80 6Z" fill="rgb(255 255 255 / .34)"/><path d="M-66-20V-64C-66-94-48-112-30-119" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cy="-131" r="7" fill="#d9b58c"/></g>';
  const base = '<ellipse cy="22" rx="84" ry="44" fill="rgb(47 74 109 / .14)"/><path d="M-80 2V14A80 44 0 0 0 80 14V2Z" fill="#b98a5e"/><ellipse cy="2" rx="80" ry="44" fill="#e2bd90"/>';
  const draw = (project) => `<svg viewBox="-90 -142 180 208" aria-hidden="true">${base}${project.model().map((part, index) => `<g class="ws-part" style="--lift:${index}">${part}</g>`).join("")}${dome}</svg>`;

  let run = 0;
  let held = null;

  function build() {
    const size = narrow.matches ? 2 : 3;
    shelves.replaceChildren(...Array.from({ length: Math.ceil(projects.length / size) }, (_, row) => {
      const shelf = document.createElement("div");
      shelf.className = "ws-shelf";
      shelf.innerHTML = projects.slice(row * size, row * size + size).map((project, at) => `
        <button type="button" class="ws-item" data-index="${row * size + at}" aria-label="Open ${project.name}">
          <span class="ws-thumb">${draw(project)}</span>
          <span class="ws-label">${project.name}</span>
        </button>`).join("");
      return shelf;
    }));
  }

  const sheet = (project) => `
    <button type="button" class="ws-close">Put it back</button>
    <div class="ws-stage">
      <div class="ws-view">
        <button type="button" class="ws-model" aria-label="Take the model apart" aria-pressed="false">${draw(project)}</button>
        <p class="ws-hint">tap the model to take it apart</p>
      </div>
      <article class="ws-sheet">
        <h3 id="ws-name">${project.name}</h3>
        <p class="ws-stamps"><span class="purpose">${project.purpose}</span>${project.stack.map((tool) => `<span>${tool}</span>`).join("")}${project.sample ? '<span class="sample">Sample</span>' : ""}</p>
        <h4>The problem</h4>
        <p>${project.problem}</p>
        <h4>What I built</h4>
        <p>${project.solution}</p>
        <h4>My role and team</h4>
        <p>${project.role}</p>
        <p class="ws-links"><button type="button" disabled>Demo soon</button><button type="button" disabled>GitHub soon</button></p>
      </article>
    </div>
    <button type="button" class="ws-next">Next model</button>`;

  const part = (selector) => dialog.querySelector(selector);
  const move = (node, frames, duration, delay = 0, easing = gentle) =>
    node.animate(frames, { duration: still.matches ? 1 : duration, delay: still.matches ? 0 : delay, easing, fill: "backwards" }).finished;
  const towards = (from, to) => `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`;
  const thumb = () => held.querySelector(".ws-thumb");

  function rest() {
    if (held) thumb().style.visibility = "";
    held = null;
  }

  function reset() {
    run += 1;
    dialog.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
    dialog.classList.remove("leaving");
  }

  function shut() {
    reset();
    if (dialog.open) dialog.close();
    rest();
  }

  function unveil(wait) {
    const lid = part(".ws-model .ws-dome");
    lid.classList.add("off");
    move(lid, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-70px)" }], 520, wait).catch(() => {});
    dialog.querySelectorAll(".ws-model .ws-part").forEach((piece, index) => move(piece, [
      { transform: "none" },
      { transform: `translateY(${index * -20}px)`, offset: .45 },
      { transform: "none" }
    ], 760, wait + 260 + index * 70).catch(() => {}));
    move(part(".ws-sheet"), [
      { clipPath: "inset(0 0 100% 0 round 18px)", opacity: .4 },
      { clipPath: "inset(0 0 0% 0 round 18px)", opacity: 1 }
    ], 620, wait).catch(() => {});
  }

  function show(item) {
    held = item;
    dialog.innerHTML = sheet(projects[item.dataset.index]);
    thumb().style.visibility = "hidden";
    const model = part(".ws-model");
    model.addEventListener("click", () => {
      Sound.click();
      const apart = model.classList.toggle("apart");
      model.setAttribute("aria-pressed", apart);
      model.setAttribute("aria-label", apart ? "Put the pieces back" : "Take the model apart");
      part(".ws-hint").textContent = apart ? "tap again to snap it back" : "tap the model to take it apart";
    });
    part(".ws-close").addEventListener("click", () => {
      Sound.click();
      dismiss();
    });
    part(".ws-next").addEventListener("click", () => {
      Sound.click();
      const items = [...shelves.querySelectorAll(".ws-item")];
      const next = items[(items.indexOf(held) + 1) % items.length];
      reset();
      rest();
      show(next);
      dialog.scrollTop = 0;
      part(".ws-next").focus({ preventScroll: true });
      unveil(80);
    });
  }

  function open(item) {
    reset();
    const from = item.querySelector("svg").getBoundingClientRect();
    show(item);
    dialog.showModal();
    dialog.scrollTop = 0;
    part(".ws-close").focus({ preventScroll: true });
    const art = part(".ws-model svg");
    const to = art.getBoundingClientRect();
    Sound.pop();
    move(art, [{ transformOrigin: "0 0", transform: towards(from, to) }, { transformOrigin: "0 0", transform: "none" }], 640).catch(() => {});
    unveil(560);
  }

  async function dismiss() {
    if (!dialog.open || dialog.classList.contains("leaving")) return;
    reset();
    const mine = run;
    const item = held;
    dialog.classList.add("leaving");
    part(".ws-model").classList.remove("apart");
    const art = part(".ws-model svg");
    const lid = part(".ws-model .ws-dome");
    const to = item.querySelector("svg").getBoundingClientRect();
    const from = art.getBoundingClientRect();
    lid.classList.remove("off");
    Sound.zoomOut();
    [".ws-sheet", ".ws-close", ".ws-next", ".ws-hint"].forEach((selector) => part(selector).animate([{ opacity: 1 }, { opacity: 0 }], { duration: still.matches ? 1 : 240, fill: "forwards" }));
    try {
      await art.animate(
        [{ transformOrigin: "0 0", transform: "none" }, { transformOrigin: "0 0", transform: towards(to, from) }],
        { duration: still.matches ? 1 : 560, easing: gentle, fill: "forwards" }
      ).finished;
    } catch {
      return;
    }
    if (mine !== run) return;
    shut();
    item.focus({ preventScroll: true });
  }

  shelves.addEventListener("click", (event) => {
    const item = event.target.closest(".ws-item");
    if (item && !dialog.open) open(item);
  });
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    dismiss();
  });
  dialog.addEventListener("close", () => !dialog.open && rest());
  dialog.addEventListener("click", (event) => {
    if (event.target.matches(".ws-dialog, .ws-stage, .ws-view")) dismiss();
  });
  narrow.addEventListener("change", () => {
    shut();
    build();
  });
  build();

  return {
    open(key) {
      room.hidden = key !== "workshop";
      shut();
    }
  };
})();
