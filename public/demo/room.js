const roomKey = document.querySelector("#room").dataset.key;

const go = (key) => Zoom.go(`/rooms/${key}`);

function leave() {
  const from = Zoom.read("salsof-from");
  Zoom.go(`/demo/index.html#at=${roomKey}`, from && { way: "out", clip: from.clip });
}

function thumbnail(key) {
  return `/demo/img/${["bottles", "staff"].includes(key) ? key : `${key}-peek`}.webp`;
}

function openRoom(modules) {
  const room = document.querySelector("#room");
  document.body.style.overflow = "hidden";
  const [name, text, tint] = rooms[roomKey];
  document.querySelector("#room-title").textContent = name;
  document.querySelector("#room-text").textContent = text;
  const image = document.querySelector("#room-image");
  image.src = `/demo/img/${["cafe", "lobby"].includes(roomKey) ? `${roomKey}-room` : roomKey}.webp`;
  image.alt = name;
  room.style.backgroundColor = tint;

  const hour = new Date().getHours();
  document.documentElement.dataset.theme = (Zoom.read("salsof-night") ?? (hour < 6 || hour >= 18)) ? "night" : "day";

  modules.forEach((module) => module.open(roomKey));
  Solid.apply(roomKey);

  document.querySelector("#queue").replaceChildren(...Object.keys(rooms).filter((key) => key !== roomKey).map((key) => {
    const button = document.createElement("button");
    button.type = "button";
    button.innerHTML = `<img src="${thumbnail(key)}" alt="">${rooms[key][0]}`;
    button.addEventListener("click", () => go(key));
    return button;
  }));

  const back = document.querySelector("#back");
  back.addEventListener("click", leave);
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || event.target.matches?.("input, textarea") || document.querySelector("dialog[open]")) return;
    leave();
  });
  ["pointerup", "keydown"].forEach((type) => document.addEventListener(type, () => Sound.start()));
  document.addEventListener("visibilitychange", () => (document.hidden ? Sound.pause() : navigator.userActivation?.hasBeenActive && Sound.start()));

  Cora.enter(roomKey);
  back.focus({ preventScroll: true });
  if (Zoom.read("salsof-from")) Sound.intoRoom();
}
