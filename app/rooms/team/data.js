export const icons = {
  code: "M8.500 5.500l2.100 2.100L6.200 12l4.400 4.400-2.100 2.100L2 12z|M15.500 5.500L22 12l-6.500 6.500-2.100-2.100 4.400-4.400-4.400-4.400z|M13.300 4l2 .500L10.700 20l-2-.500z",
  globe: "M12 2a10 10 0 100 20a10 10 0 100-20zM6 5.500c2-1 5-1 5 1s2 1 2 3-2 1.500-2 3.500-1.500 2.500-3 1.500 0-2.500-2-3-2-4 0-6zM15 13c2-.500 4 0 4 1.500s-2 3.500-3.500 4-1-1.500-1.500-2.500-.500-2.500 1-3z",
  rocket: "M12 2c4 3.500 5.500 9 3.500 15h-7C6.500 11 8 5.500 12 2zM12 7a2.200 2.200 0 100 4.400a2.200 2.200 0 100-4.400z|M7.600 12.500L4 16.500V21l4.500-3z|M16.400 12.500L20 16.500V21l-4.500-3z|M10 18.500h4L12 23z",
  chip: "M7 5h10a2 2 0 012 2v10a2 2 0 01-2 2H7a2 2 0 01-2-2V7a2 2 0 012-2zM9 9v6h6V9z|M10.500 10.500h3v3h-3z|M8 2h2v3H8z|M14 2h2v3h-2z|M8 19h2v3H8z|M14 19h2v3h-2z|M2 8h3v2H2z|M2 14h3v2H2z|M19 8h3v2h-3z|M19 14h3v2h-3z",
  screen: "M4 3h16a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2z|M10 17h4l1 3h2v2H7v-2h2z",
  sprout: "M11 11h2v11h-2z|M12 14C5 14 3 9 3 6c6 0 9 3 9 8z|M12 11c0-5 3-8 9-8 0 3-2 8-9 8z",
  case: "M9 3h6a1 1 0 011 1v3h-2V5h-4v2H8V4a1 1 0 011-1z|M5 7h14a2 2 0 012 2v3H3V9a2 2 0 012-2z|M3 13.500h18V18a2 2 0 01-2 2H5a2 2 0 01-2-2z",
  horn: "M3 9h4l11-6v17L7 14H3z|M6.500 15h4l2 6h-4z|M19.500 8.500c3 1 3 5 0 6z",
  flag: "M4 2h2.500v20H4z|M6.500 3H20l-3.500 4.500L20 12H6.500z",
  bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
  cup: "M7 3h10v6a5 5 0 01-10 0z|M3 4h5v2H5c0 2 1 3 3 3.500V12C4.500 11.500 3 9 3 4z|M21 4h-5v2h3c0 2-1 3-3 3.500V12c3.500-.500 5-3 5-8z|M11 13h2v5h-2z|M8 18h8a1 1 0 011 1v2H7v-2a1 1 0 011-1z"
};

const team = (name, mark, tone, strap, extra = []) => ({
  name,
  mark,
  tone,
  strap,
  roles: [["Sample role", "2025 to 2026"], ...extra]
});

export const teams = [
  team("AIESEC in Bandung", "globe", "mint", "oat"),
  team("GDGoC ITB", "code", "berry", "toffee"),
  team("TEC ITB", "rocket", "toffee", "berry", [["TEC Internship", "sample period"], ["TEC Festival", "sample period"]]),
  team("HMIF ITB", "chip", "berry", "oat"),
  team("LabSI", "screen", "mint", "toffee"),
  team("Inkubator IT", "sprout", "toffee", "oat"),
  team("StudentxCEOs Bandung", "case", "berry", "berry"),
  team("BPA STEI-K ITB", "horn", "mint", "berry"),
  team("OSKM", "flag", "berry", "toffee"),
  team("IEEE Sandbox", "bolt", "toffee", "oat"),
  team("TPB Cup", "cup", "mint", "berry")
];

export const moments = [
  ["/demo/img/mem-org-1.webp", "first meeting"],
  ["/demo/img/mem-org-2.webp", "team day"],
  ["/demo/img/mem-org-3.webp", "after the event"]
];
