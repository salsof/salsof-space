const Writer = (() => {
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

  const art = {
    cloud: "M30 70a18 18 0 0 1-2-36 24 24 0 0 1 45-6 21 21 0 0 1 1 42z",
    drop: "M50 8C68 34 80 49 80 64a30 30 0 0 1-60 0C20 49 32 34 50 8z",
    moon: "M60 8a42 42 0 1 0 32 62C62 76 40 46 60 8z",
    cup: "M20 30h52v10h6a15 15 0 0 1 0 30h-9c-5 11-14 18-23 18-15 0-26-18-26-58zM72 50v10h6a5 5 0 0 0 0-10z",
    leaf: "M86 14C40 12 14 38 16 68l-6 18 8 3 6-16c34 8 62-18 62-59z",
    star: "M50 8l12.5 26.5L91 38 70 58l5.5 29L50 73 24.5 87 30 58 9 38l28.500-3.500z",
    heart: "M50 86C18 66 8 48 10 33c3-19 29-26 40-7 11-19 37-12 40 7 2 15-8 33-40 53z"
  };

  const books = [
    { title: "Learning to lead softly", date: "March 2026", tall: 214, thick: 42, cover: "#5f85b4", ink: "#fdf6e6", mark: "leaf", text: "I used to think leading meant having the answer first. Now I try to leave a little room, ask who is stuck, and let the quiet person finish the sentence." },
    { title: "Dear first-year me", date: "August 2025", tall: 196, thick: 34, cover: "#b9d3ea", ink: "#2f4a6b", mark: "heart", text: "You do not have to join everything in one week. Pick the rooms where you want to stay late, and be kind to yourself when you leave early." },
    { title: "The art of small questions", date: "May 2026", tall: 228, thick: 30, cover: "#fdf6e6", ink: "#5f85b4", mark: "drop", text: "A small question costs a few seconds of feeling silly. Skipping it can cost a whole evening. I am still learning to pay the small price early." },
    { title: "On being a beginner again", date: "June 2026", tall: 206, thick: 46, cover: "#cde0f2", ink: "#2f4a6b", mark: "star", text: "The first draft of anything new looks clumsy. I keep it anyway, because it is the only proof that the second one had somewhere to start." },
    { title: "What competitions teach me", date: "October 2026", tall: 220, thick: 36, cover: "#41628f", ink: "#fdf6e6", mark: "cup", text: "The slides fade from memory quickly. What stays is the night we disagreed, drew the problem again, and finally understood each other." },
    { title: "Messy desk, clear head", date: "January 2026", tall: 188, thick: 40, cover: "#e3bd6a", ink: "#2f4a6b", mark: "cloud", text: "My desk tells the truth about my week. I clear one corner first, then one task, and the rest of the noise usually gets quieter." },
    { title: "Rest is part of the plan", date: "November 2026", tall: 210, thick: 32, cover: "#f6e3b4", ink: "#5f85b4", mark: "moon", text: "I write rest into the calendar now, in the same colour as the deadlines. It feels strange, and it works better than hoping for a free evening." }
  ];

  const desk = [
    ["Notes on rain", "Only the first page is done. It is waiting for another rainy week."],
    ["Asking for help", "The middle part still sounds too polite. Rewriting it."],
    ["Small towns, long walks", "Collecting photos and lines before I start."]
  ];

  const gap = 5;
  const air = 34;
  let at = 3;
  let timer = 0;
  let startX = null;
  let swiped = false;
  let saved = [];

  const motif = (name) => `<svg viewBox="0 0 100 100" aria-hidden="true"><path fill-rule="evenodd" d="${art[name]}"/></svg>`;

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
    Sound.pop();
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

  row.addEventListener("click", (event) => {
    const button = event.target.closest("[data-book]");
    if (!button || swiped) return;
    const index = Number(button.dataset.book);
    if (index === at) return read();
    Sound.click();
    select(index);
  });
  row.addEventListener("keydown", (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    select(at + step);
    row.children[at].focus({ preventScroll: true });
  });
  shelf.addEventListener("scroll", () => (shelf.scrollLeft = 0));
  shelf.addEventListener("pointerdown", (event) => {
    startX = event.clientX;
    swiped = false;
  });
  shelf.addEventListener("pointerup", (event) => {
    if (startX === null) return;
    const moved = event.clientX - startX;
    startX = null;
    if (Math.abs(moved) < 30) return;
    swiped = true;
    Sound.click();
    select(at - Math.sign(moved) * Math.max(1, Math.round(Math.abs(moved) / 60)));
  });
  slider.addEventListener("input", () => select(Number(slider.value)));
  box.querySelectorAll("[data-step-book]").forEach((button) => button.addEventListener("click", () => {
    Sound.click();
    select(at + Number(button.dataset.stepBook));
  }));
  drafts.addEventListener("click", (event) => {
    const button = event.target.closest("[data-draft]");
    if (!button) return;
    Sound.click();
    const [title, note] = desk[button.dataset.draft];
    draftNote.querySelector("strong").textContent = title;
    draftNote.querySelector("span").textContent = note;
    draftNote.hidden = false;
    [...drafts.children].forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
  });
  skip.addEventListener("click", finish);
  mark.addEventListener("click", () => {
    const title = books[at].title;
    const kept = saved.includes(title);
    saved = kept ? saved.filter((other) => other !== title) : [...saved, title];
    try {
      localStorage.setItem("salsof-bookmarks", JSON.stringify(saved));
    } catch {
      mark.title = "Kept for this visit only";
    }
    Sound.ding();
    label();
    show();
    if (!kept) Cora.say("Saved your page!");
  });
  box.querySelector(".wr-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => event.target === dialog && dialog.close());
  dialog.addEventListener("close", () => clearInterval(timer));
  addEventListener("resize", () => !box.hidden && place());

  return {
    open(key) {
      box.hidden = key !== "reading";
      clearInterval(timer);
      if (dialog.open) dialog.close();
      if (box.hidden) return;
      draftNote.hidden = true;
      [...drafts.children].forEach((other) => other.setAttribute("aria-pressed", "false"));
      attic.classList.add("settling");
      select(3);
      requestAnimationFrame(() => {
        place();
        requestAnimationFrame(() => attic.classList.remove("settling"));
      });
    }
  };
})();
