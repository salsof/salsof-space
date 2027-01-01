export const icons = {
  seed: "M11 12h2v9h-2z|M12 12C7 12 4 10 4 5c5 0 8 2 8 7z|M12 11c0-5 3-7 8-7 0 5-3 7-8 7z",
  compass: "M12 2a10 10 0 100 20a10 10 0 100-20zM16.500 7.500l-2.500 6.500-6.500 2.500 2.500-6.500z",
  gear: "M12 7.500a4.500 4.500 0 100 9a4.500 4.500 0 100-9z|M11 2h2v3.500h-2z|M11 18.500h2V22h-2z|M2 11h3.500v2H2z|M18.500 11H22v2h-3.500z|M4.200 5.600l1.400-1.400 2.500 2.500-1.400 1.400z|M15.900 17.300l1.400-1.400 2.500 2.500-1.400 1.400z|M18.400 4.200l1.400 1.400-2.500 2.500-1.400-1.400z|M6.700 15.900l1.400 1.400-2.500 2.500-1.400-1.400z",
  bulb: "M12 2a7 7 0 00-4 12.700c.800.600 1 1.300 1 2.300h6c0-1 .200-1.700 1-2.300A7 7 0 0012 2z|M9 18.200h6V20H9z|M10 20.800h4V22h-4z",
  rocket: "M12 2c4 3.500 5.500 9 3.500 15h-7C6.500 11 8 5.500 12 2zM12 7a2.200 2.200 0 100 4.400a2.200 2.200 0 100-4.400z|M7.600 12.500L4 16.500V21l4.500-3z|M16.400 12.500L20 16.500V21l-4.500-3z|M10 18.500h4L12 23z",
  puzzle: "M4 8h4a2.500 2.500 0 115 0h5v5a2.500 2.500 0 100 5v3H4z",
  star: "M12 3l2.700 5.600 6.100.900-4.400 4.300 1 6.100-5.400-2.900-5.400 2.900 1-6.100-4.400-4.300 6.100-.900z",
  cap: "M2 9l10-5 10 5-10 5z|M6 12.500l6 3 6-3V17c-3 2.700-9 2.700-12 0z|M20.300 10h1.700v6.500h-1.700z",
  math: "M7 2.500h2V10H7z|M4.200 5.200h7.600v2H4.200z|M13.500 5.200h7v2h-7z|M5 14.200l3 3 3-3 1.400 1.400-3 3 3 3L11 23l-3-3-3 3-1.400-1.400 3-3-3-3z|M13.500 15.500h7v2h-7z|M13.500 19.500h7v2h-7z",
  atom: "M9 2h6v2h-1v5l6 10a2 2 0 01-1.700 3H5.700A2 2 0 014 19l6-10V4H9zM10 15.500a1.500 1.500 0 100 3a1.500 1.500 0 100-3zM14 17.500a1 1 0 100 2a1 1 0 100-2z",
  code: "M8.500 5.500l2.100 2.100L6.200 12l4.400 4.400-2.100 2.100L2 12z|M15.500 5.500L22 12l-6.500 6.500-2.100-2.100 4.400-4.400-4.400-4.400z|M13.300 4l2 .500L10.700 20l-2-.500z",
  chart: "M3 3h2v16h16v2H3z|M7 12h3v5H7z|M11.500 7h3v10h-3z|M16 10h3v7h-3z",
  people: "M9 3a4 4 0 100 8a4 4 0 100-8z|M2 21c0-9 14-9 14 0z|M16.500 4a3.500 3.500 0 010 7c1.500-2 1.500-5 0-7z|M17 13.500c3 .500 5 3 5 7.500h-4c0-3-.500-5.500-1-7.500z",
  data: "M4 6c0-4 16-4 16 0s-16 4-16 0z|M4 9c3 2.500 13 2.500 16 0v3.500c-1 3.500-15 3.500-16 0z|M4 15.500c3 2.500 13 2.500 16 0V18c0 5-16 5-16 0z",
  pen: "M4 20l1-5 8-8 4 4-8 8z|M14.200 5.800L16 4l4 4-1.800 1.800z",
  chat: "M4 4h16v12h-9l-5 4v-4H4zM8 8.800a1.200 1.200 0 100 2.400a1.200 1.200 0 100-2.400zM12 8.800a1.200 1.200 0 100 2.400a1.200 1.200 0 100-2.400zM16 8.800a1.200 1.200 0 100 2.400a1.200 1.200 0 100-2.400z"
};

const semester = (mark, courses) => ({ mark, courses });
export const terms = [
  semester("seed", [["Calculus Basics", "math"], ["Physics Basics", "atom"], ["Writing in English", "pen"], ["Intro to Computing", "code"]]),
  semester("compass", [["Calculus Next", "math"], ["Physics Lab", "atom"], ["Intro to Engineering", "gear"], ["Sport and Health", "people"]]),
  semester("gear", [["Data Structures", "data"], ["Probability", "chart"], ["Logic", "puzzle"], ["Digital Systems", "code"]]),
  semester("bulb", [["Databases", "data"], ["Algorithms", "code"], ["Statistics", "chart"], ["Organisation", "people"]]),
  semester("rocket", [["Web Development", "code"], ["Systems Analysis", "puzzle"], ["Interaction Design", "pen"], ["Networks", "chat"]]),
  semester("puzzle", [["System Integration", "gear"], ["Enterprise Systems", "chart"], ["Law and Ethics", "chat"], ["Team Project", "people"]]),
  semester("star", [["Research Methods", "pen"], ["Decision Support", "chart"], ["Elective A", "bulb"], ["Internship", "people"]]),
  semester("cap", [["Final Project", "cap"], ["Elective B", "bulb"], ["Elective C", "star"]])
];
export const stages = [
  ["Elementary school", "Sample years", "Where I learned to love a full pencil case.", "/demo/img/mem-trip-4.webp"],
  ["Junior high school", "Sample years", "A sample memory about new friends and first competitions.", "/demo/img/mem-campus-3.webp"],
  ["Senior high school", "Sample years", "A sample memory about organisations and late study nights.", "/demo/img/mem-org-2.webp"],
  ["University", "Sample years", "A sample memory about projects, teams and a lot of coffee.", "/demo/img/mem-campus-1.webp"],
  ["Extra classes", "Sample years", "A sample list of the tutoring places that helped me along.", "/demo/img/mem-comp-3.webp"]
];

export const pieces = [
  {"path": "> :nth-child(2) > :nth-child(4)", "mode": "after", "matrix": [0.9986, -0.0523, 0.0523, 0.9986, -22.6074, 14.428], "box": [-1.0, -1.0, 602.31, 233.08], "file": "study-r0"},
  {"path": "> :nth-child(5)", "mode": "after", "matrix": [1, 0, 0, 1, 0, -0.0], "box": [19.0, 1.31, 450.0, 230.77], "file": "study-r1"},
  {"path": "> :nth-child(9) > :nth-child(24)", "mode": "after", "matrix": [1, 0, 0, 1, -2, -0.0], "box": [448.23, 55.92, 139.23, 176.15], "file": "study-r3"}
];
