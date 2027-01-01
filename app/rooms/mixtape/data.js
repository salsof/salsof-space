export const icons = {
  focus: "M3 13v-1a9 9 0 0118 0v1h-2.500v-1a6.500 6.500 0 00-13 0v1z|M3 13h5v8H5a2 2 0 01-2-2z|M16 13h5v6a2 2 0 01-2 2h-3z",
  sleep: "M14 3a9.500 9.500 0 106.500 15A8 8 0 0114 3z|M18.500 3l.800 2.200 2.200.800-2.200.800-.800 2.200-.800-2.200-2.200-.800 2.200-.800z",
  blue: "M7 15a4 4 0 01.500-8 5.500 5.500 0 0110.500 1.500 3.300 3.300 0 01-.500 6.500z|M7.500 17l2 .500-1.300 4-2-.500z|M12.500 17l2 .500-1.300 4-2-.500z|M17.500 17l2 .500-1.300 4-2-.500z",
  hype: "M13 2L5 13h6l-1 9 9-12h-6z",
  concert: "M3 7h18v4a2 2 0 000 4v3H3v-3a2 2 0 000-4zM14.200 9v1.800h1.600V9zM14.200 12v1.800h1.600V12zM14.200 15v1.500h1.600V15z",
  butterfly: "M11.200 11C10 5 3 1.500 2.500 8c-.200 3.500 2.500 5 6 5-3.500.500-4.500 4-2.500 6.500s4.500 1 5.200-2.500z|M12.800 11c1.200-6 8.200-9.500 8.700-3 .200 3.500-2.500 5-6 5 3.500.500 4.500 4 2.500 6.500s-4.500 1-5.200-2.500z|M11.300 8h1.400v12h-1.400z|M8.500 4l.900-.700 3 4-.900.700z|M15.500 4l-.900-.700-3 4 .900.700z"
};

export const tapes = [
  { name: "Focus Mode", icon: "focus", shell: "#bad797", ink: "#3e2723", band: ["#5d0703", "#ffedac"], when: "Deadlines, lab reports, late revisions", line: "Headphones on, world off.", story: "A sample story: this is the tape I put on when the to-do list looks scary. Familiar songs keep me company without pulling my eyes off the screen.", tracks: [["the 1", "Taylor Swift"], ["lowkey", "NIKI"], ["Circles", "SEVENTEEN"], ["13", "LANY"], ["deja vu", "Olivia Rodrigo"]] },
  { name: "Before I Sleep", icon: "sleep", shell: "#ffedac", ink: "#3e2723", band: ["#282b4a", "#f4c9d6"], when: "Lights off, alarm set", line: "Soft songs for a quiet head.", story: "A sample story: the last tape of the day. It helps me put the day down, even the messy ones.", tracks: [["Sweet Nothing", "Taylor Swift"], ["Oceans & Engines", "NIKI"], ["Home", "SEVENTEEN"], ["Daylight", "Taylor Swift"], ["Super Far", "LANY"]] },
  { name: "Blue Hours", icon: "blue", shell: "#545a8c", ink: "#282b4a", band: ["#bad797", "#f4c9d6"], when: "Rainy rides home", line: "For the days I just want to feel it.", story: "A sample story: some days do not need fixing. I let this one play until the heavy part passes.", tracks: [["drivers license", "Olivia Rodrigo"], ["All Too Well", "Taylor Swift"], ["Malibu Nights", "LANY"], ["Backburner", "NIKI"], ["Don't Wanna Cry", "SEVENTEEN"]] },
  { name: "Hype Me Up", icon: "hype", shell: "#7d130c", ink: "#5d0703", band: ["#ffedac", "#bad797"], when: "Right before presenting", line: "Turn it up, we are going in.", story: "A sample story: three minutes of this and I walk into the room a little taller.", tracks: [["good 4 u", "Olivia Rodrigo"], ["Super", "SEVENTEEN"], ["Shake It Off", "Taylor Swift"], ["HOT", "SEVENTEEN"], ["get him back!", "Olivia Rodrigo"]] },
  { name: "Concert Era", icon: "concert", shell: "#4a2f2a", ink: "#3e2723", band: ["#f4c9d6", "#ffedac"], when: "Ticket wars and lightsticks", line: "I lost my voice and I would do it again.", story: "A sample story: the queue, the outfit planning, the first beat. This tape takes me straight back to the crowd.", tracks: [["Very Nice", "SEVENTEEN"], ["Cruel Summer", "Taylor Swift"], ["ILYSB", "LANY"], ["vampire", "Olivia Rodrigo"], ["La La Lost You", "NIKI"]] },
  { name: "Butterflies Era", icon: "butterfly", shell: "#f4c9d6", ink: "#5d0703", band: ["#5d0703", "#bad797"], when: "Smiling at nothing", line: "You know the feeling.", story: "A sample story: everything sounded like it was written about one person. I am keeping the tape, not the name.", tracks: [["Enchanted", "Taylor Swift"], ["Every Summertime", "NIKI"], ["Darl+ing", "SEVENTEEN"], ["so american", "Olivia Rodrigo"], ["Mean It", "Lauv and LANY"]] }
];

export const stations = ["Focus", "Sleep", "Blue", "Hype", "Concert", "Butterflies"];

export const gigs = [
  ["SEVENTEEN", "Sample tour", "Sample venue, Sample city", "Sample date", "The lights turned into one big ocean and I forgot how tired my legs were.", "Singing along with strangers"],
  ["NIKI", "Sample tour", "Sample venue, Sample city", "Sample date", "A softer night. I went in calm and came out a little teary and very happy.", "The acoustic part"],
  ["LANY", "Sample tour", "Sample venue, Sample city", "Sample date", "We queued for hours, ate snacks on the floor, and it was all part of the fun.", "The last song"]
];
