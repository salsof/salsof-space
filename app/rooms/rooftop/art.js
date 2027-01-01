export const dreams = [
  { kind: "Career", title: "Build something people use", tone: "#e8835f", spot: [11, 20, 18, 3], why: "I want to open an app on a stranger's phone and see that it saved them ten minutes." },
  { kind: "Study", title: "A master's degree abroad", tone: "#d9728c", spot: [27, 46, 50, 12], why: "Somewhere with four seasons, a big library, and classmates who see problems differently." },
  { kind: "Travel", title: "A concert night in Seoul", tone: "#e8b64c", spot: [42, 14, 82, 4], why: "To sing along in a crowd that knows every word, then walk home far too happy." },
  { kind: "Skill", title: "Play one whole song", tone: "#9f86c7", spot: [58, 42, 18, 50], why: "Just one, from the first chord to the last, next to a campfire like this one." },
  { kind: "Career", title: "Lead a team that feels safe", tone: "#6fae95", spot: [73, 17, 50, 59], why: "A team where asking a question is normal and nobody has to pretend to understand." },
  { kind: "Travel", title: "See the northern lights", tone: "#6f9fd6", spot: [89, 45, 82, 51], why: "I want to stand somewhere very cold and be completely quiet for a while." }
];

export const layouts = {
  wide: { view: "0 0 900 370", ground: 240, spots: { "trees-l": [-6, 120], "trees-r": [770, 120], gazebo: [396, 288, .95], tent: [108, 332, 1], van: [592, 166, .86], log: [326, 352, .9], guitar: [224, 352, .9], fire: [512, 348, 1], smores: [336, 310, .7], treat: [336, 270, 1] } },
  narrow: { view: "0 0 440 540", ground: 262, spots: { "trees-l": [-34, 170], "trees-r": [318, 162], gazebo: [220, 322, .94], tent: [76, 418, .74], van: [224, 293, .66], log: [166, 510, .85], guitar: [68, 512, .9], fire: [340, 510, 1], smores: [176, 472, .65], treat: [176, 434, 1] } }
};

export const phases = {
  morning: "Morning sky",
  day: "Daytime sky",
  sunset: "Twilight sky",
  night: "Night sky"
};

export const balloon = () => `<svg class="rt-balloon" viewBox="0 0 60 82" aria-hidden="true"><path class="rt-shell" d="M30 2C47 2 58 14 58 30C58 44 47 53 39 63Q36 67 30 67T21 63C13 53 2 44 2 30C2 14 13 2 30 2z"/><path class="rt-shine" d="M30 2C17 8 10 19 11 32C12 46 21 56 25 66L28 66.500C24 54 20 44 20 31C20 17 23 8 30 2zM30 2C43 8 50 19 49 32C48 46 39 56 35 66L32 66.500C36 54 40 44 40 31C40 17 37 8 30 2z"/><ellipse cx="15" cy="21" rx="4.500" ry="10" transform="rotate(28 15 21)" fill="#fff" opacity=".4"/><path fill="#8a5a3c" d="M23 65q0 5 2 8l1.500-.500q-2-4-2-7.500zM37 65q0 5-2 8l-1.500-.500q2-4 2-7.500z"/><rect x="22" y="71" width="16" height="11" rx="4.500" fill="#c4956a"/><rect x="21" y="71" width="18" height="4" rx="2" fill="#a9744f"/></svg>`;

export const lantern = () => `<svg class="rt-box" viewBox="0 0 60 76" aria-hidden="true"><path d="M9 7Q30 0 51 7Q57 9 56 16L49 62Q48 68 42 69H18Q12 68 11 62L4 16Q3 9 9 7z" fill="url(#rt-paperlight)"/><path d="M42 5q6 1 9 2q6 2 5 9l-7 46q-1 6-7 7z" fill="#e2793f" opacity=".35"/><path d="M9 7Q30 0 51 7Q30 15 9 7z" fill="#ffe9b0" opacity=".8"/><rect x="18" y="66" width="24" height="5" rx="2.500" fill="#a9683f"/><ellipse cx="30" cy="57" rx="11" ry="10" fill="#fffbe4" opacity=".7"/><path class="rt-fire-tip" fill="#ff9a4d" d="M30 64c4 4 6 7 4 10q-1.500 2-4 2t-4-2c-2-3 0-6 4-10z"/></svg>`;

export const floating = () => balloon() + lantern();

export const noteShape = "M36 22l46-12v56c0 7-7 12-15 12s-13-4-13-10 7-12 15-12c2 0 3 0 5 1V31l-30 8v39c0 7-7 12-15 12s-13-4-13-10 7-12 15-12c2 0 3 0 5 1z";

export const chords = [[130.81, 164.81, 196, 261.63, 329.63], [98, 123.47, 146.83, 196, 246.94, 392], [110, 164.81, 220, 261.63, 329.63], [87.31, 130.81, 174.61, 220, 261.63, 349.23]];

export const tones = ["#e8835f", "#d9728c", "#e8b64c", "#9f86c7", "#6fae95", "#6f9fd6"];

export const moods = [["💗", "Love this dream"], ["✨", "Rooting for you"], ["👏", "You can do it"], ["🥹", "Me too"]];

export const reacted = dreams.map(() => new Set());

export const drifting = [[5, 74, 22], [51, 80, 18], [95, 68, 20], [22, 84, 14], [35, 9, 14], [66, 8, 15], [67, 78, 14], [82, 85, 18]];

export function phase(hour) {
  if (hour >= 5 && hour < 10) return "morning";
  if (hour >= 10 && hour < 16) return "day";
  if (hour >= 16 && hour < 19) return "sunset";
  return "night";
}
