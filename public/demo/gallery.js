const Gallery = (() => {
  const $ = (selector) => document.querySelector(selector);
  const narrow = matchMedia("(max-width: 700px)");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const emojis = ["🥰", "😂", "🥺", "👏", "✨"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const moments = [
    {
      key: "campus", title: "Campus days", when: "2024 to now", where: "On campus", company: "Classmates and lab friends", mood: "Curious",
      story: "Early mornings, library corners, and the nights before a deadline.",
      photos: [
        ["First day, a bit lost", "2024-08-19 07:45"],
        ["My favorite library corner", "2024-10-03 15:20"],
        ["Deadline night, Cora gave up first", "2025-03-27 23:48"],
        ["Lab duty days", "2025-09-12 10:05"]
      ]
    },
    {
      key: "org", title: "Organization life", when: "2025", where: "Meeting rooms and booths", company: "My team", mood: "Busy but happy",
      story: "Sticky notes everywhere, and people who made the long days fun.",
      photos: [
        ["First meeting, too many sticky notes", "2025-02-08 13:00"],
        ["Our open house booth", "2025-05-17 09:30"],
        ["Welcoming day", "2025-08-23 08:10"],
        ["Closing night", "2025-11-29 20:35"]
      ]
    },
    {
      key: "comp", title: "Competitions", when: "2025 to 2026", where: "Stages and screens", company: "Teammates", mood: "Nervous, then proud",
      story: "Rehearsals on repeat, shaky knees, and one very good sigh of relief.",
      photos: [
        ["On stage, knees shaking", "2026-04-11 10:15"],
        ["Pitch rehearsal, round five", "2026-04-09 21:40"],
        ["We did it", "2026-04-11 16:55"],
        ["Certificate day", "2026-05-02 11:20"]
      ]
    },
    {
      key: "trip", title: "Little trips", when: "Holidays", where: "Beach, hills, and city", company: "Family and friends", mood: "Slow and warm",
      story: "Small getaways that gave me room to breathe.",
      photos: [
        ["Beach morning", "2025-07-05 06:50"],
        ["Hill walk", "2025-12-27 08:30"],
        ["City stroll at sunset", "2026-01-03 17:45"],
        ["Cafe hopping", "2026-06-20 14:05"]
      ]
    }
  ];

  const album = $("#album");
  const cover = $("#album-cover");
  const inside = $("#album-inside");
  const tabs = $("#album-tabs");
  const book = $("#pages");
  const viewer = $("#viewer");
  const flip = $("#flip");
  const reactions = kept("salsof-gallery-reactions", new Map());
  let leaf = 0;
  let turning = null;
  let shown = 0;
  let startX = null;

  const source = (moment, index) => `img/mem-${moment.key}-${index + 1}.webp`;
  const size = () => (narrow.matches ? 1 : 2);
  const total = moments.length * 2;

  function read(stamp) {
    const [date, time] = stamp.split(" ");
    const [year, month, day] = date.split("-");
    return { long: `${Number(day)} ${months[month - 1]} ${year} · ${time}`, film: `’${year.slice(2)} ${month} ${day}` };
  }

  const shapes = {
    star: '<path d="M20 3l5 11.5 12.5 1.2-9.4 8.4 2.8 12.4L20 30l-10.9 6.5 2.8-12.4-9.4-8.4L15 14.5z"/>',
    spark: '<path d="M20 2C22 13 27 18 38 20C27 22 22 27 20 38C18 27 13 22 2 20C13 18 18 13 20 2z"/>',
    burst: '<path d="M20 2l4 8 8-4-1 9 9 2-7 6 6 7-9 1 2 9-8-4-4 8-4-8-8 4 2-9-9-1 6-7-7-6 9-2-1-9 8 4z"/>',
    heart: '<path d="M20 35C7 26 3 20 3 14c0-5 4-9 9-9 3 0 6 2 8 5 2-3 5-5 8-5 5 0 9 4 9 9 0 6-4 12-17 21z"/>',
    bow: '<path d="M17 17C9 8 3 8 3 15s4 12 14 6zM23 17c8-9 14-9 14-2s-4 12-14 6z"/><path d="M17 21L8 37l6-2 3 4 4-17zM23 21l9 16-6-2-3 4-4-17z"/><rect x="15.5" y="14.5" width="9" height="10" rx="4"/>',
    bloom: '<g><ellipse cx="20" cy="10" rx="7" ry="9"/><ellipse cx="20" cy="10" rx="7" ry="9" transform="rotate(72 20 20)"/><ellipse cx="20" cy="10" rx="7" ry="9" transform="rotate(144 20 20)"/><ellipse cx="20" cy="10" rx="7" ry="9" transform="rotate(216 20 20)"/><ellipse cx="20" cy="10" rx="7" ry="9" transform="rotate(288 20 20)"/></g><circle class="dot" cx="20" cy="20" r="5"/>',
    cherry: '<path class="stem" d="M13 27C15 16 20 9 29 4M29 27C28 17 28 10 29 4"/><circle cx="12" cy="30" r="8"/><circle cx="29" cy="30" r="8"/><path class="leafy" d="M29 4c3-3 8-2 10 1-3 3-8 3-10-1z"/>',
    smile: '<circle cx="20" cy="20" r="17"/><path class="face-line" d="M13 15v3M27 15v3M11 24c4 8 14 8 18 0"/>',
    wing: '<path d="M19 19C14 4 2 3 3 13c1 7 7 9 15 8zM21 19C26 4 38 3 37 13c-1 7-7 9-15 8zM18 21c-9 0-14 5-11 11 4 6 10 1 12-8zM22 21c9 0 14 5 11 11-4 6-10 1-12-8z"/><rect class="dot" x="18.5" y="12" width="3" height="20" rx="1.5"/>'
  };

  const spot = (x, y, w, turn = 0) => `left:${x}cqw;top:${y}cqw;width:${w}cqw;rotate:${turn}deg`;
  const stick = (shape, tone, x, y, w, turn = 0) => `<svg class="deco tone-${tone}" style="${spot(x, y, w, turn)}" viewBox="0 0 40 40" aria-hidden="true">${shapes[shape]}</svg>`;
  const tag = (text, tone, x, y, turn = 0) => `<span class="mtag tone-${tone}" style="left:${x}cqw;top:${y}cqw;rotate:${turn}deg">${text}</span>`;
  const words = (text, tone, x, y, size, turn = 0) => `<p class="mwords ${tone.replace(/\b(red|light)\b/g, "ink-$1")}" style="left:${x}cqw;top:${y}cqw;font-size:${size}cqw;rotate:${turn}deg">${text}</p>`;
  const block = (kind, x, y, w, inner, turn = 0) => `<div class="${kind}" style="${spot(x, y, w, turn)}">${inner}</div>`;

  function shot(moment, index, kind, x, y, w, h, turn = 0, label = "") {
    const [caption] = moment.photos[index];
    return `<button type="button" class="shot ${kind}" style="${spot(x, y, w, turn)}" data-moment="${moments.indexOf(moment)}" data-photo="${index}" aria-label="Open photo: ${caption}">
      <span class="frame" style="height:${h}cqw"><img src="${source(moment, index)}" alt=""></span>${label ? `<span class="label">${label}</span>` : ""}
    </button>`;
  }

  const facts = (moment) => [["When", moment.when], ["Where", moment.where], ["With", moment.company], ["Mood", moment.mood]]
    .map(([name, value]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join("");

  const sheets = [
    (m) => ({ tone: "cream", html: [
      words("Campus", "script red", 7, 3, 24, -4),
      words("days", "hand red", 52, 23, 17, -3),
      tag("since 2024", "blue", 17, 33, -6),
      block("lace blue-lace", 13, 46, 74, "", -2),
      shot(m, 0, "hero", 17, 50, 66, 49, -2, m.photos[0][0]),
      stick("bow", "rose", 37, 36, 26, -4),
      `<dl class="ticket" style="${spot(8, 110, 84, 1)}">${facts(m)}</dl>`,
      stick("star", "butter", 4, 27, 10, -14),
      stick("spark", "sky", 85, 26, 10),
      stick("heart", "pink", 3, 100, 12, -16),
      stick("star", "red", 86, 101, 9, 18),
      stick("smile", "butter", 80, 40, 13, 12),
      words("vol. 01", "hand red", 43, 143, 4)
    ].join("") }),
    (m) => ({ tone: "maroon", html: [
      words("MY FAVORITE PICTURES", "hand light", 9, 8, 5.4),
      shot(m, 0, "print", 8, 16, 40, 42, -2, "[1] first day"),
      shot(m, 1, "print", 52, 19, 40, 42, 2, "[2] library"),
      shot(m, 2, "print", 8, 67, 40, 42, 1.5, "[3] deadline"),
      shot(m, 3, "print", 52, 70, 40, 42, -1.5, "[4] lab duty"),
      words("so fun &lt;3", "hand light", 7, 124, 9, -4),
      words(m.story, "plain light narrow", 50, 126, 3.1),
      stick("star", "butter", 80, 3, 14, 12),
      stick("spark", "sky", 45, 57, 11),
      stick("heart", "pink", 1, 56, 11, -18),
      stick("burst", "butter", 87, 61, 12, 8),
      tag("pretty campus", "cream", 8, 139, -4)
    ].join("") }),
    (m) => ({ tone: "cream dotted", html: [
      words("THE", "bold red", 9, 11, 13),
      shot(m, 0, "snap", 47, 7, 40, 29, 3, "(01)"),
      shot(m, 1, "snap", 9, 34, 40, 29, -3, "(02)"),
      words("BUSY", "bold red", 56, 45, 13),
      words("DAYS", "bold red", 8, 74, 13),
      shot(m, 2, "snap", 51, 67, 40, 29, 2, "(03)"),
      shot(m, 3, "snap", 12, 96, 40, 29, -2, "(04)"),
      words("WITH MY", "bold red", 57, 102, 9),
      words("PEOPLE", "bold red", 40, 132, 13),
      stick("star", "butter", 30, 9, 11, -10),
      stick("star", "sky", 85, 58, 11, 16),
      stick("bloom", "pink", 37, 89, 12, 8),
      stick("wing", "sky", 72, 115, 17, 10),
      stick("cherry", "red", 10, 129, 15, -8),
      stick("spark", "butter", 88, 42, 8)
    ].join("") }),
    (m) => ({ tone: "blue dotted-light", html: [
      block("lace cream-lace", 10, 14, 80, `<div class="letter"><p class="hello">Dear <span class="hand">org days,</span></p><p>${m.story}</p><p>We planned too much, laughed too loud, and somehow every booth still stood up.</p><p>Thank you for making me braver.</p><p class="sign">love, Salsof</p></div>`, -1),
      stick("bow", "red", 68, 3, 25, 12),
      shot(m, 3, "round", 60, 100, 33, 33, 8, "cutest team"),
      `<dl class="list" style="${spot(9, 119, 47, -2)}">${facts(m)}</dl>`,
      stick("cherry", "red", 3, 10, 16, -14),
      stick("star", "butter", 83, 70, 13, 12),
      stick("heart", "pink", 2, 96, 12, -12),
      stick("spark", "cream", 47, 2, 10)
    ].join("") }),
    (m) => ({ tone: "cream", html: [
      words("Competitions", "script red", 8, 3, 17, -3),
      words("&amp; big stages", "hand red", 52, 21, 7.5, -3),
      shot(m, 0, "oval", 9, 30, 72, 48, -5),
      stick("burst", "red", 2, 27, 21, -10),
      tag("NERVOUS", "red", 63, 70, -6),
      shot(m, 2, "oval", 19, 84, 72, 48, 5),
      stick("burst", "butter", 76, 79, 21, 12),
      tag("PROUD", "red", 10, 124, 5),
      words(m.story, "plain red center", 14, 138, 3.3),
      stick("star", "sky", 84, 30, 11, 14),
      stick("spark", "pink", 4, 84, 12),
      stick("heart", "red", 87, 126, 9, 16),
      stick("bow", "sky", 1, 68, 15, -12)
    ].join("") }),
    (m) => ({ tone: "maroon", html: [
      `<div class="bunting" aria-label="We did it">${[..."WE DID IT"].map((letter, index) => `<span style="translate:0 ${[0, 1.6, 2.8, 3.6, 4, 3.6, 2.8, 1.6, 0][index]}cqw">${letter.trim()}</span>`).join("")}</div>`,
      shot(m, 1, "marquee", 8, 27, 40, 34, 0, "round five, again"),
      shot(m, 2, "marquee", 52, 27, 40, 34, 0, "the big yes"),
      shot(m, 3, "marquee", 8, 78, 40, 34, 0, "proof, framed"),
      shot(m, 0, "marquee", 52, 78, 40, 34, 0, "shaky knees club"),
      words("so proud!", "hand light center wide", 8, 129, 13, -3),
      stick("star", "butter", 8, 132, 12, -16),
      stick("spark", "sky", 82, 130, 13),
      stick("heart", "pink", 45, 68, 10),
      stick("star", "cream", 44, 118, 8, 14)
    ].join("") }),
    (m) => ({ tone: "cream", html: [
      words('Little <span class="hand">trips</span>', "script red", 7, 4, 18, -3),
      words("2025 &middot; 2026", "hand red", 58, 25, 6.4),
      block("calendar", 6, 34, 88, "<i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>"),
      shot(m, 0, "cut", 7.5, 36, 26, 31, -3),
      stick("bloom", "sky", 40, 41, 20),
      shot(m, 1, "cut", 66.5, 36, 26, 31, 3),
      shot(m, 2, "cut", 37, 70, 26, 31, 2),
      stick("cherry", "red", 10, 75, 20, -8),
      stick("burst", "butter", 69, 74, 22, 6),
      tag("day off!", "red", 70, 82, -8),
      stick("wing", "pink", 9, 108, 23, -10),
      shot(m, 3, "cut", 37, 104, 26, 31, -2),
      stick("heart", "rose", 69, 108, 21, 10),
      `<dl class="line" style="${spot(6, 139, 88)}">${facts(m)}</dl>`,
      stick("star", "butter", 84, 8, 11, 14),
      stick("spark", "sky", 3, 28, 8)
    ].join("") }),
    (m) => ({ tone: "blue", html: [
      words('Trip <span class="hand">mixtape</span>', "script red center wide", 8, 3, 17, -3),
      block("disc", 13, 27, 74, "<b>side A<br>trips</b>"),
      shot(m, 0, "round mini", 39, 31, 22, 22),
      shot(m, 1, "round mini", 61, 53, 22, 22),
      shot(m, 2, "round mini", 39, 75, 22, 22),
      shot(m, 3, "round mini", 17, 53, 22, 22),
      `<ol class="tracks" style="${spot(9, 107, 82, 1)}">${m.photos.map(([caption, stamp], index) => `<li><span>0${index + 1}</span>${caption}<em>${read(stamp).long.split(" ·")[0].replace(/ \d{4}$/, "")}</em></li>`).join("")}</ol>`,
      stick("star", "red", 6, 27, 13, -14),
      stick("spark", "butter", 81, 24, 14),
      stick("bow", "rose", 77, 82, 20, 10),
      stick("smile", "butter", 5, 89, 15, -12),
      words("the end, for now", "hand red center wide", 8, 142, 4.6)
    ].join("") })
  ];

  function page(number) {
    const sheet = sheets[number](moments[Math.floor(number / 2)]);
    const side = number % 2 ? "right" : "left";
    return `<div class="leaf ${side}"><div class="album-page ${sheet.tone.split(" ").map((name) => `paper-${name}`).join(" ")}">${sheet.html}</div></div>`;
  }

  const spread = (first) => Array.from({ length: size() }, (unused, step) => page(first + step)).join("");

  function mark() {
    const moment = Math.floor(leaf / 2);
    tabs.querySelectorAll("button").forEach((tab, index) => tab.setAttribute("aria-pressed", String(index === moment)));
    $("#page-count").textContent = size() === 2 ? `Spread ${moment + 1} of ${moments.length}` : `Page ${leaf + 1} of ${total}`;
    $("#page-prev").disabled = leaf === 0;
    $("#page-next").disabled = leaf >= total - size();
  }

  function settle() {
    if (!turning) return;
    turning.finish();
  }

  function turnTo(target) {
    if (moving) return;
    settle();
    const next = Math.max(0, Math.min(total - size(), target - (target % size())));
    if (next === leaf) return;
    const forward = next > leaf;
    const before = [...book.children];
    leaf = next;
    mark();
    Sound.click();
    if (still.matches) {
      book.innerHTML = spread(leaf);
      return;
    }
    const template = document.createElement("template");
    template.innerHTML = spread(leaf);
    const after = [...template.content.children];
    const flipper = document.createElement("div");
    flipper.className = `flipper ${forward ? "forward" : "backward"}`;
    flipper.setAttribute("aria-hidden", "true");
    flipper.inert = true;
    const face = (node, name) => {
      const holder = document.createElement("div");
      holder.className = `side ${name}`;
      holder.append(node.cloneNode(true));
      flipper.append(holder);
    };
    const done = () => {
      turning = null;
      flipper.remove();
      book.innerHTML = spread(leaf);
    };
    let frames;
    if (size() === 2) {
      const [oldLeft, oldRight] = before;
      face(forward ? oldRight : oldLeft, "front");
      face(forward ? after[0] : after[1], "back");
      book.replaceChildren(forward ? oldLeft : after[0], forward ? after[1] : oldRight, flipper);
      frames = [{ transform: "rotateY(0deg)" }, { transform: `rotateY(${forward ? -180 : 180}deg)` }];
    } else {
      face(forward ? before[0] : after[0], "front");
      book.replaceChildren(forward ? after[0] : before[0], flipper);
      const lifted = { transform: "rotateY(-105deg)", opacity: 0 };
      const flat = { transform: "rotateY(0deg)", opacity: 1 };
      frames = forward ? [flat, lifted] : [lifted, flat];
    }
    turning = flipper.animate(frames, { duration: 620, easing: "cubic-bezier(.45,.05,.3,1)", fill: "forwards" });
    const running = turning;
    running.onfinish = () => running === turning && done();
    const finish = running.finish.bind(running);
    running.finish = () => {
      finish();
      done();
    };
  }

  function show(open) {
    album.dataset.open = String(open);
    cover.hidden = open;
    inside.hidden = !open;
    if (!open) return;
    book.innerHTML = spread(leaf);
    mark();
  }

  function current() {
    const moment = moments[Math.floor(shown / 4)];
    return { moment, index: shown % 4 };
  }

  function paint() {
    const { moment, index } = current();
    const [caption, stamp] = moment.photos[index];
    const time = read(stamp);
    $("#viewer-image").src = source(moment, index);
    $("#viewer-image").alt = caption;
    $("#viewer-film").textContent = time.film;
    $("#viewer-caption").textContent = caption;
    $("#viewer-time").textContent = time.long;
    $("#viewer-moment").textContent = moment.title;
    const mine = reactions.get(shown) || new Set();
    $("#viewer-reactions").querySelectorAll("button").forEach((button) => {
      const pressed = mine.has(button.dataset.emoji);
      button.setAttribute("aria-pressed", String(pressed));
      button.querySelector("b").textContent = pressed ? "1" : "";
    });
  }

  function turnOver(back) {
    flip.classList.toggle("turned", back);
    $("#viewer-turn").textContent = back ? "See the photo" : "Turn it over";
  }

  function move(step) {
    shown = (shown + step + moments.length * 4) % (moments.length * 4);
    turnOver(false);
    paint();
    Sound.click();
  }

  function view(moment, index) {
    shown = moment * 4 + index;
    turnOver(false);
    paint();
    viewer.showModal();
    Sound.click();
  }

  tabs.replaceChildren(...moments.map((moment, index) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.textContent = moment.title;
    tab.addEventListener("click", () => turnTo(index * 2));
    return tab;
  }));

  $("#viewer-reactions").replaceChildren(...emojis.map((emoji) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.emoji = emoji;
    button.setAttribute("aria-label", `React ${emoji}`);
    button.innerHTML = `<span>${emoji}</span><b></b>`;
    button.addEventListener("click", () => {
      const mine = reactions.get(shown) || new Set();
      if (mine.has(emoji)) mine.delete(emoji);
      else {
        mine.add(emoji);
        Sound.ding();
        if (!still.matches) button.querySelector("span").animate([{ transform: "scale(1)" }, { transform: "scale(1.7) rotate(-12deg)" }, { transform: "scale(1)" }], { duration: 420 });
      }
      reactions.set(shown, mine);
      paint();
    });
    return button;
  }));

  const face = cover.querySelector(".cover-face");
  let moving = false;

  const swing = (node, frames, duration, easing = "cubic-bezier(.45,.05,.25,1)") => node.animate(frames, { duration, easing, fill: "both" }).finished;
  const spotOf = (node) => {
    const box = node.getBoundingClientRect();
    const base = album.getBoundingClientRect();
    return { left: box.left - base.left, top: box.top - base.top, width: box.width, height: box.height };
  };
  const towards = (from, to) => `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;

  function makeLid() {
    const wide = size() === 2;
    const place = spotOf(book);
    if (wide) {
      place.left += place.width / 2;
      place.width /= 2;
    }
    const lid = document.createElement("div");
    lid.className = "lid";
    lid.inert = true;
    lid.setAttribute("aria-hidden", "true");
    Object.assign(lid.style, { left: `${place.left}px`, top: `${place.top}px`, width: `${place.width}px`, height: `${place.height}px` });
    const front = document.createElement("div");
    front.className = "lid-front";
    front.append(face.cloneNode(true));
    const back = document.createElement("div");
    back.className = "lid-back";
    if (wide) back.append(book.firstElementChild.cloneNode(true));
    lid.append(front, back);
    album.append(lid);
    return { lid, place };
  }

  const lifted = () => `rotateY(${size() === 2 ? -180 : -90}deg)`;
  const halve = () => (book.style.clipPath = size() === 2 ? "inset(0 0 -60px 50%)" : "");
  const rest = (node) => node.getAnimations().forEach((animation) => animation.cancel());

  function calm() {
    album.querySelectorAll(".lid").forEach((lid) => lid.remove());
    [album, face, ...album.querySelectorAll(".album-extra")].forEach(rest);
    Object.assign(book.style, { opacity: "", clipPath: "" });
    face.style.transformOrigin = "";
    album.classList.remove("busy");
    moving = false;
  }

  async function reveal() {
    if (moving) return;
    Sound.click();
    if (still.matches) return show(true);
    moving = true;
    album.classList.add("busy");
    const closed = spotOf(face);
    const before = album.offsetHeight;
    show(true);
    const { lid, place } = makeLid();
    book.style.opacity = "0";
    swing(album, [{ height: `${before}px` }, { height: `${album.offsetHeight}px` }], 520);
    album.querySelectorAll(".album-extra").forEach((node) => swing(node, [{ opacity: 0 }, { opacity: 1 }], 1100, "ease-in"));
    lid.style.transformOrigin = "top left";
    await swing(lid, [{ transform: towards(closed, place) }, { transform: "none" }], 420);
    book.style.opacity = "";
    halve();
    lid.style.transformOrigin = "left center";
    rest(lid);
    await swing(lid, [{ transform: "rotateY(0deg)" }, { transform: lifted() }], 800);
    calm();
  }

  async function shut() {
    if (moving) return;
    settle();
    Sound.click();
    if (still.matches) {
      show(false);
      return cover.focus({ preventScroll: true });
    }
    moving = true;
    const room = $("#room");
    const above = album.getBoundingClientRect().top;
    if (above < 0) {
      room.scrollBy({ top: above - 60, behavior: "smooth" });
      await new Promise((resolve) => setTimeout(resolve, 380));
    }
    album.classList.add("busy");
    const { lid, place } = makeLid();
    halve();
    lid.style.transformOrigin = "left center";
    album.querySelectorAll(".album-extra").forEach((node) => swing(node, [{ opacity: 1 }, { opacity: 0 }], 420));
    await swing(lid, [{ transform: lifted() }, { transform: "rotateY(0deg)" }], 800);
    const before = album.offsetHeight;
    calm();
    moving = true;
    show(false);
    const closed = spotOf(face);
    face.style.transformOrigin = "top left";
    swing(album, [{ height: `${before}px` }, { height: `${album.offsetHeight}px` }], 620);
    swing(cover.querySelector(".cover-open"), [{ opacity: 0 }, { opacity: 1 }], 620, "ease-in").then(() => rest(cover.querySelector(".cover-open")));
    await swing(face, [{ transform: towards(place, closed) }, { transform: "none" }], 620, "cubic-bezier(.25,.8,.25,1)");
    calm();
    cover.focus({ preventScroll: true });
  }

  function charm(name) {
    const colors = { "#a78bd4": "#8c1f28", "#c7b2ec": "#b5525a", "#b79cdf": "#9d2d36", "#c4ace8": "#9fcbda", "#cbb8ea": "#8fc0d2", "#ded0f3": "#bcdbe6", "#7a63a8": "#8c1f28" };
    const copy = $("#charm").cloneNode(true);
    copy.removeAttribute("id");
    copy.setAttribute("class", `album-charm ${name}`);
    copy.querySelectorAll("[fill], [stroke]").forEach((node) => ["fill", "stroke"].forEach((key) => {
      const swap = colors[node.getAttribute(key)];
      if (swap) node.setAttribute(key, swap);
    }));
    copy.querySelectorAll("text").forEach((node) => node.setAttribute("font-family", "Gaegu, cursive"));
    return copy;
  }

  face.append(charm("on-cover"));
  $("#book").append(charm("on-book"));
  cover.addEventListener("click", reveal);
  $("#album-close").addEventListener("click", shut);
  $("#page-prev").addEventListener("click", () => turnTo(leaf - size()));
  $("#page-next").addEventListener("click", () => turnTo(leaf + size()));

  book.addEventListener("click", (event) => {
    const button = event.target.closest(".shot");
    if (button) view(Number(button.dataset.moment), Number(button.dataset.photo));
  });
  book.addEventListener("pointerdown", (event) => (startX = event.clientX));
  book.addEventListener("pointerup", (event) => {
    if (startX === null) return;
    const distance = event.clientX - startX;
    startX = null;
    if (Math.abs(distance) > 60) turnTo(leaf + (distance < 0 ? size() : -size()));
  });

  flip.addEventListener("click", () => turnOver(!flip.classList.contains("turned")));
  $("#viewer-turn").addEventListener("click", () => turnOver(!flip.classList.contains("turned")));
  $("#viewer-prev").addEventListener("click", () => move(-1));
  $("#viewer-next").addEventListener("click", () => move(1));
  $("#viewer-close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (event) => event.target === viewer && viewer.close());
  viewer.addEventListener("keydown", (event) => {
    event.stopPropagation();
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  });

  document.addEventListener("keydown", (event) => {
    if ($("#memory").hidden || $("#room").hidden || inside.hidden || viewer.open) return;
    if (event.key === "ArrowLeft") turnTo(leaf - size());
    if (event.key === "ArrowRight") turnTo(leaf + size());
  });

  narrow.addEventListener("change", () => {
    settle();
    leaf -= leaf % size();
    if (!inside.hidden) show(true);
  });

  function open(key) {
    $("#memory").hidden = key !== "memory";
    calm();
    if (viewer.open) viewer.close();
    settle();
    leaf = 0;
    show(false);
  }

  return { open };
})();
