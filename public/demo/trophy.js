const Trophy = (() => {
  const box = document.querySelector("#trophy");
  const hall = box.querySelector(".tr-hall");
  const shelves = box.querySelector(".tr-shelves");
  const wall = box.querySelector(".tr-certs");
  const say = box.querySelector(".tr-say");
  const cheer = box.querySelector(".tr-cheer");
  const stage = box.querySelector(".tr-stage");
  const story = box.querySelector(".tr-story");
  const viewer = box.querySelector(".tr-viewer");
  const sheet = box.querySelector(".tr-sheet");
  const lens = box.querySelector(".tr-lens");
  const defs = box.querySelector(".tr-defs defs");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const zoom = 2.4;
  let sayTimer = 0;

  const shapes = {
    cup: `<path d="M16 12h48v6q0 30-24 34Q16 48 16 18z" fill="#e2b85f"/><path d="M16 17H6q0 22 20 26l-3-8q-9-4-10-11h6zM64 17h10q0 22-20 26l3-8q9-4 10-11h-6z" fill="#d4a853"/><rect x="13" y="8" width="54" height="9" rx="4" fill="#f0d08a"/><rect x="35" y="50" width="10" height="18" fill="#c4933f"/><ellipse cx="40" cy="68" rx="16" ry="5" fill="#e2b85f"/><ellipse data-flat cx="28" cy="27" rx="4" ry="11" fill="#fff" opacity=".5" transform="rotate(12 28 27)"/><path d="M40 21l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#fff4d6"/>`,
    star: `<path d="M40 4l10 21 23 3-17 16 4 23-20-11-20 11 4-23L7 28l23-3z" fill="#e2b85f"/><path data-flat d="M40 4v52L20 67l4-23L7 28l23-3z" fill="#fff" opacity=".22"/><circle cx="40" cy="37" r="9" fill="#fff4d6"/><rect x="36" y="54" width="8" height="16" fill="#c4933f"/>`,
    crystal: `<path d="M40 4l20 22-8 44H28l-8-44z" fill="#f4dfae"/><path data-flat d="M40 4L28 70l-8-44z" fill="#fff" opacity=".55"/><path data-flat d="M40 4l20 22-8 44z" fill="#a8741f" opacity=".28"/><circle cx="40" cy="30" r="7" fill="#e2b85f"/>`,
    medal: `<path d="M22 4h14l10 30H32zM58 4H44L34 34h14z" fill="#a8324e"/><circle cx="40" cy="48" r="23" fill="#e2b85f"/><circle cx="40" cy="48" r="16" fill="#f0d08a"/><path d="M40 37l3.500 7 8 1-6 5.500 1.500 8-7-4-7 4 1.500-8-6-5.500 8-1z" fill="#c4933f"/><ellipse data-flat cx="29" cy="40" rx="3" ry="8" fill="#fff" opacity=".55" transform="rotate(30 29 40)"/>`
  };

  const base = `<rect x="22" y="70" width="36" height="8" rx="3" fill="#8e2b45"/><rect x="16" y="77" width="48" height="20" rx="5" fill="#6d1b33"/><rect x="24" y="82" width="32" height="10" rx="3" fill="#e9cf98"/><rect data-flat x="29" y="85" width="22" height="2" rx="1" fill="#6d1b33" opacity=".55"/><rect data-flat x="19" y="79" width="42" height="2" rx="1" fill="#fff" opacity=".25"/>`;

  const groups = [
    ["Business Case", [
      { shape: "cup", name: "Sample Case Cup", result: "1st place", date: "March 2026", about: "A case about growing a small local brand.", team: "Three people: research, strategy, slides.", learned: "Pick one strong idea and defend it well." },
      { shape: "star", name: "Demo Pitch Day", result: "Best presentation", date: "August 2025", about: "Ten minutes to pitch a service idea.", team: "Four people, two on stage.", learned: "A clear story beats a crowded slide." },
      { shape: "medal", name: "Practice Case League", result: "Finalist", date: "May 2025", about: "A supply chain problem with messy data.", team: "Three people and many late calls.", learned: "Ask what the data cannot tell you." }
    ]],
    ["Academic", [
      { shape: "crystal", name: "Sample Science Fair", result: "Merit award", date: "November 2025", about: "A small study turned into a poster.", team: "A pair project.", learned: "Explaining a chart is a skill of its own." },
      { shape: "medal", name: "Demo Data Challenge", result: "2nd place", date: "February 2025", about: "Predicting demand from a public style dataset.", team: "Two coders, one storyteller.", learned: "Start with a simple model and check it." }
    ]],
    ["Organization", [
      { shape: "star", name: "Sample Staff Award", result: "Staff of the term", date: "December 2025", about: "Recognition after a busy event season.", team: "The whole division.", learned: "Small follow ups keep people going." },
      { shape: "cup", name: "Demo Teamwork Prize", result: "Favorite committee", date: "July 2025", about: "Voted by participants after the event.", team: "A committee that shared the snacks.", learned: "Kindness is part of the job." }
    ]]
  ];

  const certificates = [
    { kind: "Achievement", event: "Sample Case Cup", line: "for winning 1st place", date: "March 2026" },
    { kind: "Participation", event: "Demo Leadership Camp", line: "for joining all three days", date: "September 2025" },
    { kind: "Appreciation", event: "Sample Campus Festival", line: "for serving in the committee", date: "June 2025" }
  ];

  const certificate = (item) => `<svg class="tr-cert" viewBox="0 0 400 280" role="img" aria-label="Sample certificate of ${item.kind.toLowerCase()} from ${item.event}"><rect data-flat width="400" height="280" rx="10" fill="#7a1f35"/><rect x="10" y="10" width="380" height="260" rx="7" fill="#e2b85f"/><rect data-flat x="16" y="16" width="368" height="248" rx="5" fill="#fff8ea"/><g fill="#e2b85f"><circle cx="34" cy="34" r="9"/><circle cx="366" cy="34" r="9"/><circle cx="34" cy="246" r="9"/><circle cx="366" cy="246" r="9"/></g><g text-anchor="middle" fill="#6d1b33" font-family="Gaegu"><text x="200" y="56" font-size="17" letter-spacing="4">CERTIFICATE OF</text><text x="200" y="88" font-size="30" font-family="Pinyon Script" fill="#8e2b45">${item.kind}</text><text x="200" y="112" font-size="14">proudly given to</text><text x="200" y="156" font-size="46" font-family="Pinyon Script">Salsa</text><text x="200" y="184" font-size="16">${item.line}</text><text x="200" y="204" font-size="18">${item.event}</text><text x="112" y="240" font-size="13">${item.date}</text><text x="290" y="240" font-size="13">Sample Committee</text><text x="200" y="260" font-size="6">Sample only. Not a real award. You found the tiny line, nice eyes!</text></g><g><path d="M188 226l-8 28 12-5 8 9 8-9 12 5-8-28z" fill="#8e2b45"/><circle cx="200" cy="228" r="16" fill="#e2b85f"/><circle cx="200" cy="228" r="10" fill="#f4dfae"/></g><g transform="rotate(-18 330 74)"><rect x="296" y="62" width="70" height="24" rx="6" fill="#a8324e"/><text x="331" y="80" text-anchor="middle" font-family="Gaegu" font-size="16" fill="#fff">SAMPLE</text></g></svg>`;

  function blend(hex, other, share) {
    const full = (value) => (value.length === 4 ? value.replace(/[0-9a-f]/gi, "$&$&") : value);
    const from = full(hex);
    const to = full(other);
    return "#" + [1, 3, 5].map((at) => Math.round(parseInt(from.slice(at, at + 2), 16) * (1 - share) + parseInt(to.slice(at, at + 2), 16) * share).toString(16).padStart(2, "0")).join("");
  }

  function paint(root) {
    root.querySelectorAll('svg [fill^="#"]').forEach((node) => {
      if (node.closest("[data-flat]") || node.closest("defs") || node.closest("text") || node.getAttribute("font-family")) return;
      const hex = node.getAttribute("fill").toLowerCase();
      const id = `tr-fill-${hex.slice(1)}`;
      if (!defs.querySelector(`#${id}`)) defs.insertAdjacentHTML("beforeend", `<linearGradient id="${id}" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="${blend(hex, "#ffffff", .42)}"/><stop offset=".45" stop-color="${hex}"/><stop offset="1" stop-color="${blend(hex, "#3a0815", .32)}"/></linearGradient>`);
      node.setAttribute("fill", `url(#${id})`);
    });
  }

  shelves.innerHTML = groups.map(([label, list], group) => `
    <div class="tr-shelf">
      <h4>${label}</h4>
      <div class="tr-row">
        ${list.map((item, index) => `<button type="button" class="tr-cup" data-group="${group}" data-index="${index}"><svg viewBox="0 0 80 100" aria-hidden="true">${shapes[item.shape]}${base}</svg><span>${item.name}</span></button>`).join("")}
      </div>
    </div>`).join("");
  wall.innerHTML = certificates.map((item, index) => `<button type="button" class="tr-frame" data-index="${index}" aria-label="Look closer at the certificate of ${item.kind.toLowerCase()}">${certificate(item)}</button>`).join("");
  paint(box);

  function speak(words, time = 3200) {
    clearTimeout(sayTimer);
    say.textContent = words;
    sayTimer = setTimeout(() => (say.textContent = "Tap a trophy for its story, or a certificate to look closer."), time);
  }

  function confetti(host, amount = 90) {
    if (still.matches) return;
    const layer = document.createElement("span");
    layer.className = "tr-burst";
    layer.setAttribute("aria-hidden", "true");
    host.append(layer);
    const colors = ["#e2b85f", "#f4dfae", "#a8324e", "#fff8ea", "#d9849a"];
    const flights = Array.from({ length: amount }, (_, index) => {
      const piece = document.createElement("i");
      const side = index % 2 ? 1 : -1;
      const startX = innerWidth / 2 + side * innerWidth * .32;
      const startY = innerHeight * .78;
      const peakX = startX - side * (40 + Math.random() * innerWidth * .42);
      const peakY = innerHeight * (.04 + Math.random() * .42);
      piece.style.background = colors[index % colors.length];
      piece.style.borderRadius = index % 3 === 0 ? "50%" : "2px";
      layer.append(piece);
      return piece.animate([
        { transform: `translate(${startX}px, ${startY}px) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${peakX}px, ${peakY}px) rotate(${side * 360}deg)`, opacity: 1, offset: .42 },
        { transform: `translate(${peakX - side * 50}px, ${peakY + innerHeight * .55}px) rotate(${side * 900}deg)`, opacity: 0 }
      ], { duration: 1900 + Math.random() * 1100, delay: Math.random() * 220, easing: "cubic-bezier(.2, .7, .4, 1)", fill: "both" }).finished;
    });
    Promise.allSettled(flights).then(() => layer.remove());
  }

  function aim(x, y) {
    hall.style.setProperty("--x", `${x}px`);
    hall.style.setProperty("--y", `${y}px`);
  }

  function follow(event) {
    const area = hall.getBoundingClientRect();
    aim(event.clientX - area.left, event.clientY - area.top);
  }

  hall.addEventListener("pointermove", follow);
  hall.addEventListener("pointerdown", follow);
  hall.addEventListener("focusin", (event) => {
    const area = hall.getBoundingClientRect();
    const spot = event.target.getBoundingClientRect();
    aim(spot.left + spot.width / 2 - area.left, spot.top + spot.height / 2 - area.top);
  });

  cheer.addEventListener("click", () => {
    Sound.clap();
    confetti(box);
    stage.classList.remove("cheering");
    void stage.offsetWidth;
    stage.classList.add("cheering");
    speak(Sound.muted ? "Sound is off. Turn it on to hear the applause." : "Thank you, thank you!");
  });

  shelves.addEventListener("click", (event) => {
    const cup = event.target.closest(".tr-cup");
    if (!cup) return;
    const [label, list] = groups[Number(cup.dataset.group)];
    const item = list[Number(cup.dataset.index)];
    story.querySelector(".tr-figure").innerHTML = `<svg viewBox="0 0 80 100" aria-hidden="true">${shapes[item.shape]}${base}</svg>`;
    story.querySelector(".tr-kind").textContent = `${label} · ${item.date}`;
    story.querySelector("h3").textContent = item.name;
    story.querySelector(".tr-result").textContent = item.result;
    story.querySelector(".tr-about").textContent = item.about;
    story.querySelector(".tr-team").textContent = item.team;
    story.querySelector(".tr-learned").textContent = item.learned;
    paint(story);
    story.showModal();
    story.scrollTop = 0;
    Sound.clap();
    confetti(story, 60);
  });

  function magnify(x, y) {
    const width = sheet.clientWidth;
    const height = sheet.clientHeight;
    const px = Math.max(0, Math.min(width, x));
    const py = Math.max(0, Math.min(height, y));
    const half = lens.offsetWidth / 2;
    lens.style.translate = `${px - half}px ${py - half}px`;
    const copy = lens.firstElementChild;
    copy.style.width = `${width * zoom}px`;
    copy.style.translate = `${half - px * zoom}px ${half - py * zoom}px`;
  }

  function inspect(event) {
    const area = sheet.getBoundingClientRect();
    magnify(event.clientX - area.left, event.clientY - area.top);
  }

  sheet.addEventListener("pointermove", inspect);
  sheet.addEventListener("pointerdown", (event) => {
    sheet.setPointerCapture(event.pointerId);
    inspect(event);
  });

  wall.addEventListener("click", (event) => {
    const frame = event.target.closest(".tr-frame");
    if (!frame) return;
    const item = certificates[Number(frame.dataset.index)];
    sheet.querySelector(".tr-paper").innerHTML = certificate(item);
    lens.innerHTML = certificate(item);
    paint(viewer);
    viewer.showModal();
    magnify(sheet.clientWidth * .72, sheet.clientHeight * .7);
    Sound.zoomIn();
  });

  [story, viewer].forEach((dialog) => {
    dialog.querySelector(".tr-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => event.target === dialog && dialog.close());
  });

  return {
    open(key) {
      box.hidden = key !== "trophy";
      [story, viewer].forEach((dialog) => dialog.open && dialog.close());
      box.querySelectorAll(".tr-burst").forEach((layer) => layer.remove());
      stage.classList.remove("cheering");
      clearTimeout(sayTimer);
      if (box.hidden) return;
      speak("Tap a trophy for its story, or a certificate to look closer.");
      requestAnimationFrame(() => {
        const first = shelves.querySelector(".tr-cup");
        const area = hall.getBoundingClientRect();
        const spot = first.getBoundingClientRect();
        aim(spot.left + spot.width / 2 - area.left, spot.top + spot.height / 2 - area.top);
      });
    }
  };
})();
