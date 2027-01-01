export const gentle = "cubic-bezier(.5,0,.2,1)";

export const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const boxOf = (node) => node.getBoundingClientRect();

const move = (node, frames, duration, easing = gentle, delay = 0) =>
  node.animate(frames, { duration: still() ? 1 : duration, delay: still() ? 0 : delay, easing, fill: "both" }).finished;

const fade = (node, frames, duration, easing, delay) => move(node, frames, duration, easing, delay).catch(() => {});

const shift = (from, to) => `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`;

const extras = (dialog) => [".tm-ribbon", ".tm-hold > .tm-clip", ".tm-turn", ".tm-close"].map((selector) => dialog.querySelector(selector));

function ghostOf(dialog, badge, box) {
  const ghost = badge.cloneNode(true);
  ghost.removeAttribute("style");
  ghost.classList.add("tm-ghost");
  Object.assign(ghost.style, { left: `${box.left}px`, top: `${box.top}px`, width: `${box.width}px`, height: `${box.height}px` });
  dialog.append(ghost);
  return ghost;
}

const spread = (dialog, pola) => {
  const from = boxOf(dialog.querySelector(".tm-card"));
  const to = boxOf(pola);
  return `translate(${from.left + from.width / 2 - to.left - to.width / 2}px, ${from.top + from.height / 2 - to.top - to.height / 2}px) scale(.5)`;
};

export function stopAll(dialog) {
  dialog.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
  dialog.querySelectorAll(".tm-ghost").forEach((ghost) => ghost.remove());
}

export async function takeDown(dialog, badge) {
  const holder = dialog.querySelector(".tm-card");
  const from = boxOf(badge);
  const to = boxOf(holder);
  const ghost = ghostOf(dialog, badge, from);
  badge.style.visibility = "hidden";
  extras(dialog).forEach((node) => fade(node, [{ opacity: 0 }, { opacity: 1 }], 360, "ease-out", 520));
  dialog.querySelectorAll(".tm-pola").forEach((pola, index) => fade(pola, [
    { transform: spread(dialog, pola), opacity: 0 },
    { transform: "none", opacity: 1 }
  ], 620, "cubic-bezier(.3,.9,.3,1)", 640 + index * 110));
  fade(ghost, [
    { transformOrigin: "0 0", transform: "none", opacity: 1 },
    { opacity: 0, offset: .6 },
    { transformOrigin: "0 0", transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width})`, opacity: 0 }
  ], 720);
  await move(holder, [
    { transformOrigin: "0 0", transform: shift(from, to), opacity: 0 },
    { opacity: 1, offset: .5 },
    { transformOrigin: "0 0", transform: "none", opacity: 1 }
  ], 720);
  ghost.remove();
  holder.getAnimations().forEach((animation) => animation.cancel());
}

export function hangBack(dialog, badge) {
  const holder = dialog.querySelector(".tm-card");
  holder.classList.remove("flipped");
  const from = boxOf(holder);
  const to = boxOf(badge);
  const ghost = ghostOf(dialog, badge, to);
  extras(dialog).forEach((node) => fade(node, [{ opacity: 1 }, { opacity: 0 }], 220, "ease-in"));
  dialog.querySelectorAll(".tm-pola").forEach((pola) => fade(pola, [
    { transform: "none", opacity: 1 },
    { transform: spread(dialog, pola), opacity: 0 }
  ], 340, "ease-in"));
  fade(ghost, [
    { transformOrigin: "0 0", transform: shift(from, to), opacity: 0 },
    { opacity: 0, offset: .4 },
    { transformOrigin: "0 0", transform: "none", opacity: 1 }
  ], 640, gentle, 160);
  return move(holder, [
    { transformOrigin: "0 0", transform: "none", opacity: 1 },
    { opacity: 1, offset: .5 },
    { transformOrigin: "0 0", transform: shift(to, from), opacity: 0 }
  ], 640, gentle, 160);
}

export function zoom(dialog, pola) {
  const before = boxOf(pola);
  pola.getAnimations().forEach((animation) => animation.cancel());
  const big = !pola.classList.contains("big");
  dialog.querySelectorAll(".tm-pola.big").forEach((other) => other.classList.remove("big"));
  pola.classList.toggle("big", big);
  const after = boxOf(pola);
  const x = before.left + before.width / 2 - after.left - after.width / 2;
  const y = before.top + before.height / 2 - after.top - after.height / 2;
  pola.animate(
    [{ transform: `translate(${x}px, ${y}px) scale(${before.width / after.width})` }, { transform: "none" }],
    { duration: still() ? 1 : 520, easing: gentle }
  );
}

export function swing(node) {
  node.animate(
    [0, 6, -4.5, 3, -1.5, 0].map((angle) => ({ rotate: `${angle}deg` })),
    { duration: still() ? 1 : 1100, easing: "ease-in-out" }
  );
}
