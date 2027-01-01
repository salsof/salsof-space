import { shades } from "./art";

const mix = (from, to, t) => from + (to - from) * t;

export function unfold(group, [x, y, height, width], t) {
  const top = y - height;
  const half = width * mix(.068, .5, t);
  const apex = top - width * mix(.05, .15, t);
  const tip = top + width * mix(.58, -.04, t);
  const bend = top + width * mix(.06, -.035, t);
  const sag = width * mix(.03, .055, t);
  const step = half / 3;
  const points = Array.from({ length: 7 }, (_, n) => [x + half - n * step, tip + Math.sin(n / 6 * Math.PI) * width * .025 * t]);
  const scallop = points.slice(1).map(([px, py], n) => `Q${px + step / 2} ${(py + points[n][1]) / 2 + sag} ${px} ${py}`).join("");
  const back = points.slice(0, -1).map(([px, py], n) => [px, py, points[n + 1]]).reverse().map(([px, py, [qx, qy]]) => `Q${(px + qx) / 2} ${(py + qy) / 2 + sag + width * .03} ${px} ${py}`).join("");
  group.querySelector(".jn-cloth").setAttribute("d", `M${x} ${apex}Q${x + half * .55} ${bend} ${x + half} ${tip}${scallop}Q${x - half * .55} ${bend} ${x} ${apex}z`);
  group.querySelector(".jn-fold").setAttribute("d", [1, 3, 5].map((n) => `M${x} ${apex}L${points[n - 1][0]} ${points[n - 1][1]}Q${points[n][0] + step / 2} ${(points[n][1] + points[n - 1][1]) / 2 + sag} ${points[n][0]} ${points[n][1]}z`).join(""));
  group.querySelector(".jn-hem").setAttribute("d", `M${x + half} ${tip}${scallop}L${points[6][0]} ${points[6][1] + width * .012}${back}z`);
  [...group.querySelector(".jn-drops").children].forEach((drop, n) => {
    drop.setAttribute("cx", points[n][0]);
    drop.setAttribute("cy", points[n][1] + width * .03);
    drop.setAttribute("opacity", mix(0, 1, t));
  });
  group.querySelector(".jn-knob").setAttribute("cy", apex - 4);
  group.querySelector(".jn-cool").setAttribute("opacity", t * .13);
}

const ease = (t) => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function canopy(scene) {
  const canopies = shades.map((spec) => [scene.querySelector(`[data-umbrella="${spec[4]}"]`), spec, 0]);
  let turning = 0;

  const settle = (goal, instant) => {
    cancelAnimationFrame(turning);
    const began = performance.now();
    const from = canopies.map((item) => item[2]);
    const tick = (now) => {
      let busy = false;
      canopies.forEach((item, n) => {
        const [group, spec] = item;
        const passed = instant || still() ? 1 : Math.min(1, Math.max(0, now - began - spec[4] * 160) / 1900);
        const swell = goal ? Math.sin(passed * Math.PI) * passed * .06 : 0;
        item[2] = mix(from[n], goal, ease(passed));
        unfold(group, spec, item[2] + swell);
        busy ||= passed < 1;
      });
      if (busy) turning = requestAnimationFrame(tick);
    };
    tick(began);
  };

  return { settle, stop: () => cancelAnimationFrame(turning) };
}
