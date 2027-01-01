export const gold = "#d4ad5a";

export const white = "#fffdf8";

export const shade = "#e9e4ec";

export const leaf = "#93ab84";

export const deep = "#7d9773";

export const places = {
  cafe: "where it smells like coffee and receipts",
  lobby: "right where every guest says hello",
  study: "between my semesters and notes",
  mixtape: "where the songs keep spinning",
  trophy: "next to the things I'm proud of",
  reading: "inside a glass house full of pages",
  clay: "where my hands get a little messy",
  classroom: "where I love to teach",
  rooftop: "up high, close to the sky",
  yoga: "where you breathe in, and out",
  bites: "somewhere along the snack railway"
};

export const names = {
  cafe: "the Café",
  lobby: "the Lobby",
  study: "The Study",
  mixtape: "the Mixtape room",
  trophy: "the Trophy Room",
  reading: "the Reading Nook",
  clay: "Clay and Beads",
  classroom: "the Little Classroom",
  rooftop: "the Rooftop",
  yoga: "the Yoga Deck",
  bites: "Bites and Miles"
};

export const sample = () => ({
  day: new Date().toDateString(),
  goals: [["Launch Salsof Space", 70], ["Read twelve books", 30], ["Save for a little trip", 45]],
  habits: [["Drink water", 5, false], ["Read ten pages", 2, false], ["Morning stretch", 0, false], ["Write a little", 7, false], ["Sleep on time", 1, false]],
  cake: [["Assignment report", "4 Jan"], ["Slide deck", "7 Jan"], ["Portfolio photos", "12 Jan"], ["Reply emails", "15 Jan"], ["Return a book", "20 Jan"]],
  journal: [["Sat, 26 Dec 2026, 08:05", "Sample page. Slow morning, warm drink, no rush at all."], ["Mon, 28 Dec 2026, 21:10", "Sample page. The garden was quiet today and I liked it."]],
  drafts: [["A cozy café by the corner", "Review", "Half written"], ["A letter to next year", "Writing", "Only the opening"]]
});

export function replay(node, name) {
  if (!node) return;
  node.classList.remove(name);
  node.getBoundingClientRect();
  node.classList.add(name);
}
