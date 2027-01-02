export const floors = [
  {
    className: "floor three",
    curtains: { memory: "mustard", bottles: "terracotta", renovation: "blue" }
  },
  {
    className: "floor three middle",
    curtains: { trophy: "sage", about: "blue", classroom: "terracotta" }
  }
];

export const hobbies = {
  screening: "mustard",
  reading: "sage",
  mixtape: "mustard",
  treehouse: "mauve",
  clay: "blue",
  bites: "sage",
  yoga: "terracotta",
  trail: "terracotta",
  journey: "sage",
  work: "blue"
};

export const workFloor = { study: "terracotta", workshop: "mustard", team: "mauve" };

export const clues = {
  rooftop: "Clue: tap what floats to read a dream.",
  memory: "Clue: walk to the far end and step into the booth.",
  bottles: "Clue: you can open a message only if you're one of the people it's meant for.",
  renovation: "Clue: check back, something here is always changing.",
  trophy: "Clue: pick a trophy to hear the story behind it.",
  about: "Clue: look for my MBTI, Hogwarts house, and favorite things.",
  classroom: "Clue: open a locker, or fly a question to me.",
  screening: "Clue: roll the film and read the credits.",
  reading: "Clue: each bookmark in the jar hides a book.",
  mixtape: "Clue: pick a cassette that matches your mood.",
  treehouse: "Clue: the jar on the little table has something for you.",
  clay: "Clue: the stack of boxes hides tiny clay charms.",
  bites: "Clue: wake the sleepy passenger.",
  yoga: "Clue: the sky here follows your own clock.",
  trail: "Clue: every stop on the path has a story.",
  journey: "Clue: every lantern holds one moment.",
  work: "Clue: tear a boarding pass to read a trip.",
  study: "Clue: each semester has its own symbol.",
  workshop: "Clue: every model opens into a real project.",
  team: "Clue: take a lanyard to meet a team.",
  cafe: "Clue: your order decides which story you get.",
  lobby: "Clue: ring the bell, then take a room key.",
  staff: "Clue: a golden key is hiding in another room."
};

const unsigned = ["bottles", "staff"];
const focus = { lobby: "36%" };

export const picture = (name) => `/demo/img/${name}.webp`;

export const front = (key) => picture(unsigned.includes(key) ? key : `${key}-peek`);

export const focusOf = (key) => focus[key] || "50%";
