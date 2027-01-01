const Study = (() => {
  const room = document.querySelector("#study");
  const rack = room.querySelector(".st-drawers");
  const dialog = room.querySelector(".st-dialog");
  const lamp = room.querySelector(".st-lamp");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const gentle = "cubic-bezier(.3,.9,.3,1)";

  const icons = {
    seed: "M11 12h2v9h-2z|M12 12C7 12 4 10 4 5c5 0 8 2 8 7z|M12 11c0-5 3-7 8-7 0 5-3 7-8 7z",
    compass: "M12 2a10 10 0 100 20a10 10 0 100-20zM16.500 7.500l-2.500 6.500-6.500 2.500 2.500-6.500z",
    gear: "M12 7.500a4.500 4.500 0 100 9a4.500 4.500 0 100-9z|M11 2h2v3.500h-2z|M11 18.500h2V22h-2z|M2 11h3.500v2H2z|M18.500 11H22v2h-3.500z|M4.200 5.600l1.400-1.400 2.500 2.500-1.400 1.400z|M15.900 17.300l1.400-1.400 2.500 2.500-1.400 1.400z|M18.400 4.200l1.400 1.400-2.500 2.500-1.400-1.400z|M6.700 15.900l1.400 1.400-2.500 2.500-1.400-1.400z",
    bulb: "M12 2a7 7 0 00-4 12.700c.800.600 1 1.300 1 2.300h6c0-1 .200-1.700 1-2.300A7 7 0 0012 2z|M9 18.200h6V20H9z|M10 20.800h4V22h-4z",
    rocket: "M12 2c4 3.500 5.500 9 3.500 15h-7C6.500 11 8 5.500 12 2zM12 7a2.200 2.200 0 100 4.400a2.200 2.200 0 100-4.400z|M7.600 12.500L4 16.500V21l4.500-3z|M16.400 12.500L20 16.500V21l-4.500-3z|M10 18.500h4L12 23z",
    puzzle: "M4 8h4a2.500 2.500 0 115 0h5v5a2.500 2.500 0 100 5v3H4z",
    star: "M12 3l2.700 5.600 6.100.900-4.400 4.300 1 6.100-5.400-2.900-5.400 2.900 1-6.100-4.400-4.300 6.100-.900z",
    cap: "M2 9l10-5 10 5-10 5z|M6 12.500l6 3 6-3V17c-3 2.700-9 2.700-12 0z|M20.300 10h1.700v6.500h-1.700z",
    math: "M7 2.500h2V10H7z|M4.200 5.200h7.600v2H4.200z|M13.500 5.200h7v2h-7z|M5 14.200l3 3 3-3 1.400 1.400-3 3 3 3L11 23l-3-3-3 3-1.400-1.400 3-3-3-3z|M13.500 15.500h7v2h-7z|M13.500 19.500h7v2h-7z",
    atom: "M9 2h6v2h-1v5l6 10a2 2 0 01-1.700 3H5.700A2 2 0 014 19l6-10V4H9zM10 15.500a1.500 1.500 0 100 3a1.500 1.500 0 100-3zM14 17.500a1 1 0 100 2a1 1 0 100-2z",
    code: "M8.500 5.500l2.100 2.100L6.200 12l4.400 4.400-2.100 2.100L2 12z|M15.500 5.500L22 12l-6.500 6.500-2.100-2.100 4.400-4.400-4.400-4.400z|M13.300 4l2 .500L10.700 20l-2-.500z",
    chart: "M3 3h2v16h16v2H3z|M7 12h3v5H7z|M11.500 7h3v10h-3z|M16 10h3v7h-3z",
    people: "M9 3a4 4 0 100 8a4 4 0 100-8z|M2 21c0-9 14-9 14 0z|M16.500 4a3.500 3.500 0 010 7c1.500-2 1.500-5 0-7z|M17 13.500c3 .500 5 3 5 7.500h-4c0-3-.500-5.500-1-7.500z",
    data: "M4 6c0-4 16-4 16 0s-16 4-16 0z|M4 9c3 2.500 13 2.500 16 0v3.500c-1 3.500-15 3.500-16 0z|M4 15.500c3 2.500 13 2.500 16 0V18c0 5-16 5-16 0z",
    pen: "M4 20l1-5 8-8 4 4-8 8z|M14.200 5.800L16 4l4 4-1.800 1.800z",
    chat: "M4 4h16v12h-9l-5 4v-4H4zM8 8.800a1.200 1.200 0 100 2.400a1.200 1.200 0 100-2.400zM12 8.800a1.200 1.200 0 100 2.400a1.200 1.200 0 100-2.400zM16 8.800a1.200 1.200 0 100 2.400a1.200 1.200 0 100-2.400z"
  };

  const solid = (shapes) => shapes.split("|").map((shape) => `<path fill-rule="evenodd" d="${shape}"/>`).join("");
  const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${solid(icons[name])}</svg>`;

  const semester = (mark, courses) => ({ mark, courses });
  const terms = [
    semester("seed", [["Calculus Basics", "math"], ["Physics Basics", "atom"], ["Writing in English", "pen"], ["Intro to Computing", "code"]]),
    semester("compass", [["Calculus Next", "math"], ["Physics Lab", "atom"], ["Intro to Engineering", "gear"], ["Sport and Health", "people"]]),
    semester("gear", [["Data Structures", "data"], ["Probability", "chart"], ["Logic", "puzzle"], ["Digital Systems", "code"]]),
    semester("bulb", [["Databases", "data"], ["Algorithms", "code"], ["Statistics", "chart"], ["Organisation", "people"]]),
    semester("rocket", [["Web Development", "code"], ["Systems Analysis", "puzzle"], ["Interaction Design", "pen"], ["Networks", "chat"]]),
    semester("puzzle", [["System Integration", "gear"], ["Enterprise Systems", "chart"], ["Law and Ethics", "chat"], ["Team Project", "people"]]),
    semester("star", [["Research Methods", "pen"], ["Decision Support", "chart"], ["Elective A", "bulb"], ["Internship", "people"]]),
    semester("cap", [["Final Project", "cap"], ["Elective B", "bulb"], ["Elective C", "star"]])
  ];
  const stages = [
    ["Elementary school", "Sample years", "Where I learned to love a full pencil case.", "img/mem-trip-4.webp"],
    ["Junior high school", "Sample years", "A sample memory about new friends and first competitions.", "img/mem-campus-3.webp"],
    ["Senior high school", "Sample years", "A sample memory about organisations and late study nights.", "img/mem-org-2.webp"],
    ["University", "Sample years", "A sample memory about projects, teams and a lot of coffee.", "img/mem-campus-1.webp"],
    ["Extra classes", "Sample years", "A sample list of the tutoring places that helped me along.", "img/mem-comp-3.webp"]
  ];

  const shade = "#4e2c13";
  const stroke = (d, width = 2.2) => `<path d="${d}" fill="none" stroke="${shade}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const eyes = `<circle cx="23" cy="34" r="2.8" fill="${shade}"/><circle cx="41" cy="34" r="2.8" fill="${shade}"/><circle cx="24" cy="33" r=".9" fill="#fff"/><circle cx="42" cy="33" r=".9" fill="#fff"/>`;
  const blush = '<ellipse cx="17" cy="41" rx="4" ry="2.6" fill="#f28ca6" opacity=".6"/><ellipse cx="47" cy="41" rx="4" ry="2.6" fill="#f28ca6" opacity=".6"/>';
  const tongue = `<path d="M26 46h12c-1 10-11 10-12 0z" fill="${shade}"/><path d="M29 51c1-3 5-3 6 0-1 3-5 3-6 0z" fill="#f28ca6"/>`;
  const heart = (x) => `<path d="M${x} 38c-9-5-5-12 0-7.500 5-4.500 9 2.500 0 7.500z" fill="#d93663"/>`;
  const corgi = (fill, expression) => `<svg class="st-mood" viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="32" cy="32" r="31" fill="${fill}"/>
    <path d="M11 29L12 7q11 2 17 13zM53 29L52 7q-11 2-17 13z" fill="#e89a4f"/>
    <path d="M15 23l.500-11q6 2 9 8zM49 23l-.500-11q-6 2-9 8z" fill="#f7bcc0"/>
    <ellipse cx="32" cy="37" rx="23" ry="20" fill="#f0a85c"/>
    <path d="M32 17c5 9 3 15 6 19 8 1 13 6 12 11-4 7-11 10-18 10s-14-3-18-10c-1-5 4-10 12-11 3-4 1-10 6-19z" fill="#fff6ea"/>
    <path d="M28.500 41q3.500-2.500 7 0-1 4-3.500 4t-3.500-4z" fill="${shade}"/>
    ${expression}
  </svg>`;
  const moods = [
    { name: "Loved it", line: "The one I still think about.", art: corgi("#ffd0db", heart(22) + heart(42) + tongue + blush) },
    { name: "Made me sweat", line: "Hard, but I am weirdly proud I made it.", art: corgi("#ffdcbb", eyes + stroke("M18 29l8-3M46 29l-8-3") + stroke("M25 50q3.500-4 7 0t7 0") + '<path d="M53 17c4 6 6 8 6 11a6 6 0 01-12 0c0-3 2-5 6-11z" fill="#8cc4ee"/>') },
    { name: "Surprisingly fun", line: "I did not expect to enjoy this so much.", art: corgi("#ffe8a0", stroke("M19 35q4-5.500 8 0M37 35q4-5.500 8 0", 2.6) + tongue + blush + '<path d="M55 10l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/>') },
    { name: "Brain workout", line: "Slow to click, then it really clicked.", art: corgi("#ecd3dd", eyes + `<g fill="none" stroke="#4e2a36" stroke-width="2"><circle cx="23" cy="34" r="7.500"/><circle cx="41" cy="34" r="7.500"/><path d="M30.500 33q1.500-1.500 3 0"/></g>` + stroke("M32 45v3M28 50q4 2 8 0") + blush) },
    { name: "Calm and cozy", line: "A soft landing in a busy semester.", art: corgi("#cde6c4", stroke("M19 33q4 4.500 8 0M37 33q4 4.500 8 0", 2.4) + stroke("M32 45v2M27 48q2.500 3 5 0 2.500 3 5 0") + blush + `<path d="M50 9h7l-7 8h7" fill="none" stroke="#4f7a55" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`) }
  ];
  const moodOf = (term, at) => moods[(term * 3 + at * 2) % moods.length];

  let held = null;
  let leaf = 0;

  rack.innerHTML = terms.map((term, index) => `
    <button type="button" class="st-drawer" data-term="${index}" aria-label="Open the semester ${index + 1} drawer">
      <span class="st-label">${icon(term.mark)}<em>sem</em><strong>${index + 1}</strong></span>
      <span class="st-knob"></span>
    </button>`).join("");

  const part = (selector) => dialog.querySelector(selector);
  const animate = (node, frames, duration, delay = 0) =>
    node.animate(frames, { duration: still.matches ? 1 : duration, delay: still.matches ? 0 : delay, easing: gentle, fill: "backwards" });

  const code = (term, at) => `DEMO ${term + 1}0${at + 1}`;

  const detail = (term, at) => {
    const [name, mark] = terms[term].courses[at];
    const mood = moodOf(term, at);
    return `
      <p class="st-code">${code(term, at)}</p>
      <h4>${icon(mark)}<span>${name}</span></h4>
      <h5>Course review</h5>
      <p>A sample review of ${name}: what I enjoyed, what was hard, and one tip for the next student.</p>
      <h5>My modules</h5>
      <ol>${["The big picture", "Core ideas", "Worked examples"].map((chapter, index) => `<li><span>Chapter ${index + 1}. ${chapter}</span><button type="button" disabled>PDF soon</button></li>`).join("")}</ol>
      <div class="st-feel">
        ${mood.art}
        <p><strong>${mood.name}</strong><span>${mood.line}</span></p>
      </div>`;
  };

  const drawer = (term) => `
    <button type="button" class="st-close">Close the drawer</button>
    <div class="st-open">
      <div class="st-box">
        <div class="st-files">${terms[term].courses.map(([name, mark], at) => `
          <button type="button" class="st-course" data-at="${at}" aria-pressed="${at === 0}">
            <b>${code(term, at)}</b>
            <span>${icon(mark)}<i>${name}</i></span>
          </button>`).join("")}
        </div>
        <div class="st-front"><h3 id="st-title">Semester ${term + 1}</h3><span class="st-knob"></span></div>
      </div>
      <div class="st-card" aria-live="polite">${detail(term, 0)}</div>
    </div>`;

  const spread = (at) => {
    const [name, years, memory, photo] = stages[at];
    return `
      <article class="st-sheet${at === 0 ? " current" : ""}" aria-hidden="${at !== 0}">
        <figure><img src="${photo}" alt=""><figcaption>${name}</figcaption></figure>
        <div>
          <p class="st-code">${years}</p>
          <h4><span>${name}</span></h4>
          <p class="st-school">School name soon</p>
          <p>${memory}</p>
        </div>
      </article>`;
  };

  const yearbook = () => `
    <button type="button" class="st-close">Close the yearbook</button>
    <div class="st-year">
      <h3 id="st-title">My yearbook</h3>
      <div class="st-leaf" aria-live="polite">${stages.map((stage, at) => spread(at)).join("")}</div>
      <p class="st-turns">
        <button type="button" data-step="-1">Previous page</button>
        <span>1 of ${stages.length}</span>
        <button type="button" data-step="1">Next page</button>
      </p>
    </div>`;

  function shut() {
    if (dialog.open) dialog.close();
    room.querySelectorAll(".pulled").forEach((node) => node.classList.remove("pulled"));
    held = null;
  }

  function present(markup, source) {
    held = source;
    source.classList.add("pulled");
    dialog.innerHTML = markup;
    dialog.showModal();
    dialog.scrollTop = 0;
    const book = dialog.querySelector(".st-open, .st-year");
    const from = source.getBoundingClientRect();
    const to = book.getBoundingClientRect();
    animate(book, [
      { transform: `translate(${from.left + from.width / 2 - to.left - to.width / 2}px, ${from.top + from.height / 2 - to.top - to.height / 2}px) scale(.18)`, opacity: 0 },
      { opacity: 1, offset: .4 },
      { transform: "none", opacity: 1 }
    ], 560, source.classList.contains("st-drawer") ? 180 : 0);
    part(".st-close").focus({ preventScroll: true });
    Sound.pop();
  }

  async function dismiss() {
    if (!dialog.open || dialog.classList.contains("leaving")) return;
    dialog.classList.add("leaving");
    Sound.zoomOut();
    const book = dialog.querySelector(".st-open, .st-year");
    const source = held;
    const from = source.getBoundingClientRect();
    const to = book.getBoundingClientRect();
    await book.animate([
      { transform: "none", opacity: 1 },
      { transform: `translate(${from.left + from.width / 2 - to.left - to.width / 2}px, ${from.top + from.height / 2 - to.top - to.height / 2}px) scale(.18)`, opacity: 0 }
    ], { duration: still.matches ? 1 : 420, easing: gentle, fill: "forwards" }).finished.catch(() => {});
    dialog.classList.remove("leaving");
    if (held !== source) return;
    shut();
    source.focus({ preventScroll: true });
  }

  rack.addEventListener("click", (event) => {
    const button = event.target.closest(".st-drawer");
    if (button && !dialog.open) present(drawer(Number(button.dataset.term)), button);
  });
  room.querySelector(".st-book").addEventListener("click", (event) => {
    leaf = 0;
    present(yearbook(), event.currentTarget);
  });
  lamp.addEventListener("click", () => {
    const off = room.querySelector(".st-room").classList.toggle("dim");
    lamp.setAttribute("aria-pressed", !off);
    Sound.click();
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target.closest(".st-close")) return dismiss();
    const course = event.target.closest(".st-course");
    if (course) {
      if (course.getAttribute("aria-pressed") === "true") return;
      dialog.querySelectorAll(".st-course").forEach((other) => other.setAttribute("aria-pressed", other === course));
      const card = part(".st-card");
      card.innerHTML = detail(Number(held.dataset.term), Number(course.dataset.at));
      animate(card, [{ transform: "translateY(26px)", opacity: 0 }, { transform: "none", opacity: 1 }], 380);
      Sound.click();
      return;
    }
    const turn = event.target.closest("[data-step]");
    if (turn) flip(Number(turn.dataset.step));
  });

  function flip(step) {
    const sheets = [...dialog.querySelectorAll(".st-sheet")];
    sheets.forEach((sheet) => sheet.getAnimations().forEach((motion) => motion.finish()));
    const before = sheets[leaf];
    leaf = (leaf + step + stages.length) % stages.length;
    const after = sheets[leaf];
    before.classList.remove("current");
    before.setAttribute("aria-hidden", "true");
    after.classList.add("current");
    after.setAttribute("aria-hidden", "false");
    part(".st-turns span").textContent = `${leaf + 1} of ${stages.length}`;
    Sound.click();
    if (still.matches) return;
    const glide = { duration: 560, easing: "cubic-bezier(.45,.05,.25,1)" };
    before.animate([{ transform: "translateX(0)", visibility: "visible" }, { transform: `translateX(${-step * 100}%)`, visibility: "visible" }], glide);
    after.animate([{ transform: `translateX(${step * 100}%)` }, { transform: "translateX(0)" }], glide);
  }
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    dismiss();
  });

  return {
    open(key) {
      room.hidden = key !== "study";
      shut();
    }
  };
})();
