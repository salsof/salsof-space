const $ = (selector) => document.querySelector(selector);
const root = document.documentElement;
const card = $("#card");
const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
const source = (key) => `img/${key}.webp`;
const unsigned = ["bottles", "staff"];
const front = (key) => source(unsigned.includes(key) ? key : `${key}-peek`);
let current = null;
let hideTimer = 0;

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

function enter(spot) {
  clearTimeout(hideTimer);
  close();
  const clip = clipFrom(spot);
  Zoom.write("salsof-from", { clip, scroll: scrollY });
  Zoom.go(`/rooms/${spot.dataset.room}`, { way: "in", clip });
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
$("#theme").addEventListener("click", () => {
  setTheme(root.dataset.theme !== "night");
  Zoom.write("salsof-night", root.dataset.theme === "night");
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".spot, #card, #cora, #chat")) close();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") close();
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
  const [, way, key] = location.hash.match(/^#(at|room)=(\w+)$/) || [];
  const spot = key && document.querySelector(`.spot[data-room="${key}"]`);
  if (!spot) return;
  if (way === "room") return location.replace(`/rooms/${key}`);
  history.replaceState(null, "", location.pathname);
  const from = Zoom.read("salsof-from");
  Zoom.write("salsof-from", null);
  const settle = () => (from ? scrollTo(0, from.scroll) : spot.scrollIntoView({ block: "center" }));
  settle();
  if (document.readyState !== "complete") addEventListener("load", settle, { once: true });
  Sound.backFromRoom();
}

arrive();
addEventListener("hashchange", arrive);
