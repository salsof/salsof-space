import { Fragment } from "react";

export const shade = (hex, amount) => {
  const target = amount < 0 ? 40 : 255;
  const mix = Math.abs(amount);
  return `#${[1, 3, 5].map((at) => {
    const value = parseInt(hex.slice(at, at + 2), 16);
    return Math.round(value + (target - value) * mix).toString(16).padStart(2, "0");
  }).join("")}`;
};

export const iso = (x, y, z) => [(x - y) * .866, (x + y) * .5 - z];

export const group = (...items) => items.map((item, index) => <Fragment key={index}>{item}</Fragment>);

export const soft = (points, fill) => (
  <polygon points={points.map((point) => iso(...point).join(",")).join(" ")} fill={fill} stroke={fill} strokeWidth="2.4" strokeLinejoin="round" />
);

export const box = (x, y, z, w, d, h, color) => group(
  soft([[x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z]], shade(color, -.08)),
  soft([[x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z]], shade(color, -.18)),
  soft([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], shade(color, .16))
);

export const front = (x, y, z, w, h, color) => soft([[x, y, z + h], [x + w, y, z + h], [x + w, y, z], [x, y, z]], color);

export const side = (x, y, z, d, h, color) => soft([[x, y, z + h], [x, y + d, z + h], [x, y + d, z], [x, y, z]], color);

export const pole = (x, y, z, r, h, color) => {
  const [px, py] = iso(x, y, z);
  const rx = r * 1.22;
  const ry = r * .71;
  return group(
    <path d={`M${px - rx} ${py - h}V${py}A${rx} ${ry} 0 0 0 ${px + rx} ${py}V${py - h}Z`} fill={shade(color, -.14)} />,
    <ellipse cx={px} cy={py - h} rx={rx} ry={ry} fill={shade(color, .12)} />
  );
};

export const ball = (x, y, z, r, color) => {
  const [px, py] = iso(x, y, z);
  return group(
    <circle cx={px} cy={py} r={r} fill={color} />,
    <circle cx={px - r * .3} cy={py - r * .34} r={r * .38} fill={shade(color, .34)} />
  );
};

export const line = (from, to, color, width) => {
  const [a, b] = iso(...from);
  const [c, d] = iso(...to);
  return <path d={`M${a} ${b}L${c} ${d}`} stroke={color} strokeWidth={width} strokeLinecap="round" />;
};

export const pin = (x, y, z, color) => {
  const [px, py] = iso(x, y, z);
  return group(
    <path d={`M${px} ${py + 22}C${px - 3} ${py + 12} ${px - 13} ${py + 9} ${px - 13} ${py - 1}a13 13 0 0 1 26 0c0 10-10 13-13 23z`} fill={color} />,
    <circle cx={px} cy={py - 1} r="5" fill="#fffaf0" />
  );
};

export const drop = (x, y, z, color) => {
  const [px, py] = iso(x, y, z);
  return <path d={`M${px} ${py - 13}C${px + 8} ${py - 2} ${px + 8} ${py + 7} ${px} ${py + 7}S${px - 8} ${py - 2} ${px} ${py - 13}z`} fill={color} />;
};
