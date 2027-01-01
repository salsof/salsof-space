import { path, START, TOP } from "./data";

export const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

export const mix = (a, b, share) => a + (b - a) * share;

export const smooth = (share) => share * share * (3 - 2 * share);

export const progress = (y) => (START - y) / (START - TOP);

export const repeat = (count, make) => Array.from({ length: count }, (_, index) => make(index)).join("");

export function seed(start) {
  let value = start;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

export function xAt(y) {
  if (y >= START) return path[0][0];
  if (y <= TOP) return path[path.length - 1][0];
  const next = path.findIndex((point) => point[1] <= y);
  const [x0, y0] = path[next - 1];
  const [x1, y1] = path[next];
  return mix(x0, x1, smooth((y0 - y) / (y0 - y1)));
}

export function ribbon(extra, from = 5376, to = TOP) {
  const left = [];
  const right = [];
  for (let y = from; y >= to; y -= 24) {
    const slope = (xAt(y - 12) - xAt(y + 12)) / 24;
    const half = (31 + extra) * Math.sqrt(1 + slope * slope);
    left.push(`${(xAt(y) - half).toFixed(1)},${y}`);
    right.push(`${(xAt(y) + half).toFixed(1)},${y}`);
  }
  return `M${left.join("L")}L${right.reverse().join("L")}Z`;
}
