import { field, title, story, photo, day, stars, room } from "./deskArt";

const pick = (name, label, options) => field(name, label, "select", options);
const area = (name, label) => field(name, label, "area");
const line = (name, label) => field(name, label);
const who = (first) => pick("reach", "Who can see it", first === "Private" ? ["Private", "Public"] : ["Public", "Private"]);

export const semesters = ["Semester 1", "Semester 2", "Semester 3", "Semester 4", "Semester 5", "Semester 6", "Semester 7", "Semester 8"];
export const drinkNames = ["Iced Matcha", "Chamomile Tea", "Hot Chocolate"];
export const tapeNames = ["Focus Mode", "Before I Sleep", "Blue Hours", "Hype Me Up", "Concert Era", "Butterflies Era"];
export const cityNames = ["Medan", "Jakarta", "Bandung", "Yogyakarta", "Surabaya", "Bali", "Makassar", "Labuan Bajo"];
export const lockerNames = ["Study Group", "Lab Session", "Tutorial Class", "Next Class"];
export const teamMarks = [["globe", "Globe"], ["code", "Code"], ["rocket", "Rocket"], ["chip", "Chip"], ["screen", "Screen"], ["sprout", "Sprout"], ["case", "Briefcase"], ["horn", "Megaphone"], ["flag", "Flag"], ["bolt", "Bolt"], ["cup", "Cup"]];
const score = (name, label) => pick(name, label, ["5", "4", "3", "2", "1"]);

export const schema = (shapes, purposes) => ({
  cafe: room("story", [title("Story title"), pick("drink", "Which drink unlocks it", drinkNames), area("story", "The story, one line per beat")], [["The matcha order", { drink: "Iced Matcha", story: "Sample story about a slow afternoon." }]]),
  lobby: room("notice", [title("Headline"), story("Message"), photo()], [["Welcome to Salsof Space", { story: "Sample notice on the front desk." }]]),
  study: room("course", [title("Course or school name"), pick("kind", "Where it goes", [...semesters, "School page"]), area("story", "Course review, or the school memory"), area("modules", "Modules, one per line (course only)"), line("years", "Years (school page only)"), photo("Photo (school page only)"), field("pdf", "Notes in PDF, visitors can open it (course only)", "pdf")], [["Sample course", { kind: "Semester 5", story: "Sample notes from class." }]]),
  workshop: room("project", [
    { ...title("Project name"), max: 40 },
    pick("shape", "Model on the shelf", shapes),
    pick("purpose", "Kind", purposes),
    { ...line("stack", "Tools used, separated by commas"), max: 80 },
    { ...area("problem", "The problem"), max: 600 },
    { ...area("solution", "What I built"), max: 600 },
    { ...area("role", "My role and team"), max: 600 },
    { ...field("demo", "Demo link", "url"), max: 300 },
    { ...field("github", "GitHub link", "url"), max: 300 }
  ], [["Sample project one", { problem: "Sample problem.", solution: "Sample solution." }], ["Sample project two", { problem: "Sample problem.", solution: "Sample solution." }]]),
  team: room("lanyard", [title("Organisation"), area("roles", "Roles, one per line as Role | Period"), pick("mark", "Icon on the lanyard", teamMarks), area("did", "What I did, one per line"), story("A story I keep"), photo("Photo with the team")], [["Sample organisation", { roles: "Staff | 2026", story: "Sample story about the team." }]]),
  screening: room("title", [title("Title"), pick("kind", "Reel", ["Films", "Series", "Shows", "Watchlist"]), stars, story("My short review, or why it is on my list")], [["Sample film", { kind: "Films", rating: "4 stars", story: "Sample thought after the credits." }]]),
  reading: room("book or writing", [title("Title"), pick("kind", "Shelf", ["Reading now", "Finished", "Wishlist", "My writing", "Still on my desk"]), line("author", "Author"), field("story", "What I took from it, or the writing itself", "long"), stars, line("tea", "Tea that goes with it (finished books)"), line("page", "Page I am on (reading now)"), line("pages", "Total pages (reading now)"), day], [["Sample book", { author: "Sample author", kind: "Reading now", story: "Sample takeaway." }]]),
  mixtape: room("song or concert", [title("Song, or artist for a concert"), pick("kind", "Tape", [...tapeNames, "Concert I went to"]), line("artist", "Artist, or tour name for a concert"), story("Why this tape, or the concert memory"), line("venue", "Venue (concert only)"), day, line("moment", "Best moment (concert only)")], [["Sample song", { artist: "Sample artist", kind: "Focus Mode", story: "Sample reason." }]]),
  treehouse: room("slot or note", [title("Title"), pick("kind", "Kind", ["Jar note", "Open slot"]), day, line("time", "Time in WIB (open slot)"), story("The note visitors pull from the jar")], [["Sample jar note", { kind: "Jar note", story: "Small steps still count." }]]),
  clay: room("creation", [title("What I made"), pick("kind", "Kind", ["Clay creation", "Journal page"]), line("line", "One short line"), story("The story"), pick("book", "Journal (journal page only)", ["Handmade", "Daily pages", "Tickets and trips"]), photo()], [["Sample clay cup", { kind: "Clay creation", story: "Sample note, a little wobbly." }]]),
  bites: room("place", [title("Café or place"), pick("city", "City on the map", cityNames), line("dish", "What I had"), story("Note"), score("taste", "Taste, out of 5"), score("vibes", "Vibes, out of 5"), score("photos", "Photos, out of 5")], [["Sample café", { city: "Bandung", story: "Sample note about the corner seat." }]]),
  yoga: room("journal entry", [title("Title"), day, story("How it felt"), who("Private")], [["Sample practice", { story: "Sample entry after a short stretch.", reach: "Private" }]]),
  trail: room("hike", [title("Trail or peak"), pick("kind", "Kind", ["Hike", "Wishlist peak"]), line("height", "Height"), line("when", "When (hike)"), story("The story, or why I wish to climb it")], [["Sample hill", { kind: "Hike", story: "Sample walk with a nice view." }]]),
  journey: room("lantern", [title("Title"), pick("kind", "Kind", ["Umrah", "Miracle story", "Private reflection", "Private goal"]), day, field("story", "Story", "long")], [["Sample umrah moment", { kind: "Umrah", story: "Sample moment from the courtyard." }], ["Sample quiet goal", { kind: "Private goal", story: "Sample goal that only shows here." }]]),
  trophy: room("trophy or certificate", [title("Award, competition or event"), pick("kind", "Kind", ["Trophy", "Certificate"]), pick("group", "Shelf (trophy)", ["Business Case", "Academic", "Organization"]), line("result", "Result, or what the certificate is for"), day, story("The competition (trophy)"), area("team", "My team (trophy)"), area("learned", "What I took home (trophy)"), pick("shape", "Trophy shape", [["cup", "Cup"], ["star", "Star"], ["medal", "Medal"], ["crystal", "Crystal"]]), pick("paper", "Certificate type", ["Achievement", "Participation", "Appreciation"]), photo("Photo, or certificate scan")], [["Sample competition", { result: "Finalist", story: "Sample lesson from the team." }]]),
  about: room("favorite", [title("The answer, like INFJ or Croissant"), pick("kind", "Display case", ["Personality", "Favorites", "I adore", "Role model"]), line("label", "What it is, like MBTI or Food")], [["Iced matcha", { kind: "Favorites", label: "Drink" }]]),
  classroom: room("locker item", [title("Title"), pick("kind", "Locker", lockerNames), story("Description"), pick("mark", "Looks like", [["notes", "Notes"], ["jar", "Jar"], ["photo", "Photo"], ["checklist", "Checklist"], ["mug", "Mug"], ["pen", "Pen"], ["slides", "Slides"], ["marker", "Marker"], ["letter", "Letter"]]), photo()], [["Sample lesson", { kind: "Study Group", story: "Sample description." }]]),
  memory: room("memory", [title("Caption"), pick("kind", "Where it goes", ["Campus days", "Organization life", "Competitions", "Little trips", "Gallery wall"]), day, story("Longer line, for the gallery wall"), photo()], [["Sample campus day", { kind: "Campus days", story: "Sample caption." }]]),
  bottles: room("letter", [title("For who"), pick("group", "Bottle group", ["Friends", "Family", "Someone special"]), line("question", "Secret question"), { ...line("answer", "Secret answer"), max: 80 }, field("story", "Letter", "long"), line("song", "A song for them, a title or a Spotify track link")], [["For a sample friend", { question: "Sample question?", story: "Sample letter." }]]),
  renovation: room("work in progress", [{ ...title("What I'm working on"), max: 28 }, pick("share", "How far along", ["10%", "25%", "50%", "75%", "90%", "100%"]), story("Details")], [["Sample renovation", { share: "50%", story: "Sample detail." }]]),
  rooftop: room("dream", [title("Dream"), pick("kind", "Type", ["Career", "Study", "Travel", "Skill", "Bucket list"]), who("Public"), story("Why it matters")], [["Sample bucket list wish", { kind: "Bucket list", reach: "Public", story: "Sample reason." }], ["Sample quiet dream", { kind: "Skill", reach: "Private", story: "Sample reason." }]])
});
