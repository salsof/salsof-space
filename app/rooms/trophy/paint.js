export const palette = ["#6d1b33", "#7a1f35", "#8e2b45", "#a8324e", "#c4933f", "#d4a853", "#e2b85f", "#e9cf98", "#f0d08a", "#f4dfae", "#fff4d6"];

export const gradientId = (hex) => `tr-fill-${hex.slice(1)}`;

export const tone = (hex) => `url(#${gradientId(hex)})`;

export function blend(hex, other, share) {
  const full = (value) => (value.length === 4 ? value.replace(/[0-9a-f]/gi, "$&$&") : value);
  const from = full(hex);
  const to = full(other);
  return "#" + [1, 3, 5].map((at) => Math.round(parseInt(from.slice(at, at + 2), 16) * (1 - share) + parseInt(to.slice(at, at + 2), 16) * share).toString(16).padStart(2, "0")).join("");
}
