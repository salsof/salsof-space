const gentle = "cubic-bezier(.3,.9,.3,1)";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const time = (duration) => (calm() ? 1 : duration);

const towards = (from, to) => `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`;

const move = (node, frames, duration, delay = 0) => {
  node
    .animate(frames, { duration: time(duration), delay: calm() ? 0 : delay, easing: gentle, fill: "backwards" })
    .finished.catch(() => {});
};

export const stopAll = (dialog) => dialog.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());

export function flyIn(dialog, from) {
  const art = dialog.querySelector(".ws-model svg");
  const to = art.getBoundingClientRect();
  move(art, [{ transformOrigin: "0 0", transform: towards(from, to) }, { transformOrigin: "0 0", transform: "none" }], 640);
}

export function unveil(dialog, wait) {
  const lid = dialog.querySelector(".ws-model .ws-dome");
  lid.classList.add("off");
  move(lid, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-70px)" }], 520, wait);
  dialog.querySelectorAll(".ws-model .ws-part").forEach((piece, index) => move(piece, [
    { transform: "none" },
    { transform: `translateY(${index * -20}px)`, offset: .45 },
    { transform: "none" }
  ], 760, wait + 260 + index * 70));
  move(dialog.querySelector(".ws-sheet"), [
    { clipPath: "inset(0 0 100% 0 round 18px)", opacity: .4 },
    { clipPath: "inset(0 0 0% 0 round 18px)", opacity: 1 }
  ], 620, wait);
}

export function fadeOut(dialog) {
  dialog.querySelector(".ws-model").classList.remove("apart");
  dialog.querySelector(".ws-model .ws-dome").classList.remove("off");
  [".ws-sheet", ".ws-close", ".ws-next", ".ws-hint"].forEach((selector) =>
    dialog.querySelector(selector).animate([{ opacity: 1 }, { opacity: 0 }], { duration: time(240), fill: "forwards" })
  );
}

export function flyBack(dialog, target) {
  const art = dialog.querySelector(".ws-model svg");
  const to = target.getBoundingClientRect();
  const from = art.getBoundingClientRect();
  return art.animate(
    [{ transformOrigin: "0 0", transform: "none" }, { transformOrigin: "0 0", transform: towards(to, from) }],
    { duration: time(560), easing: gentle, fill: "forwards" }
  ).finished;
}
