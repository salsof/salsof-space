const done = new WeakSet();
const cache = new Map();
let probe = null;

function rgba(value) {
  probe ||= document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = value;
  probe.fillRect(0, 0, 1, 1);
  return probe.getImageData(0, 0, 1, 1).data;
}

const woody = ([r, g, b]) => r > g && g > b && r - b > 40 && r < 235 && g < 185 && b < 140;

const layers = (value) => value.match(/(?:[^,(]|\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\))+/g)?.map((part) => part.trim()) || [];

function light(width, height, radius, bevel, wood) {
  const key = [width, height, radius, bevel, wood].join(" ");
  if (cache.has(key)) return cache.get(key);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  const data = context.createImageData(width, height);
  let seed = width * 31 + height;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const streaks = Array.from({ length: height }, () => random() - .5);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const px = x + .5 - width / 2;
      const py = y + .5 - height / 2;
      const qx = Math.abs(px) - width / 2 + radius;
      const qy = Math.abs(py) - height / 2 + radius;
      const out = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
      const depth = radius - out - Math.min(Math.max(qx, qy), 0);
      let value = 128 + (random() - .5) * (wood ? 10 : 9);
      if (wood) value += (streaks[y] + streaks[(y + 2) % height]) * 16;
      if (depth < bevel) {
        let nx = 0;
        let ny = 0;
        if (qx > 0 && qy > 0) {
          nx = Math.sign(px) * qx / (out || 1);
          ny = Math.sign(py) * qy / (out || 1);
        } else if (qx > qy) nx = Math.sign(px);
        else ny = Math.sign(py);
        const edge = (1 - Math.max(0, depth) / bevel) ** 1.6;
        const facing = -(nx * .6 + ny * .8);
        value += edge * (facing > 0 ? facing * 92 : facing * 66);
      }
      value += ((height / 2 - py) / height - .5) * 9;
      const at = (y * width + x) * 4;
      data.data[at] = data.data[at + 1] = data.data[at + 2] = 128 + (value - 128) * .35;
      data.data[at + 3] = 255;
    }
  }
  context.putImageData(data, 0, 0);
  const url = canvas.toDataURL("image/png");
  cache.set(key, url);
  return url;
}

function softenElement(element, limit) {
  if (done.has(element) || element instanceof SVGElement || element.matches("img, video, canvas, input, textarea, select, option, .c3-skip")) return;
  const width = element.offsetWidth;
  const height = element.offsetHeight;
  if (width < 16 || height < 10) return;
  const style = getComputedStyle(element);
  const picture = style.backgroundImage;
  const color = rgba(style.backgroundColor);
  const painted = color[3] > 150;
  const solid = !/transparent|rgba\([^)]*,\s*0?\.\d+\)|rgba\([^)]*,\s*0\)|\/\s*0?\.?\d*\)/.test(picture);
  const graded = solid && (picture.startsWith("linear-gradient") || picture.startsWith("radial-gradient"));
  if (style.clipPath !== "none" || style.maskImage !== "none" || style.mixBlendMode !== "normal" || Number(style.opacity) < .9) return;
  if (!painted && !graded) return;
  if (picture.includes("url(") || picture.includes("repeating-")) return;
  done.add(element);
  const wall = width > limit * .86 && height > 180;
  const round = style.borderTopLeftRadius;
  let radius = round.endsWith("%") ? parseFloat(round) / 100 * Math.min(width, height) : parseFloat(round) || 0;
  const shrink = Math.min(1, 420 / Math.max(width, height));
  const w = Math.max(4, Math.round(width * shrink));
  const h = Math.max(4, Math.round(height * shrink));
  radius = Math.round(Math.min(radius * shrink, w / 2, h / 2));
  const bevel = wall ? 0 : Math.round(Math.max(2, Math.min(16, Math.min(width, height) * .2)) * shrink);
  const base = painted ? color : [0, 0, 0, 0];
  const url = `url(${light(w, h, radius, bevel, woody(base))})`;
  const gradients = picture === "none" ? [] : layers(picture);
  const pad = (value, first, fill) => [first, ...(gradients.length ? gradients.map((_, n) => layers(value)[n % layers(value).length]) : [fill])].join(", ");
  const sizes = pad(style.backgroundSize, "100% 100%", "auto");
  const spots = pad(style.backgroundPosition, "0px 0px", "0% 0%");
  const tiles = pad(style.backgroundRepeat, "no-repeat", "repeat");
  element.style.backgroundImage = [url, ...gradients].join(", ");
  element.style.backgroundSize = sizes;
  element.style.backgroundPosition = spots;
  element.style.backgroundRepeat = tiles;
  element.style.backgroundBlendMode = ["hard-light", ...gradients.map(() => "normal")].join(", ");
  if (!wall && style.boxShadow === "none" && width < limit * .7) element.style.boxShadow = `0 ${Math.max(2, Math.round(bevel / 3))}px ${Math.max(4, bevel)}px rgb(50 25 35 / .12)`;
}

export function soften(section) {
  const limit = section.offsetWidth;
  section.querySelectorAll("*").forEach((element) => {
    if (!element.closest("svg, dialog, .c3-skip")) softenElement(element, limit);
  });
}

export function watchSoft(section) {
  let timer = 0;
  const frame = requestAnimationFrame(() => soften(section));
  const watcher = new MutationObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(() => soften(section), 120);
  });
  watcher.observe(section, { childList: true, characterData: true, subtree: true });
  return () => {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    watcher.disconnect();
  };
}
