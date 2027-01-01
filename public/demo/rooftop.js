const Rooftop = (() => {
  const box = document.querySelector("#rooftop");
  const host = document.querySelector("#room");
  const scene = box.querySelector(".rt-scene");
  const camp = box.querySelector(".rt-camp");
  const clock = box.querySelector(".rt-clock");
  const dreamsLayer = box.querySelector(".rt-dreams");
  const wishesLayer = box.querySelector(".rt-wishes");
  const form = box.querySelector(".rt-form");
  const thanks = box.querySelector(".rt-thanks");
  const dialog = box.querySelector(".rt-dialog");
  const cheer = box.querySelector(".rt-cheer");
  const narrow = matchMedia("(max-width: 640px)");

  const dreams = [
    { kind: "Career", title: "Build something people use", tone: "#e8835f", spot: [11, 20, 18, 3], why: "I want to open an app on a stranger's phone and see that it saved them ten minutes." },
    { kind: "Study", title: "A master's degree abroad", tone: "#d9728c", spot: [27, 46, 50, 12], why: "Somewhere with four seasons, a big library, and classmates who see problems differently." },
    { kind: "Travel", title: "A concert night in Seoul", tone: "#e8b64c", spot: [42, 14, 82, 4], why: "To sing along in a crowd that knows every word, then walk home far too happy." },
    { kind: "Skill", title: "Play one whole song", tone: "#9f86c7", spot: [58, 42, 18, 50], why: "Just one, from the first chord to the last, next to a campfire like this one." },
    { kind: "Career", title: "Lead a team that feels safe", tone: "#6fae95", spot: [73, 17, 50, 59], why: "A team where asking a question is normal and nobody has to pretend to understand." },
    { kind: "Travel", title: "See the northern lights", tone: "#6f9fd6", spot: [89, 45, 82, 51], why: "I want to stand somewhere very cold and be completely quiet for a while." }
  ];

  const layouts = {
    wide: { view: "0 0 900 370", ground: 240, spots: { "trees-l": [-6, 120], "trees-r": [770, 120], gazebo: [396, 288, .95], tent: [108, 332, 1], van: [592, 166, .86], log: [326, 352, .9], guitar: [224, 352, .9], fire: [512, 348, 1], smores: [336, 310, .7], treat: [336, 270, 1] } },
    narrow: { view: "0 0 440 540", ground: 262, spots: { "trees-l": [-34, 170], "trees-r": [318, 162], gazebo: [220, 322, .94], tent: [76, 418, .74], van: [224, 293, .66], log: [166, 510, .85], guitar: [68, 512, .9], fire: [340, 510, 1], smores: [176, 472, .65], treat: [176, 434, 1] } }
  };

  const phases = {
    morning: "Morning sky",
    day: "Daytime sky",
    sunset: "Twilight sky",
    night: "Night sky"
  };

  const balloon = () => `<svg class="rt-balloon" viewBox="0 0 60 82" aria-hidden="true"><path class="rt-shell" d="M30 2C47 2 58 14 58 30C58 44 47 53 39 63Q36 67 30 67T21 63C13 53 2 44 2 30C2 14 13 2 30 2z"/><path class="rt-shine" d="M30 2C17 8 10 19 11 32C12 46 21 56 25 66L28 66.500C24 54 20 44 20 31C20 17 23 8 30 2zM30 2C43 8 50 19 49 32C48 46 39 56 35 66L32 66.500C36 54 40 44 40 31C40 17 37 8 30 2z"/><ellipse cx="15" cy="21" rx="4.500" ry="10" transform="rotate(28 15 21)" fill="#fff" opacity=".4"/><path fill="#8a5a3c" d="M23 65q0 5 2 8l1.500-.500q-2-4-2-7.500zM37 65q0 5-2 8l-1.500-.500q2-4 2-7.500z"/><rect x="22" y="71" width="16" height="11" rx="4.500" fill="#c4956a"/><rect x="21" y="71" width="18" height="4" rx="2" fill="#a9744f"/></svg>`;
  const lantern = () => `<svg class="rt-box" viewBox="0 0 60 76" aria-hidden="true"><path d="M9 7Q30 0 51 7Q57 9 56 16L49 62Q48 68 42 69H18Q12 68 11 62L4 16Q3 9 9 7z" fill="url(#rt-paperlight)"/><path d="M42 5q6 1 9 2q6 2 5 9l-7 46q-1 6-7 7z" fill="#e2793f" opacity=".35"/><path d="M9 7Q30 0 51 7Q30 15 9 7z" fill="#ffe9b0" opacity=".8"/><rect x="18" y="66" width="24" height="5" rx="2.500" fill="#a9683f"/><ellipse cx="30" cy="57" rx="11" ry="10" fill="#fffbe4" opacity=".7"/><path class="rt-fire-tip" fill="#ff9a4d" d="M30 64c4 4 6 7 4 10q-1.500 2-4 2t-4-2c-2-3 0-6 4-10z"/></svg>`;
  const floating = () => balloon() + lantern();
  const noteShape = "M36 22l46-12v56c0 7-7 12-15 12s-13-4-13-10 7-12 15-12c2 0 3 0 5 1V31l-30 8v39c0 7-7 12-15 12s-13-4-13-10 7-12 15-12c2 0 3 0 5 1z";
  const chords = [[130.81, 164.81, 196, 261.63, 329.63], [98, 123.47, 146.83, 196, 246.94, 392], [110, 164.81, 220, 261.63, 329.63], [87.31, 130.81, 174.61, 220, 261.63, 349.23]];
  const tones = ["#e8835f", "#d9728c", "#e8b64c", "#9f86c7", "#6fae95", "#6f9fd6"];
  const flock = box.querySelector(".rt-flock");
  const say = box.querySelector(".rt-say");
  const fire = camp.querySelector(".rt-fire");
  const guitar = camp.querySelector(".rt-guitar");
  const reacts = dialog.querySelector(".rt-reacts");
  const moods = [["💗", "Love this dream"], ["✨", "Rooting for you"], ["👏", "You can do it"], ["🥹", "Me too"]];
  const reacted = dreams.map(() => new Set());
  const notes = camp.querySelector(".rt-notes");
  const title = form.querySelector("h4");
  const hint = box.querySelector(".rt-hint");
  let chord = 0;
  let toasted = 0;
  let toastTimer = 0;
  let sayTimer = 0;

  const drifting = [[5, 74, 22], [51, 80, 18], [95, 68, 20], [22, 84, 14], [35, 9, 14], [66, 8, 15], [67, 78, 14], [82, 85, 18]];
  flock.innerHTML = drifting.map(([x, y, size], index) => `<span style="--x:${x}%;--y:${y}%;--s:${size}px;--tone:${tones[index % tones.length]};--delay:-${(index * 1.3).toFixed(1)}s">${floating()}</span>`).join("");

  let current = 0;
  let sent = 0;
  let thanksTimer = 0;

  dreamsLayer.innerHTML = dreams.map((dream, index) => `
    <button type="button" class="rt-lantern" data-dream="${index}" style="--tone:${dream.tone};--x:${dream.spot[0]}%;--y:${dream.spot[1]}%;--px:${dream.spot[2]}%;--py:${dream.spot[3]}%;--delay:-${index * .7}s">
      ${floating()}
      <span><b>${dream.kind}</b>${dream.title}</span>
    </button>`).join("");

  const meadow = camp.querySelector(".rt-meadow");

  function landscape(width, top, height) {
    const pickets = Array.from({ length: Math.ceil((width + 2400) / 24) }, (_, index) => `<path d="M${index * 24 - 1222} ${top + 6}V${top - 28}q5-10 10 0V${top + 6}z"/>`).join("");
    const rails = `<rect x="-1230" y="${top - 22}" width="${width + 2460}" height="6" rx="3"/><rect x="-1230" y="${top - 8}" width="${width + 2460}" height="6" rx="3"/>`;
    meadow.innerHTML = `<g class="rt-fence">${pickets}${rails}</g><rect class="rt-grass" x="-1240" y="${top}" width="${width + 2480}" height="${height - top}"/>`;
  }

  function arrange() {
    const layout = narrow.matches ? layouts.narrow : layouts.wide;
    camp.setAttribute("viewBox", layout.view);
    const [, , width, height] = layout.view.split(" ").map(Number);
    landscape(width, layout.ground, height);
    Object.entries(layout.spots).forEach(([name, [x, y, size = 1]]) => camp.querySelector(`.rt-${name}`).setAttribute("transform", `translate(${x} ${y}) scale(${size})`));
  }

  function phase(hour) {
    if (hour >= 5 && hour < 10) return "morning";
    if (hour >= 10 && hour < 16) return "day";
    if (hour >= 16 && hour < 19) return "sunset";
    return "night";
  }

  function paint(hour) {
    const name = phase(hour);
    const thing = hour >= 18 || hour < 5 ? "lantern" : "balloon";
    host.dataset.sky = name;
    host.dataset.float = thing;
    clock.textContent = `${phases[name]}, following your clock`;
    title.textContent = `Send up a ${thing} for me`;
    hint.textContent = `tap a ${thing} to read a dream, and try the fire and the guitar`;
  }

  function speak(words, time = 2600) {
    clearTimeout(sayTimer);
    say.textContent = words;
    say.hidden = false;
    sayTimer = setTimeout(() => (say.hidden = true), time);
  }

  function toast() {
    if (fire.classList.contains("toasting")) return;
    fire.classList.add("toasting");
    Sound.click();
    speak("Toasting a marshmallow...", 2200);
    toastTimer = setTimeout(() => {
      fire.classList.remove("toasting");
      toasted += 1;
      const treat = camp.querySelector(".rt-treat");
      treat.classList.remove("ready");
      void treat.getBoundingClientRect();
      treat.classList.add("ready");
      Sound.ding();
      speak(toasted === 1 ? "Your first s'more is ready!" : `S'more number ${toasted} is ready!`);
    }, 2200);
  }

  function strum() {
    Sound.strum(chords[chord % chords.length]);
    chord += 1;
    if (Sound.muted) speak("Sound is off. Turn it on to hear the guitar.");
    guitar.classList.remove("strummed");
    void guitar.getBoundingClientRect();
    guitar.classList.add("strummed");
    const [, x, y] = guitar.getAttribute("transform").match(/translate\((\S+) (\S+)\)/);
    [-30, 6, 36].forEach((dx, index) => {
      const note = document.createElementNS("http://www.w3.org/2000/svg", "g");
      note.setAttribute("transform", `translate(${Number(x) + dx} ${Number(y) - 150 - index * 9}) scale(.22)`);
      note.innerHTML = `<path d="${noteShape}" style="animation-delay:${index * .12}s"/>`;
      notes.append(note);
      setTimeout(() => note.remove(), 1700);
    });
  }

  [[fire, toast], [guitar, strum]].forEach(([node, action]) => {
    node.addEventListener("click", action);
    node.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      action();
    });
  });

  function showReactions() {
    reacts.querySelectorAll("button").forEach((button) => {
      const pressed = reacted[current].has(button.dataset.mood);
      button.setAttribute("aria-pressed", String(pressed));
      button.querySelector("b").textContent = pressed ? "1" : "";
    });
  }

  reacts.replaceChildren(...moods.map(([mood, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.mood = mood;
    button.title = label;
    button.setAttribute("aria-label", label);
    button.innerHTML = `<span>${mood}</span><b></b>`;
    button.addEventListener("click", () => {
      if (reacted[current].has(mood)) reacted[current].delete(mood);
      else {
        reacted[current].add(mood);
        Sound.pop();
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) button.querySelector("span").animate([{ translate: "0 0" }, { translate: "0 -7px" }, { translate: "0 0" }], { duration: 360, easing: "ease-out" });
      }
      showReactions();
    });
    return button;
  }));

  function read(dream) {
    dialog.style.setProperty("--tone", `color-mix(in srgb, ${dream.tone} 45%, #fff6e8)`);
    dialog.querySelector(".rt-kind").textContent = dream.kind;
    dialog.querySelector("h3").textContent = dream.title;
    dialog.querySelector(".rt-why").textContent = dream.why;
    reacts.hidden = false;
    showReactions();
    cheer.hidden = false;
    dialog.showModal();
    Sound.pop();
  }

  function readWish(note, from) {
    dialog.style.setProperty("--tone", "#ffdd85");
    dialog.querySelector(".rt-kind").textContent = "A cheer for me";
    dialog.querySelector("h3").textContent = from;
    dialog.querySelector(".rt-why").textContent = note;
    reacts.hidden = true;
    cheer.hidden = true;
    dialog.showModal();
    Sound.pop();
  }

  function release(note, from) {
    const button = document.createElement("button");
    const slot = sent % 6;
    sent += 1;
    button.type = "button";
    button.className = "rt-wish";
    button.setAttribute("aria-label", `Cheer from ${from}`);
    button.style.setProperty("--x", `${[19, 81, 35, 65, 50, 8][slot]}%`);
    button.style.setProperty("--y", `${[80, 82, 88, 86, 79, 90][slot]}%`);
    button.style.setProperty("--tone", tones[slot]);
    button.innerHTML = floating();
    button.addEventListener("click", () => readWish(note, from));
    wishesLayer.append(button);
    if (wishesLayer.children.length > 6) wishesLayer.firstElementChild.remove();
  }

  dreamsLayer.addEventListener("click", (event) => {
    const button = event.target.closest("[data-dream]");
    if (!button) return;
    current = Number(button.dataset.dream);
    read(dreams[current]);
  });
  cheer.addEventListener("click", () => {
    dialog.close();
    form.elements.note.value = `Cheering for "${dreams[current].title}"!`;
    form.elements.note.focus();
  });
  box.querySelector(".rt-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => event.target === dialog && dialog.close());
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = form.elements.note.value.trim();
    if (!note) return form.elements.note.focus();
    const from = form.elements.from.value.trim() || "A kind stranger";
    release(note, from);
    form.reset();
    thanks.textContent = `Your ${host.dataset.float} is up. Thank you for cheering!`;
    thanks.hidden = false;
    clearTimeout(thanksTimer);
    thanksTimer = setTimeout(() => (thanks.hidden = true), 4000);
    Sound.ding();
    Cora.say("Up it goes!");
    scene.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest" });
  });
  narrow.addEventListener("change", arrange);
  arrange();

  return {
    open(key) {
      box.hidden = key !== "rooftop";
      if (dialog.open) dialog.close();
      clearTimeout(toastTimer);
      clearTimeout(sayTimer);
      fire.classList.remove("toasting");
      camp.querySelector(".rt-treat").classList.remove("ready");
      notes.replaceChildren();
      say.hidden = true;
      if (box.hidden) {
        delete host.dataset.sky;
        delete host.dataset.float;
        return;
      }
      thanks.hidden = true;
      form.reset();
      paint(new Date().getHours());
    }
  };
})();
