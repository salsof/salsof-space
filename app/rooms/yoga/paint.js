function blend(hex, other, share) {
  const full = (value) => (value.length === 4 ? value.replace(/[0-9a-f]/gi, "$&$&") : value);
  const from = full(hex);
  const to = full(other);
  return "#" + [1, 3, 5].map((at) => Math.round(parseInt(from.slice(at, at + 2), 16) * (1 - share) + parseInt(to.slice(at, at + 2), 16) * share).toString(16).padStart(2, "0")).join("");
}

export function paint(root, defs) {
  root.querySelectorAll('[fill^="#"]').forEach((node) => {
    if (node.closest("[data-flat]") || node.closest("defs")) return;
    const hex = node.getAttribute("fill").toLowerCase();
    const id = `yg-fill-${hex.slice(1)}`;
    if (!defs.querySelector(`#${id}`)) defs.insertAdjacentHTML("beforeend", `<linearGradient id="${id}" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="${blend(hex, "#ffffff", .4)}"/><stop offset=".48" stop-color="${hex}"/><stop offset="1" stop-color="${blend(hex, "#4a3324", .24)}"/></linearGradient>`);
    node.setAttribute("fill", `url(#${id})`);
  });
}
