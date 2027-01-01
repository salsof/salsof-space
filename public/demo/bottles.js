const Bottles = (() => {
  const room = document.querySelector("#bottles");
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  const letterFor = (name, ribbon, question, answer, message) => ({
    name,
    ribbon,
    question,
    answer,
    message,
    date: "26 Dec 2026",
    song: `A song for ${name}`,
    spotify: ""
  });

  const bottles = [
    {
      to: "Friends",
      people: [
        letterFor("Friend 1", "#a96674", "What do we always order after class?", "matcha", [
          "Hey you, this is a sample letter.",
          "Thanks for the long talks, the random detours and for staying even on my messy days. The next matcha is on me."
        ]),
        letterFor("Friend 2", "#7b7736", "Where do we hide when a deadline is close?", "library", [
          "Hi, this one is a sample too.",
          "You make the hard weeks lighter. Thank you for saving me a seat and for reminding me to eat."
        ])
      ]
    },
    {
      to: "Family",
      people: [
        letterFor("Family 1", "#541329", "What did I always ask you to cook when I was sad?", "soto", [
          "Hi, this is a sample letter while the real one is still being written.",
          "Thank you for every warm bowl, every late night and every quiet prayer. I noticed all of it, even when I didn’t say so."
        ]),
        letterFor("Family 2", "#a96674", "Where do we end up when we can’t decide where to eat?", "padang", [
          "Hi, this is a sample letter for now.",
          "Home is the noise, the teasing and the food that runs out too fast. Thank you for being the place I can always come back to."
        ])
      ]
    },
    {
      to: "the one who taught me",
      tag: "To: the one who<br>taught me",
      people: [
        {
          ...letterFor("the one who taught me", "#541329", "What did you always tell me to do before an exam?", "breathe", [
            "Dear teacher, this is a sample letter.",
            "You explained things twice without making me feel slow. I still borrow your patience whenever I teach someone else."
          ]),
          song: "A song for my teacher"
        }
      ]
    }
  ];

  const opened = kept("salsof-bottles-opened", new Set());
  const tries = kept("salsof-bottles-tries", new Map());
  const locked = kept("salsof-bottles-locked", new Map());
  let run = 0;
  let ticker = 0;

  const glass = (inside = "") => `
    <svg class="bq-glass" viewBox="0 0 100 200" aria-hidden="true">
      <path class="bq-body" d="M38 34V68C38 82 14 88 14 112V178C14 190 22 196 34 196H66C78 196 86 190 86 178V112C86 88 62 82 62 68V34Z"/>
      ${inside}
      <path d="M23 116V174" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".75" fill="none"/>
      <path d="M44 40V66" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".7" fill="none"/>
      <path d="M76 120V150" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".45" fill="none"/>
      <rect x="35" y="30" width="30" height="9" rx="4.5" fill="#a9c6e6" opacity=".85"/>
    </svg>`;

  const cork = `<svg class="bq-cork" viewBox="0 0 30 24" aria-hidden="true"><path d="M3 2H27L24 22H6Z" fill="#c29273" stroke="#c29273" stroke-width="3" stroke-linejoin="round"/><g fill="#a97657"><circle cx="10" cy="8" r="1.6"/><circle cx="19" cy="13" r="1.3"/><circle cx="14" cy="18" r="1.1"/></g></svg>`;

  const insideScroll = (ribbon, x = 0, tilt = 14) => `
    <g transform="translate(${x} 0) rotate(${tilt} 50 150)">
      <rect x="39" y="100" width="22" height="88" rx="8" fill="#fff8ef"/>
      <rect x="39" y="100" width="7" height="88" rx="3.5" fill="#f0d9cd"/>
      <rect x="37" y="138" width="26" height="9" rx="3" fill="${ribbon}"/>
    </g>`;

  const scrolls = (people) =>
    people.length > 1
      ? insideScroll(people[1].ribbon, 11, 20) + insideScroll(people[0].ribbon, -11, -10)
      : insideScroll(people[0].ribbon);

  const bottle = (group) => `
    <button type="button" class="bq-bottle" data-to="${group.to}" aria-label="Open the bottle for ${group.to}">
      <span class="bq-figure">${glass(scrolls(group.people))}${cork}</span>
      <span class="bq-tag${group.tag ? " long" : ""}">${group.tag ?? `To: ${group.to}<small>${group.people.length} letters inside</small>`}</span>
    </button>`;

  const sea = `
    <svg class="bq-sea" viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="bq-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#cfe0f6"/>
          <stop offset=".55" stop-color="#deeaf8"/>
          <stop offset="1" stop-color="#fae0e9"/>
        </linearGradient>
      </defs>
      <rect width="600" height="360" fill="url(#bq-sky)"/>
      <circle cx="430" cy="118" r="44" fill="#fff3ea"/>
      <circle cx="430" cy="118" r="62" fill="#fff3ea" opacity=".45"/>
      <g fill="#fff" class="bq-cloud">
        <ellipse cx="150" cy="96" rx="62" ry="20"/><circle cx="132" cy="84" r="22"/><circle cx="170" cy="80" r="28"/>
      </g>
      <g fill="#fff" opacity=".8" class="bq-cloud slow">
        <ellipse cx="345" cy="60" rx="44" ry="14"/><circle cx="335" cy="52" r="15"/><circle cx="360" cy="50" r="19"/>
      </g>
      <rect y="208" width="600" height="152" fill="#b4cbe8"/>
      <g class="bq-boat">
        <path d="M188 208L190 152L232 204Z" fill="#a96674"/>
        <path d="M184 204L186 164L158 204Z" fill="#fae0e9"/>
        <path d="M148 210H240L224 228H166Z" fill="#541329"/>
      </g>
      <path class="bq-wave" d="M-80 240Q-50 228-20 240T40 240T100 240T160 240T220 240T280 240T340 240T400 240T460 240T520 240T580 240T640 240T700 240V360H-80Z" fill="#a3bfe2"/>
      <path class="bq-wave far" d="M-80 280Q-40 264 0 280T80 280T160 280T240 280T320 280T400 280T480 280T560 280T640 280T720 280V360H-80Z" fill="#93b1d9"/>
      <path class="bq-wave" d="M-80 322Q-50 308-20 322T40 322T100 322T160 322T220 322T280 322T340 322T400 322T460 322T520 322T580 322T640 322T700 322V360H-80Z" fill="#bcd2ee"/>
      <g class="bq-drift" visibility="hidden">
        <g transform="translate(360 262) rotate(68)">
          <path d="M-5-30V-18C-5-12-13-10-13 0V26Q-13 32-7 32H7Q13 32 13 26V0C13-10 5-12 5-18V-30Z" fill="#fae0e9"/>
          <rect x="-5" y="-4" width="10" height="28" rx="3" fill="#fff"/>
          <rect x="-6" y="-37" width="12" height="9" rx="3" fill="#c29273"/>
        </g>
      </g>
    </svg>`;

  const curtain = (side) => `
    <svg class="bq-curtain ${side}" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0H92C88 70 70 130 34 176C62 214 72 252 78 300H0Z" fill="#a96674"/>
      <path d="M18 0C22 70 20 130 16 176C22 220 24 260 26 300H44C42 250 36 210 22 176C44 130 52 70 52 0Z" fill="#b97a87"/>
      <path d="M66 0C64 60 50 120 26 170L34 176C62 136 80 70 80 0Z" fill="#995765"/>
      <rect x="6" y="166" width="34" height="14" rx="7" fill="#7b7736"/>
    </svg>`;

  const sprig = `
    <svg class="bq-vase" viewBox="0 0 100 150" aria-hidden="true">
      <g stroke="#7b7736" stroke-width="3" fill="none" stroke-linecap="round">
        <path d="M50 95Q44 55 24 30M50 95Q52 50 54 14M50 95Q62 62 80 42"/>
      </g>
      <g fill="#7b7736">
        <ellipse cx="34" cy="58" rx="11" ry="5" transform="rotate(34 34 58)"/>
        <ellipse cx="61" cy="52" rx="11" ry="5" transform="rotate(-52 61 52)"/>
        <ellipse cx="42" cy="38" rx="10" ry="5" transform="rotate(62 42 38)"/>
        <ellipse cx="73" cy="62" rx="10" ry="5" transform="rotate(-24 73 62)"/>
      </g>
      <g fill="#fae0e9"><circle cx="24" cy="28" r="12"/><circle cx="55" cy="14" r="10"/></g>
      <circle cx="80" cy="40" r="11" fill="#a96674"/>
      <g fill="#541329"><circle cx="24" cy="28" r="4"/><circle cx="55" cy="14" r="3.5"/><circle cx="80" cy="40" r="3.5"/></g>
      <path d="M32 90H68C66 98 78 108 78 124C78 142 66 146 50 146C34 146 22 142 22 124C22 108 34 98 32 90Z" fill="#deeaf8"/>
      <path d="M32 112Q30 124 36 134" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>
    </svg>`;

  const props = `
    <svg class="bq-props" viewBox="0 0 600 110" aria-hidden="true">
      <g transform="translate(36 22) rotate(-9)">
        <rect width="108" height="74" rx="4" fill="#deeaf8"/>
        <rect x="8" y="6" width="108" height="74" rx="4" fill="#fdf1f4" transform="rotate(7 62 43)"/>
        <g stroke="#d8aab5" stroke-width="3" stroke-linecap="round"><path d="M22 26H88M20 40H100M18 54H70"/></g>
      </g>
      <g transform="translate(176 36) rotate(6)">
        <rect width="96" height="60" rx="5" fill="#fae0e9"/>
        <path d="M2 4L48 36L94 4" fill="none" stroke="#e7bcc8" stroke-width="3"/>
        <circle cx="48" cy="34" r="11" fill="#541329"/>
        <path d="M48 40C38 34 42 26 48 31C54 26 58 34 48 40Z" fill="#fae0e9"/>
      </g>
      <g transform="translate(318 40) rotate(-7)">
        <path d="M0 0h50v58H0z" fill="#fff"/>
        <path d="M0 0h50v58H0z" fill="none" stroke="#4e2825" stroke-width="5" stroke-dasharray="0.1 9" stroke-linecap="round"/>
        <rect x="7" y="7" width="36" height="44" fill="#deeaf8"/>
        <path d="M25 40C10 30 16 17 25 25C34 17 40 30 25 40Z" fill="#a96674"/>
      </g>
      <g transform="translate(372 30) rotate(11)">
        <path d="M0 0h44v52H0z" fill="#fff"/>
        <path d="M0 0h44v52H0z" fill="none" stroke="#4e2825" stroke-width="5" stroke-dasharray="0.1 8.8" stroke-linecap="round"/>
        <rect x="6" y="6" width="32" height="40" fill="#7b7736"/>
        <circle cx="22" cy="26" r="9" fill="#fae0e9"/><circle cx="22" cy="26" r="3.5" fill="#541329"/>
      </g>
      <g transform="translate(470 44)">
        <path d="M34 26C46-6 76-34 112-40C106-8 84 20 46 30Z" fill="#deeaf8"/>
        <path d="M30 40C50 6 78-20 106-36" stroke="#8fabd4" stroke-width="3" fill="none" stroke-linecap="round"/>
        <rect x="14" y="24" width="28" height="12" rx="3" fill="#c29273"/>
        <path d="M4 36H52C60 44 62 60 52 62H4C-6 60-4 44 4 36Z" fill="#541329"/>
        <path d="M6 45Q4 52 9 56" stroke="#a96674" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      </g>
    </svg>`;

  room.querySelector(".bq-room").innerHTML = `
    <div class="bq-window">${sea}<span class="bq-bar across"></span><span class="bq-bar down"></span></div>
    ${curtain("left")}${curtain("right")}
    <span class="bq-rod"></span>
    <p class="bq-sign"><span>Message</span><em>Bottles</em></p>
    <p class="bq-pin">only your bottle<br>opens for you</p>
    <div class="bq-desk"></div>
    ${sprig}
    <div class="bq-row">
      ${bottles.map(bottle).join("")}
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

  const clean = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

  const stage = (ribbon) => `
    <div class="bq-stage">
      <span class="bq-scroll"><i style="background:${ribbon}"></i></span>
      <span class="bq-holder">${glass()}${cork}</span>
    </div>`;

  const stamp = `
    <span class="bq-stamp"><span><img src="img/cora-face.webp" alt=""><em>Salsof post</em></span></span>`;

  const postmark = (date) => `
    <svg class="bq-postmark" viewBox="0 0 150 80" aria-hidden="true">
      <g fill="none" stroke="#541329" stroke-width="2">
        <circle cx="40" cy="40" r="34"/><circle cx="40" cy="40" r="28"/>
        <path d="M78 26q9-7 18 0t18 0t18 0t16 0M78 40q9-7 18 0t18 0t18 0t16 0M78 54q9-7 18 0t18 0t18 0t16 0"/>
      </g>
      <g fill="#541329" text-anchor="middle" font-family="Gaegu, cursive" font-weight="700">
        <text x="40" y="36" font-size="13">${date.slice(0, 6)}</text>
        <text x="40" y="52" font-size="13">${date.slice(7)}</text>
      </g>
    </svg>`;

  const player = (person) =>
    person.spotify
      ? `<iframe class="bq-spotify" src="https://open.spotify.com/embed/track/${person.spotify}" title="${person.song}" loading="lazy" allow="encrypted-media"></iframe>`
      : `<div class="bq-player"><span class="bq-disc"></span><p><strong>${person.song}</strong>The Spotify player sits here once a song link is added.</p></div>`;

  const letter = (person) => `
    <button type="button" class="bq-close">Put it back</button>
    <article class="bq-letter">
      <span class="bq-roll" style="--ribbon:${person.ribbon}"></span>
      <div class="bq-sheet">
        <div class="bq-paper">
          <div class="bq-top">${postmark(person.date)}${stamp}</div>
          <p class="bq-date">${person.date}</p>
          <h3 id="bq-name">To: ${person.name}</h3>
          ${person.message.map((line) => `<p>${line}</p>`).join("")}
          <p class="bq-from">from <span>Salsof</span></p>
          <p class="bq-song">a song for you</p>
          ${player(person)}
        </div>
      </div>
      <span class="bq-roll"></span>
    </article>`;

  const figureOf = (key) => room.querySelector(`.bq-bottle[data-to="${key}"] .bq-figure`);
  const boxOf = (node) => node.getBoundingClientRect();
  const gentle = "cubic-bezier(.5,0,.2,1)";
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
    part(".bq-close").addEventListener("click", () => {
      Sound.click();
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
          ${group.people.map((person) => `
            <button type="button" class="bq-name" data-name="${person.name}">
              <span class="bq-figure">${glass(insideScroll(person.ribbon))}${cork}</span>
              <span>${person.name}</span>
            </button>`).join("")}
        </div>
      </div>`, "ask");
    if (!shown) return;
    if (held) held.style.visibility = "hidden";
    dialog.querySelectorAll(".bq-name").forEach((button) => {
      const figure = button.querySelector(".bq-figure");
      fly(from, figure).catch(() => {});
      button.addEventListener("click", () => {
        Sound.click();
        pick(group.people.find((person) => person.name === button.dataset.name), group, boxOf(figure));
      });
    });
  }

  function pick(person, group, from) {
    if (opened.has(person.name)) unseal(person, from);
    else ask(person, group, from);
  }

  async function ask(person, group, from) {
    const shown = await show(`
      <button type="button" class="bq-close">Put it back</button>
      <form class="bq-card">
        <span class="bq-figure">${glass(insideScroll(person.ribbon))}${cork}</span>
        <h3 id="bq-name">For ${person.name}</h3>
        <label for="bq-answer">${person.question}</label>
        <input id="bq-answer" type="text" autocomplete="off" maxlength="40" required>
        <button type="submit" class="bq-go">Open the bottle</button>
        <p class="bq-reply" aria-live="polite"></p>
        <p class="bq-hint">Demo only: the answer is “${person.answer}”.</p>
        ${group.people.length > 1 ? `<button type="button" class="bq-back">Not you? Back to the names</button>` : ""}
      </form>`, "ask");
    if (!shown) return;
    if (held) held.style.visibility = "hidden";
    const figure = part(".bq-card .bq-figure");
    const input = part("#bq-answer");
    const go = part(".bq-go");
    const reply = part(".bq-reply");
    fly(from, figure).catch(() => {});

    part(".bq-back")?.addEventListener("click", () => {
      Sound.click();
      choose(group, boxOf(figure));
    });

    const wait = () => {
      clearInterval(ticker);
      const tick = () => {
        const left = Math.ceil((locked.get(person.name) - Date.now()) / 1000);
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

    if (locked.get(person.name) > Date.now()) wait();
    else input.focus({ preventScroll: true });

    part("form").addEventListener("submit", (event) => {
      event.preventDefault();
      if (locked.get(person.name) > Date.now()) return;
      if (clean(input.value) === person.answer) {
        tries.delete(person.name);
        opened.add(person.name);
        go.disabled = true;
        input.blur();
        unseal(person, boxOf(figure));
        return;
      }
      const count = (tries.get(person.name) ?? 0) + 1;
      tries.set(person.name, count % 3);
      Sound.zoomOut();
      figure.animate(
        [0, -10, 9, -7, 5, -2, 0].map((angle) => ({ transform: `rotate(${angle}deg)` })),
        { duration: still.matches ? 1 : 700, easing: "ease-in-out" }
      );
      input.select();
      if (count % 3 === 0) {
        locked.set(person.name, Date.now() + 30000);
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
      Sound.pop();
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
      Sound.zoomIn();
      await move(sheet, [{ height: "0px" }, { height: `${full}px` }], 1700, "cubic-bezier(.45,0,.15,1)");
    } catch {
      return;
    }
    sheet.style.height = "";
    sheet.getAnimations().forEach((animation) => animation.cancel());
    Sound.ding();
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
    part("form").addEventListener("submit", (event) => {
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
      Sound.pop();
      part(".bq-sent").textContent = "Your bottle is on its way.";
      await move(part(".bq-stage"), [{ translate: "0 0", rotate: "0deg", opacity: 1 }, { translate: "90px -60px", rotate: "34deg", opacity: 0 }], 900, "ease-in", 900);
    } catch {
      return;
    }
    if (mine !== run) return;
    shut();
    drift.setAttribute("visibility", "visible");
    room.querySelector(".bq-window").scrollIntoView({ block: "nearest", behavior: still.matches ? "auto" : "smooth" });
    Sound.ding();
  }

  room.querySelectorAll(".bq-bottle").forEach((button) => {
    button.addEventListener("click", () => {
      if (dialog.open) return;
      Sound.click();
      const group = bottles.find((entry) => entry.to === button.dataset.to);
      if (!group) return write();
      const from = grab(group.to);
      if (group.people.length > 1) return choose(group, from);
      pick(group.people[0], group, from);
    });
  });

  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    dismiss();
  });
  dialog.addEventListener("close", () => !dialog.open && rest());
  dialog.addEventListener("click", (event) => event.target === dialog && dialog.dataset.mode !== "letter" && dismiss());

  return {
    open(key) {
      room.hidden = key !== "bottles";
      shut();
      drift.setAttribute("visibility", "hidden");
    }
  };
})();
