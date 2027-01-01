const clamp = (value) => Math.min(1, Math.max(0, value));
const glide = (t) => (t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const span = (now, from, to) => clamp((now - from) / (to - from));
const arc = (from, over, to, t) => [0, 1].map((n) => (1 - t) ** 2 * from[n] + 2 * (1 - t) * t * over[n] + t ** 2 * to[n]);

function play(duration, frame, done) {
  let began = 0;
  let handle = 0;
  const tick = (now) => {
    began ||= now;
    const passed = Math.max(0, now - began);
    frame(Math.min(passed, duration));
    if (passed < duration) handle = requestAnimationFrame(tick);
    else done?.();
  };
  handle = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(handle);
}

export function pose(scene, next) {
  scene.querySelectorAll(".th-pose").forEach((image) => image.classList.toggle("on", image.dataset.pose === next));
  scene.dataset.pose = next;
}

export function popNote(scene, done) {
  const slip = scene.querySelector(".th-pop");
  return play(1100, (now) => {
    const t = glide(span(now, 250, 1100));
    const [x, y] = arc([775, 520], [790, 370], [670, 390], t);
    slip.setAttribute("transform", `translate(${x} ${y}) rotate(${Math.sin(t * Math.PI * 2) * 14}) scale(${.5 + t * 1.1})`);
    slip.setAttribute("opacity", span(now, 250, 450));
  }, done);
}

export function settle(scene) {
  scene.querySelector(".th-walk").removeAttribute("transform");
  scene.querySelector(".th-fly").setAttribute("opacity", "0");
  scene.querySelector(".th-pop").setAttribute("opacity", "0");
  scene.querySelectorAll(".th-trail circle, .th-love > g").forEach((node) => node.setAttribute("opacity", "0"));
}

export function carryLetter(scene, done) {
  const walker = scene.querySelector(".th-walk");
  const flyer = scene.querySelector(".th-fly");
  const sparks = [...scene.querySelectorAll(".th-trail circle")];
  const hearts = [...scene.querySelectorAll(".th-love > g")];
  const nod = scene.querySelector(".th-nod");
  nod.classList.remove("happy");
  return play(7200, (now) => {
    const go = glide(span(now, 300, 2500));
    const back = glide(span(now, 4700, 6900));
    const moving = (now > 300 && now < 2500) || (now > 4700 && now < 6900);
    const stride = moving ? Math.abs(Math.sin(now / 1000 * Math.PI * 2.6)) : 0;
    const ramp = now < 2500 ? Math.sin(span(now, 300, 2500) * Math.PI) : Math.sin(span(now, 4700, 6900) * Math.PI);
    const shift = 82 * (go - back);
    walker.setAttribute("transform", `translate(${shift} ${-stride * ramp * 7}) rotate(${Math.sin(now / 1000 * Math.PI * 2.6) * ramp * 2.4} 52 128)`);
    const send = glide(span(now, 2600, 4100));
    const from = [487, 597];
    const where = arc(from, [530, 400], [598, 556], send);
    flyer.setAttribute("opacity", Math.min(span(now, 2500, 2750), 1 - span(now, 4050, 4450)));
    flyer.setAttribute("transform", `translate(${where[0]} ${where[1]}) rotate(${Math.sin(send * Math.PI * 2) * 11}) scale(${.75 + Math.sin(send * Math.PI) * .45})`);
    sparks.forEach((spark, n) => {
      const t = glide(span(now, 2600 + (n + 1) * 80, 4100 + (n + 1) * 80));
      const [x, y] = arc(from, [530, 400], [598, 556], t);
      spark.setAttribute("cx", x);
      spark.setAttribute("cy", y);
      spark.setAttribute("opacity", t > 0 && t < 1 ? (1 - n / 8) * .9 : 0);
    });
    if (now > 4100) nod.classList.add("happy");
    hearts.forEach((node, n) => {
      const t = span(now, 4100 + n * 230, 5900 + n * 230);
      const x = 600 + [-46, 28, -6, 58, -68][n] + Math.sin(t * Math.PI * 2 + n) * 8;
      const y = 470 - t * (120 + n * 9);
      node.setAttribute("transform", `translate(${x} ${y}) scale(${.6 + Math.min(1, t * 3) * .6})`);
      node.setAttribute("opacity", Math.sin(t * Math.PI));
    });
  }, () => {
    walker.removeAttribute("transform");
    nod.classList.remove("happy");
    done();
  });
}
