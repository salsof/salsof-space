const Team = (() => {
  const room = document.querySelector("#team");
  const wall = room.querySelector(".tm-wall");
  const dialog = room.querySelector(".tm-dialog");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = matchMedia("(max-width: 640px)");
  const gentle = "cubic-bezier(.5,0,.2,1)";
  let held = null;
  let run = 0;

  const icons = {
    code: "M8.500 5.500l2.100 2.100L6.200 12l4.400 4.400-2.100 2.100L2 12z|M15.500 5.500L22 12l-6.500 6.500-2.100-2.100 4.400-4.400-4.400-4.400z|M13.300 4l2 .500L10.700 20l-2-.500z",
    globe: "M12 2a10 10 0 100 20a10 10 0 100-20zM6 5.500c2-1 5-1 5 1s2 1 2 3-2 1.500-2 3.500-1.500 2.500-3 1.500 0-2.500-2-3-2-4 0-6zM15 13c2-.500 4 0 4 1.500s-2 3.500-3.500 4-1-1.500-1.500-2.500-.500-2.500 1-3z",
    rocket: "M12 2c4 3.500 5.500 9 3.500 15h-7C6.500 11 8 5.500 12 2zM12 7a2.200 2.200 0 100 4.400a2.200 2.200 0 100-4.400z|M7.600 12.500L4 16.500V21l4.500-3z|M16.400 12.500L20 16.500V21l-4.500-3z|M10 18.500h4L12 23z",
    chip: "M7 5h10a2 2 0 012 2v10a2 2 0 01-2 2H7a2 2 0 01-2-2V7a2 2 0 012-2zM9 9v6h6V9z|M10.500 10.500h3v3h-3z|M8 2h2v3H8z|M14 2h2v3h-2z|M8 19h2v3H8z|M14 19h2v3h-2z|M2 8h3v2H2z|M2 14h3v2H2z|M19 8h3v2h-3z|M19 14h3v2h-3z",
    screen: "M4 3h16a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2z|M10 17h4l1 3h2v2H7v-2h2z",
    sprout: "M11 11h2v11h-2z|M12 14C5 14 3 9 3 6c6 0 9 3 9 8z|M12 11c0-5 3-8 9-8 0 3-2 8-9 8z",
    case: "M9 3h6a1 1 0 011 1v3h-2V5h-4v2H8V4a1 1 0 011-1z|M5 7h14a2 2 0 012 2v3H3V9a2 2 0 012-2z|M3 13.500h18V18a2 2 0 01-2 2H5a2 2 0 01-2-2z",
    horn: "M3 9h4l11-6v17L7 14H3z|M6.500 15h4l2 6h-4z|M19.500 8.500c3 1 3 5 0 6z",
    flag: "M4 2h2.500v20H4z|M6.500 3H20l-3.500 4.500L20 12H6.500z",
    bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
    cup: "M7 3h10v6a5 5 0 01-10 0z|M3 4h5v2H5c0 2 1 3 3 3.500V12C4.500 11.500 3 9 3 4z|M21 4h-5v2h3c0 2-1 3-3 3.500V12c3.500-.500 5-3 5-8z|M11 13h2v5h-2z|M8 18h8a1 1 0 011 1v2H7v-2a1 1 0 011-1z"
  };

  const solid = (shapes) => shapes.split("|").map((shape) => `<path fill-rule="evenodd" d="${shape}"/>`).join("");
  const icon = (key) => `<svg class="tm-icon" viewBox="0 0 24 24" aria-hidden="true">${solid(icons[key])}</svg>`;

  const team = (name, mark, tone, strap, extra = []) => ({
    name,
    mark,
    tone,
    strap,
    roles: [["Sample role", "2025 to 2026"], ...extra]
  });

  const teams = [
    team("AIESEC in Bandung", "globe", "mint", "oat"),
    team("GDGoC ITB", "code", "berry", "toffee"),
    team("TEC ITB", "rocket", "toffee", "berry", [["TEC Internship", "sample period"], ["TEC Festival", "sample period"]]),
    team("HMIF ITB", "chip", "berry", "oat"),
    team("LabSI", "screen", "mint", "toffee"),
    team("Inkubator IT", "sprout", "toffee", "oat"),
    team("StudentxCEOs Bandung", "case", "berry", "berry"),
    team("BPA STEI-K ITB", "horn", "mint", "berry"),
    team("OSKM", "flag", "berry", "toffee"),
    team("IEEE Sandbox", "bolt", "toffee", "oat"),
    team("TPB Cup", "cup", "mint", "berry")
  ];

  const moments = [
    ["img/mem-org-1.webp", "first meeting"],
    ["img/mem-org-2.webp", "team day"],
    ["img/mem-org-3.webp", "after the event"]
  ];

  const mini = (entry) => `
    <span class="tm-badge ${entry.tone}">
      <span class="tm-inside">
        <span class="tm-slot"></span>
        <span class="tm-mark">${icon(entry.mark)}</span>
        <span class="tm-org">${entry.name}</span>
      </span>
    </span>`;

  const lanyard = (index, main) => {
    const entry = teams[index];
    return `
      <button type="button" class="tm-item ${entry.strap}-strap${main ? " main" : ""}" data-index="${index}" aria-label="Open the ${entry.name} card">
        <span class="tm-hang">
          <svg class="tm-strap" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M45 4C35 8 36 34 48 60"/><path d="M55 4C65 8 64 34 52 60"/>
          </svg>
          <span class="tm-clip"></span>
          ${mini(entry)}
        </span>
        <span class="tm-peg"></span>
      </button>`;
  };

  function build() {
    let next = 0;
    const rows = narrow.matches ? [3, 3, 3, 2] : [3, 4, 4];
    wall.innerHTML = rows.map((size, row) => {
      const items = Array.from({ length: size }, () => next++);
      return `<div class="tm-rail">${items.map((index) => lanyard(index, row === 0 && index === 1)).join("")}</div>`;
    }).join("");
  }

  const card = (entry) => `
    <button type="button" class="tm-close">Hang it back</button>
    <div class="tm-stage">
      <div class="tm-hold">
        <svg class="tm-ribbon ${entry.strap}-strap" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M18 0C22 26 40 42 48 60"/><path d="M82 0C78 26 60 42 52 60"/>
        </svg>
        <span class="tm-clip"></span>
        <div class="tm-card">
          <div class="tm-inner">
            <div class="tm-face tm-front ${entry.tone}">
              <span class="tm-slot"></span>
              <div class="tm-head">${icon(entry.mark)}<h3 id="tm-name">${entry.name}</h3></div>
              <span class="tm-photo"><img src="img/salsa-badge.webp" alt="Salsof"></span>
              <p class="tm-me">Salsof</p>
              <ul class="tm-roles">${entry.roles.map(([role, period]) => `<li><strong>${role}</strong><span>${period}</span></li>`).join("")}</ul>
            </div>
            <div class="tm-face tm-back ${entry.tone}" inert>
              <h4>What I did</h4>
              <ul>
                <li>A sample of something I worked on here.</li>
                <li>Another sample task, in my own words later.</li>
                <li>One more line for a small win.</li>
              </ul>
              <h4>A story I keep</h4>
              <p>A sample story about the people I met in ${entry.name} and one lesson I took home.</p>
            </div>
          </div>
        </div>
      </div>
      <div class="tm-polas">
        ${moments.map(([source, caption], index) => `
          <button type="button" class="tm-pola p${index + 1}" aria-label="Photo: ${caption}">
            <img src="${source}" alt=""><span>${caption}</span>
          </button>`).join("")}
      </div>
    </div>
    <button type="button" class="tm-turn">Turn it over</button>`;

  const part = (selector) => dialog.querySelector(selector);
  const boxOf = (node) => node.getBoundingClientRect();

  const move = (node, frames, duration, easing = gentle, delay = 0) =>
    node.animate(frames, { duration: still.matches ? 1 : duration, delay: still.matches ? 0 : delay, easing, fill: "both" }).finished;

  const shift = (from, to) => `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`;

  function ghostOf(badge, box) {
    const ghost = badge.cloneNode(true);
    ghost.removeAttribute("style");
    ghost.classList.add("tm-ghost");
    Object.assign(ghost.style, { left: `${box.left}px`, top: `${box.top}px`, width: `${box.width}px`, height: `${box.height}px` });
    dialog.append(ghost);
    return ghost;
  }

  const spread = (pola) => {
    const from = boxOf(part(".tm-card"));
    const to = boxOf(pola);
    return `translate(${from.left + from.width / 2 - to.left - to.width / 2}px, ${from.top + from.height / 2 - to.top - to.height / 2}px) scale(.5)`;
  };

  function rest() {
    if (held) held.querySelector(".tm-badge").style.visibility = "";
    held = null;
  }

  function reset() {
    run += 1;
    dialog.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
    dialog.querySelectorAll(".tm-ghost").forEach((ghost) => ghost.remove());
    dialog.classList.remove("leaving");
  }

  function shut() {
    reset();
    if (dialog.open) dialog.close();
    rest();
  }

  function zoom(pola) {
    const before = boxOf(pola);
    pola.getAnimations().forEach((animation) => animation.cancel());
    const big = !pola.classList.contains("big");
    dialog.querySelectorAll(".tm-pola.big").forEach((other) => other.classList.remove("big"));
    pola.classList.toggle("big", big);
    dialog.classList.toggle("zoomed", big);
    const after = boxOf(pola);
    const x = before.left + before.width / 2 - after.left - after.width / 2;
    const y = before.top + before.height / 2 - after.top - after.height / 2;
    pola.animate(
      [{ transform: `translate(${x}px, ${y}px) scale(${before.width / after.width})` }, { transform: "none" }],
      { duration: still.matches ? 1 : 520, easing: gentle }
    );
  }

  function turn() {
    const flipped = part(".tm-card").classList.toggle("flipped");
    part(".tm-front").inert = flipped;
    part(".tm-back").inert = !flipped;
    part(".tm-turn").textContent = flipped ? "Turn it back" : "Turn it over";
    Sound.click();
  }

  async function open(item) {
    reset();
    const mine = run;
    const entry = teams[item.dataset.index];
    const badge = item.querySelector(".tm-badge");
    const from = boxOf(badge);
    held = item;
    dialog.classList.remove("zoomed");
    dialog.innerHTML = card(entry);
    dialog.showModal();
    dialog.scrollTop = 0;
    const holder = part(".tm-card");
    const polas = [...dialog.querySelectorAll(".tm-pola")];
    const extras = [part(".tm-ribbon"), part(".tm-hold > .tm-clip"), part(".tm-turn"), part(".tm-close")];
    part(".tm-turn").addEventListener("click", turn);
    part(".tm-close").addEventListener("click", () => {
      Sound.click();
      dismiss();
    });
    holder.addEventListener("click", turn);
    polas.forEach((pola) => pola.addEventListener("click", () => {
      Sound.click();
      zoom(pola);
    }));
    part(".tm-turn").focus({ preventScroll: true });

    const to = boxOf(holder);
    const ghost = ghostOf(badge, from);
    badge.style.visibility = "hidden";
    Sound.pop();
    try {
      extras.forEach((node) => move(node, [{ opacity: 0 }, { opacity: 1 }], 360, "ease-out", 520).catch(() => {}));
      polas.forEach((pola, index) => move(pola, [
        { transform: spread(pola), opacity: 0 },
        { transform: "none", opacity: 1 }
      ], 620, "cubic-bezier(.3,.9,.3,1)", 640 + index * 110).catch(() => {}));
      move(ghost, [
        { transformOrigin: "0 0", transform: "none", opacity: 1 },
        { opacity: 0, offset: .6 },
        { transformOrigin: "0 0", transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width})`, opacity: 0 }
      ], 720).catch(() => {});
      await move(holder, [
        { transformOrigin: "0 0", transform: shift(from, to), opacity: 0 },
        { opacity: 1, offset: .5 },
        { transformOrigin: "0 0", transform: "none", opacity: 1 }
      ], 720);
    } catch {
      return;
    }
    if (mine !== run) return;
    ghost.remove();
    holder.getAnimations().forEach((animation) => animation.cancel());
  }

  async function dismiss() {
    if (!dialog.open || dialog.classList.contains("leaving")) return;
    dialog.querySelectorAll(".tm-pola.big").forEach((pola) => pola.classList.remove("big"));
    dialog.classList.remove("zoomed");
    reset();
    const mine = run;
    const item = held;
    dialog.classList.add("leaving");
    const holder = part(".tm-card");
    const badge = item.querySelector(".tm-badge");
    holder.classList.remove("flipped");
    const from = boxOf(holder);
    const to = boxOf(badge);
    const ghost = ghostOf(badge, to);
    Sound.zoomOut();
    try {
      [part(".tm-ribbon"), part(".tm-hold > .tm-clip"), part(".tm-turn"), part(".tm-close")]
        .forEach((node) => move(node, [{ opacity: 1 }, { opacity: 0 }], 220, "ease-in").catch(() => {}));
      dialog.querySelectorAll(".tm-pola").forEach((pola) => move(pola, [
        { transform: "none", opacity: 1 },
        { transform: spread(pola), opacity: 0 }
      ], 340, "ease-in").catch(() => {}));
      move(ghost, [
        { transformOrigin: "0 0", transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`, opacity: 0 },
        { opacity: 0, offset: .4 },
        { transformOrigin: "0 0", transform: "none", opacity: 1 }
      ], 640, gentle, 160).catch(() => {});
      await move(holder, [
        { transformOrigin: "0 0", transform: "none", opacity: 1 },
        { opacity: 1, offset: .5 },
        { transformOrigin: "0 0", transform: shift(to, from), opacity: 0 }
      ], 640, gentle, 160);
    } catch {
      return;
    }
    if (mine !== run) return;
    shut();
    item.focus({ preventScroll: true });
    item.querySelector(".tm-hang").animate(
      [0, 6, -4.5, 3, -1.5, 0].map((angle) => ({ rotate: `${angle}deg` })),
      { duration: still.matches ? 1 : 1100, easing: "ease-in-out" }
    );
  }

  wall.addEventListener("click", (event) => {
    const item = event.target.closest(".tm-item");
    if (item && !dialog.open) open(item);
  });
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    const big = part(".tm-pola.big");
    if (big) zoom(big);
    else dismiss();
  });
  dialog.addEventListener("close", () => !dialog.open && rest());
  dialog.addEventListener("click", (event) => {
    if (!event.target.matches(".tm-dialog, .tm-stage, .tm-polas")) return;
    const big = part(".tm-pola.big");
    if (big) zoom(big);
    else dismiss();
  });
  narrow.addEventListener("change", () => {
    shut();
    build();
  });
  function charm(side) {
    const colors = { "#a78bd4": "#4e2c13", "#c7b2ec": "#9a6a3c", "#b79cdf": "#f7a8bd", "#c4ace8": "#bfd8b8", "#cbb8ea": "#f7a8bd", "#ded0f3": "#ffd0db", "#f8dc7e": "#bfd8b8", "#fff6cf": "#fffaeb", "#fbead0": "#fffaeb", "#7a63a8": "#4e2c13" };
    const copy = document.querySelector("#charm").cloneNode(true);
    copy.removeAttribute("id");
    copy.setAttribute("class", `tm-charm ${side}`);
    copy.querySelectorAll("[fill], [stroke]").forEach((node) => ["fill", "stroke"].forEach((name) => {
      const swap = colors[node.getAttribute(name)];
      if (swap) node.setAttribute(name, swap);
    }));
    return copy;
  }

  room.querySelector(".tm-room").append(charm("left"), charm("right"));
  build();

  return {
    open(key) {
      room.hidden = key !== "team";
      shut();
    }
  };
})();
