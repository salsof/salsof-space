const Lobby = (() => {
  const floors = [
    ["1st floor", ["cafe", "lobby"]],
    ["2nd floor", ["study", "workshop", "team"]],
    ["3rd floor", ["screening", "reading", "mixtape", "treehouse", "clay", "bites", "yoga", "trail", "journey"]],
    ["4th floor", ["trophy", "about", "classroom"]],
    ["5th floor", ["memory", "bottles", "renovation"]],
    ["Rooftop", ["rooftop"]]
  ];
  const solid = (shapes) => shapes.split("|").map((shape) => `<path fill-rule="evenodd" d="${shape}"/>`).join("");

  const icons = {
    Email: "M3 6h18v1.200l-9 6.300-9-6.300z|M3 9.500l9 6.300 9-6.300V18H3z",
    Instagram: "M9 4h6l2 3h3a1 1 0 011 1v11a1 1 0 01-1 1H4a1 1 0 01-1-1V8a1 1 0 011-1h3zM12 9a4.500 4.500 0 100 9a4.500 4.500 0 100-9z|M12 11a2.500 2.500 0 100 5a2.500 2.500 0 100-5z",
    LinkedIn: "M9 3h6a1 1 0 011 1v3h-2V5h-4v2H8V4a1 1 0 011-1z|M5 7h14a2 2 0 012 2v3H3V9a2 2 0 012-2z|M3 13.500h18V18a2 2 0 01-2 2H5a2 2 0 01-2-2z",
    LINE: "M12 3c5.500 0 10 3.500 10 8s-4.500 8-10 9.500c.500-1.500 0-2.500-1-2.700C5.500 17 2 14.500 2 11c0-4.500 4.500-8 10-8z",
    WhatsApp: "M7 3l3.500 4.500-2 2c1.200 2.800 3.200 4.800 6 6l2-2L21 17l-2 3.500c-.500.500-1 .800-2 .800C9.500 20.500 3.500 14.500 2.700 7c0-1 .300-1.500.800-2z",
    GitHub: "M8.500 5.500l2.100 2.100L6.200 12l4.400 4.400-2.100 2.100L2 12z|M15.500 5.500L22 12l-6.500 6.500-2.100-2.100 4.400-4.400-4.400-4.400z|M13.300 4l2 .500L10.700 20l-2-.500z",
    Medium: "M4 20l1-5 8-8 4 4-8 8z|M14.200 5.800L16 4l4 4-1.800 1.800z",
    Spotify: "M9 5l12-2.500v13.200a3 3 0 11-2-2.800V7l-8 1.700v9.300a3 3 0 11-2-2.800z"
  };

  const spots = [
    ["ring", "Reception bell", "Ring once and Cora will welcome you in.", 49.3, 85],
    ["keys", "Key hooks", "Pick a key to find a way to reach me.", 50, 50.7],
    ["guestbook", "Guest book", "Leave a little note before you wander off.", 50.7, 70],
    ["keycard", "Room key", "Check in and get a key with your name on it.", 55.2, 79],
    ["directory", "Floor directory", "See every room, sorted by floor in this hotel.", 60.6, 74.6]
  ];
  const stops = ["cafe", "about", "study", "workshop", "mixtape", "trophy"];

  const $ = (selector) => document.querySelector(selector);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const section = $("#lobby");
  const marks = $("#hotspots");
  let stop = "cafe";

  function make(tag, name, text) {
    const node = document.createElement(tag);
    if (name) node.className = name;
    if (text) node.textContent = text;
    return node;
  }

  function ring() {
    Sound.ding();
    Cora.enter("lobby");
    const note = $("#ring-note");
    note.textContent = "Ding! Welcome to Salsof Space.";
    note.classList.remove("chime");
    void note.offsetWidth;
    note.classList.add("chime");
  }

  function reveal(id) {
    if (id === "ring") return ring();
    Sound.click();
    $(`#${id}`).scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
  }

  function count() {
    let keys = 0;
    try {
      keys = Number(localStorage.getItem("salsof-keys")) || 0;
    } catch {}
    keys += 1;
    try {
      localStorage.setItem("salsof-keys", String(keys));
    } catch {}
    return String(keys).padStart(2, "0");
  }

  function list() {
    $("#floors").replaceChildren(...floors.map(([label, keys]) => {
      const row = make("li");
      const doors = make("span", "doors");
      keys.forEach((key) => {
        const door = make("button", "", key === "lobby" ? "Lobby (you are here)" : rooms[key][0]);
        door.type = "button";
        door.disabled = key === "lobby";
        door.addEventListener("click", () => go(key));
        doors.append(door);
      });
      row.append(make("strong", "", label), doors);
      return row;
    }));
  }

  const hover = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const preview = make("div", "preview-card");
  let shown = "";
  preview.hidden = true;
  preview.setAttribute("role", "status");
  marks.append(preview);

  function peek(id, title, text, x, y) {
    shown = id;
    preview.replaceChildren(make("strong", "", title), make("span", "", text));
    if (!hover) preview.append(make("em", "", "Tap the dot again to open"));
    preview.style.left = `clamp(92px, ${x}%, calc(100% - 92px))`;
    preview.style.top = `calc(${y}% - 16px)`;
    preview.hidden = false;
  }

  function hide() {
    shown = "";
    preview.hidden = true;
  }

  spots.forEach(([id, title, text, x, y]) => {
    const button = make("button");
    button.type = "button";
    button.style.left = `${x}%`;
    button.style.top = `${y}%`;
    button.setAttribute("aria-label", `${title}. ${text}`);
    if (hover) {
      button.addEventListener("pointerenter", () => peek(id, title, text, x, y));
      button.addEventListener("pointerleave", hide);
      button.addEventListener("focus", () => peek(id, title, text, x, y));
      button.addEventListener("blur", hide);
    }
    button.addEventListener("click", () => {
      if (!hover && shown !== id) {
        Sound.click();
        return peek(id, title, text, x, y);
      }
      hide();
      reveal(id);
    });
    marks.append(button);
  });

  Object.entries(icons).forEach(([name, shape]) => {
    const key = make("button", "key");
    key.type = "button";
    key.innerHTML = `<i class="pin"></i><span class="hang"><svg class="brass" viewBox="0 0 24 46" aria-hidden="true"><path fill-rule="evenodd" d="M12 2a8 8 0 110 16a8 8 0 110-16zm0 4.500a3.500 3.500 0 100 7a3.500 3.500 0 100-7z"/><rect x="10.200" y="16" width="3.600" height="29" rx="1.800"/><rect x="12" y="32" width="8" height="4" rx="1.500"/><rect x="12" y="39" width="6" height="4" rx="1.500"/></svg><span class="tag"><svg viewBox="0 0 24 24" aria-hidden="true">${solid(shape)}</svg>${name}</span></span>`;
    key.addEventListener("click", () => {
      Sound.click();
      key.classList.remove("swing");
      void key.offsetWidth;
      key.classList.add("swing");
      $("#key-note").textContent = `${name}: the real link gets added in the admin panel.`;
    });
    $("#hooks").append(key);
  });

  $("#ring").addEventListener("click", ring);

  $("#sign-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const message = $("#sign-message").value.trim();
    if (!message) return;
    const entry = make("li", "", message);
    entry.append(make("em", "", $("#sign-name").value.trim() || "Anonymous"));
    $("#entries").append(entry);
    $("#sign-message").value = "";
    entry.scrollIntoView({ block: "nearest" });
    Sound.click();
    Cora.say("Thanks for signing!");
  });

  $("#key-form").addEventListener("submit", (event) => {
    event.preventDefault();
    stop = stops[Math.floor(Math.random() * stops.length)];
    $("#pass-guest").textContent = $("#key-name").value.trim() || "Lovely guest";
    $("#pass-number").textContent = `Key No. ${count()}`;
    $("#pass-stop").textContent = `First stop: ${rooms[stop][0]}`;
    const pass = $("#pass");
    pass.hidden = true;
    void pass.offsetWidth;
    pass.hidden = false;
    pass.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
    Sound.ding();
    Cora.say("Here is your key!");
  });

  $("#pass-go").addEventListener("click", () => go(stop));

  return {
    open(key) {
      section.hidden = key !== "lobby";
      marks.hidden = key !== "lobby";
      if (key !== "lobby") return;
      list();
      hide();
      $("#ring-note").textContent = "";
      $("#key-note").textContent = "";
      $("#pass").hidden = true;
    }
  };
})();
