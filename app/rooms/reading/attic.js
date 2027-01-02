import { sound } from "../../lib/sound";
import { coraSay } from "../../lib/cora";
import { gap, air, motif } from "./atticArt";

export function createAttic(life, { books, desk }) {
  const { setInterval, requestAnimationFrame, listen } = life;
  const box = document.querySelector("#writer");
  const attic = box.querySelector(".wr-attic");
  const shelf = box.querySelector(".wr-shelf");
  const row = box.querySelector(".wr-row");
  const caption = box.querySelector(".wr-caption");
  const slider = box.querySelector(".wr-slider");
  const marked = box.querySelector(".wr-marked");
  const drafts = box.querySelector(".wr-drafts");
  const draftNote = box.querySelector(".wr-draft-note");
  const dialog = box.querySelector(".wr-dialog");
  const sheet = box.querySelector(".wr-sheet");
  const heading = box.querySelector("#wr-title");
  const meta = box.querySelector(".wr-meta");
  const typed = box.querySelector(".wr-typed");
  const full = box.querySelector(".wr-full");
  const skip = box.querySelector(".wr-skip");
  const mark = box.querySelector(".wr-mark");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const home = Math.max(0, Math.min(3, books.length - 1));
  let at = home;
  let timer = 0;
  let startX = null;
  let swiped = false;
  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem("salsof-bookmarks")) || [];
  } catch {
    saved = [];
  }
  row.innerHTML = books.map((book, index) => `
  <button type="button" class="wr-book" data-book="${index}" aria-label="${book.title}" style="--t:${book.thick}px;--h:${book.tall}px;--cover:${book.cover};--ink:${book.ink}">
    <span class="wr-box">
      <span class="wr-spine"><i></i><b>${book.title}</b><i></i></span>
      <span class="wr-cover">${motif(book.mark)}<strong>${book.title}</strong><small>salsof</small></span>
      <span class="wr-pages"></span>
      <span class="wr-ribbon"></span>
    </span>
  </button>`).join("");
  drafts.innerHTML = desk.map(([title], index) => `<button type="button" data-draft="${index}">${title}</button>`).join("");
  slider.max = books.length - 1;
  if (!books.length) box.querySelectorAll(".wr-view, .wr-board, .wr-caption, .wr-nav, .wr-hint").forEach((node) => (node.style.display = "none"));
  if (!desk.length) box.querySelector(".wr-desk").style.display = "none";
  function place() {
    const open = parseFloat(getComputedStyle(shelf).getPropertyValue("--w"));
    const before = books.slice(0, at).reduce((sum, book) => sum + book.thick + gap, 0);
    row.style.translate = `${-(before + (open + air) / 2)}px 0`;
  }
  function show() {
    const count = saved.length;
    [...row.children].forEach((button, index) => {
      button.setAttribute("aria-current", String(index === at));
      button.classList.toggle("kept", saved.includes(books[index].title));
    });
    marked.textContent = count ? `${count} bookmarked by you` : "";
  }
  function select(next) {
    if (!books.length) return;
    const index = Math.min(Math.max(next, 0), books.length - 1);
    const changed = index !== at;
    at = index;
    slider.value = at;
    caption.querySelector("strong").textContent = books[at].title;
    caption.querySelector("span").textContent = books[at].date;
    show();
    place();
    if (changed && !still.matches) caption.animate([{ opacity: 0, translate: "0 10px" }, { opacity: 1, translate: "0 0" }], { duration: 420 });
  }
  function finish() {
    clearInterval(timer);
    typed.textContent = books[at].text;
    sheet.classList.remove("typing");
    skip.hidden = true;
  }
  function label() {
    const kept = saved.includes(books[at].title);
    mark.textContent = kept ? "Bookmarked" : "Add bookmark";
    mark.setAttribute("aria-pressed", String(kept));
  }
  function read() {
    const book = books[at];
    heading.textContent = book.title;
    meta.textContent = `${book.date} · reflection`;
    full.textContent = book.text;
    typed.textContent = "";
    label();
    dialog.showModal();
    sound.pop();
    if (still.matches) return finish();
    skip.hidden = false;
    sheet.classList.add("typing");
    let letters = 0;
    clearInterval(timer);
    timer = setInterval(() => {
      letters += 1;
      typed.textContent = book.text.slice(0, letters);
      if (letters >= book.text.length) finish();
    }, 28);
  }
  listen(row, "click", (event) => {
    const button = event.target.closest("[data-book]");
    if (!button || swiped) return;
    const index = Number(button.dataset.book);
    if (index === at) return read();
    sound.click();
    select(index);
  });
  listen(row, "keydown", (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    select(at + step);
    row.children[at].focus({ preventScroll: true });
  });
  listen(shelf, "scroll", () => (shelf.scrollLeft = 0));
  listen(shelf, "pointerdown", (event) => {
    startX = event.clientX;
    swiped = false;
  });
  listen(shelf, "pointerup", (event) => {
    if (startX === null) return;
    const moved = event.clientX - startX;
    startX = null;
    if (Math.abs(moved) < 30) return;
    swiped = true;
    sound.click();
    select(at - Math.sign(moved) * Math.max(1, Math.round(Math.abs(moved) / 60)));
  });
  listen(slider, "input", () => select(Number(slider.value)));
  box.querySelectorAll("[data-step-book]").forEach((button) => listen(button, "click", () => {
    sound.click();
    select(at + Number(button.dataset.stepBook));
  }));
  listen(drafts, "click", (event) => {
    const button = event.target.closest("[data-draft]");
    if (!button) return;
    sound.click();
    const [title, note] = desk[button.dataset.draft];
    draftNote.querySelector("strong").textContent = title;
    draftNote.querySelector("span").textContent = note;
    draftNote.hidden = false;
    [...drafts.children].forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
  });
  listen(skip, "click", finish);
  listen(mark, "click", () => {
    const title = books[at].title;
    const kept = saved.includes(title);
    saved = kept ? saved.filter((other) => other !== title) : [...saved, title];
    try {
      localStorage.setItem("salsof-bookmarks", JSON.stringify(saved));
    } catch {
      mark.title = "Kept for this visit only";
    }
    sound.ding();
    label();
    show();
    if (!kept) coraSay("Saved your page!");
  });
  listen(box.querySelector(".wr-close"), "click", () => dialog.close());
  listen(dialog, "click", (event) => event.target === dialog && dialog.close());
  listen(dialog, "close", () => clearInterval(timer));
  listen(window, "resize", () => !box.hidden && books.length && place());
  return {
    open(key) {
      box.hidden = key !== "reading";
      clearInterval(timer);
      if (dialog.open) dialog.close();
      if (box.hidden) return;
      draftNote.hidden = true;
      [...drafts.children].forEach((other) => other.setAttribute("aria-pressed", "false"));
      attic.classList.add("settling");
      select(home);
      requestAnimationFrame(() => {
        if (books.length) place();
        requestAnimationFrame(() => attic.classList.remove("settling"));
      });
    }
  };
}
