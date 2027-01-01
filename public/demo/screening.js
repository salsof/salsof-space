const Screening = (() => {
  const box = document.querySelector("#screening");
  const host = document.querySelector("#room");
  const screen = box.querySelector(".sc-screen");
  const picture = box.querySelector(".sc-picture");
  const count = box.querySelector(".sc-count");
  const strip = box.querySelector(".sc-strip");
  const tins = box.querySelector(".sc-tins");
  const credits = box.querySelector(".sc-credits");
  const roll = box.querySelector(".sc-roll");
  const lights = box.querySelector(".sc-lights");
  const form = box.querySelector(".sc-form");
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  const reels = [
    { key: "films", name: "Films", note: "Feature film", shows: [
      ["La La Land", 5, "The colours and the music stayed with me for days.", "star"],
      ["Little Women", 5, "Warm like a blanket. I wanted to call my family after.", "heart"],
      ["About Time", 4, "A gentle reminder to enjoy ordinary days.", "clock"],
      ["Inside Out 2", 4, "I laughed, then I felt very seen.", "spark"],
      ["Past Lives", 4, "Quiet, soft, and it lingers.", "moon"]
    ] },
    { key: "series", name: "Series", note: "Series and K-drama", shows: [
      ["Reply 1988", 5, "My comfort rewatch. The neighbourhood feels like home.", "home"],
      ["Hospital Playlist", 5, "Friendship goals, and the band scenes are the best.", "note"],
      ["Twenty-Five Twenty-One", 4, "Youth, big dreams, and one very soft heartbreak.", "spark"],
      ["Queen of Tears", 4, "I said one episode and watched four.", "heart"],
      ["Lovely Runner", 5, "Giggling, kicking my feet, the whole thing.", "clock"]
    ] },
    { key: "shows", name: "Shows", note: "Variety and K-pop", shows: [
      ["Going Seventeen", 5, "My instant mood fix after a long day.", "mic"],
      ["Nana Tour with Seventeen", 5, "A holiday with my favourite loud people.", "star"],
      ["Earth Arcade", 4, "Chaos, games and very good laughs.", "spark"],
      ["New Journey to the West", 4, "Silly in the best way. Great for dinner time.", "moon"],
      ["Running Man", 4, "A classic I can jump into any time.", "note"]
    ] },
    { key: "watch", name: "Watchlist", note: "Waiting for a free night", shows: [
      ["Dead Poets Society", 0, "Friends keep telling me it will make me think.", "moon"],
      ["When Life Gives You Tangerines", 0, "Saving it for a holiday with tissues nearby.", "heart"],
      ["Whiplash", 0, "For when I need a push.", "note"],
      ["The Queen's Gambit", 0, "The outfits alone are calling me.", "star"]
    ] }
  ];

  const art = {
    star: "M50 8l12.500 26.500L91 38 70 58l5.500 29L50 73 24.500 87 30 58 9 38l28.500-3.500z",
    heart: "M50 86C18 66 8 48 10 33c3-19 29-26 40-7 11-19 37-12 40 7 2 15-8 33-40 53z",
    clock: "M50 8a42 42 0 1 1 0 84 42 42 0 0 1 0-84zM45 24v28l19 13 6-8-15-10V24z",
    spark: "M46 8q5 37 42 42-37 5-42 42-5-37-42-42 37-5 42-42zM80 8q1 11 12 12-11 1-12 12-1-11-12-12 11-1 12-12z",
    moon: "M60 8a42 42 0 1 0 32 62C62 76 40 46 60 8z",
    home: "M50 10L6 49h13v39h23V62h16v26h23V49h13z",
    note: "M36 22l46-12v56c0 7-7 12-15 12s-13-4-13-10 7-12 15-12c2 0 3 0 5 1V31l-30 8v39c0 7-7 12-15 12s-13-4-13-10 7-12 15-12c2 0 3 0 5 1z",
    mic: "M50 6a16 16 0 0 1 16 16v26a16 16 0 0 1-32 0V22A16 16 0 0 1 50 6zM19 46h9a22 22 0 0 0 44 0h9a31 31 0 0 1-26 30v9h13v9H32v-9h13v-9a31 31 0 0 1-26-30z"
  };
  const tones = [["#55613a", "#8b9a63"], ["#b96f7c", "#e9b8bf"], ["#4e2c13", "#9a6c4a"], ["#6f8a5c", "#c3d3ab"], ["#8d5266", "#d49aa8"]];

  let at = 0;
  let frame = 0;
  let playing = 0;
  let settle = 0;
  let intro = [];
  let drag = null;
  let dragged = false;

  const motif = (name) => `<svg viewBox="0 0 100 100" aria-hidden="true"><path fill-rule="evenodd" d="${art[name]}"/></svg>`;
  const corn = (full) => `<svg class="${full ? "full" : ""}" viewBox="0 0 24 28" aria-hidden="true"><g class="puff"><circle cx="7" cy="9" r="4.200"/><circle cx="12" cy="6" r="5"/><circle cx="17" cy="9" r="4.200"/><circle cx="12" cy="10" r="4"/></g><path class="cup" d="M3 11h18l-3 16H6z"/><path class="band" d="M7.500 11l1.500 16h2.200l-.700-16zM13.500 11l-.700 16H15l1.500-16z"/></svg>`;
  const shows = () => reels[at].shows;

  tins.innerHTML = reels.map((reel, index) => `
    <button type="button" data-reel="${index}">
      <span class="sc-tin" aria-hidden="true"><i></i></span>
      ${reel.name}
    </button>`).join("");

  function project(next) {
    frame = (next + shows().length) % shows().length;
    const [title, rating, review, mark] = shows()[frame];
    const [dark, light] = tones[(frame + at) % tones.length];
    screen.style.setProperty("--dark", dark);
    screen.style.setProperty("--light", light);
    picture.innerHTML = `${motif(mark)}<small>${reels[at].note}</small><strong>${title}</strong>`;
    credits.innerHTML = `
      <div class="sc-scroll">
        <small>${rating ? "Now showing" : "Coming soon to my night"}</small>
        <h3>${title}</h3>
        ${rating ? `<div class="sc-rating" role="img" aria-label="${rating} out of 5">${[1, 2, 3, 4, 5].map((n) => corn(n <= rating)).join("")}</div>` : '<p class="sc-soon">Not watched yet</p>'}
        <small>${rating ? "My short review" : "Why it is on my list"}</small>
        <p>${review}</p>
      </div>`;
    [...strip.children].forEach((cell, index) => cell.setAttribute("aria-current", String(index === frame)));
    if (still.matches) return;
    picture.animate([{ opacity: 0, filter: "brightness(2)" }, { opacity: 1, filter: "brightness(1)" }], { duration: 380 });
    credits.firstElementChild.animate([{ opacity: 0, translate: "0 40px" }, { opacity: 1, translate: "0 0" }], { duration: 900, easing: "cubic-bezier(.2,.8,.2,1)" });
  }

  function center(index, smooth = true) {
    const cell = strip.children[index];
    strip.scrollTo({ left: cell.offsetLeft - (strip.clientWidth - cell.offsetWidth) / 2, behavior: smooth && !still.matches ? "smooth" : "auto" });
  }

  function choose(next) {
    const index = (next + shows().length) % shows().length;
    project(index);
    center(index);
  }

  function halt() {
    clearInterval(playing);
    playing = 0;
    box.classList.remove("rolling");
    roll.textContent = "Roll the film";
  }

  function load(index) {
    at = index;
    strip.innerHTML = shows().map(([title, , , mark], number) => {
      const [dark, light] = tones[(number + at) % tones.length];
      return `<button type="button" data-frame="${number}" style="--dark:${dark};--light:${light}">${motif(mark)}<span>${title}</span></button>`;
    }).join("");
    [...tins.children].forEach((button, number) => button.setAttribute("aria-pressed", String(number === at)));
    project(0);
    center(0, false);
  }

  function countdown(done) {
    intro.forEach(clearTimeout);
    if (still.matches) return done();
    count.hidden = false;
    intro = [3, 2, 1].map((number, step) => setTimeout(() => (count.firstElementChild.textContent = number), step * 300));
    intro.push(setTimeout(() => {
      count.hidden = true;
      done();
    }, 900));
  }

  function dim(on) {
    host.classList.toggle("sc-dark", on);
    lights.textContent = on ? "Lights on" : "Lights off";
    lights.setAttribute("aria-pressed", String(on));
  }

  tins.addEventListener("click", (event) => {
    const button = event.target.closest("[data-reel]");
    if (!button) return;
    Sound.pop();
    halt();
    load(Number(button.dataset.reel));
    countdown(() => {});
  });
  strip.addEventListener("click", (event) => {
    const cell = event.target.closest("[data-frame]");
    if (!cell || dragged) return;
    Sound.click();
    halt();
    choose(Number(cell.dataset.frame));
  });
  strip.addEventListener("keydown", (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    halt();
    choose(frame + step);
    strip.children[frame].focus({ preventScroll: true });
  });
  strip.addEventListener("pointerdown", (event) => {
    dragged = false;
    if (event.pointerType !== "mouse") return;
    drag = { x: event.clientX, left: strip.scrollLeft };
  });
  addEventListener("pointermove", (event) => {
    if (!drag) return;
    const moved = event.clientX - drag.x;
    if (Math.abs(moved) > 6) {
      dragged = true;
      halt();
      strip.classList.add("held");
    }
    if (dragged) strip.scrollLeft = drag.left - moved;
  });
  addEventListener("pointerup", () => {
    if (!drag) return;
    drag = null;
    strip.classList.remove("held");
    if (dragged) center(nearest());
  });

  function nearest() {
    const middle = strip.scrollLeft + strip.clientWidth / 2;
    const gaps = [...strip.children].map((cell) => Math.abs(cell.offsetLeft + cell.offsetWidth / 2 - middle));
    return gaps.indexOf(Math.min(...gaps));
  }

  strip.addEventListener("scroll", () => {
    clearTimeout(settle);
    settle = setTimeout(() => {
      if (drag || playing || box.hidden) return;
      const index = nearest();
      if (index !== frame) project(index);
    }, 160);
  }, { passive: true });

  box.querySelectorAll("[data-turn]").forEach((button) => button.addEventListener("click", () => {
    Sound.click();
    halt();
    choose(frame + Number(button.dataset.turn));
  }));

  roll.addEventListener("click", () => {
    Sound.click();
    if (playing) {
      halt();
      return dim(false);
    }
    dim(true);
    box.classList.add("rolling");
    roll.textContent = "Pause";
    playing = setInterval(() => {
      if (host.hidden) return halt();
      choose(frame + 1);
    }, 3600);
  });

  lights.addEventListener("click", () => {
    Sound.click();
    dim(!host.classList.contains("sc-dark"));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = form.elements.title.value.trim();
    if (!title) return form.elements.title.focus();
    const note = box.querySelector(".sc-thanks");
    note.querySelector("strong").textContent = title;
    note.querySelector("span").textContent = `picked by ${form.elements.from.value.trim() || "a kind stranger"}, saved for movie night`;
    note.hidden = false;
    form.hidden = true;
    Sound.ding();
    Cora.say("I will bring the popcorn!");
  });

  return {
    open(key) {
      box.hidden = key !== "screening";
      halt();
      dim(false);
      intro.forEach(clearTimeout);
      count.hidden = true;
      if (box.hidden) return;
      form.hidden = false;
      form.reset();
      box.querySelector(".sc-thanks").hidden = true;
      load(0);
      requestAnimationFrame(() => center(0, false));
    }
  };
})();
