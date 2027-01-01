const Tree = (() => {
  const box = document.querySelector("#treehouse");
  const scene = box.querySelector(".th-scene");
  const jarButton = box.querySelector(".th-pull");
  const noteDialog = box.querySelector(".th-dialog");
  const noteText = box.querySelector(".th-note");
  const letter = box.querySelector(".th-letter");
  const letterState = box.querySelector(".th-sent");
  const booking = box.querySelector(".th-booking");
  const slotList = box.querySelector(".th-slots");
  const bookingState = box.querySelector(".th-asked");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = matchMedia("(max-width: 700px)");

  const notes = [
    "You don't have to carry all of it tonight.",
    "Small steps still count. I saw that one.",
    "It's okay to not have an answer yet.",
    "Drink some water, then breathe slowly. I'll wait.",
    "Being tired is not the same as failing.",
    "You are allowed to take up space here."
  ];

  const spread = (count, draw) => Array.from({ length: count }, (_, n) => draw(n)).join("");

  const heart = (x, y, size, cls) => `<path transform="translate(${x} ${y}) scale(${size})" d="M0 5C-14-4-8-15 0-7C8-15 14-4 0 5z" class="${cls}"/>`;

  const piece = (name, [x, y, width, height], cls = "") => `<image href="img/tree-${name}.webp" x="${x}" y="${y}" width="${width}" height="${height}" class="${cls}"/>`;

  const lantern = (x, y, length, index) => `<g transform="translate(${x} ${y})"><g class="th-hang" style="animation-delay:-${index * 1.1}s"><rect x="-1.4" y="0" width="2.8" height="${length}" class="th-rope"/><g transform="translate(0 ${length})"><g class="th-lamp" role="button" tabindex="0" aria-label="Turn a lantern on or off"><circle cy="30" r="62" fill="url(#th-warm)" class="th-halo"/>${piece("lamp-off", [-26, -14, 52, 79])}${piece("lamp-on", [-26, -14, 52, 79], "th-lit")}</g></g></g></g>`;

  const bulbs = () => [[230, 600], [600, 962]].map(([from, to]) => spread(9, (n) => {
    const t = (n + 1) / 10;
    return `<circle cx="${(from + (to - from) * t).toFixed(1)}" cy="${(161 + 168 * t * (1 - t)).toFixed(1)}" r="17" fill="url(#th-warm)" class="th-bulb" style="animation-delay:-${((n * 7) % 9) * .32}s"/>`;
  })).join("");

  const shade = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#th-soft)"/>`;

  const figure = () => [["hug", "Salsa hugging a cushion and listening", 156, 256, 522, 392], ["wave", "Salsa waving hello", 154, 280, 523, 366]].map(([key, alt, width, height, x, y]) => `<image class="th-pose" data-pose="${key}" href="img/salsa-tree-${key}.webp" x="${x}" y="${y}" width="${width}" height="${height}"><title>${alt}</title></image>`).join("");

  const envelope = () => `<g class="th-envelope"><rect x="-22" y="-13" width="44" height="30" rx="5" fill="#d9c094"/><rect x="-22" y="-16" width="44" height="30" rx="5" fill="#fbf0d8"/><path d="M-21-14L0 4L21-14v3L0 9L-21-11z" fill="#e6d0a4"/><circle cy="4" r="7.5" fill="#d85a68"/>${heart(0, 5, .42, "th-paper")}</g>`;

  const frame = () => scene.setAttribute("viewBox", narrow.matches ? "290 0 620 700" : "0 0 1200 700");
  narrow.addEventListener("change", frame);
  frame();

  scene.innerHTML = `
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
    <image href="img/tree-back.webp" x="-400" y="-200" width="2000" height="900" preserveAspectRatio="none"/>
    ${bulbs()}
    <circle cx="600" cy="470" r="150" fill="url(#th-warm)" class="th-porch"/>
    ${lantern(388, 92, 168, 0)}${lantern(826, 98, 174, 1)}${lantern(180, 160, 140, 2)}${lantern(1030, 190, 142, 3)}
    <g transform="translate(130 236)"><g class="th-swing">${piece("swing", [-56, -7, 111, 356])}</g></g>
    <g class="th-owl" role="button" tabindex="0" aria-label="Wake the little owl">${piece("owl-sleep", [909, 252, 71, 90])}${piece("owl-awake", [909, 252, 71, 90], "th-awake")}</g>
    ${shade(600, 644, 122, 24)}${shade(424, 650, 66, 14)}
    <g class="th-mail" role="button" tabindex="0" aria-label="Write an anonymous letter">${shade(344, 638, 50, 11)}${piece("mail", [295, 472, 97, 179])}<g transform="translate(388 512)"><g class="th-flag">${piece("flag", [-10, -47, 43, 60])}</g></g></g>
    <g class="th-salsa" role="button" tabindex="0" aria-label="Say hi to Salsa"><g class="th-nod">${figure()}</g></g>
    <g class="th-jar" role="button" tabindex="0" aria-label="Pull a little note from the jar"><circle cx="775" cy="545" r="66" fill="url(#th-warm)" class="th-halo"/><g transform="translate(775 590)"><g class="th-jiggle">${piece("jar", [-38, -102, 77, 104])}</g></g></g>
    <g transform="translate(372 520)"><g class="th-cora" role="button" tabindex="0" aria-label="Cora, the letter carrier"><g class="th-walk"><g class="th-breathe"><image href="img/cora-post.webp" x="0" y="0" width="103" height="132"/></g></g></g></g>
    <g class="th-trail">${spread(7, () => `<circle r="7" fill="url(#th-spark)" opacity="0"/>`)}</g>
    <g class="th-fly" opacity="0">${envelope()}</g>
    <g class="th-love">${spread(5, (n) => `<g opacity="0">${heart(0, 0, [2.2, 1.6, 1.9, 1.3, 1.5][n], "th-heart")}</g>`)}</g>
    <g class="th-pop" opacity="0"><rect x="-17" y="-12" width="34" height="24" rx="4" fill="#ffe29a"/><rect x="-11" y="-5" width="22" height="3" rx="1.5" fill="#d9a84e"/><rect x="-11" y="2" width="15" height="3" rx="1.5" fill="#d9a84e"/></g>
    <g class="th-fireflies">${spread(30, (n) => `<g transform="translate(${(n * 241 + n * n * 17) % 1180 + 10} ${(n * n * 37 + n * 59) % 420 + 170})"><g class="th-fire" style="--dx:${(n % 2 ? 1 : -1) * (14 + (n * 7) % 30)}px;--dy:${-10 - (n * 11) % 34}px;animation-duration:${6 + (n % 6)}s;animation-delay:-${n * .7}s"><circle r="11" fill="url(#th-spark)"/></g></g>`)}</g>
  `;

  const walker = scene.querySelector(".th-walk");
  const flyer = scene.querySelector(".th-fly");
  const sparks = [...scene.querySelectorAll(".th-trail circle")];
  const hearts = [...scene.querySelectorAll(".th-love > g")];
  const slip = scene.querySelector(".th-pop");

  let chosen = "";
  let greeting = 0;
  let last = -1;

  function pose(next) {
    scene.querySelectorAll(".th-pose").forEach((image) => image.classList.toggle("on", image.dataset.pose === next));
    scene.dataset.pose = next;
  }

  function greet() {
    clearTimeout(greeting);
    pose("wave");
    greeting = setTimeout(() => pose("hug"), 2800);
  }

  const clamp = (value) => Math.min(1, Math.max(0, value));
  const glide = (t) => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
  const span = (now, from, to) => clamp((now - from) / (to - from));
  const arc = (from, over, to, t) => [0, 1].map((n) => (1 - t) ** 2 * from[n] + 2 * (1 - t) * t * over[n] + t ** 2 * to[n]);
  const waits = [];
  let flight = 0;
  let popping = 0;

  const later = (run, time) => waits.push(setTimeout(run, time));

  function play(duration, frame, done) {
    let began = 0;
    let handle = 0;
    const tick = (now) => {
      began ||= now;
      const passed = Math.max(0, now - began);
      frame(Math.min(passed, duration));
      if (passed < duration) handle = requestAnimationFrame(tick);
      else done?.();
    };
    handle = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(handle);
  }

  let stopFlight = () => {};
  let stopSlip = () => {};

  function rest() {
    stopFlight();
    stopSlip();
    waits.splice(0).forEach(clearTimeout);
    walker.removeAttribute("transform");
    flyer.setAttribute("opacity", "0");
    slip.setAttribute("opacity", "0");
    [...sparks, ...hearts].forEach((node) => node.setAttribute("opacity", "0"));
    letter.classList.remove("folding");
    noteDialog.classList.remove("leaving");
    flight = 0;
    popping = 0;
  }

  function openNote() {
    last = (last + 1 + Math.floor(Math.random() * (notes.length - 1))) % notes.length;
    noteText.textContent = notes[last];
    Sound.ding();
    noteDialog.showModal();
    popping = 0;
    slip.setAttribute("opacity", "0");
  }

  function pull() {
    if (popping || noteDialog.open) return;
    const jar = scene.querySelector(".th-jiggle");
    jar.classList.remove("shake");
    void jar.getBoundingClientRect();
    jar.classList.add("shake");
    Sound.click();
    const stage = box.querySelector(".th-stage").getBoundingClientRect();
    const seen = stage.bottom > 120 && stage.top < innerHeight - 200;
    if (!seen || still.matches) {
      openNote();
      return;
    }
    popping = 1;
    stopSlip = play(1100, (now) => {
      const t = glide(span(now, 250, 1100));
      const [x, y] = arc([775, 520], [790, 370], [670, 390], t);
      slip.setAttribute("transform", `translate(${x} ${y}) rotate(${Math.sin(t * Math.PI * 2) * 14}) scale(${.5 + t * 1.1})`);
      slip.setAttribute("opacity", span(now, 250, 450));
    }, openNote);
  }

  function closeNote(then) {
    if (!noteDialog.open || noteDialog.classList.contains("leaving")) return;
    noteDialog.classList.add("leaving");
    later(() => {
      noteDialog.classList.remove("leaving");
      noteDialog.close();
      then?.();
    }, still.matches ? 0 : 260);
  }

  function another() {
    noteText.classList.add("turning");
    later(() => {
      last = (last + 1 + Math.floor(Math.random() * (notes.length - 1))) % notes.length;
      noteText.textContent = notes[last];
      noteText.classList.remove("turning");
      Sound.click();
    }, still.matches ? 0 : 240);
  }

  function deliver() {
    clearTimeout(greeting);
    pose("hug");
    if (still.matches) {
      flight = 0;
      return;
    }
    const nod = scene.querySelector(".th-nod");
    nod.classList.remove("happy");
    Sound.pop();
    stopFlight = play(7200, (now) => {
      const go = glide(span(now, 300, 2500));
      const back = glide(span(now, 4700, 6900));
      const moving = (now > 300 && now < 2500) || (now > 4700 && now < 6900);
      const stride = moving ? Math.abs(Math.sin(now / 1000 * Math.PI * 2.6)) : 0;
      const ramp = now < 2500 ? Math.sin(span(now, 300, 2500) * Math.PI) : Math.sin(span(now, 4700, 6900) * Math.PI);
      const shift = 82 * (go - back);
      walker.setAttribute("transform", `translate(${shift} ${-stride * ramp * 7}) rotate(${Math.sin(now / 1000 * Math.PI * 2.6) * ramp * 2.4} 52 128)`);
      const send = glide(span(now, 2600, 4100));
      const from = [487, 597];
      const where = arc(from, [530, 400], [598, 556], send);
      flyer.setAttribute("opacity", Math.min(span(now, 2500, 2750), 1 - span(now, 4050, 4450)));
      flyer.setAttribute("transform", `translate(${where[0]} ${where[1]}) rotate(${Math.sin(send * Math.PI * 2) * 11}) scale(${.75 + Math.sin(send * Math.PI) * .45})`);
      sparks.forEach((spark, n) => {
        const t = glide(span(now, 2600 + (n + 1) * 80, 4100 + (n + 1) * 80));
        const [x, y] = arc(from, [530, 400], [598, 556], t);
        spark.setAttribute("cx", x);
        spark.setAttribute("cy", y);
        spark.setAttribute("opacity", t > 0 && t < 1 ? (1 - n / 8) * .9 : 0);
      });
      if (now > 4100) nod.classList.add("happy");
      hearts.forEach((node, n) => {
        const t = span(now, 4100 + n * 230, 5900 + n * 230);
        const x = 600 + [-46, 28, -6, 58, -68][n] + Math.sin(t * Math.PI * 2 + n) * 8;
        const y = 470 - t * (120 + n * 9);
        node.setAttribute("transform", `translate(${x} ${y}) scale(${.6 + Math.min(1, t * 3) * .6})`);
        node.setAttribute("opacity", Math.sin(t * Math.PI));
      });
    }, () => {
      flight = 0;
      walker.removeAttribute("transform");
      nod.classList.remove("happy");
    });
  }

  const reveal = (node) => node.scrollIntoView({ block: "start", behavior: still.matches ? "auto" : "smooth" });

  const act = (event) => {
    const hit = event.target.closest("[role=button]");
    if (!hit) return;
    if (hit.classList.contains("th-jar")) pull();
    else if (hit.classList.contains("th-mail") || hit.classList.contains("th-cora")) reveal(box.querySelector(".th-part.write"));
    else if (hit.classList.contains("th-salsa")) {
      clearTimeout(greeting);
      pose(scene.dataset.pose === "wave" ? "hug" : "wave");
      Sound.click();
    } else if (hit.classList.contains("th-lamp")) {
      hit.classList.toggle("off");
      Sound.click();
    } else if (hit.classList.contains("th-owl")) {
      hit.classList.toggle("awake");
      Sound.pop();
    }
  };

  scene.addEventListener("click", act);
  scene.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    act(event);
  });

  box.querySelectorAll("[data-go]").forEach((button) => button.addEventListener("click", () => reveal(box.querySelector(`.th-part.${button.dataset.go}`))));
  jarButton.addEventListener("click", pull);
  box.querySelector(".th-another").addEventListener("click", another);
  box.querySelector(".th-close").addEventListener("click", () => closeNote());
  noteDialog.addEventListener("click", (event) => event.target === noteDialog && closeNote());
  noteDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeNote();
  });

  letter.addEventListener("submit", (event) => {
    event.preventDefault();
    const field = letter.elements.message;
    if (!field.value.trim()) {
      letterState.textContent = "The page is still empty. Write a line or two first.";
      field.focus();
      return;
    }
    if (flight) {
      letterState.textContent = "Cora is still on her way. Give her a few seconds.";
      return;
    }
    flight = 1;
    letterState.textContent = "Folding your letter...";
    letter.classList.add("folding");
    later(() => {
      reveal(box.querySelector(".th-stage"));
      later(deliver, still.matches ? 0 : 500);
    }, still.matches ? 0 : 1000);
    later(() => {
      letter.reset();
      letter.classList.remove("folding");
      letterState.textContent = "Cora has your envelope. This is a demo, so it was not sent or saved.";
    }, still.matches ? 0 : 1900);
  });

  function slots() {
    const list = [];
    const day = new Date();
    for (let step = 1; step <= 21 && list.length < 6; step += 1) {
      day.setDate(day.getDate() + 1);
      const weekday = day.getDay();
      const time = weekday === 6 ? "15.00" : weekday === 0 ? "16.00" : weekday === 2 || weekday === 4 ? "19.30" : "";
      if (time) list.push({ date: day.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }).replace(",", ""), time });
    }
    return list;
  }

  function fillSlots() {
    chosen = "";
    slotList.replaceChildren(...slots().map(({ date, time }) => {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-pressed", "false");
      const top = document.createElement("strong");
      top.textContent = date;
      const low = document.createElement("span");
      low.textContent = `${time} WIB`;
      button.append(top, low);
      button.addEventListener("click", () => {
        chosen = `${date}, ${time} WIB`;
        [...slotList.children].forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
        Sound.click();
      });
      return button;
    }));
  }

  booking.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = ["nickname", "topic", "known", "contact"].map((name) => booking.elements[name]);
    const empty = fields.find((field) => !field.value.trim());
    if (!chosen || empty) {
      bookingState.textContent = chosen ? "A few lines are still empty." : "Pick a time first.";
      (chosen ? empty : slotList.firstElementChild)?.focus();
      return;
    }
    const via = booking.elements.via.value;
    bookingState.textContent = `Waiting for my yes: ${chosen}, ${via.charAt(0).toLowerCase() + via.slice(1)}. This is a demo, so nothing was sent or saved.`;
    booking.reset();
    fillSlots();
    Sound.ding();
  });

  return {
    open(key) {
      box.hidden = key !== "treehouse";
      if (noteDialog.open) noteDialog.close();
      clearTimeout(greeting);
      rest();
      letter.reset();
      booking.reset();
      letterState.textContent = "";
      bookingState.textContent = "";
      if (box.hidden) return;
      fillSlots();
      greet();
    }
  };
})();
