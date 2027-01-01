(() => {
  const full = "inset(0px 0px 0px 0px round 0px)";

  const read = (key) => {
    try {
      return JSON.parse(sessionStorage.getItem(key));
    } catch {
      return null;
    }
  };

  const write = (key, value) => {
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch {}
  };

  window.Zoom = {
    read,
    write,
    go(url, zoom) {
      if (zoom) write("salsof-zoom", zoom);
      location.assign(url);
    }
  };

  addEventListener("pagereveal", (event) => {
    const zoom = read("salsof-zoom");
    write("salsof-zoom", null);
    if (!event.viewTransition || !zoom || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const inward = zoom.way === "in";
    const root = document.documentElement;
    root.dataset.zoom = zoom.way;
    event.viewTransition.ready.then(() => {
      root.animate(
        { clipPath: inward ? [zoom.clip, full] : [full, zoom.clip] },
        {
          duration: inward ? 520 : 440,
          easing: "cubic-bezier(.6,0,.2,1)",
          fill: "both",
          pseudoElement: inward ? "::view-transition-new(root)" : "::view-transition-old(root)"
        }
      );
    }).catch(() => {});
    event.viewTransition.finished.finally(() => delete root.dataset.zoom);
  });
})();
