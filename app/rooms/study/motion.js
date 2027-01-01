const gentle = "cubic-bezier(.3,.9,.3,1)";

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export const animate = (node, frames, duration, delay = 0) =>
  node.animate(frames, { duration: still() ? 1 : duration, delay: still() ? 0 : delay, easing: gentle, fill: "backwards" });

const toward = (book, source) => {
  const from = source.getBoundingClientRect();
  const to = book.getBoundingClientRect();
  return `translate(${from.left + from.width / 2 - to.left - to.width / 2}px, ${from.top + from.height / 2 - to.top - to.height / 2}px) scale(.18)`;
};

export const pullOut = (book, source) =>
  animate(book, [
    { transform: toward(book, source), opacity: 0 },
    { opacity: 1, offset: .4 },
    { transform: "none", opacity: 1 }
  ], 560, source.classList.contains("st-drawer") ? 180 : 0);

export const putBack = (book, source) =>
  book.animate([
    { transform: "none", opacity: 1 },
    { transform: toward(book, source), opacity: 0 }
  ], { duration: still() ? 1 : 420, easing: gentle, fill: "forwards" });

export const turnPage = (before, after, step) => {
  if (still()) return;
  const glide = { duration: 560, easing: "cubic-bezier(.45,.05,.25,1)" };
  before.animate([{ transform: "translateX(0)", visibility: "visible" }, { transform: `translateX(${-step * 100}%)`, visibility: "visible" }], glide);
  after.animate([{ transform: `translateX(${step * 100}%)` }, { transform: "translateX(0)" }], glide);
};
