export function blend(hex, other, share) {
  const full = (value) => (value.length === 4 ? value.replace(/[0-9a-f]/gi, "$&$&") : value);
  const from = full(hex);
  const to = full(other);
  return "#" + [1, 3, 5].map((at) => Math.round(parseInt(from.slice(at, at + 2), 16) * (1 - share) + parseInt(to.slice(at, at + 2), 16) * share).toString(16).padStart(2, "0")).join("");
}

export const icons = {
  notes: `<rect x="16" y="10" width="50" height="62" rx="7" fill="#8a5d45"/><rect x="20" y="12" width="44" height="56" rx="5" fill="#fff8e7"/><g fill="#9db393"><rect x="30" y="24" width="28" height="4" rx="2"/><rect x="30" y="34" width="26" height="4" rx="2"/><rect x="30" y="44" width="28" height="4" rx="2"/><rect x="30" y="54" width="18" height="4" rx="2"/></g><rect x="29" y="32" width="24" height="8" rx="3" fill="#f6d97a" opacity=".6"/><g fill="#8a5d45"><circle cx="18" cy="20" r="4"/><circle cx="18" cy="32" r="4"/><circle cx="18" cy="44" r="4"/><circle cx="18" cy="56" r="4"/></g><path d="M50 8h10v22l-5-6-5 6z" fill="#ee9f8a"/>`,
  jar: `<rect x="17" y="22" width="46" height="52" rx="15" fill="#cfe3e0"/><rect x="23" y="12" width="34" height="14" rx="5" fill="#8a5d45"/><rect x="21" y="22" width="38" height="6" rx="3" fill="#b8d3cf"/><rect x="24" y="52" width="17" height="15" rx="3" fill="#f6d97a" transform="rotate(-12 32 60)"/><rect x="40" y="54" width="16" height="14" rx="3" fill="#ee9f8a" transform="rotate(10 48 61)"/><rect x="32" y="45" width="15" height="13" rx="3" fill="#fff8e7" transform="rotate(5 40 51)"/><rect x="27" y="32" width="26" height="12" rx="4" fill="#fff8e7"/><g fill="#dc7c68"><circle cx="34" cy="38" r="2.500"/><circle cx="40" cy="38" r="2.500"/><circle cx="46" cy="38" r="2.500"/></g><rect x="22" y="30" width="4" height="30" rx="2" fill="#fff" opacity=".7"/>`,
  photo: `<rect x="12" y="14" width="56" height="60" rx="4" fill="#fff"/><rect x="17" y="19" width="46" height="40" fill="#bcd8ee"/><circle cx="52" cy="29" r="6" fill="#f6d97a"/><path d="M17 59V48q14-12 26-2 10-8 20-1v14z" fill="#9db393"/><g fill="#4a352c"><circle cx="29" cy="42" r="6"/><circle cx="43" cy="40" r="6"/></g><g fill="#f2cda0"><circle cx="29" cy="43" r="3.500"/><circle cx="43" cy="41" r="3.500"/></g><path d="M22 59q0-12 7-12t7 12z" fill="#ee9f8a"/><path d="M36 59q0-14 7-14t7 14z" fill="#dc7c68"/><rect x="27" y="65" width="26" height="4" rx="2" fill="#cbb89e"/><circle cx="40" cy="14" r="6" fill="#718b6d"/>`,
  mug: `<ellipse cx="38" cy="71" rx="30" ry="6" fill="#8a5d45"/><path d="M16 32h40v26q0 12-12 12H28q-12 0-12-12z" fill="#ee9f8a"/><path d="M54 38h5q12 0 12 11t-16 13v-8q9-1 9-6t-5-4h-5z" fill="#ee9f8a"/><ellipse cx="36" cy="32" rx="20" ry="5" fill="#fff8e7"/><ellipse cx="36" cy="33" rx="16" ry="3" fill="#8a5d45"/><path d="M29 44l-9 8 9 8v-5l-4-3 4-3zM43 44l9 8-9 8v-5l4-3-4-3zM37 43h4l-5 19h-4z" fill="#fff8e7"/><path d="M27 8q7 8 0 17h5q8-9 0-17zM41 6q7 9 0 19h5q8-10 0-19z" fill="#fff8e7"/>`,
  checklist: `<rect x="15" y="12" width="50" height="62" rx="7" fill="#8a5d45"/><rect x="20" y="18" width="40" height="51" rx="3" fill="#fff8e7"/><rect x="29" y="7" width="22" height="14" rx="5" fill="#e2b36a"/><circle cx="40" cy="12" r="3" fill="#8a5d45"/>${[28, 41, 54].map((y) => `<rect x="25" y="${y}" width="10" height="10" rx="3" fill="#718b6d"/><path d="M27 ${y + 5}l2-2 1.500 1.500 3.500-4 2 2-5.500 6z" fill="#fff"/><rect x="39" y="${y + 1}" width="17" height="3.500" rx="1.700" fill="#8a5d45"/><rect x="39" y="${y + 6.500}" width="11" height="3" rx="1.500" fill="#e0ccb0"/>`).join("")}`,
  pen: `<rect x="12" y="14" width="42" height="56" rx="4" fill="#fff8e7" transform="rotate(-8 33 42)"/><g fill="#cbb89e" transform="rotate(-8 33 42)"><rect x="19" y="26" width="28" height="3.500" rx="1.700"/><rect x="19" y="35" width="24" height="3.500" rx="1.700"/><rect x="19" y="44" width="28" height="3.500" rx="1.700"/></g><path d="M31 50l5 11 12 1-9 8 3 12-11-7-11 7 3-12-9-8 12-1z" fill="#f6d97a" transform="translate(-2 -6) scale(.9)"/><g transform="rotate(38 56 42)"><rect x="49" y="8" width="14" height="50" rx="5" fill="#dc7c68"/><rect x="49" y="17" width="14" height="6" fill="#fff8e7"/><rect x="60" y="11" width="5" height="22" rx="2.500" fill="#e2b36a"/><path d="M49 58h14l-7 15z" fill="#f2cda0"/><path d="M53.500 68h5L56 74z" fill="#4a352c"/></g>`,
  slides: `<rect x="10" y="14" width="60" height="42" rx="6" fill="#8a5d45"/><rect x="14" y="18" width="52" height="34" rx="3" fill="#fff8e7"/><rect x="19" y="23" width="20" height="4" rx="2" fill="#8a5d45"/><rect x="20" y="38" width="7" height="10" rx="1.500" fill="#9db393"/><rect x="30" y="33" width="7" height="15" rx="1.500" fill="#e2b36a"/><rect x="40" y="29" width="7" height="19" rx="1.500" fill="#ee9f8a"/><circle cx="56" cy="34" r="8" fill="#bcd8ee"/><path d="M56 34v-8q8 0 8 8z" fill="#dc7c68"/><path d="M4 58h72q-1 9-9 9H13q-8 0-9-9z" fill="#8a5d45"/><rect x="32" y="58" width="16" height="3" rx="1.500" fill="#8a5d45"/>`,
  marker: `<rect x="8" y="50" width="64" height="24" rx="7" fill="#fff8e7"/><path d="M16 66q6-12 12-4t12-2q6-8 12 0t12-4v5q-6 12-12 4t-12 2q-6 8-12 0t-12 4z" fill="#718b6d"/><g transform="rotate(-30 36 26)"><rect x="8" y="18" width="40" height="15" rx="5" fill="#718b6d"/><rect x="48" y="18" width="16" height="15" rx="5" fill="#5d755a"/><rect x="15" y="18" width="8" height="15" fill="#fff8e7"/></g><g transform="rotate(20 52 34)"><rect x="34" y="34" width="32" height="12" rx="4" fill="#ee9f8a"/><rect x="66" y="34" width="11" height="12" rx="4" fill="#dc7c68"/></g>`,
  letter: `<rect x="10" y="32" width="60" height="42" rx="7" fill="#f2dfc0"/><rect x="18" y="10" width="44" height="46" rx="4" fill="#fff" transform="rotate(-5 40 33)"/><g fill="#cbb89e" transform="rotate(-5 40 33)"><rect x="25" y="20" width="30" height="3.500" rx="1.700"/><rect x="25" y="28" width="26" height="3.500" rx="1.700"/><rect x="25" y="36" width="30" height="3.500" rx="1.700"/></g><path d="M10 40l30 20 30-20v27q0 7-7 7H17q-7 0-7-7z" fill="#fff8e7"/><path d="M40 71c-15-9-10-22 0-13 10-9 15 4 0 13z" fill="#dc7c68"/>`
};

export const stickers = {
  star: `<path d="M20 2l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1z" fill="#f6d97a"/>`,
  heart: `<path d="M20 36C-8 18 6-4 20 11 34-4 48 18 20 36z" fill="#dc7c68"/>`,
  flower: `<g fill="#fff8e7"><circle cx="20" cy="9" r="8"/><circle cx="31" cy="17" r="8"/><circle cx="27" cy="30" r="8"/><circle cx="13" cy="30" r="8"/><circle cx="9" cy="17" r="8"/></g><circle cx="20" cy="21" r="7" fill="#e2b36a"/>`,
  smile: `<circle cx="20" cy="20" r="18" fill="#f6d97a"/><circle cx="14" cy="16" r="2.500" fill="#4a352c"/><circle cx="26" cy="16" r="2.500" fill="#4a352c"/><path d="M11 23q9 14 18 0z" fill="#4a352c"/>`,
  rainbow: `<path d="M2 32a18 18 0 0 1 36 0h-6a12 12 0 0 0-24 0z" fill="#ee9f8a"/><path d="M8 32a12 12 0 0 1 24 0h-6a6 6 0 0 0-12 0z" fill="#f6d97a"/><path d="M14 32a6 6 0 0 1 12 0z" fill="#bcd8ee"/>`,
  snap: `<rect x="3" y="4" width="34" height="36" rx="3" fill="#fff"/><rect x="6" y="7" width="28" height="24" fill="#bcd8ee"/><path d="M6 31v-7q9-8 16-1 6-5 12 0v8z" fill="#718b6d"/><circle cx="26" cy="14" r="4" fill="#f6d97a"/><circle cx="20" cy="4" r="4" fill="#dc7c68"/>`,
  pals: `<rect x="3" y="4" width="34" height="36" rx="3" fill="#fff"/><rect x="6" y="7" width="28" height="24" fill="#f7d9c4"/><circle cx="15" cy="17" r="6" fill="#4a352c"/><circle cx="26" cy="19" r="5" fill="#8a5d45"/><path d="M7 31q0-11 8-11t8 11z" fill="#718b6d"/><path d="M20 31q0-9 6-9t7 9z" fill="#ee9f8a"/><circle cx="20" cy="4" r="4" fill="#718b6d"/>`
};

export const lessons = [
  ["Today's lesson", "Nobody asks a silly question."],
  ["Reminder", "Try first, then ask. Both count."],
  ["Note to self", "If I can explain it simply, I got it."],
  ["Homework", "Teach one thing to one friend."]
];

export function swing(locker, open) {
  locker.classList.toggle("open", open);
  locker.querySelector(".cl-door").setAttribute("aria-expanded", String(open));
  locker.querySelector(".cl-inside").inert = !open;
}
