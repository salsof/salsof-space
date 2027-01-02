export const projects = [
  { name: "Salsof Space", shape: "hotel", purpose: "Personal project", sample: false, stack: ["Next.js", "React", "Supabase"], github: "https://github.com/salsof/salsof-space",
    problem: "A portfolio that reads like a CV pasted on a website does not show who I am.",
    solution: "A little hotel where every window opens into one side of me, with Cora the corgi as the guide.",
    role: "Concept, art direction and every decision. Built solo, coding with AI help." },
  { name: "Cafe Finder", shape: "cafes", purpose: "Personal project", sample: true, stack: ["Maps", "Web app"],
    problem: "Picking a place to work or catch up takes longer than the visit itself.",
    solution: "A sample map that suggests a cafe from your mood, budget and distance.",
    role: "Sample role: product and front end, in a team of three." },
  { name: "Insight Board", shape: "board", purpose: "Coursework", sample: true, stack: ["Python", "Dashboard"],
    problem: "Weekly numbers live in many sheets, so nobody sees the trend in time.",
    solution: "A sample dashboard that gathers them and points at what changed.",
    role: "Sample role: data cleaning and charts, in a team of four." },
  { name: "Green Corner", shape: "plant", purpose: "Coursework", sample: true, stack: ["Sensor", "IoT"],
    problem: "Plants on a shared desk get watered twice or not at all.",
    solution: "A sample soil sensor that sends one gentle reminder when the soil is dry.",
    role: "Sample role: system design, in a team of five." },
  { name: "Study Buddy", shape: "buddy", purpose: "Coursework", sample: true, stack: ["Figma", "Mobile"],
    problem: "Long modules are hard to revisit the night before a quiz.",
    solution: "A sample app that turns each chapter into small cards and quick checks.",
    role: "Sample role: user research and interface, in a team of four." },
  { name: "Parcel Puzzle", shape: "parcel", purpose: "Personal project", sample: true, stack: ["Optimization", "Python"],
    problem: "Packing many parcels by hand wastes space and trips.",
    solution: "A sample solver that arranges the load and shows the order to place it.",
    role: "Sample role: algorithm and testing, in a team of three." }
];

export const shapes = [["hotel", "Hotel"], ["cafes", "Cafe"], ["board", "Board"], ["plant", "Plant"], ["buddy", "Study buddy"], ["parcel", "Parcel"]];

export const purposes = ["Personal project", "Coursework", "Competition", "Organization", "Internship"];
