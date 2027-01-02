export const beforePaint = `(() => {
  const read = (key) => window.Zoom && window.Zoom.read(key);
  const hour = new Date().getHours();
  const night = read("salsof-night") ?? (hour < 6 || hour >= 18);
  document.documentElement.dataset.theme = night ? "night" : "day";
  const [, way, room] = location.hash.match(/^#(at|room)=(\\w+)$/) || [];
  const spot = room && document.querySelector('.hotel .spot[data-room="' + room + '"]');
  if (!spot || way !== "at") return;
  const from = read("salsof-from");
  if (from) scrollTo(0, from.scroll);
  else spot.scrollIntoView({ block: "center" });
})();`;
