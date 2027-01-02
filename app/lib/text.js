export const lines = (value) => String(value ?? "").split("\n").map((line) => line.trim()).filter(Boolean);

export const pretty = (date) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || "")) return date || "";
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
};

export const month = (date) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || "")) return date || "";
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
};

export const count = (value) => parseInt(value, 10) || 0;

const swaps = { "<": "‹", ">": "›", '"': "”" };

export const plain = (value) => String(value ?? "").replace(/[<>"]/g, (mark) => swaps[mark]);
