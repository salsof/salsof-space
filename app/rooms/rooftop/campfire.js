import { swap } from "../../lib/swap";
import { sound } from "../../lib/sound";
import { coraSay } from "../../lib/cora";
import { dreams, layouts, phases, balloon, lantern, floating, noteShape, chords, tones, moods, reacted, drifting, phase } from "./art";

export function createCampfire(life, batches) {
  const { setTimeout, listen } = life;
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
  const flock = box.querySelector(".rt-flock");
  const say = box.querySelector(".rt-say");
  const fire = camp.querySelector(".rt-fire");
  const guitar = camp.querySelector(".rt-guitar");
  const reacts = dialog.querySelector(".rt-reacts");
  const notes = camp.querySelector(".rt-notes");
  const title = form.querySelector("h4");
  const hint = box.querySelector(".rt-hint");
  let chord = 0;
  let toasted = 0;
  let toastTimer = 0;
  let sayTimer = 0;
  flock.innerHTML = drifting.map(([x, y, size], index) => `<span style="--x:${x}%;--y:${y}%;--s:${size}px;--tone:${tones[index % tones.length]};--delay:-${(index * 1.3).toFixed(1)}s">${floating()}</span>`).join("");
  let current = 0;
  let sent = 0;
  let thanksTimer = 0;
  const hang = () => {
    dreamsLayer.innerHTML = dreams.map((dream, index) => `
    <button type="button" class="rt-lantern" data-dream="${index}" style="--tone:${dream.tone};--x:${dream.spot[0]}%;--y:${dream.spot[1]}%;--px:${dream.spot[2]}%;--py:${dream.spot[3]}%;--delay:-${index * .7}s">
      ${floating()}
      <span><b>${dream.kind}</b>${dream.title}</span>
    </button>`).join("");
  };
  hang();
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
    sound.click();
    speak("Toasting a marshmallow...", 2200);
    toastTimer = setTimeout(() => {
      fire.classList.remove("toasting");
      toasted += 1;
      const treat = camp.querySelector(".rt-treat");
      treat.classList.remove("ready");
      void treat.getBoundingClientRect();
      treat.classList.add("ready");
      sound.ding();
      speak(toasted === 1 ? "Your first s'more is ready!" : `S'more number ${toasted} is ready!`);
    }, 2200);
  }
  function strum() {
    sound.strum(chords[chord % chords.length]);
    chord += 1;
    if (sound.muted()) speak("Sound is off. Turn it on to hear the guitar.");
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
    listen(node, "click", action);
    listen(node, "keydown", (event) => {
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
    listen(button, "click", () => {
      if (reacted[current].has(mood)) reacted[current].delete(mood);
      else {
        reacted[current].add(mood);
        sound.pop();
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
    sound.pop();
  }
  function readWish(note, from) {
    dialog.style.setProperty("--tone", "#ffdd85");
    dialog.querySelector(".rt-kind").textContent = "A cheer for me";
    dialog.querySelector("h3").textContent = from;
    dialog.querySelector(".rt-why").textContent = note;
    reacts.hidden = true;
    cheer.hidden = true;
    dialog.showModal();
    sound.pop();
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
    listen(button, "click", () => readWish(note, from));
    wishesLayer.append(button);
    if (wishesLayer.children.length > 6) wishesLayer.firstElementChild.remove();
  }
  listen(dreamsLayer, "click", (event) => {
    const button = event.target.closest("[data-dream]");
    if (!button) return;
    current = Number(button.dataset.dream);
    read(dreams[current]);
  });
  listen(cheer, "click", () => {
    dialog.close();
    form.elements.note.value = `Cheering for "${dreams[current].title}"!`;
    form.elements.note.focus();
  });
  listen(box.querySelector(".rt-close"), "click", () => dialog.close());
  listen(dialog, "click", (event) => event.target === dialog && dialog.close());
  listen(form, "submit", (event) => {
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
    sound.ding();
    coraSay("Up it goes!");
    scene.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest" });
  });
  listen(narrow, "change", arrange);
  arrange();
  if (batches?.length > 1) {
    let batch = 0;
    const more = document.createElement("button");
    more.type = "button";
    more.className = "rt-more";
    const name = () => (more.textContent = `More dreams: ${batch + 1} of ${batches.length}`);
    name();
    listen(more, "click", () => {
      batch = (batch + 1) % batches.length;
      swap(dreams, batches[batch]);
      swap(reacted, batches[batch].map(() => new Set()));
      current = 0;
      hang();
      name();
      sound.click();
    });
    hint.after(more);
  }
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
}
