const Mixtape = (() => {
  const box = document.querySelector("#mixtape");
  const host = document.querySelector("#room");
  const shelf = box.querySelector(".mx-shelf");
  const float = box.querySelector(".mx-float");
  const dial = box.querySelector(".mx-dial");
  const deck = box.querySelector(".mx-deck");
  const stage = box.querySelector(".mx-stage");
  const big = box.querySelector(".mx-big");
  const wave = box.querySelector(".mx-wave");
  const play = box.querySelector(".mx-play");
  const list = box.querySelector(".mx-tracks");
  const form = box.querySelector(".mx-form");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const gentle = "cubic-bezier(.3,.9,.3,1)";
  const length = 30;

  const icons = {
    focus: "M3 13v-1a9 9 0 0118 0v1h-2.500v-1a6.500 6.500 0 00-13 0v1z|M3 13h5v8H5a2 2 0 01-2-2z|M16 13h5v6a2 2 0 01-2 2h-3z",
    sleep: "M14 3a9.500 9.500 0 106.500 15A8 8 0 0114 3z|M18.500 3l.800 2.200 2.200.800-2.200.800-.800 2.200-.800-2.200-2.200-.800 2.200-.800z",
    blue: "M7 15a4 4 0 01.500-8 5.500 5.500 0 0110.500 1.500 3.300 3.300 0 01-.500 6.500z|M7.500 17l2 .500-1.300 4-2-.500z|M12.500 17l2 .500-1.300 4-2-.500z|M17.500 17l2 .500-1.300 4-2-.500z",
    hype: "M13 2L5 13h6l-1 9 9-12h-6z",
    concert: "M3 7h18v4a2 2 0 000 4v3H3v-3a2 2 0 000-4zM14.200 9v1.800h1.600V9zM14.200 12v1.800h1.600V12zM14.200 15v1.500h1.600V15z",
    butterfly: "M11.200 11C10 5 3 1.500 2.500 8c-.200 3.500 2.500 5 6 5-3.500.500-4.500 4-2.500 6.500s4.500 1 5.200-2.500z|M12.800 11c1.200-6 8.200-9.500 8.700-3 .200 3.500-2.500 5-6 5 3.500.500 4.500 4 2.500 6.500s-4.500 1-5.200-2.500z|M11.300 8h1.400v12h-1.400z|M8.500 4l.900-.700 3 4-.900.700z|M15.500 4l-.900-.700-3 4 .900.700z"
  };

  const tapes = [
    { name: "Focus Mode", icon: "focus", shell: "#bad797", ink: "#3e2723", band: ["#5d0703", "#ffedac"], when: "Deadlines, lab reports, late revisions", line: "Headphones on, world off.", story: "A sample story: this is the tape I put on when the to-do list looks scary. Familiar songs keep me company without pulling my eyes off the screen.", tracks: [["the 1", "Taylor Swift"], ["lowkey", "NIKI"], ["Circles", "SEVENTEEN"], ["13", "LANY"], ["deja vu", "Olivia Rodrigo"]] },
    { name: "Before I Sleep", icon: "sleep", shell: "#ffedac", ink: "#3e2723", band: ["#282b4a", "#f4c9d6"], when: "Lights off, alarm set", line: "Soft songs for a quiet head.", story: "A sample story: the last tape of the day. It helps me put the day down, even the messy ones.", tracks: [["Sweet Nothing", "Taylor Swift"], ["Oceans & Engines", "NIKI"], ["Home", "SEVENTEEN"], ["Daylight", "Taylor Swift"], ["Super Far", "LANY"]] },
    { name: "Blue Hours", icon: "blue", shell: "#545a8c", ink: "#282b4a", band: ["#bad797", "#f4c9d6"], when: "Rainy rides home", line: "For the days I just want to feel it.", story: "A sample story: some days do not need fixing. I let this one play until the heavy part passes.", tracks: [["drivers license", "Olivia Rodrigo"], ["All Too Well", "Taylor Swift"], ["Malibu Nights", "LANY"], ["Backburner", "NIKI"], ["Don't Wanna Cry", "SEVENTEEN"]] },
    { name: "Hype Me Up", icon: "hype", shell: "#7d130c", ink: "#5d0703", band: ["#ffedac", "#bad797"], when: "Right before presenting", line: "Turn it up, we are going in.", story: "A sample story: three minutes of this and I walk into the room a little taller.", tracks: [["good 4 u", "Olivia Rodrigo"], ["Super", "SEVENTEEN"], ["Shake It Off", "Taylor Swift"], ["HOT", "SEVENTEEN"], ["get him back!", "Olivia Rodrigo"]] },
    { name: "Concert Era", icon: "concert", shell: "#4a2f2a", ink: "#3e2723", band: ["#f4c9d6", "#ffedac"], when: "Ticket wars and lightsticks", line: "I lost my voice and I would do it again.", story: "A sample story: the queue, the outfit planning, the first beat. This tape takes me straight back to the crowd.", tracks: [["Very Nice", "SEVENTEEN"], ["Cruel Summer", "Taylor Swift"], ["ILYSB", "LANY"], ["vampire", "Olivia Rodrigo"], ["La La Lost You", "NIKI"]] },
    { name: "Butterflies Era", icon: "butterfly", shell: "#f4c9d6", ink: "#5d0703", band: ["#5d0703", "#bad797"], when: "Smiling at nothing", line: "You know the feeling.", story: "A sample story: everything sounded like it was written about one person. I am keeping the tape, not the name.", tracks: [["Enchanted", "Taylor Swift"], ["Every Summertime", "NIKI"], ["Darl+ing", "SEVENTEEN"], ["so american", "Olivia Rodrigo"], ["Mean It", "Lauv and LANY"]] }
  ];

  let serial = 0;
  let held = 0;
  let open_ = false;
  let turn = 0;
  let tilt = 0;
  let drag = null;
  let song = 0;
  let time = 0;
  let clock = 0;
  let busy = false;
  let station = 0;
  let waiting = 0;

  const glyph = (name) => icons[name].split("|").map((shape) => `<path fill-rule="evenodd" d="${shape}"/>`).join("");

  const reel = (x) => `
    <g class="mx-reel">
      <circle cx="${x}" cy="98" r="19" fill="#fff8e8"/>
      <circle cx="${x}" cy="98" r="10.500" fill="#2a1d24"/>
      ${[0, 60, 120, 180, 240, 300].map((angle) => `<rect x="${x - 2}" y="87" width="4" height="6" rx="1" fill="#fff8e8" transform="rotate(${angle} ${x} 98)"/>`).join("")}
    </g>`;

  const screw = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#d9d2c6"/><path d="M${x - 2.500} ${y - 2.500}l5 5M${x + 2.500} ${y - 2.500}l-5 5" stroke="#7d746b" stroke-width="1.200"/>`;

  const face = (tape, flipped) => {
    const id = `mx${(serial += 1)}`;
    const [first, second] = tape.band;
    return `<svg viewBox="0 0 320 200" aria-hidden="true">
      <defs>
        <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".32" stop-color="#fff" stop-opacity=".04"/><stop offset=".68" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>
        <clipPath id="${id}w"><rect x="76" y="74" width="168" height="48" rx="24"/></clipPath>
        <clipPath id="${id}l"><rect x="24" y="18" width="272" height="124" rx="10"/></clipPath>
      </defs>
      <rect width="320" height="200" rx="11" fill="${tape.shell}"/>
      <g clip-path="url(#${id}l)">
        <rect x="24" y="18" width="272" height="124" fill="#fff8e6"/>
        <rect x="24" y="66" width="272" height="44" fill="${first}"/>
        <rect x="24" y="110" width="272" height="13" fill="${second}"/>
        <rect x="24" y="123" width="272" height="5" fill="${first}"/>
      </g>
      <path d="M62 44h212M62 57h212" stroke="#d9c9ae" stroke-width="1"/>
      <rect x="33" y="28" width="22" height="22" rx="5" fill="${tape.ink}"/>
      <text x="44" y="45" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="600" font-size="14" fill="#fff8e6">${flipped ? "B" : "A"}</text>
      <text x="66" y="42" font-family="Gaegu, cursive" font-weight="700" font-size="22" fill="${tape.ink}">${flipped ? "made by salsof" : tape.name}</text>
      <g transform="translate(262 24) scale(1.050)" fill="${tape.ink}">${glyph(tape.icon)}</g>
      <rect x="76" y="74" width="168" height="48" rx="24" fill="#2a1d24"/>
      <g clip-path="url(#${id}w)">
        <circle cx="108" cy="98" r="${flipped ? 27 : 38}" fill="#6a4636"/>
        <circle cx="212" cy="98" r="${flipped ? 38 : 27}" fill="#6a4636"/>
        <rect x="134" y="82" width="52" height="32" rx="4" fill="#e9e1d4" fill-opacity=".22"/>
        <path d="M140 108v5M148 108v5M156 106v7M164 108v5M172 108v5M180 108v5" stroke="#fff8e8" stroke-width="1" stroke-opacity=".7"/>
      </g>
      ${reel(108)}${reel(212)}
      <text x="34" y="139" font-family="Poppins, sans-serif" font-size="7" letter-spacing="2" fill="#3e2723">SALSOF MIX</text>
      <text x="286" y="139" text-anchor="end" font-family="Poppins, sans-serif" font-size="7" letter-spacing="2" fill="#3e2723">60 MIN</text>
      <path d="M58 200l15-44h174l15 44z" fill="#000" fill-opacity=".16"/>
      <g fill="#2a1d24"><circle cx="100" cy="180" r="7"/><circle cx="220" cy="180" r="7"/><rect x="126" y="178" width="10" height="11" rx="2"/><rect x="184" y="178" width="10" height="11" rx="2"/></g>
      ${screw(13, 13)}${screw(307, 13)}${screw(13, 187)}${screw(307, 187)}${screw(160, 169)}
      <rect width="320" height="200" rx="11" fill="url(#${id}g)"/>
      <path d="M36 0h46L30 200H2z" fill="#fff" opacity=".09"/>
    </svg>`;
  };

  const cassette = (tape) => `
    <span class="mx-tape" style="--shell:${tape.shell}">
      <span class="mx-core"></span><span class="mx-core two"></span><span class="mx-core three"></span>
      <span class="mx-edge top"></span><span class="mx-edge bottom"></span><span class="mx-edge left"></span><span class="mx-edge right"></span>
      <span class="mx-face front">${face(tape, false)}</span>
      <span class="mx-face back">${face(tape, true)}</span>
    </span>`;

  float.innerHTML = tapes.map((tape, index) => `
    <button type="button" class="mx-slot" data-tape="${index}" style="--i:${index}" aria-label="Open the ${tape.name} tape">
      <span class="mx-shade"></span>
      <span class="mx-bob">${cassette(tape)}</span>
      <span class="mx-tag"><strong>${tape.name}</strong><small>${tape.tracks.length} songs</small></span>
    </button>`).join("");
  const stations = ["Focus", "Sleep", "Blue", "Hype", "Concert", "Butterflies"];
  dial.innerHTML = `
    <button type="button" class="mx-knob" data-step="-1" aria-label="Previous station"></button>
    <div class="mx-glass">
      <span class="mx-needle" aria-hidden="true"></span>
      ${tapes.map((tape, index) => `<button type="button" class="mx-station" data-tape="${index}" aria-label="Open the ${tape.name} tape">${stations[index]}</button>`).join("")}
    </div>
    <button type="button" class="mx-knob" data-step="1" aria-label="Next station"></button>`;

  const gigs = [
    ["SEVENTEEN", "Sample tour", "Sample venue, Sample city", "Sample date", "The lights turned into one big ocean and I forgot how tired my legs were.", "Singing along with strangers"],
    ["NIKI", "Sample tour", "Sample venue, Sample city", "Sample date", "A softer night. I went in calm and came out a little teary and very happy.", "The acoustic part"],
    ["LANY", "Sample tour", "Sample venue, Sample city", "Sample date", "We queued for hours, ate snacks on the floor, and it was all part of the fun.", "The last song"]
  ];
  box.querySelector(".mx-stubs").innerHTML = gigs.map(([artist, tour, venue, date, story, moment]) => `
    <li class="mx-ticket">
      <div class="mx-pass">
        <small>${tour}</small>
        <strong>${artist}</strong>
        <span>${venue}</span>
        <p>${story}</p>
        <em>Best moment: ${moment}</em>
      </div>
      <div class="mx-tear"><b>Admit one</b><i aria-hidden="true"></i><span>${date}</span></div>
    </li>`).join("");

  const slots = [...float.querySelectorAll(".mx-slot")];
  const move = (node, frames, duration, delay = 0, fill = "backwards") =>
    node.animate(frames, { duration: still.matches ? 1 : duration, delay: still.matches ? 0 : delay, easing: gentle, fill });

  const stamp = (seconds) => `0:${String(Math.floor(seconds)).padStart(2, "0")}`;

  function paint() {
    const bars = wave.children;
    const done = Math.round((time / length) * bars.length);
    [...bars].forEach((bar, index) => bar.classList.toggle("done", index < done));
    box.querySelector(".mx-now").textContent = stamp(time);
  }

  function pause() {
    clearInterval(clock);
    clock = 0;
    deck.classList.remove("playing");
    play.setAttribute("aria-label", "Play");
  }

  function resume() {
    clearInterval(clock);
    deck.classList.add("playing");
    play.setAttribute("aria-label", "Pause");
    clock = setInterval(() => {
      if (host.hidden) return pause();
      time += 0.25;
      if (time >= length) cue(song + 1);
      else paint();
    }, 250);
  }

  function cue(next) {
    const tracks = tapes[held].tracks;
    song = (next + tracks.length) % tracks.length;
    time = 0;
    const [title, artist] = tracks[song];
    box.querySelector(".mx-title").textContent = title;
    box.querySelector(".mx-artist").textContent = artist;
    [...list.children].forEach((row, index) => row.firstElementChild.setAttribute("aria-current", String(index === song)));
    wave.innerHTML = Array.from({ length: 44 }, (_, at) => {
      const height = 20 + Math.abs(Math.sin(at * 0.9 + held) * Math.sin(at * 0.37 + song * 2)) * 80;
      return `<i style="--h:${Math.round(height)}%"></i>`;
    }).join("");
    paint();
  }

  function rotate() {
    big.firstElementChild.style.transform = `perspective(1100px) rotateX(${tilt}deg) rotateY(${turn}deg)`;
  }

  function fill(index) {
    const tape = tapes[index];
    big.innerHTML = cassette(tape);
    stage.setAttribute("aria-label", `${tape.name} cassette. Drag or use the arrow keys to turn it.`);
    box.querySelector(".mx-name").textContent = tape.name;
    box.querySelector(".mx-line").textContent = tape.line;
    box.querySelector(".mx-huge").textContent = tape.name;
    box.querySelector(".mx-why").textContent = tape.story;
    box.querySelector(".mx-facts").innerHTML = [["Mood", tape.name], ["When I play it", tape.when], ["Songs", tape.tracks.length], ["Sides", "A and B"]]
      .map(([term, value]) => `<div><dt>${term}</dt><dd>${value}</dd></div>`).join("");
    box.querySelector(".mx-gigs").hidden = tape.icon !== "concert";
    list.innerHTML = tape.tracks.map(([title, artist], at) => `<li><button type="button" data-song="${at}"><span>${String(at + 1).padStart(2, "0")}</span><strong>${title}</strong><em>${artist}</em></button></li>`).join("");
    deck.style.setProperty("--tone", tape.shell);
  }

  function tune(index) {
    station = (index + tapes.length) % tapes.length;
    dial.style.setProperty("--at", station);
    dial.querySelectorAll(".mx-station").forEach((button, at) => button.classList.toggle("tuned", at === station));
    slots.forEach((slot, at) => slot.classList.toggle("on", at === station));
  }

  const untune = () => slots.forEach((slot) => slot.classList.remove("on"));

  function select(index) {
    if (busy || open_) return;
    busy = true;
    held = index;
    const slot = slots[index];
    const from = slot.querySelector(".mx-tape").getBoundingClientRect();
    Sound.pop();
    slots.forEach((other, at) => other !== slot && move(other, [{ opacity: 1, translate: "0 0" }, { opacity: 0, translate: `${(at - index) * 90}px ${(at - index) * 30}px` }], 320, 0, "forwards"));
    move(dial, [{ opacity: 1 }, { opacity: 0 }], 260, 0, "forwards");
    setTimeout(() => {
      open_ = true;
      busy = false;
      fill(index);
      shelf.hidden = true;
      untune();
      deck.hidden = false;
      host.classList.add("mx-open");
      host.scrollTop = 0;
      form.hidden = false;
      form.reset();
      box.querySelector(".mx-thanks").hidden = true;
      cue(0);
      const to = big.getBoundingClientRect();
      const dx = from.left + from.width / 2 - (to.left + to.width / 2);
      const dy = from.top + from.height / 2 - (to.top + to.height / 2);
      move(big, [{ transform: `translate(${dx}px, ${dy}px) scale(${slot.querySelector(".mx-tape").offsetWidth / big.offsetWidth})` }, { transform: "none" }], 800);
      const inner = big.firstElementChild;
      inner.style.transition = "none";
      turn = 40;
      tilt = 4;
      rotate();
      void inner.offsetWidth;
      inner.style.transition = "";
      turn = 344;
      tilt = -6;
      rotate();
      [...deck.querySelectorAll(".mx-rise")].forEach((node, at) => move(node, [{ opacity: 0, translate: "0 26px" }, { opacity: 1, translate: "0 0" }], 520, 420 + at * 90));
      stage.focus({ preventScroll: true });
    }, still.matches ? 0 : 340);
  }

  function reset() {
    pause();
    clearTimeout(waiting);
    untune();
    open_ = false;
    busy = false;
    drag = null;
    deck.hidden = true;
    shelf.hidden = false;
    host.classList.remove("mx-open");
    [...slots, dial].forEach((node) => node.getAnimations().forEach((animation) => animation.cancel()));
  }

  function back() {
    reset();
    Sound.click();
    host.scrollTop = 0;
    slots.forEach((slot, at) => move(slot, [{ opacity: 0, translate: "0 30px" }, { opacity: 1, translate: "0 0" }], 460, at * 60));
    slots[held].focus({ preventScroll: true });
  }

  float.addEventListener("click", (event) => {
    const button = event.target.closest("[data-tape]");
    if (button) select(Number(button.dataset.tape));
  });
  dial.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    clearTimeout(waiting);
    if (button.dataset.step) {
      Sound.click();
      return tune(station + Number(button.dataset.step));
    }
    tune(Number(button.dataset.tape));
    waiting = setTimeout(() => select(station), still.matches ? 0 : 450);
  });
  ["pointerover", "focusin"].forEach((type) => dial.addEventListener(type, (event) => {
    const button = event.target.closest("[data-tape]");
    if (button) tune(Number(button.dataset.tape));
  }));
  dial.addEventListener("pointerleave", untune);
  slots.forEach((slot, at) => slot.addEventListener("pointerenter", () => {
    tune(at);
    untune();
  }));

  stage.addEventListener("pointerdown", (event) => {
    drag = { x: event.clientX, y: event.clientY, turn, tilt };
    stage.setPointerCapture(event.pointerId);
    stage.classList.add("held");
  });
  stage.addEventListener("pointermove", (event) => {
    if (!drag) return;
    turn = drag.turn + (event.clientX - drag.x) * 0.7;
    tilt = Math.max(-35, Math.min(35, drag.tilt - (event.clientY - drag.y) * 0.3));
    rotate();
  });
  ["pointerup", "pointercancel"].forEach((type) => stage.addEventListener(type, () => {
    drag = null;
    stage.classList.remove("held");
  }));
  stage.addEventListener("keydown", (event) => {
    const step = { ArrowLeft: [-30, 0], ArrowRight: [30, 0], ArrowUp: [0, 10], ArrowDown: [0, -10] }[event.key];
    if (!step) return;
    event.preventDefault();
    turn += step[0];
    tilt = Math.max(-35, Math.min(35, tilt + step[1]));
    rotate();
  });

  play.addEventListener("click", () => {
    Sound.click();
    if (clock) pause();
    else resume();
  });
  box.querySelectorAll("[data-skip]").forEach((button) => button.addEventListener("click", () => {
    Sound.click();
    cue(song + Number(button.dataset.skip));
  }));
  wave.addEventListener("click", (event) => {
    const area = wave.getBoundingClientRect();
    time = Math.max(0, Math.min(length - 0.25, ((event.clientX - area.left) / area.width) * length));
    paint();
  });
  list.addEventListener("click", (event) => {
    const button = event.target.closest("[data-song]");
    if (!button) return;
    Sound.click();
    cue(Number(button.dataset.song));
    resume();
  });
  box.querySelector(".mx-back").addEventListener("click", back);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = form.elements.song.value.trim();
    if (!title) return form.elements.song.focus();
    const note = box.querySelector(".mx-thanks");
    const name = form.elements.from.value.trim() || "a kind stranger";
    note.querySelector("strong").textContent = title;
    note.querySelector("span").textContent = `from ${name}, for the ${tapes[held].name} tape`;
    note.hidden = false;
    form.hidden = true;
    Sound.ding();
    Cora.say("Ooh, a new song!");
  });

  addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !open_ || host.hidden || event.target.matches?.("input, textarea")) return;
    event.stopPropagation();
    back();
  }, true);

  return {
    open(key) {
      box.hidden = key !== "mixtape";
      reset();
      tune(0);
      untune();
    }
  };
})();
