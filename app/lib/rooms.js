export const rooms = {
  rooftop: { name: "Rooftop" },
  memory: { name: "Memory Gallery" },
  bottles: { name: "Message Bottles", thumb: "bottles" },
  renovation: { name: "Renovation Room" },
  trophy: {
    name: "Trophy Room",
    text: "Every trophy has a story, a team, and a lesson behind it.",
    greeting: "Shiny! Ask for the stories."
  },
  about: { name: "About Me" },
  classroom: { name: "Little Classroom" },
  screening: {
    name: "Screening Room",
    text: "Dim the lights, slide the film, and see what I have been watching.",
    greeting: "Did someone say popcorn?"
  },
  reading: { name: "Reading Nook" },
  mixtape: {
    name: "Mixtape Room",
    text: "Pick a tape for your mood, turn it around, and read why it is on my shelf.",
    greeting: "Pick a song with me!"
  },
  treehouse: {
    name: "The Listening Treehouse",
    text: "Fireflies, a warm lamp and someone who listens. Stay as long as you like."
  },
  clay: { name: "Clay and Beads" },
  bites: { name: "Bites and Miles" },
  yoga: {
    name: "Yoga Deck",
    text: "Take a breath with Cora before you keep exploring.",
    greeting: "Breathe in, breathe out."
  },
  trail: { name: "Little Trail" },
  journey: {
    name: "My Way Home",
    text: "A courtyard in Madinah, where I keep the moments that brought me a little closer."
  },
  work: { name: "Work Diary" },
  study: {
    name: "The Study",
    text: "Eight semesters, course by course, with notes I made myself.",
    greeting: "Pull a drawer. I'll supervise."
  },
  workshop: {
    name: "The Workshop",
    text: "Projects I've built: the problem, the solution, and the demo.",
    greeting: "Lift a dome, peek inside!"
  },
  team: {
    name: "Team Room",
    text: "Pick up a lanyard and see the teams I've been part of.",
    greeting: "Meet the teams!"
  },
  cafe: {
    name: "The Café",
    text: "Grab a drink and sit with me at the café to hear fun facts and stories about me.",
    greeting: "What can I get you?"
  },
  lobby: {
    name: "Lobby",
    text: "Welcome to Salsof Space. Ring the bell, grab your room key, and let Cora show you around.",
    greeting: "Welcome, welcome!"
  },
  staff: { name: "Staff Only", thumb: "staff" }
};

export const blurbs = {
  rooftop: "Sit by the fire and look up. Balloons by day, lanterns by night, each one a dream I am reaching for.",
  about: "Come meet me: my personality, my favorites, and the people who inspire me.",
  screening: rooms.screening.text,
  mixtape: rooms.mixtape.text,
  clay: "A warm little studio. Spin the wheel, string some beads and open a box.",
  bites: "Cafés I've hopped to and places I've wandered, one train stop at a time.",
  trail: "Small hikes and the stories from along the way.",
  journey: rooms.journey.text,
  work: "Every job and lab shift, logged like a flight. Pick one and tear your boarding pass.",
  study: rooms.study.text,
  workshop: rooms.workshop.text,
  trophy: rooms.trophy.text,
  cafe: rooms.cafe.text,
  team: rooms.team.text
};

export const roomUrl = (key) => `/rooms/${key}`;

export const thumbnail = (key) => `/demo/img/${rooms[key].thumb || `${key}-peek`}.webp`;

export const hotelUrl = (key) => `/demo/index.html#at=${key}`;
