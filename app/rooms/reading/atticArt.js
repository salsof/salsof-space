const art = {
  cloud: "M30 70a18 18 0 0 1-2-36 24 24 0 0 1 45-6 21 21 0 0 1 1 42z",
  drop: "M50 8C68 34 80 49 80 64a30 30 0 0 1-60 0C20 49 32 34 50 8z",
  moon: "M60 8a42 42 0 1 0 32 62C62 76 40 46 60 8z",
  cup: "M20 30h52v10h6a15 15 0 0 1 0 30h-9c-5 11-14 18-23 18-15 0-26-18-26-58zM72 50v10h6a5 5 0 0 0 0-10z",
  leaf: "M86 14C40 12 14 38 16 68l-6 18 8 3 6-16c34 8 62-18 62-59z",
  star: "M50 8l12.5 26.5L91 38 70 58l5.5 29L50 73 24.5 87 30 58 9 38l28.500-3.500z",
  heart: "M50 86C18 66 8 48 10 33c3-19 29-26 40-7 11-19 37-12 40 7 2 15-8 33-40 53z"
};

export const books = [
  { title: "Learning to lead softly", date: "March 2026", tall: 214, thick: 42, cover: "#5f85b4", ink: "#fdf6e6", mark: "leaf", text: "I used to think leading meant having the answer first. Now I try to leave a little room, ask who is stuck, and let the quiet person finish the sentence." },
  { title: "Dear first-year me", date: "August 2025", tall: 196, thick: 34, cover: "#b9d3ea", ink: "#2f4a6b", mark: "heart", text: "You do not have to join everything in one week. Pick the rooms where you want to stay late, and be kind to yourself when you leave early." },
  { title: "The art of small questions", date: "May 2026", tall: 228, thick: 30, cover: "#fdf6e6", ink: "#5f85b4", mark: "drop", text: "A small question costs a few seconds of feeling silly. Skipping it can cost a whole evening. I am still learning to pay the small price early." },
  { title: "On being a beginner again", date: "June 2026", tall: 206, thick: 46, cover: "#cde0f2", ink: "#2f4a6b", mark: "star", text: "The first draft of anything new looks clumsy. I keep it anyway, because it is the only proof that the second one had somewhere to start." },
  { title: "What competitions teach me", date: "October 2026", tall: 220, thick: 36, cover: "#41628f", ink: "#fdf6e6", mark: "cup", text: "The slides fade from memory quickly. What stays is the night we disagreed, drew the problem again, and finally understood each other." },
  { title: "Messy desk, clear head", date: "January 2026", tall: 188, thick: 40, cover: "#e3bd6a", ink: "#2f4a6b", mark: "cloud", text: "My desk tells the truth about my week. I clear one corner first, then one task, and the rest of the noise usually gets quieter." },
  { title: "Rest is part of the plan", date: "November 2026", tall: 210, thick: 32, cover: "#f6e3b4", ink: "#5f85b4", mark: "moon", text: "I write rest into the calendar now, in the same colour as the deadlines. It feels strange, and it works better than hoping for a free evening." }
];

export const desk = [
  ["Notes on rain", "Only the first page is done. It is waiting for another rainy week."],
  ["Asking for help", "The middle part still sounds too polite. Rewriting it."],
  ["Small towns, long walks", "Collecting photos and lines before I start."]
];

export const gap = 5;

export const air = 34;

export const motif = (name) => `<svg viewBox="0 0 100 100" aria-hidden="true"><path fill-rule="evenodd" d="${art[name]}"/></svg>`;
