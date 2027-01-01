export const rooms = {
  rooftop: {
    name: "Rooftop",
    text: "Sit by the fire and look up. Balloons by day, lanterns by night, each one a dream I am reaching for.",
    greeting: "Make a wish up here!"
  },
  memory: {
    name: "Memory Gallery",
    text: "A night gallery of my photos and films, an album to flip through, and a photobooth at the end.",
    greeting: "I am the curator tonight."
  },
  bottles: {
    name: "Message Bottles",
    text: "Some letters are waiting for their person. Answer right and the bottle opens.",
    greeting: "Shh, some are secrets.",
    thumb: "bottles"
  },
  renovation: {
    name: "Renovation Room",
    text: "Under construction, just like me. Here's what I'm still working on.",
    greeting: "Careful, wet paint!"
  },
  trophy: {
    name: "Trophy Room",
    text: "Every trophy has a story, a team, and a lesson behind it.",
    greeting: "Shiny! Ask for the stories."
  },
  about: {
    name: "About Me",
    text: "Come meet me: my personality, my favorites, and the people who inspire me.",
    greeting: "All about my human!"
  },
  classroom: {
    name: "Little Classroom",
    text: "Where I teach and learn with others. Leave me a question.",
    greeting: "Class is in session."
  },
  screening: {
    name: "Screening Room",
    text: "Dim the lights, slide the film, and see what I have been watching.",
    greeting: "Did someone say popcorn?"
  },
  reading: {
    name: "Reading Nook",
    text: "What I've read, what I'm reading now, and what I took from it.",
    greeting: "Quiet zone. I might nap."
  },
  mixtape: {
    name: "Mixtape Room",
    text: "Pick a tape for your mood, turn it around, and read why it is on my shelf.",
    greeting: "Pick a song with me!"
  },
  treehouse: {
    name: "The Listening Treehouse",
    text: "Fireflies, a warm lamp and someone who listens. Stay as long as you like."
  },
  clay: {
    name: "Clay and Beads",
    text: "A warm little studio. Spin the wheel, string some beads and open a box.",
    greeting: "I fit in the box. I am the gift."
  },
  bites: {
    name: "Bites and Miles",
    text: "Cafés I've hopped to and places I've wandered, one train stop at a time.",
    greeting: "All aboard. Wake me for snacks."
  },
  yoga: {
    name: "Yoga Deck",
    text: "Take a breath with Cora before you keep exploring.",
    greeting: "Breathe in, breathe out."
  },
  trail: {
    name: "Little Trail",
    text: "Small hikes and the stories from along the way.",
    greeting: "Walkies!"
  },
  journey: {
    name: "My Way Home",
    text: "A courtyard in Madinah, where I keep the moments that brought me a little closer."
  },
  work: {
    name: "Work Diary",
    text: "Every job and lab shift, logged like a flight. Pick one and tear your boarding pass.",
    greeting: "Passport, please!"
  },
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
  staff: {
    name: "Staff Only",
    text: "Psst. This door isn't for everyone.",
    greeting: "Do you have a key?",
    thumb: "staff"
  }
};

export const blurbs = {
  reading: rooms.reading.text,
  classroom: rooms.classroom.text,
  renovation: rooms.renovation.text,
  bottles: rooms.bottles.text,
  memory: rooms.memory.text,
  rooftop: rooms.rooftop.text,
  about: rooms.about.text,
  screening: rooms.screening.text,
  mixtape: rooms.mixtape.text,
  clay: rooms.clay.text,
  bites: rooms.bites.text,
  trail: rooms.trail.text,
  journey: rooms.journey.text,
  work: rooms.work.text,
  study: rooms.study.text,
  workshop: rooms.workshop.text,
  trophy: rooms.trophy.text,
  cafe: rooms.cafe.text,
  team: rooms.team.text
};

export const roomUrl = (key) => `/rooms/${key}`;

export const thumbnail = (key) => `/demo/img/${rooms[key].thumb || `${key}-peek`}.webp`;

export const hotelUrl = (key) => `/demo/index.html#at=${key}`;
