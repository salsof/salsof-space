import { sound } from "../../lib/sound";
import { kept } from "../../lib/kept";
import { supabase } from "../../lib/supabase";
import { lines, plain, pretty } from "../../lib/text";
import { bottles, glass, cork, insideScroll, bottle, sea, curtain, sprig, props, clean, stage, letter, boxOf, gentle } from "./art";

const troubles = {
  wait: "Too many tries on this bottle. Come back in a few minutes.",
  gone: "This bottle has drifted away. Refresh the page.",
  error: "The sea is quiet right now. Try again in a moment."
};

export function createSea(life, real) {
  const groups = real || bottles;
  const keyOf = (person) => person.id || person.name;
  const { setInterval, listen, cleanup } = life;
  const room = document.querySelector("#bottles");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const [opened, dropOpened] = kept("salsof-bottles-opened", new Set());
  cleanup(dropOpened);
  const [tries, dropTries] = kept("salsof-bottles-tries", new Map());
  cleanup(dropTries);
  const [locked, dropLocked] = kept("salsof-bottles-locked", new Map());
  cleanup(dropLocked);
  let run = 0;
  let ticker = 0;
  room.querySelector(".bq-room").innerHTML = `
  <div class="bq-window">${sea}<span class="bq-bar across"></span><span class="bq-bar down"></span></div>
  ${curtain("left")}${curtain("right")}
  <span class="bq-rod"></span>
  <p class="bq-sign"><span>Message</span><em>Bottles</em></p>
  <p class="bq-pin">only your bottle<br>opens for you</p>
  <div class="bq-desk"></div>
  ${sprig}
  <div class="bq-row">
    ${groups.map(bottle).join("")}
    <button type="button" class="bq-bottle bq-empty" data-to="Salsof" aria-label="Write a message to Salsof">
      <span class="bq-figure">${glass()}${cork}</span>
      <span class="bq-tag">To: Salsof<small>write me one</small></span>
    </button>
  </div>
  ${props}`;
  const dialog = room.querySelector(".bq-dialog");
  const part = (selector) => dialog.querySelector(selector);
  const drift = room.querySelector(".bq-drift");
  const move = (node, frames, duration, easing = "cubic-bezier(.45,0,.25,1)", delay = 0) =>
    node.animate(frames, { duration: still.matches ? 1 : duration, delay: still.matches ? 0 : delay, easing, fill: "both" }).finished;
  const figureOf = (key) => room.querySelector(`.bq-bottle[data-to="${key}"] .bq-figure`);
  let held = null;
  function grab(key) {
    held = figureOf(key);
    return boxOf(held);
  }
  function rest() {
    if (held) held.style.visibility = "";
    held = null;
  }
  async function fly(from, target, look = target, duration = 680) {
    const to = boxOf(target);
    const clone = look.cloneNode(true);
    clone.removeAttribute("style");
    clone.classList.add("bq-fly");
    Object.assign(clone.style, { left: `${to.left}px`, top: `${to.top}px`, width: `${to.width}px` });
    target.style.visibility = "hidden";
    dialog.append(clone);
    try {
      await move(clone, [
        { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})` },
        { transform: "none" }
      ], duration, gentle);
    } finally {
      clone.remove();
      target.style.visibility = "";
    }
  }
  function reset() {
    run += 1;
    clearInterval(ticker);
    dialog.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
    dialog.querySelectorAll(".bq-fly").forEach((clone) => clone.remove());
    dialog.classList.remove("leaving");
  }
  function shut() {
    reset();
    if (dialog.open) dialog.close();
    rest();
  }
  async function dismiss() {
    if (!dialog.open || dialog.classList.contains("leaving")) return;
    reset();
    const mine = run;
    dialog.classList.add("leaving");
    const hero = part(".bq-card .bq-figure:not(.bq-name .bq-figure)") ?? part(".bq-holder");
    const home = held;
    const waits = [...dialog.children].map((node) => move(node, [{ opacity: 1 }, { opacity: 0 }], 260, "ease-in"));
    if (hero && home) {
      const from = boxOf(hero);
      const to = boxOf(home);
      const clone = hero.cloneNode(true);
      clone.removeAttribute("style");
      clone.classList.add("bq-fly");
      Object.assign(clone.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px` });
      dialog.append(clone);
      waits.push(move(clone, [
        { transform: "none" },
        { transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width})` }
      ], 560, gentle));
    }
    try {
      await Promise.all(waits);
    } catch {
      return;
    }
    if (mine === run) shut();
  }
  async function show(markup, mode, instant = false) {
    reset();
    const mine = run;
    if (dialog.open && !instant) {
      try {
        await Promise.all([...dialog.children].map((node) => move(node, [{ opacity: 1 }, { opacity: 0 }], 200, "ease-in")));
      } catch {
        return false;
      }
    }
    if (mine !== run) return false;
    dialog.dataset.mode = mode;
    dialog.innerHTML = markup;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    part(".bq-close").focus({ preventScroll: true });
    listen(part(".bq-close"), "click", () => {
      sound.click();
      dismiss();
    });
    if (!instant) [...dialog.children].forEach((node) => move(node, [{ opacity: 0 }, { opacity: 1 }], 420, "ease-out").catch(() => {}));
    return true;
  }
  async function choose(group, from) {
    const shown = await show(`
    <button type="button" class="bq-close">Put it back</button>
    <div class="bq-card">
      <h3 id="bq-name">To: ${group.to}</h3>
      <p class="bq-which">Which one is you?</p>
      <div class="bq-names">
        ${group.people.map((person, at) => `
            <button type="button" class="bq-name" data-at="${at}"${at > 3 ? " hidden" : ""}>
              <span class="bq-figure">${glass(insideScroll(person.ribbon))}${cork}</span>
              <span>${person.name}</span>
            </button>`).join("")}
      </div>
      ${group.people.length > 4 ? `<button type="button" class="bq-back bq-next">More names</button>` : ""}
    </div>`, "ask");
    if (!shown) return;
    if (held) held.style.visibility = "hidden";
    const names = [...dialog.querySelectorAll(".bq-name")];
    let page = 0;
    const next = part(".bq-next");
    if (next) {
      listen(next, "click", () => {
        page = (page + 1) % Math.ceil(names.length / 4);
        names.forEach((name, at) => (name.hidden = Math.floor(at / 4) !== page));
        sound.click();
      });
    }
    names.forEach((button) => {
      const figure = button.querySelector(".bq-figure");
      if (!button.hidden) fly(from, figure).catch(() => {});
      listen(button, "click", () => {
        sound.click();
        pick(group.people[Number(button.dataset.at)], group, boxOf(figure));
      });
    });
  }
  async function check(person, guess) {
    if (!person.id) return clean(guess) === person.answer ? "open" : "wrong";
    try {
      const { data, error } = await supabase.rpc("open_bottle", { bottle_id: person.id, guess });
      if (error) return "error";
      if (data.status === "open") {
        person.message = lines(plain(data.story));
        person.song = plain(data.song);
        person.spotify = /spotify\.com\/(?:intl-\w+\/)?track\/([A-Za-z0-9]{22})/.exec(person.song)?.[1] || "";
        if (person.spotify) person.song = `A song for ${person.name}`;
        person.date = pretty(data.sent);
      }
      return data.status;
    } catch {
      return "error";
    }
  }
  function pick(person, group, from) {
    if (opened.has(keyOf(person)) && person.message) unseal(person, from);
    else ask(person, group, from);
  }
  async function ask(person, group, from) {
    const shown = await show(`
    <button type="button" class="bq-close">Put it back</button>
    <form class="bq-card">
      <span class="bq-figure">${glass(insideScroll(person.ribbon))}${cork}</span>
      <h3 id="bq-name">For ${person.name}</h3>
      <label for="bq-answer">${person.question}</label>
      <input id="bq-answer" type="text" autocomplete="off" maxlength="80" required>
      <button type="submit" class="bq-go">Open the bottle</button>
      <p class="bq-reply" aria-live="polite"></p>
      ${person.id ? "" : `<p class="bq-hint">Demo only: the answer is “${person.answer}”.</p>`}
      ${group.people.length > 1 ? `<button type="button" class="bq-back">Not you? Back to the names</button>` : ""}
    </form>`, "ask");
    if (!shown) return;
    if (held) held.style.visibility = "hidden";
    const figure = part(".bq-card .bq-figure");
    const input = part("#bq-answer");
    const go = part(".bq-go");
    const reply = part(".bq-reply");
    fly(from, figure).catch(() => {});

    listen(part(".bq-back"), "click", () => {
      sound.click();
      choose(group, boxOf(figure));
    });

    const wait = () => {
      clearInterval(ticker);
      const tick = () => {
        const left = Math.ceil((locked.get(keyOf(person)) - Date.now()) / 1000);
        const resting = left > 0;
        input.disabled = resting;
        go.disabled = resting;
        if (resting) {
          reply.textContent = `Take a little breath. Try again in ${left}s.`;
          return;
        }
        clearInterval(ticker);
        reply.textContent = "";
      };
      tick();
      ticker = setInterval(tick, 500);
    };

    if (locked.get(keyOf(person)) > Date.now()) wait();
    else input.focus({ preventScroll: true });

    let busy = false;
    listen(part("form"), "submit", async (event) => {
      event.preventDefault();
      const key = keyOf(person);
      if (busy || locked.get(key) > Date.now()) return;
      const mine = run;
      busy = true;
      go.disabled = true;
      if (person.id) reply.textContent = "Checking...";
      const result = await check(person, input.value);
      busy = false;
      if (mine !== run) return;
      go.disabled = false;
      if (result === "open") {
        tries.delete(key);
        opened.add(key);
        go.disabled = true;
        input.blur();
        unseal(person, boxOf(figure));
        return;
      }
      if (result !== "wrong") {
        reply.textContent = troubles[result] || troubles.error;
        return;
      }
      const count = (tries.get(key) ?? 0) + 1;
      tries.set(key, count % 3);
      sound.zoomOut();
      figure.animate(
        [0, -10, 9, -7, 5, -2, 0].map((angle) => ({ transform: `rotate(${angle}deg)` })),
        { duration: still.matches ? 1 : 700, easing: "ease-in-out" }
      );
      input.select();
      if (count % 3 === 0) {
        locked.set(key, Date.now() + 30000);
        wait();
      } else {
        reply.textContent = `Not quite. ${3 - count} ${3 - count === 1 ? "try" : "tries"} before a short pause.`;
      }
    });
  }
  async function unseal(person, from) {
    const look = document.createElement("span");
    look.className = "bq-figure";
    look.innerHTML = glass(insideScroll(person.ribbon)) + cork;
    if (!(await show(`<button type="button" class="bq-close">Put it back</button>${stage(person.ribbon)}`, "stage"))) return;
    if (held) held.style.visibility = "hidden";
    const mine = run;
    const holder = part(".bq-holder");
    const stopper = part(".bq-holder .bq-cork");
    const scroll = part(".bq-scroll");
    let flat;
    try {
      scroll.style.visibility = "hidden";
      await fly(from, holder, look, 760);
      scroll.style.visibility = "";
      await move(holder, [0, -5, 5, -3, 0].map((angle) => ({ rotate: `${angle}deg` })), 600, "ease-in-out");
      sound.pop();
      move(stopper, [
        { translate: "0 0", rotate: "0deg", opacity: 1 },
        { translate: "26px -74px", rotate: "40deg", opacity: 1, offset: .6 },
        { translate: "62px -40px", rotate: "110deg", opacity: 0 }
      ], 800, "ease-out").catch(() => {});
      await move(scroll, [{ translate: "0 0", rotate: "14deg" }, { translate: "0 -30px", rotate: "0deg" }], 600, "ease-in", 350);
      await move(scroll, [{ translate: "0 -30px", rotate: "0deg" }, { translate: "0 -196px", rotate: "0deg" }], 1500, "cubic-bezier(.2,.4,.3,1)");
      move(holder, [{ translate: "0 0", opacity: 1 }, { translate: "0 70px", opacity: 0 }], 700, "ease-in-out").catch(() => {});
      await move(scroll, [
        { translate: "0 -196px", rotate: "0deg", scale: "1 1" },
        { translate: "0 -130px", rotate: "90deg", scale: "1.2 2.5" }
      ], 900, gentle);
      await move(scroll.querySelector("i"), [{ opacity: 1, translate: "0 0" }, { opacity: 0, translate: "-60px 0" }], 420, "ease-in");
      flat = boxOf(scroll);
    } catch {
      return;
    }
    if (mine === run) unroll(person, flat);
  }
  async function unroll(person, from) {
    if (!(await show(letter(person), "letter", true))) return;
    const sheet = part(".bq-sheet");
    const [top, bottom] = dialog.querySelectorAll(".bq-roll");
    const full = sheet.scrollHeight;
    sheet.style.height = "0px";
    bottom.style.opacity = "0";
    const to = boxOf(top);
    move(part(".bq-close"), [{ opacity: 0 }, { opacity: 1 }], 500, "ease-out").catch(() => {});
    try {
      await move(top, [
        {
          transformOrigin: "0 0",
          transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`
        },
        { transformOrigin: "0 0", transform: "none" }
      ], 560, gentle);
      bottom.style.opacity = "";
      sound.zoomIn();
      await move(sheet, [{ height: "0px" }, { height: `${full}px` }], 1700, "cubic-bezier(.45,0,.15,1)");
    } catch {
      return;
    }
    sheet.style.height = "";
    sheet.getAnimations().forEach((animation) => animation.cancel());
    sound.ding();
  }
  async function write() {
    const shown = await show(`
    <button type="button" class="bq-close">Put it back</button>
    <article class="bq-letter">
      <span class="bq-roll"></span>
      <div class="bq-sheet">
        <form class="bq-paper">
          <h3 id="bq-name">To: Salsof</h3>
          <label for="bq-from">Your name, or leave it blank</label>
          <input id="bq-from" type="text" maxlength="24" autocomplete="off">
          <label for="bq-text">Your message</label>
          <textarea id="bq-text" rows="5" maxlength="400" required></textarea>
          <button type="submit" class="bq-go">Roll it up</button>
          <p class="bq-hint">Only Salsof can read this. In this demo nothing is sent or saved.</p>
        </form>
      </div>
      <span class="bq-roll"></span>
    </article>`, "letter");
    if (!shown) return;
    const sheet = part(".bq-sheet");
    listen(part("form"), "submit", (event) => {
      event.preventDefault();
      if (part("#bq-text").value.trim()) send();
    });
    try {
      await move(sheet, [{ height: "0px" }, { height: `${sheet.scrollHeight}px` }], 900, "cubic-bezier(.45,0,.15,1)");
    } catch {
      return;
    }
    sheet.getAnimations().forEach((animation) => animation.cancel());
  }
  async function send() {
    const sheet = part(".bq-sheet");
    const first = run;
    try {
      await move(sheet, [{ height: `${sheet.offsetHeight}px` }, { height: "0px" }], 900, gentle);
    } catch {
      return;
    }
    if (first !== run) return;
    if (!(await show(`<button type="button" class="bq-close">Close</button>${stage("#a96674")}<p class="bq-sent" id="bq-name" aria-live="polite"></p>`, "stage"))) return;
    const mine = run;
    const stopper = part(".bq-holder .bq-cork");
    const scroll = part(".bq-scroll");
    try {
      move(stopper, [{ opacity: 0 }, { opacity: 0 }], 1).catch(() => {});
      await move(scroll, [
        { translate: "0 -130px", rotate: "90deg", scale: "1.2 2.5" },
        { translate: "0 -196px", rotate: "0deg", scale: "1 1" }
      ], 900, gentle);
      await move(scroll, [{ translate: "0 -196px", rotate: "0deg", scale: "1 1" }, { translate: "0 0", rotate: "14deg", scale: "1 1" }], 1500, gentle);
      await move(stopper, [{ translate: "0 -60px", opacity: 0 }, { translate: "0 0", opacity: 1 }], 450, "ease-in");
      sound.pop();
      part(".bq-sent").textContent = "Your bottle is on its way.";
      await move(part(".bq-stage"), [{ translate: "0 0", rotate: "0deg", opacity: 1 }, { translate: "90px -60px", rotate: "34deg", opacity: 0 }], 900, "ease-in", 900);
    } catch {
      return;
    }
    if (mine !== run) return;
    shut();
    drift.setAttribute("visibility", "visible");
    room.querySelector(".bq-window").scrollIntoView({ block: "nearest", behavior: still.matches ? "auto" : "smooth" });
    sound.ding();
  }
  room.querySelectorAll(".bq-bottle").forEach((button) => {
    listen(button, "click", () => {
      if (dialog.open) return;
      sound.click();
      const group = groups.find((entry) => entry.to === button.dataset.to);
      if (!group) return write();
      const from = grab(group.to);
      if (group.people.length > 1) return choose(group, from);
      pick(group.people[0], group, from);
    });
  });
  listen(dialog, "cancel", (event) => {
    event.preventDefault();
    dismiss();
  });
  listen(dialog, "close", () => !dialog.open && rest());
  listen(dialog, "click", (event) => event.target === dialog && dialog.dataset.mode !== "letter" && dismiss());
  return {
    open(key) {
      room.hidden = key !== "bottles";
      shut();
      drift.setAttribute("visibility", "hidden");
    }
  };
}
