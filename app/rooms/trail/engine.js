import { dress } from "../../lib/dress";
import { kept } from "../../lib/kept";
import { sound } from "../../lib/sound";
import { build, panorama, shape } from "./art";
import { chatter, finds, hellos, hikes, LEAD, peaks, rivers, salsaLines, START, TOP } from "./data";
import { clamp, mix, progress, smooth, xAt } from "./geometry";
import { pieces } from "./pieces";

const space = "http://www.w3.org/2000/svg";

const shapes = {
  heart: `<path d="M0 6C-12 -2 -9 -12 0 -6C9 -12 12 -2 0 6Z" fill="#e8747a"/>`,
  needle: `<path d="M-2 -8Q5 0 0 9Q-4 0 -2 -8Z" fill="#4c7d62"/>`,
  spark: `<path d="M0 -8L2 -2L8 0L2 2L0 8L-2 2L-8 0L-2 -2Z" fill="#ffd27a"/>`,
  drop: `<circle r="4" fill="#eef8f2"/>`
};

export function createHike(box, ui, mark = "") {
  const room = box.closest("#room");
  const climb = box.querySelector(".tl-climb");
  const view = box.querySelector(".tl-view");
  const scene = box.querySelector(".tl-scene");
  const bag = box.querySelector(".tl-bag");
  const dialogs = Object.fromEntries([...box.querySelectorAll("dialog")].map((node) => [node.dataset.name, node]));
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const [stamps, dropStamps] = kept(`salsof-trail-stamps${mark}`, new Set());
  const [pocket, dropPocket] = kept("salsof-trail-pocket", new Set());
  const shown = new Set();
  const timers = new Set();
  let scale = 1;
  let viewW = 1000;
  let viewH = 760;
  let travel = 3000;
  let now = 0;
  let goal = 0;
  let frame = 0;
  let glide = 0;
  let noisy = true;
  let cleared = false;
  let live = true;
  let told = false;
  let sayTimer;
  let sniffTimer;
  let birdTimer;
  let fireTimer;
  let knockTimer;
  let culled = -1e9;
  let stepCount = 0;
  let lastStep = 0;
  let turn = 0;
  let lens = 0;
  let facing = [1, 1];
  try {
    noisy = localStorage.getItem("salsof-trail-sound") !== "off";
  } catch {}

  const parts = build(scene, pocket, shown);
  dress(scene, pieces);

  function later(run, time) {
    const timer = setTimeout(() => {
      timers.delete(timer);
      run();
    }, time);
    timers.add(timer);
  }

  function speak(words, time = 3800) {
    clearTimeout(sayTimer);
    ui.say(words, true);
    sayTimer = setTimeout(() => ui.say(words, false), time);
  }

  function hud() {
    ui.hud({ stamps: [...stamps], cleared, pocket: pocket.size });
    parts.signs.forEach((sign, index) => sign.classList.toggle("done", stamps.has(index)));
  }

  function stops() {
    return [0, ...hikes.map((hike) => progress(hike.y)), 1];
  }

  function buttons() {
    const marks = stops();
    const next = marks.findIndex((mark) => mark > goal + .012);
    ui.nav({
      label: next < 0 ? "Walk back down" : next === marks.length - 1 ? "Climb to the summit" : `Climb to post ${next}`,
      turn: next < 0,
      down: !(goal < .012 || next < 0)
    });
  }

  function reach() {
    if (cleared) return;
    if (now > .985 && stamps.size === hikes.length) {
      cleared = true;
      box.classList.add("clear");
      hud();
      sound.bell();
      sound.birds();
      speak("You made it. The mist is clearing. Try the telescope.", 6000);
    } else if (now > .985 && !told) {
      told = true;
      const left = hikes.length - stamps.size;
      speak(`Still misty. ${left} ${left > 1 ? "stamps" : "stamp"} left. Tap the summit sign to go back.`, 6000);
    } else if (now < .9) told = false;
  }

  function sniff(index) {
    shown.add(index);
    parts.finds[index].classList.add("out");
    parts.finds[index].setAttribute("tabindex", "0");
    parts.cora.classList.add("sniffing");
    sound.pop();
    clearTimeout(sniffTimer);
    sniffTimer = setTimeout(() => parts.cora.classList.remove("sniffing"), 1800);
    speak(`${chatter[index % chatter.length]} Tap it to keep it.`);
  }

  function print(who, x, y, angle) {
    const side = (stepCount % 2 ? 1 : -1) * (who ? 13 : 9);
    const paw = `<ellipse cx="0" cy="2" rx="4.6" ry="4"/><circle cx="-4.6" cy="-4" r="2"/><circle cx="0" cy="-5.6" r="2"/><circle cx="4.6" cy="-4" r="2"/>`;
    const boot = `<ellipse cx="0" cy="-4" rx="5" ry="6.5"/><ellipse cx="0" cy="7" rx="4" ry="3.6"/>`;
    const holder = document.createElementNS(space, "g");
    holder.setAttribute("transform", `translate(${(x + side).toFixed(1)} ${y.toFixed(1)}) rotate(${angle})`);
    holder.innerHTML = `<g class="tl-mark" fill="#a9865a" opacity=".75">${who ? paw : boot}</g>`;
    parts.prints.append(holder);
    holder.firstChild.animate([{ scale: 0 }, { scale: 1.1, offset: .05 }, { scale: 1, offset: .75 }, { scale: 0 }], { duration: 4200, fill: "forwards" }).finished.then(() => holder.remove(), () => holder.remove());
    while (parts.prints.childElementCount > 36) parts.prints.firstChild.remove();
  }

  function footfall(charY, salsaX, coraX, coraY, rising) {
    const count = Math.floor(charY / 44);
    if (count === stepCount) return;
    stepCount = count;
    if (now > .93 || now < .004) return;
    print(0, salsaX, charY - 2, rising ? 0 : 180);
    print(1, coraX, coraY - 2, rising ? 0 : 180);
    const time = performance.now();
    if (!noisy || time - lastStep < 230) return;
    lastStep = time;
    sound.step(rivers.some((river) => Math.abs(charY - river) < 66));
  }

  function cull(camera) {
    if (Math.abs(camera - culled) < 40) return;
    culled = camera;
    parts.bands.forEach((node) => (node.style.display = Number(node.dataset.to) < camera - 120 || Number(node.dataset.from) > camera + viewH + 220 ? "none" : ""));
  }

  function burst(x, y, kind, total = 5) {
    for (let n = 0; n < total; n += 1) {
      const holder = document.createElementNS(space, "g");
      holder.setAttribute("transform", `translate(${(x + (n - total / 2) * 12).toFixed(0)} ${y.toFixed(0)})`);
      holder.innerHTML = `<g>${shapes[kind]}</g>`;
      parts.fx.append(holder);
      const fall = kind === "needle" ? 70 + Math.random() * 40 : -48 - Math.random() * 44;
      holder.firstChild.animate([{ translate: "0 0", scale: .4, rotate: "0deg" }, { translate: `${(n - total / 2) * 7}px ${fall * .7}px`, scale: 1.15, offset: .6 }, { translate: `${(n - total / 2) * 12}px ${fall}px`, scale: 0, rotate: `${(n % 2 ? 1 : -1) * 160}deg` }], { duration: 900 + n * 70, easing: "ease-out", fill: "forwards" }).finished.then(() => holder.remove(), () => holder.remove());
    }
  }

  function hop(node, high = 30) {
    if (still.matches) return;
    node.animate([{ translate: "0 0", scale: "1 1" }, { translate: "0 0", scale: "1.08 .9", offset: .14 }, { translate: `0 ${-high}px`, scale: ".95 1.07", offset: .46 }, { translate: "0 0", scale: "1.07 .92", offset: .78 }, { translate: "0 0", scale: "1 1" }], { duration: 560, easing: "ease-in-out" });
  }

  function jump(index) {
    const node = scene.querySelector(`[data-fish="${index}"]`);
    if (!node || node.getAnimations().length) return;
    const way = index ? 1 : -1;
    node.animate([{ translate: `${-30 * way}px 8px`, rotate: `${-60 * way}deg`, opacity: 0 }, { translate: `${-18 * way}px -30px`, rotate: `${-34 * way}deg`, opacity: 1, offset: .2 }, { translate: "0 -56px", rotate: "0deg", opacity: 1, offset: .5 }, { translate: `${18 * way}px -30px`, rotate: `${34 * way}deg`, opacity: 1, offset: .8 }, { translate: `${30 * way}px 8px`, rotate: `${60 * way}deg`, opacity: 0 }], { duration: 950, easing: "linear" });
    const { e, f } = node.parentNode.transform.baseVal[0].matrix;
    burst(e, f, "drop", 4);
    if (noisy && live) sound.splash();
  }

  function touch(node) {
    const kind = node.dataset.act;
    const edges = node.getBoundingClientRect();
    const spot = new DOMPoint(edges.x + edges.width / 2, edges.y).matrixTransform(parts.world.getScreenCTM().inverse());
    if (kind === "tree") {
      node.animate([{ rotate: "0deg" }, { rotate: "-7deg" }, { rotate: "6deg" }, { rotate: "-3deg" }, { rotate: "0deg" }], { duration: 620 });
      burst(spot.x, spot.y + 30, "needle", 6);
      sound.pop();
    } else if (kind === "salsa") {
      hop(parts.hops[0], 34);
      burst(spot.x, spot.y - 6, "heart", 3);
      speak(salsaLines[turn++ % salsaLines.length]);
      sound.click();
    } else if (kind === "cora") {
      hop(parts.hops[1], 40);
      burst(spot.x, spot.y - 6, "heart", 5);
      parts.cora.classList.add("happy");
      later(() => parts.cora.classList.remove("happy"), 1800);
      speak("Woof! Tail status: very happy.");
      sound.bark();
    } else if (kind === "critter") {
      hop(node, node.dataset.kind === "frog" ? 44 : 26);
      burst(spot.x, spot.y - 4, "heart", 3);
      const words = hellos[node.dataset.kind];
      speak(words[turn++ % words.length]);
      sound.pop();
    } else if (kind === "tent") {
      node.classList.toggle("lit");
      speak(node.classList.contains("lit") ? "Lantern on. Cozy in there." : "Lantern off. Shh, nap time.");
      sound.click();
    } else if (kind === "fire") {
      node.classList.add("flare");
      later(() => node.classList.remove("flare"), 1500);
      burst(spot.x, spot.y + 20, "spark", 8);
      speak("Crackle crackle. Warm hands.");
      sound.crackle();
    } else if (kind === "hiker") {
      node.classList.add("hi");
      later(() => node.classList.remove("hi"), 2200);
      speak("Camper: \"Hot cocoa? The summit is that way.\"", 4600);
      sound.ding();
    } else if (kind === "water") jump(Number(node.dataset.river));
  }

  function draw() {
    const charY = mix(START, TOP, now);
    const end = smooth(clamp((now - .9) / .1));
    const salsaX = mix(xAt(charY), 548, end);
    const coraY = mix(Math.max(TOP, charY - LEAD), TOP + 6, end);
    const coraX = mix(xAt(coraY), 424, end);
    const anchor = mix(.46, .64, clamp(now * 6));
    const camera = charY - viewH * anchor;
    const moving = goal - now;
    [charY, coraY].forEach((y, who) => {
      const lean = xAt(y - 60) - xAt(y + 60);
      if (end > .6) facing[who] = who ? 1 : -1;
      else if (Math.abs(lean) > 6) facing[who] = Math.sign(lean) * (moving < -.002 ? -1 : 1);
    });
    const busy = Math.abs(moving) > .0004;
    const stride = charY / 21;
    parts.world.setAttribute("transform", `translate(0 ${(-camera).toFixed(1)})`);
    parts.salsa.setAttribute("transform", `translate(${salsaX.toFixed(1)} ${charY.toFixed(1)})`);
    parts.cora.setAttribute("transform", `translate(${coraX.toFixed(1)} ${coraY.toFixed(1)})`);
    parts.faces.forEach((face, who) => face.setAttribute("transform", `scale(${facing[who]} 1)`));
    parts.step.setAttribute("transform", busy && !still.matches ? `translate(0 ${(-Math.abs(Math.sin(stride)) * 7).toFixed(1)}) rotate(${(Math.sin(stride) * 2.6).toFixed(2)})` : "");
    parts.cora.classList.toggle("trot", busy);
    cull(camera);
    if (busy) footfall(charY, salsaX, coraX, coraY, moving > 0);
    finds.forEach((find, index) => !shown.has(index) && coraY <= find.y + 30 && now > .001 && sniff(index));
    reach();
  }

  function tick() {
    const gap = goal - now;
    now = still.matches || Math.abs(gap) < .0006 ? goal : now + gap * .14;
    draw();
    frame = now === goal ? 0 : requestAnimationFrame(tick);
    if (!frame) draw();
  }

  function wake() {
    if (!frame) frame = requestAnimationFrame(tick);
  }

  function top() {
    return climb.getBoundingClientRect().top - room.getBoundingClientRect().top + room.scrollTop;
  }

  function scrolled() {
    if (!live) return;
    goal = clamp(room.scrollTop / (top() + travel));
    buttons();
    wake();
  }

  function layout() {
    if (!live) return;
    const width = view.clientWidth;
    const height = room.clientHeight;
    if (!width || !height) return;
    scale = Math.min(width / 640, height / 760);
    viewW = width / scale;
    viewH = height / scale;
    travel = Math.max(2200, (START - TOP) * scale * .95);
    culled = -1e9;
    view.style.height = `${height}px`;
    climb.style.height = `${height + travel}px`;
    scene.setAttribute("viewBox", `${500 - viewW / 2} 0 ${viewW} ${viewH}`);
    scrolled();
    draw();
  }

  function halt() {
    cancelAnimationFrame(glide);
    glide = 0;
  }

  function walk(mark) {
    halt();
    const from = room.scrollTop;
    const to = mark <= 0 ? 0 : mark * (top() + travel);
    const length = still.matches ? 1 : clamp(Math.abs(to - from) * .9, 700, 2200);
    let began;
    const move = (time) => {
      began ??= time;
      const share = clamp((time - began) / length);
      room.scrollTop = mix(from, to, share < .5 ? 4 * share ** 3 : 1 - (-2 * share + 2) ** 3 / 2);
      glide = share < 1 ? requestAnimationFrame(move) : 0;
    };
    glide = requestAnimationFrame(move);
    sound.click();
  }

  function openBoard(index) {
    const dialog = dialogs.board;
    const fresh = !stamps.has(index);
    ui.board(index, fresh);
    const board = dialog.querySelector(".tl-board");
    board.classList.remove("open", "stamped");
    parts.signs[index].classList.add("knock");
    sound.pop();
    later(() => sound.pop(), 190);
    clearTimeout(knockTimer);
    knockTimer = setTimeout(() => {
      parts.signs[index].classList.remove("knock");
      if (!live) return;
      dialog.showModal();
      dialog.scrollTop = 0;
      knockTimer = setTimeout(() => {
        board.classList.add("open");
        sound.zoomIn();
        knockTimer = setTimeout(() => {
          board.classList.add("stamped");
          if (!fresh) return;
          stamps.add(index);
          sound.ding();
          hud();
          reach();
        }, 800);
      }, 260);
    }, 430);
  }

  function pickUp(index) {
    if (pocket.has(index) || !shown.has(index)) return;
    const find = finds[index];
    const node = parts.finds[index];
    const from = node.getBoundingClientRect();
    const to = bag.getBoundingClientRect();
    const flyer = document.createElement("span");
    flyer.className = "tl-flyer";
    flyer.innerHTML = `<svg viewBox="-24 -24 48 48">${shape(find)}</svg>`;
    flyer.style.left = `${from.x + from.width / 2 - 24}px`;
    flyer.style.top = `${from.y + from.height / 2 - 24}px`;
    box.append(flyer);
    pocket.add(index);
    node.classList.add("taken");
    node.setAttribute("tabindex", "-1");
    sound.click();
    const dx = to.x + to.width / 2 - (from.x + from.width / 2);
    const dy = to.y + to.height / 2 - (from.y + from.height / 2);
    const done = () => {
      flyer.remove();
      if (!live) return;
      hud();
      bag.classList.remove("bump");
      void bag.offsetWidth;
      bag.classList.add("bump");
      sound.ding();
    };
    flyer.animate([{ transform: "translate(0, 0) scale(1.2)" }, { transform: `translate(${dx * .4}px, ${dy * .4 - 90}px) scale(1.5) rotate(160deg)`, offset: .45 }, { transform: `translate(${dx}px, ${dy}px) scale(.45) rotate(360deg)` }], { duration: still.matches ? 1 : 820, easing: "cubic-bezier(.45, 0, .25, 1)", fill: "forwards" }).finished.then(done, done);
    speak(`${find.name} is in your pocket.`);
  }

  function aim(index, glideTo = true) {
    lens = (index + peaks.length) % peaks.length;
    const pan = dialogs.scope.querySelector(".tl-pan");
    const glass = dialogs.scope.querySelector(".tl-glass");
    pan.classList.toggle("free", !glideTo);
    pan.style.transform = `translateX(${glass.clientWidth / 2 - (peaks[lens].x / 2000) * pan.offsetWidth}px)`;
    ui.lens(lens);
  }

  function openScope() {
    if (!cleared) return speak("Too misty to see anything. Collect every stamp first.");
    if (!peaks.length) return speak("No wishlist peaks yet.");
    dialogs.scope.showModal();
    dialogs.scope.querySelector(".tl-pan").innerHTML ||= panorama();
    aim(0, false);
    sound.zoomIn();
  }

  function act(event) {
    const node = event.target.closest("[data-act]");
    if (!node) return;
    if (!["board", "find", "scope", "summit"].includes(node.dataset.act)) return touch(node);
    const index = Number(node.dataset.index);
    if (node.dataset.act === "board") openBoard(index);
    else if (node.dataset.act === "find") pickUp(index);
    else if (node.dataset.act === "scope") openScope();
    else {
      const missing = hikes.findIndex((_, at) => !stamps.has(at));
      if (missing < 0) speak("Summit reached. The telescope is all yours.");
      else walk(progress(hikes[missing].y));
    }
  }

  function key(event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    act(event);
  }

  function campfire() {
    clearTimeout(fireTimer);
    fireTimer = setTimeout(() => {
      if (noisy && live && !document.hidden && Math.abs(mix(START, TOP, now) - 2500) < 340) sound.crackle(.5);
      if (live && !document.hidden) jump(Math.abs(mix(START, TOP, now) - rivers[1]) < 500 ? 1 : 0);
      campfire();
    }, 2600 + Math.random() * 2200);
  }

  function chirp() {
    clearTimeout(birdTimer);
    birdTimer = setTimeout(() => {
      if (noisy && live && !document.hidden) sound.birds();
      chirp();
    }, 3200 + Math.random() * 4200);
  }

  function nature() {
    ui.noisy(noisy);
    sound.ambient("water", noisy ? .45 : 0);
    sound.hush(noisy, .14);
  }

  function resize() {
    layout();
    if (dialogs.scope.open) aim(lens, false);
  }

  scene.addEventListener("click", act);
  scene.addEventListener("keydown", key);
  room.addEventListener("scroll", scrolled, { passive: true });
  room.addEventListener("wheel", halt, { passive: true });
  room.addEventListener("touchstart", halt, { passive: true });
  addEventListener("resize", resize);
  hud();
  nature();
  chirp();
  campfire();
  const opening = requestAnimationFrame(() => {
    layout();
    buttons();
  });

  return {
    climbUp: () => walk(stops().find((mark) => mark > goal + .012) ?? 0),
    walkDown: () => walk([...stops()].reverse().find((mark) => mark < goal - .012) ?? 0),
    openPocket() {
      ui.slots(finds.map((_, index) => (pocket.has(index) ? "kept" : shown.has(index) ? "seen" : "hidden")));
      dialogs.pocket.showModal();
      sound.pop();
    },
    toggleSound() {
      noisy = !noisy;
      try {
        localStorage.setItem("salsof-trail-sound", noisy ? "on" : "off");
      } catch {}
      nature();
    },
    closeBoard: () => clearTimeout(knockTimer),
    turn(way) {
      aim(lens + way);
      sound.click();
    },
    arrow(event) {
      if (event.key === "ArrowRight") aim(lens + 1);
      if (event.key === "ArrowLeft") aim(lens - 1);
    },
    swipe(way) {
      aim(lens + way);
    },
    destroy() {
      live = false;
      halt();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(opening);
      [sayTimer, sniffTimer, birdTimer, fireTimer, knockTimer].forEach(clearTimeout);
      timers.forEach(clearTimeout);
      scene.removeEventListener("click", act);
      scene.removeEventListener("keydown", key);
      room.removeEventListener("scroll", scrolled);
      room.removeEventListener("wheel", halt);
      room.removeEventListener("touchstart", halt);
      removeEventListener("resize", resize);
      Object.values(dialogs).forEach((dialog) => dialog.open && dialog.close());
      box.querySelectorAll(".tl-flyer").forEach((flyer) => flyer.remove());
      sound.ambient("water", 0);
      sound.hush(false);
      dropStamps();
      dropPocket();
    }
  };
}
