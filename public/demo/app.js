const rooms = {
  rooftop: ["Rooftop", "Sit by the fire and look up. Balloons by day, lanterns by night, each one a dream I am reaching for.", "#dcefff", "50%", "Clue: tap what floats to read a dream."],
  memory: ["Memory Gallery", "A night gallery of my photos and films, an album to flip through, and a photobooth at the end.", "#1f2a4a", "50%", "Clue: walk to the far end and step into the booth."],
  bottles: ["Message Bottles", "Some letters are waiting for their person. Answer right and the bottle opens.", "#fae0e9", "50%", "Clue: you can open a message only if you're one of the people it's meant for."],
  renovation: ["Renovation Room", "Under construction, just like me. Here's what I'm still working on.", "#fff1c4", "50%", "Clue: check back, something here is always changing."],
  trophy: ["Trophy Room", "Every trophy has a story, a team, and a lesson behind it.", "#f8e8cc", "50%", "Clue: pick a trophy to hear the story behind it."],
  about: ["About Me", "Come meet me: my personality, my favorites, and the people who inspire me.", "#ffe6ec", "50%", "Clue: look for my MBTI, Hogwarts house, and favorite things."],
  classroom: ["Little Classroom", "Where I teach and learn with others. Leave me a question.", "#f9ddd0", "50%", "Clue: open a locker, or fly a question to me."],
  screening: ["Screening Room", "Dim the lights, slide the film, and see what I have been watching.", "#dfe9d3", "50%", "Clue: roll the film and read the credits."],
  reading: ["Reading Nook", "What I've read, what I'm reading now, and what I took from it.", "#eaf3fb", "50%", "Clue: each bookmark in the jar hides a book."],
  mixtape: ["Mixtape Room", "Pick a tape for your mood, turn it around, and read why it is on my shelf.", "#fbf6f4", "50%", "Clue: pick a cassette that matches your mood."],
  treehouse: ["The Listening Treehouse", "Fireflies, a warm lamp and someone who listens. Stay as long as you like.", "#171d3d", "50%", "Clue: the jar on the little table has something for you."],
  clay: ["Clay and Beads", "A warm little studio. Spin the wheel, string some beads and open a box.", "#f8e4d4", "50%", "Clue: the stack of boxes hides tiny clay charms."],
  bites: ["Bites and Miles", "Cafés I've hopped to and places I've wandered, one train stop at a time.", "#f7e3df", "50%", "Clue: wake the sleepy passenger."],
  yoga: ["Yoga Deck", "Take a breath with Cora before you keep exploring.", "#f1f4ea", "50%", "Clue: the sky here follows your own clock."],
  trail: ["Little Trail", "Small hikes and the stories from along the way.", "#e2f4ee", "50%", "Clue: every stop on the path has a story."],
  journey: ["My Way Home", "A courtyard in Madinah, where I keep the moments that brought me a little closer.", "#f6efe2", "50%", "Clue: every lantern holds one moment."],
  work: ["Work Diary", "Every job and lab shift, logged like a flight. Pick one and tear your boarding pass.", "#f6efe0", "50%", "Clue: tear a boarding pass to read a trip."],
  study: ["The Study", "Eight semesters, course by course, with notes I made myself.", "#fbeff0", "50%", "Clue: each semester has its own symbol."],
  workshop: ["The Workshop", "Projects I've built: the problem, the solution, and the demo.", "#dbe1ec", "50%", "Clue: every model opens into a real project."],
  team: ["Team Room", "Pick up a lanyard and see the teams I've been part of.", "#fffaeb", "50%", "Clue: take a lanyard to meet a team."],
  cafe: ["The Café", "Grab a drink and sit with me at the café to hear fun facts and stories about me.", "#fdf6dd", "50%", "Clue: your order decides which story you get."],
  lobby: ["Lobby", "Welcome to Salsof Space. Ring the bell, grab your room key, and let Cora show you around.", "#d3ece1", "36%", "Clue: ring the bell, then take a room key."],
  staff: ["Staff Only", "Psst. This door isn't for everyone.", "#f4f0e4", "50%", "Clue: a golden key is hiding in another room."]
};

const $ = (selector) => document.querySelector(selector);
const root = document.documentElement;
const card = $("#card");
const room = $("#room");
const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const source = (key) => `img/${key}.webp`;
const unsigned = ["bottles", "staff"];
const front = (key) => source(unsigned.includes(key) ? key : `${key}-peek`);
let current = null;
let origin = null;
let hideTimer = 0;
const behind = [$("header"), $(".hotel")];

function setTheme(night) {
  root.dataset.theme = night ? "night" : "day";
  $("#theme").textContent = night ? "Day" : "Night";
}

function build(button) {
  const key = button.dataset.room;
  const [name, , , focus] = rooms[key];
  button.setAttribute("aria-label", name);
  if (!button.classList.contains("window")) return;
  const glass = document.createElement("span");
  glass.className = "glass";
  glass.innerHTML = `<img class="view" src="${front(key)}" alt="" style="object-position:${focus} 50%">`;
  if (button.dataset.curtain) glass.innerHTML += `<img class="curtain" src="${source("curtain-" + button.dataset.curtain)}" alt="">`;
  button.append(glass);
  if (button.dataset.base) {
    const base = document.createElement("img");
    base.className = `base ${button.dataset.base}`;
    base.src = source(button.dataset.base);
    base.alt = "";
    button.append(base);
  }
}

function place(spot) {
  const box = spot.getBoundingClientRect();
  const width = card.offsetWidth;
  const height = card.offsetHeight;
  let left = box.right + 16;
  if (left + width > innerWidth - 12) left = box.left - width - 16;
  if (left < 12) left = Math.max(12, (innerWidth - width) / 2);
  const top = Math.min(Math.max(12, box.top + box.height / 2 - height / 2), innerHeight - height - 12);
  card.style.left = `${left}px`;
  card.style.top = `${Math.max(12, top)}px`;
}

function portrait(spot) {
  const glass = spot.querySelector(".glass");
  const holder = $("#card-window");
  holder.hidden = !glass;
  $("#card-image").hidden = Boolean(glass);
  if (!glass) {
    holder.replaceChildren();
    return;
  }
  const width = spot.offsetWidth;
  const height = spot.offsetHeight;
  const style = getComputedStyle(spot);
  const scale = Math.min(290 / width, Math.min(280, innerHeight * .34) / height);
  const twin = document.createElement("span");
  twin.className = `${spot.className} twin active`;
  twin.style.cssText = `width:${width}px;height:${height}px;padding:${style.padding};border-radius:${style.borderRadius};scale:${scale}`;
  twin.append(glass.cloneNode(true));
  holder.style.width = `${width * scale}px`;
  holder.style.height = `${height * scale}px`;
  holder.replaceChildren(twin);
}

function peek(spot) {
  clearTimeout(hideTimer);
  if (current === spot && !card.hidden) return;
  current?.classList.remove("active");
  current = spot;
  spot.classList.add("active");
  const [name, text, , , clue] = rooms[spot.dataset.room];
  $("#card-clue").textContent = clue;
  $("#card-title").textContent = name;
  $("#card-text").textContent = text;
  $("#card-image").src = front(spot.dataset.room);
  portrait(spot);
  card.hidden = true;
  card.hidden = false;
  place(spot);
  $("#card-image").decode().then(() => place(spot)).catch(() => {});
  $("#cora").classList.add("tucked");
  Cora.peek();
}

function close() {
  card.hidden = true;
  current?.classList.remove("active");
  current = null;
  $("#cora").classList.remove("tucked");
}

function scheduleClose() {
  clearTimeout(hideTimer);
  hideTimer = setTimeout(close, 260);
}

function clipFrom(spot) {
  const box = spot.getBoundingClientRect();
  return `inset(${box.top}px ${innerWidth - box.right}px ${innerHeight - box.bottom}px ${box.left}px round 40px)`;
}

function fill(key) {
  const [name, text, tint] = rooms[key];
  $("#room-title").textContent = name;
  $("#room-text").textContent = text;
  $("#room-image").src = source(key === "cafe" || key === "lobby" ? `${key}-room` : key);
  $("#room-image").alt = name;
  room.style.backgroundColor = tint;
  room.dataset.key = key;
  $(".soon").hidden = ["cafe", "lobby", "memory", "bottles", "team", "workshop", "study", "mixtape", "screening", "journey", "work", "rooftop", "classroom", "trophy", "reading", "yoga", "bites", "treehouse", "clay", "darkroom", "trail", "renovation", "about", "staff"].includes(key);
  Cafe.open(key);
  Lobby.open(key);
  Gallery.open(key);
  Bottles.open(key);
  Team.open(key);
  Workshop.open(key);
  Study.open(key);
  Mixtape.open(key);
  Screening.open(key);
  Writer.open(key);
  Journey.open(key);
  Work.open(key);
  Tree.open(key);
  Rooftop.open(key);
  Classroom.open(key);
  Trophy.open(key);
  Reading.open(key);
  Yoga.open(key);
  Bites.open(key);
  Craft.open(key);
  Clay.open(key);
  Darkroom.open(key);
  Trail.open(key);
  Renovation.open(key);
  Vanity.open(key);
  Staff.open(key);
  Solid.apply(key);
  const queue = $("#queue");
  queue.replaceChildren(...Object.keys(rooms).filter((other) => other !== key).map((other) => {
    const button = document.createElement("button");
    button.type = "button";
    button.innerHTML = `<img src="${front(other)}" alt="">${rooms[other][0]}`;
    button.addEventListener("click", () => go(other));
    return button;
  }));
}

const moved = { trophy: "/rooms/trophy" };

function handoff(spot, key) {
  const clip = clipFrom(spot);
  Zoom.write("salsof-from", { clip, scroll: scrollY });
  Zoom.go(moved[key], { way: "in", clip });
}

function go(key) {
  if (moved[key]) return handoff(document.querySelector(`.spot[data-room="${key}"]`), key);
  origin = document.querySelector(`[data-room="${key}"]`);
  room.hidden = true;
  room.hidden = false;
  room.scrollTop = 0;
  fill(key);
  Sound.zoomIn();
  Cora.enter(key);
}

function enter(spot) {
  clearTimeout(hideTimer);
  close();
  if (moved[spot.dataset.room]) return handoff(spot, spot.dataset.room);
  origin = spot;
  fill(spot.dataset.room);
  room.hidden = false;
  room.scrollTop = 0;
  document.body.style.overflow = "hidden";
  behind.forEach((part) => (part.inert = true));
  if (!calm) room.animate([{ clipPath: clipFrom(spot) }, { clipPath: "inset(0px 0px 0px 0px round 0px)" }], { duration: 520, easing: "cubic-bezier(.6,0,.2,1)" });
  Sound.zoomIn();
  Cora.enter(spot.dataset.room);
  $("#back").focus({ preventScroll: true });
}

function leave() {
  Sound.zoomOut();
  Cora.reset();
  const finish = () => {
    room.hidden = true;
    document.body.style.overflow = "";
    behind.forEach((part) => (part.inert = false));
    origin.focus({ preventScroll: true });
    close();
  };
  if (calm) return finish();
  origin.scrollIntoView({ block: "center" });
  room.animate([{ clipPath: "inset(0px 0px 0px 0px round 0px)" }, { clipPath: clipFrom(origin) }], { duration: 440, easing: "cubic-bezier(.6,0,.2,1)" }).onfinish = finish;
}

document.querySelectorAll(".spot").forEach((spot) => {
  build(spot);
  if (canHover) {
    spot.addEventListener("pointerenter", () => peek(spot));
    spot.addEventListener("pointerleave", scheduleClose);
    spot.addEventListener("focus", () => spot.matches(":focus-visible") && peek(spot));
    spot.addEventListener("click", () => enter(spot));
  } else {
    spot.addEventListener("click", () => {
      if (current === spot) return enter(spot);
      Sound.click();
      peek(spot);
    });
  }
});

$("#card-enter").addEventListener("click", () => current && enter(current));
$("#back").addEventListener("click", leave);
$("#theme").addEventListener("click", () => {
  setTheme(root.dataset.theme !== "night");
  Zoom.write("salsof-night", root.dataset.theme === "night");
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".spot, #card, #room, #cora, #chat")) close();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || event.target.matches?.("input, textarea") || document.querySelector("dialog[open]")) return;
  if (room.hidden) close();
  else leave();
});

addEventListener("scroll", () => canHover && !card.hidden && close(), { passive: true });

if (!canHover) $("#hint").textContent = "Tap a window to peek in. Tap again to step inside.";

const label = () => ($("#sound").textContent = Sound.muted ? "Sound off" : "Sound on");
$("#sound").addEventListener("click", () => {
  Sound.toggle();
  label();
});
["pointerup", "keydown"].forEach((type) => document.addEventListener(type, (event) => !event.target.closest?.("#sound") && Sound.start()));
document.addEventListener("visibilitychange", () => (document.hidden ? Sound.pause() : navigator.userActivation?.hasBeenActive && Sound.start()));
$("#theme").addEventListener("click", Sound.click);
label();

const hour = new Date().getHours();
setTheme(Zoom.read("salsof-night") ?? (hour < 6 || hour >= 18));
Cora.reset();
Cora.greet();

function arrive() {
  const [, way, key] = location.hash.match(/^#(room|at)=(\w+)$/) || [];
  const spot = key && document.querySelector(`.spot[data-room="${key}"]`);
  if (!spot) return;
  history.replaceState(null, "", location.pathname);
  if (way === "room") return enter(spot);
  const from = Zoom.read("salsof-from");
  Zoom.write("salsof-from", null);
  if (from) scrollTo(0, from.scroll);
  else spot.scrollIntoView({ block: "center" });
  Sound.backFromRoom();
}

arrive();
addEventListener("hashchange", arrive);
