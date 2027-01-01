import { dress } from "../../lib/dress";
import { sound } from "../../lib/sound";
import { bead, blend, charm, potMarkup, repeat, studio } from "./art";
import { beads, charms, chatter, glazes, places, raw, secret, shapes, tunes, works } from "./data";
import * as pieces from "./pieces";

const idle = "Tap anything in the studio. The wheel is warm and ready.";

export function read(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

function keep(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    return;
  }
}

export function curvePoint(share) {
  return [30 + share * 300, 40 + Math.sin(share * Math.PI) * 58];
}

export function createStudio(box, ui) {
  const scene = box.querySelector(".cy-scene");
  const dialogs = Object.fromEntries([...box.querySelectorAll("dialog")].map((node) => [node.dataset.name, node]));
  const small = matchMedia("(max-width: 640px)");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let shape = shapes.lump;
  let drawn = { ...shapes.lump, wide: [...shapes.lump.wide], tone: raw };
  let tone = raw;
  let motif = "plain";
  let morph;
  let strand = [];
  let worked = 0;
  let opening = false;
  let found = read("salsof-clay-charms", []);
  let tags = read("salsof-clay-bracelets", []);
  let pots = read("salsof-clay-pots", []);
  let radio = read("salsof-clay-radio", [true])[0] !== false;
  let beat = 0;
  let player;
  let sayTimer;
  let timers = [];
  let wiggleTimer;

  function speak(words, time = 4200) {
    clearTimeout(sayTimer);
    ui.say(words);
    sayTimer = setTimeout(() => ui.say(idle), time);
  }

  function paint(root) {
    const defs = box.querySelector(".cy-defs defs");
    root.querySelectorAll('[fill^="#"]').forEach((node) => {
      if (node.closest("[data-flat]") || node.closest("defs") || node.closest("text")) return;
      const hex = node.getAttribute("fill").toLowerCase();
      if (hex.length !== 7) return;
      const id = `cy-fill-${hex.slice(1)}`;
      if (!defs.querySelector(`#${id}`)) defs.insertAdjacentHTML("beforeend", `<linearGradient id="${id}" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="${blend(hex, "#ffffff", .26)}"/><stop offset=".5" stop-color="${hex}"/><stop offset="1" stop-color="${blend(hex, "#4a1f1c", .18)}"/></linearGradient>`);
      node.setAttribute("fill", `url(#${id})`);
    });
  }

  function build() {
    scene.setAttribute("viewBox", places[small.matches ? "narrow" : "wide"].view);
    scene.innerHTML = studio(small.matches, radio, pots);
    paint(scene);
    dress(scene, small.matches ? pieces.narrow : pieces.wide);
  }

  function sculpt(form) {
    dialogs.wheel.querySelector(".cy-pot-art").innerHTML = potMarkup(form, "cy-turn", form.tone, motif);
  }

  function settle(next, color) {
    const from = { ...drawn, wide: [...drawn.wide] };
    const began = performance.now();
    const time = still.matches ? 0 : 760;
    cancelAnimationFrame(morph);
    const tick = (now) => {
      const share = time ? Math.max(0, Math.min(1, (now - began) / time)) : 1;
      const eased = share < .5 ? 4 * share ** 3 : 1 - (-2 * share + 2) ** 3 / 2;
      const mix = (a, b) => a + (b - a) * eased;
      drawn = { name: next.name, high: mix(from.high, next.high), wide: from.wide.map((wide, index) => mix(wide, next.wide[index])), rim: mix(from.rim, next.rim), handle: mix(from.handle, next.handle), lid: mix(from.lid, next.lid), spout: mix(from.spout, next.spout), tone: blend(from.tone, color, eased) };
      sculpt(drawn);
      if (share < 1) morph = requestAnimationFrame(tick);
    };
    tick(began);
  }

  function chosen(made, blank) {
    ui.set({ shape: Object.keys(shapes).find((name) => shapes[name] === shape), tone, motif, made, blank });
  }

  function throwPot(nextShape, nextTone) {
    shape = nextShape;
    tone = nextTone;
    settle(shape, tone);
    const glaze = glazes.find((item) => item[1] === tone);
    const pattern = motif === "plain" ? "" : ` with ${motif}`;
    chosen(shape === shapes.lump ? "A soft lump of clay. Pick a shape." : `A ${glaze ? glaze[0].toLowerCase() : "raw clay"} ${shape.name}${pattern}, fresh off the wheel.`, shape === shapes.lump);
  }

  function thread(fresh = false) {
    const line = repeat(61, (n) => {
      const [x, y] = curvePoint(n / 60);
      return `<circle cx="${x}" cy="${y}" r="2.400" fill="#8a5340"/>`;
    });
    const hung = strand.map((index, at) => {
      const [, kind, fill] = beads[index];
      const [x, y] = curvePoint((at + 1) / 15);
      return `<g class="${fresh && at === strand.length - 1 ? "cy-drop" : ""}">${bead(kind, fill, x, y, 1.18)}</g>`;
    }).join("");
    dialogs.beads.querySelector(".cy-strand").innerHTML = line + hung;
    ui.set({ count: strand.length, tagged: "" });
  }

  function shelfOfCharms(fresh) {
    ui.set({ found, fresh: fresh || "" });
  }

  function later(job, time) {
    timers.push(setTimeout(job, still.matches ? 0 : time));
  }

  function rest() {
    timers.forEach(clearTimeout);
    timers = [];
    opening = false;
    const stage = dialogs.boxes.querySelector(".cy-gift");
    stage.classList.remove("open", "shake", "rare");
    stage.querySelector(".cy-confetti").innerHTML = "";
    ui.set({ opening: false });
  }

  function confetti() {
    const colors = ["#b8323f", "#efbd4f", "#e98f98", "#94bcd6", "#9fb57e", "#fffaf0"];
    dialogs.boxes.querySelector(".cy-confetti").innerHTML = repeat(54, (n) => {
      const turn = (n / 54) * Math.PI * 2 + Math.random() * .3;
      const reach = 60 + Math.random() * 120;
      return `<i style="--x:${Math.round(Math.cos(turn) * reach * 1.2)}px;--y:${Math.round(Math.sin(turn) * reach * .8 - 30)}px;--r:${Math.round(Math.random() * 720 - 360)}deg;--c:${colors[n % colors.length]};--w:${n % 3 === 0 ? 10 : 7}px;--h:${n % 3 === 1 ? 14 : 8}px;--o:${n % 4 === 0 ? "50%" : "2px"};animation-delay:${Math.random() * .12}s"></i>`;
    });
  }

  function unwrap() {
    if (opening) return;
    rest();
    opening = true;
    const stage = dialogs.boxes.querySelector(".cy-gift");
    const missing = charms.filter(([id]) => !found.includes(id));
    const hidden = !found.includes(secret[0]) && (!missing.length || Math.random() < .08);
    const pool = missing.length ? missing : charms;
    const [id, name] = hidden ? secret : pool[Math.floor(Math.random() * pool.length)];
    ui.set({ opening: true });
    void stage.offsetWidth;
    stage.classList.add("shake");
    ui.set({ prize: "Something is moving in there..." });
    sound.pop();
    later(() => sound.pop(), 450);
    later(() => {
      sound.pop();
      ui.set({ prize: "Almost..." });
    }, 900);
    later(() => {
      const fresh = !found.includes(id);
      stage.querySelector(".cy-inside").innerHTML = charm(id);
      stage.classList.remove("shake");
      stage.classList.add("open");
      stage.classList.toggle("rare", hidden);
      if (!still.matches) confetti();
      if (fresh) found = [...found, id];
      keep("salsof-clay-charms", found);
      shelfOfCharms(id);
      ui.set({ prize: hidden ? `SECRET! You got ${name}!` : fresh ? `Yay, new one! ${name}!` : `${name} again. Twins!`, opening: false });
      sound.bell();
      if (fresh) sound.clap();
      opening = false;
    }, 1450);
  }

  function play() {
    clearInterval(player);
    sound.hush(radio, 0);
    if (!radio) return;
    player = setInterval(() => {
      tunes[beat % tunes.length].forEach((key) => sound.note(440 * 2 ** ((key - 69) / 12), key < 62 ? .05 : .075));
      beat += 1;
    }, 340);
  }

  function tune() {
    if (sound.muted()) return speak("The sound is off. Turn it on with the button up there.");
    radio = !radio;
    keep("salsof-clay-radio", [radio]);
    sound.click();
    build();
    play();
    speak(radio ? "A little music box for slow afternoons." : "Quiet studio. Only the wheel now.");
    scene.querySelector('[data-open="radio"]').focus({ preventScroll: true });
  }

  function open(name) {
    if (name === "radio") return tune();
    const dialog = dialogs[name];
    ui.now(() => {
      if (name === "kiln") ui.set({ pots });
      if (name === "wheel") throwPot(shape, tone);
      if (name === "beads") {
        thread();
        ui.set({ tags });
      }
      if (name === "shelf") ui.set({ worked });
      if (name === "boxes") {
        rest();
        ui.set({ prize: "Pick it up and see what is inside." });
        shelfOfCharms();
      }
    });
    dialog.showModal();
    dialog.scrollTop = 0;
    sound.zoomIn();
  }

  function act(event) {
    const target = event.target.closest("[data-open]");
    if (target) {
      if (target.dataset.open !== "journal") return open(target.dataset.open);
      sound.click();
      return document.querySelector("#craft").scrollIntoView({ behavior: still.matches ? "auto" : "smooth", block: "start" });
    }
    if (event.target.closest(".cy-girl")) {
      sound.pop();
      return speak(chatter[Math.floor(Math.random() * chatter.length)]);
    }
    if (event.target.closest(".cy-pup")) {
      const pup = scene.querySelector(".cy-pup");
      clearTimeout(wiggleTimer);
      pup.classList.remove("pop");
      void pup.getBoundingClientRect();
      pup.classList.add("pop");
      wiggleTimer = setTimeout(() => pup.classList.remove("pop"), 900);
      sound.bark();
      return speak("Surprise! This box was too comfy.");
    }
  }

  function press(event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    act(event);
  }

  build();
  scene.addEventListener("click", act);
  scene.addEventListener("keydown", press);
  small.addEventListener("change", build);
  play();

  return {
    unwrap,
    shapeTo(key) {
      throwPot(shapes[key], tone === raw ? glazes[0][1] : tone);
      sound.pop();
    },
    glaze(color) {
      throwPot(shape, color);
      sound.pop();
    },
    pattern(next) {
      motif = next;
      throwPot(shape === shapes.lump ? shapes.mug : shape, tone === raw ? glazes[0][1] : tone);
      sound.pop();
    },
    fire() {
      if (shape === shapes.lump) return;
      const key = Object.keys(shapes).find((name) => shapes[name] === shape);
      pots = [{ shape: key, tone, motif }, ...pots].slice(0, 9);
      keep("salsof-clay-pots", pots);
      build();
      ui.set({ made: "Saved. Look for it on the From my wheel shelf.", blank: true, pots });
      sound.ding();
    },
    drop(index) {
      pots = pots.filter((pot, at) => at !== index);
      keep("salsof-clay-pots", pots);
      ui.set({ pots });
      build();
      sound.click();
    },
    pick(index) {
      if (strand.length >= 14) return;
      strand.push(index);
      sound.pop();
      thread(true);
    },
    undo() {
      strand.pop();
      sound.click();
      thread();
    },
    startOver() {
      strand = [];
      sound.click();
      thread();
    },
    retype: () => thread(),
    tie(name) {
      if (strand.length < 4 || !name) return false;
      tags = [{ name, beads: [...strand] }, ...tags].slice(0, 6);
      keep("salsof-clay-bracelets", tags);
      strand = [];
      thread();
      ui.set({ tags, tagged: name });
      sound.ding();
      return true;
    },
    turn(way) {
      worked = (worked + way + works.length) % works.length;
      ui.set({ worked });
      sound.click();
    },
    destroy() {
      clearTimeout(sayTimer);
      clearTimeout(wiggleTimer);
      clearInterval(player);
      sound.hush(false);
      rest();
      cancelAnimationFrame(morph);
      scene.removeEventListener("click", act);
      scene.removeEventListener("keydown", press);
      small.removeEventListener("change", build);
      Object.values(dialogs).forEach((dialog) => dialog.open && dialog.close());
    }
  };
}
