import { sound } from "../../lib/sound";
import { chatter, journals } from "./journals";
import { art, blend, picnic } from "./picnic";

const idle = "Pick a journal, or say hi to us on the blanket.";
const step = .72;

const ease = (value) => (value < .5 ? 4 * value * value * value : 1 - (-2 * value + 2) ** 3 / 2);

export function createTable(box, ui) {
  const scene = box.querySelector(".cf-scene");
  const books = box.querySelector(".cf-books");
  const shelf = box.querySelector(".cf-shelf");
  const strip = box.querySelector(".cf-strip");
  const dialog = box.querySelector(".cf-dialog");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let book = -1;
  let page = 0;
  let drag = null;
  let dragged = false;
  let sayTimer;
  let wiggleTimer;
  let openTimer;
  let moving;
  let closing = false;

  function speak(words, time = 4200) {
    clearTimeout(sayTimer);
    ui.say(words);
    sayTimer = setTimeout(() => ui.say(idle), time);
  }

  function paint(root) {
    const defs = box.querySelector(".cf-defs defs");
    root.querySelectorAll('[fill^="#"]').forEach((node) => {
      if (node.closest("[data-flat]") || node.closest("defs")) return;
      const hex = node.getAttribute("fill").toLowerCase();
      const id = `cf-fill-${hex.slice(1)}`;
      if (!defs.querySelector(`#${id}`)) defs.insertAdjacentHTML("beforeend", `<linearGradient id="${id}" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="${blend(hex, "#ffffff", .3)}"/><stop offset=".5" stop-color="${hex}"/><stop offset="1" stop-color="${blend(hex, "#2d3b52", .2)}"/></linearGradient>`);
      node.setAttribute("fill", `url(#${id})`);
    });
  }

  function pose(amount) {
    const panels = [...strip.children];
    if (!panels.length) return 0;
    const full = panels[0].firstElementChild.offsetWidth;
    let width = 0;
    let edge = 0;
    panels.forEach((panel, at) => {
      const open = ease(Math.min(1, Math.max(0, (amount - at * step) / 1)));
      const face = panel.firstElementChild;
      panel.style.width = `${open * full}px`;
      face.style.transform = `scaleX(${open})`;
      face.style.setProperty("--slant", `${16 + (1 - open) * 30}px`);
      face.style.setProperty("--shade", String((1 - open) * .45));
      width += open * full;
      if (open > 0) edge = width;
    });
    return edge;
  }

  function tween(from, to, time, frame, done) {
    cancelAnimationFrame(moving);
    if (still.matches || time === 0) {
      frame(to);
      if (done) done();
      return;
    }
    const began = performance.now();
    const tick = (now) => {
      const share = Math.min(1, Math.max(0, now - began) / time);
      frame(from + (to - from) * share);
      if (share < 1) moving = requestAnimationFrame(tick);
      else if (done) done();
    };
    moving = requestAnimationFrame(tick);
  }

  const span = () => (strip.children.length - 1) * step + 1;

  function spread(index) {
    book = index;
    const journal = journals[index];
    const panel = (face, extra = "") => `<li class="cf-panel ${extra}"><div class="cf-face">${face}</div></li>`;
    const cover = panel(`<h4>${journal.name}</h4><p>${journal.line}</p><span>swipe to unfold</span>`, "cf-cover");
    const pages = journal.pages.map((item, at) => panel(`<button type="button" data-page="${at}" aria-label="Read ${item.title}">${art(item.art)}<b>${item.title}</b><small>${item.note}</small></button>`)).join("");
    const end = panel(`<h4>The end</h4><p>More pages are on the way.</p>`, "cf-cover");
    shelf.style.setProperty("--tone", journal.tone);
    shelf.querySelector("h3").textContent = journal.name;
    shelf.hidden = false;
    strip.innerHTML = cover + pages + end;
    strip.scrollLeft = 0;
    pose(0);
    ui.press(index);
    speak(`${journal.name}, unfolding.`);
    const total = span();
    tween(0, total, total * 340, (amount) => {
      pose(amount);
      shelf.style.setProperty("--open", String(Math.min(1, amount / 1.2)));
    });
    sound.pop();
    openTimer = setTimeout(() => book === index && shelf.scrollIntoView({ behavior: still.matches ? "auto" : "smooth", block: "nearest" }), 420);
  }

  function collapse(done) {
    const total = span();
    const reach = Math.max(0, strip.scrollWidth - strip.clientWidth);
    const slide = strip.scrollLeft;
    const fit = strip.clientWidth - 40;
    let clicked = strip.children.length;
    closing = true;
    tween(0, 1, reach ? 420 : 0, (share) => (strip.scrollLeft = slide + (reach - slide) * ease(share)), () => {
      tween(total, 0, total * 330, (amount) => {
        const edge = pose(amount);
        strip.scrollLeft = Math.max(0, edge - fit);
        shelf.style.setProperty("--open", String(Math.min(1, amount / 1.2)));
        const left = Math.max(0, Math.ceil((amount - 1) / step) + 1);
        if (left < clicked) {
          clicked = left;
          if (left > 0) sound.click();
        }
      }, () => {
        closing = false;
        shelf.hidden = true;
        strip.innerHTML = "";
        done();
      });
    });
  }

  function unfold(index) {
    if (closing || index === book) return;
    if (book === -1) return spread(index);
    ui.press(index);
    collapse(() => spread(index));
  }

  function fold() {
    if (closing || book === -1) return;
    speak("Folding it back, page by page.");
    ui.press(-1);
    collapse(() => {
      book = -1;
      books.scrollIntoView({ behavior: still.matches ? "auto" : "smooth", block: "nearest" });
    });
  }

  function read(at) {
    const journal = journals[book];
    page = (at + journal.pages.length) % journal.pages.length;
    const item = journal.pages[page];
    dialog.style.setProperty("--tone", journal.tone);
    const picture = item.photo ? `<img class="cf-photo" src="${item.photo}" alt="">` : art(item.art);
    ui.leaf(`<p class="cf-from">${journal.name}${item.real ? "" : "<em>sample</em>"}</p>${picture}<h4>${item.title}</h4><p class="cf-note">${item.note}</p>${item.list ? `<dl class="cf-kit">${item.list.map(([name, use]) => `<dt>${name}</dt><dd>${use}</dd>`).join("")}</dl>` : `<p class="cf-more">${item.more}</p>`}<p class="cf-number">${page + 1} of ${journal.pages.length}</p>`);
    if (!dialog.open) dialog.showModal();
    sound.click();
  }

  function act(event) {
    if (event.target.closest(".cf-girl")) {
      sound.pop();
      return speak(chatter[Math.floor(Math.random() * chatter.length)]);
    }
    if (event.target.closest(".cf-pup")) {
      const pup = scene.querySelector(".cf-pup");
      clearTimeout(wiggleTimer);
      pup.classList.remove("wiggle");
      void pup.getBoundingClientRect();
      pup.classList.add("wiggle");
      wiggleTimer = setTimeout(() => pup.classList.remove("wiggle"), 900);
      sound.bark();
      return speak("Cora was only helping with the ribbon.");
    }
  }

  function press(event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    act(event);
  }

  function grab(event) {
    dragged = false;
    if (event.pointerType === "mouse") drag = { x: event.clientX, left: strip.scrollLeft };
  }

  function move(event) {
    if (!drag) return;
    const moved = event.clientX - drag.x;
    if (Math.abs(moved) > 6) dragged = true;
    strip.scrollLeft = drag.left - moved;
  }

  const drop = () => (drag = null);

  function choose(event) {
    const button = event.target.closest("[data-page]");
    if (button && !dragged) read(Number(button.dataset.page));
  }

  scene.innerHTML = picnic();
  paint(scene);
  scene.addEventListener("click", act);
  scene.addEventListener("keydown", press);
  strip.addEventListener("pointerdown", grab);
  strip.addEventListener("click", choose);
  addEventListener("pointermove", move);
  addEventListener("pointerup", drop);

  return {
    unfold,
    fold,
    slide(way) {
      strip.scrollBy({ left: way * strip.querySelector(".cf-face").offsetWidth, behavior: still.matches ? "auto" : "smooth" });
      sound.click();
    },
    turn: (way) => read(page + way),
    destroy() {
      [sayTimer, wiggleTimer, openTimer].forEach(clearTimeout);
      cancelAnimationFrame(moving);
      scene.removeEventListener("click", act);
      scene.removeEventListener("keydown", press);
      strip.removeEventListener("pointerdown", grab);
      strip.removeEventListener("click", choose);
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", drop);
      shelf.hidden = true;
      strip.innerHTML = "";
      if (dialog.open) dialog.close();
    }
  };
}
