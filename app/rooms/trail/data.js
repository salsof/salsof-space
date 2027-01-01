export const START = 4200;

export const TOP = 480;

export const LEAD = 200;

export const path = [[500, START], [610, 3550], [390, 2800], [610, 2050], [390, 1300], [500, TOP]];

export const rivers = [3160, 1660];

export const hikes = [
  { y: 3550, board: 385, peak: "Pinewhistle Hill", height: "1,240 m", when: "The very first one", story: "I stopped every ten steps and called each one a photo break.", icon: "pine", tones: ["#dbe8d4", "#7aa183", "#3f7259"] },
  { y: 2800, board: 615, peak: "Mount Mistmoor", height: "1,865 m", when: "A cloudy morning", story: "Fog swallowed the whole view, so we laughed at the trees instead.", icon: "cloud", tones: ["#e8e6dc", "#a9b8b0", "#5f7d71"] },
  { y: 2050, board: 385, peak: "Fernfall Ridge", height: "2,110 m", when: "A night climb", story: "Headlamps, cold hands, and the best instant noodles of my life.", icon: "moon", tones: ["#33465e", "#2c4a4c", "#1d3534"] },
  { y: 1300, board: 615, peak: "Sunlit Saddle", height: "2,480 m", when: "Chasing a sunrise", story: "I almost turned back twice. The sunrise made it worth it.", icon: "sun", tones: ["#fbe3bd", "#d9a06f", "#7d6a5a"] }
];

export const finds = [
  { name: "Red maple leaf", line: "Cora swears it fell just for her.", y: 3880, side: 1, kind: "maple", color: "#c8643f" },
  { name: "River pebble", line: "Smooth, cold and very round.", y: 3000, side: -1, kind: "stone", color: "#8f9aa3" },
  { name: "Golden leaf", line: "Looked like a tiny piece of sunset.", y: 2430, side: -1, kind: "leaf", color: "#d9a441" },
  { name: "Speckled stone", line: "It has seventeen freckles.", y: 1870, side: 1, kind: "speck", color: "#b9a890" },
  { name: "Fern sprig", line: "Soft, green and a little curly.", y: 1470, side: 1, kind: "fern", color: "#3f7a52" },
  { name: "Mossy rock", line: "Wearing a small green hat.", y: 920, side: -1, kind: "moss", color: "#7d8578" }
];

export const peaks = [
  { name: "Mount Larkspur", wish: "For the flower field everyone talks about.", x: 300, top: 120, color: "#7f8fb0" },
  { name: "Hollow Cloud Peak", wish: "I want to stand above a whole sea of clouds.", x: 760, top: 80, color: "#5f7d71" },
  { name: "Sunrise Ridge", wish: "One golden morning with no phone signal.", x: 1220, top: 140, color: "#c98963" },
  { name: "Mount Ember", wish: "The big one. Someday, with good knees.", x: 1680, top: 56, color: "#8d6b7c" }
];

export const zones = [[300, 3660, 3880, 95], [295, 3250, 3345, 60], [735, 3210, 3360, 65], [690, 2300, 2540, 160], [300, 2120, 2340, 95], [295, 1740, 1835, 60], [690, 900, 1010, 60], [690, 3690, 3760, 45], [705, 1880, 1950, 45], [714, 1480, 1660, 110]];

export const hellos = {
  deer: ["The deer looked right at you.", "A spotted friend says hi."],
  rabbit: ["Boing! The rabbit is showing off.", "Twitchy nose, very polite."],
  squirrel: ["That acorn is not for sharing.", "The squirrel is counting snacks."],
  duck: ["Quack. That means welcome.", "The duck wants your crackers."],
  frog: ["Ribbit.", "The frog approves of your hiking boots."]
};

export const salsaLines = ["One step at a time.", "The air smells like pine.", "Water break, then we go."];

export const chatter = ["Sniff sniff...", "Sniff! Something is here!", "My nose says: over there."];
