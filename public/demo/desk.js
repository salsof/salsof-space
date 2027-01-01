const Desk = (() => {
  const narrow = matchMedia("(max-width: 860px)");
  const floors = [
    ["f1", "1st floor", ["cafe", "lobby"]],
    ["f2", "2nd floor", ["study", "workshop", "team"]],
    ["f3", "3rd floor", ["screening", "reading", "mixtape", "treehouse", "clay", "bites", "yoga", "trail", "journey"]],
    ["f4", "4th floor", ["trophy", "about", "classroom"]],
    ["f5", "5th floor", ["memory", "bottles", "renovation"]],
    ["roof", "Rooftop", ["rooftop"]]
  ];
  const all = floors.flatMap((floor) => floor[2]);

  const field = (name, label, type = "text", options = []) => ({ name, label, type, options });
  const title = (label) => field("title", label);
  const story = (label) => field("story", label, "area");
  const photo = (label = "Photo") => field("file", label, "image");
  const day = field("date", "Date", "date");
  const stars = field("rating", "Rating", "select", ["5 stars", "4 stars", "3 stars", "2 stars", "1 star"]);
  const reach = field("reach", "Who can see it", "select", ["Public", "Private"]);
  const room = (noun, fields, samples) => ({ noun, fields, samples });
  const schema = {
    cafe: room("menu item", [title("Drink or snack"), field("kind", "Category", "select", ["Coffee", "Not coffee", "Snack"]), story("The story this order unlocks"), photo()], [["Iced matcha", { kind: "Not coffee", story: "Sample story about a slow afternoon." }], ["Butter croissant", { kind: "Snack", story: "Sample story about late breakfasts." }]]),
    lobby: room("notice", [title("Headline"), story("Message"), photo()], [["Welcome to Salsof Space", { story: "Sample notice on the front desk." }]]),
    study: room("course", [title("Course name"), field("kind", "Semester", "select", ["Semester 1", "Semester 2", "Semester 3", "Semester 4", "Semester 5", "Semester 6", "Semester 7", "Semester 8"]), story("What I learned"), field("file", "Notes (PDF)", "pdf")], [["Sample course", { kind: "Semester 5", story: "Sample notes from class." }]]),
    workshop: room("project", [title("Project name"), field("problem", "The problem", "area"), story("The solution"), field("link", "Demo link", "url"), photo("Cover")], [["Sample project one", { problem: "Sample problem.", story: "Sample solution." }], ["Sample project two", { problem: "Sample problem.", story: "Sample solution." }]]),
    team: room("lanyard", [title("Organisation"), field("role", "Role"), field("period", "Period"), story("Story"), photo("Logo")], [["Sample organisation", { role: "Staff", period: "2026", story: "Sample story about the team." }]]),
    screening: room("film", [title("Title"), field("kind", "Kind", "select", ["Film", "Series"]), stars, story("What stayed with me"), photo("Poster")], [["Sample film", { kind: "Film", rating: "4 stars", story: "Sample thought after the credits." }]]),
    reading: room("book", [title("Book title"), field("author", "Author"), field("kind", "Shelf", "select", ["Reading now", "Finished", "Wishlist", "My writing"]), story("What I took from it"), photo("Cover")], [["Sample book", { author: "Sample author", kind: "Reading now", story: "Sample takeaway." }]]),
    mixtape: room("tape", [title("Song"), field("artist", "Artist"), field("kind", "Mood", "select", ["Happy", "Calm", "Focus", "Blue"]), story("Why it is on my shelf"), photo("Cover")], [["Sample song", { artist: "Sample artist", kind: "Calm", story: "Sample reason." }]]),
    treehouse: room("slot or note", [title("Title"), field("kind", "Kind", "select", ["Open slot", "Jar note"]), day, field("time", "Time (WIB)"), story("Message")], [["Sample weekend slot", { kind: "Open slot", time: "15.00" }], ["Sample jar note", { kind: "Jar note", story: "Small steps still count." }]]),
    clay: room("creation", [title("What I made"), field("kind", "Kind", "select", ["Clay creation", "Journal page"]), day, story("How it went"), photo()], [["Sample clay cup", { story: "Sample note, a little wobbly." }]]),
    bites: room("place", [title("Café or place"), field("city", "City"), stars, story("Note"), photo()], [["Sample café", { city: "Bandung", rating: "5 stars", story: "Sample note about the corner seat." }]]),
    yoga: room("journal entry", [title("Title"), day, story("How it felt"), reach], [["Sample practice", { story: "Sample entry after a short stretch.", reach: "Private" }]]),
    trail: room("hike", [title("Trail or place"), day, story("The story"), photo()], [["Sample hill", { story: "Sample walk with a nice view." }]]),
    journey: room("lantern", [title("Title"), field("kind", "Kind", "select", ["Umrah", "Miracle story", "Private reflection", "Private goal"]), day, field("story", "Story", "long")], [["Sample umrah moment", { kind: "Umrah", story: "Sample moment from the courtyard." }], ["Sample quiet goal", { kind: "Private goal", story: "Sample goal that only shows here." }]]),
    trophy: room("trophy", [title("Award or competition"), field("role", "Result"), day, story("The story, team and lesson"), photo()], [["Sample competition", { role: "Finalist", story: "Sample lesson from the team." }]]),
    about: room("favorite", [title("Name"), field("kind", "Category", "select", ["Personality", "Daily favorite", "Idol", "Role model"]), story("Why"), photo()], [["Sample favorite", { kind: "Daily favorite", story: "Sample reason." }]]),
    classroom: room("locker item", [title("Title"), field("kind", "Locker", "select", ["Question jar", "Notes", "Activities", "Keepsakes"]), story("Description"), photo()], [["Sample lesson", { kind: "Notes", story: "Sample description." }]]),
    memory: room("memory", [title("Title"), field("kind", "Album", "select", ["Campus", "Organisation", "Trip", "Competition", "Gallery photo", "Gallery film"]), day, story("Caption"), photo()], [["Sample campus day", { kind: "Campus", story: "Sample caption." }]]),
    bottles: room("letter", [title("For who"), field("question", "Secret question"), story("Letter")], [["For a sample friend", { question: "Sample question?", story: "Sample letter." }]]),
    renovation: room("work in progress", [title("What I'm working on"), field("kind", "Progress", "select", ["Just started", "Halfway", "Almost there"]), story("Details")], [["Sample renovation", { kind: "Halfway", story: "Sample detail." }]]),
    rooftop: room("dream", [title("Dream"), field("kind", "Type", "select", ["Bucket list", "Dream"]), reach, story("Why it matters")], [["Sample bucket list wish", { kind: "Bucket list", reach: "Public", story: "Sample reason." }], ["Sample quiet dream", { kind: "Dream", reach: "Private", story: "Sample reason." }]])
  };

  const read = (key, fallback) => {
    try {
      return JSON.parse(localStorage.getItem(key)) || fallback;
    } catch {
      return fallback;
    }
  };
  const keep = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  };
  const seed = () => ({
    items: Object.fromEntries(all.map((key) => [key, schema[key].samples.map(([name, values], n) => ({ id: `${key}-s${n}`, title: name, ...values, live: true, sample: true }))])),
    looks: {},
    gone: [],
    letters: [["Anonymous", "Sample letter. Your hotel is so cozy, I stayed a while."], ["Sample visitor", "Sample letter. Good luck with everything this semester!"]],
    questions: [["Sample student", "Sample question. How do you keep your notes tidy?"]]
  });
  const stored = read("salsof-desk", null);
  const data = stored?.items ? stored : seed();
  const fresh = seed();
  all.forEach((key) => (data.items[key] ||= fresh.items[key]));

  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const press = (text, cls, run) => {
    const button = el("button", cls, text);
    button.type = "button";
    button.addEventListener("click", (event) => {
      Sound.click();
      run(event);
    });
    return button;
  };

  const folder = (tone, mark) => `<svg viewBox="0 0 72 60" aria-hidden="true"><path d="M4 12a8 8 0 0 1 8-8h16l8 8h24a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H12a8 8 0 0 1-8-8z" fill="#b8934a"/><rect x="8" y="14" width="56" height="30" rx="4" fill="#fdf8ea"/><path d="M4 24a6 6 0 0 1 6-6h52a6 6 0 0 1 6 6v24a8 8 0 0 1-8 8H12a8 8 0 0 1-8-8z" fill="${tone}"/><text x="36" y="44" text-anchor="middle" font-family="Poppins" font-weight="600" font-size="17" fill="#fffdf8">${mark}</text></svg>`;
  const apps = {
    wardrobe: { name: "Wardrobe", icon: `<svg viewBox="0 0 72 60" aria-hidden="true"><rect x="12" y="2" width="48" height="52" rx="7" fill="#b8934a"/><rect x="16" y="6" width="19" height="44" rx="3" fill="#fdf8ea"/><rect x="37" y="6" width="19" height="44" rx="3" fill="#f3ead2"/><circle cx="31" cy="29" r="2.600" fill="#b8934a"/><circle cx="41" cy="29" r="2.600" fill="#b8934a"/><rect x="17" y="53" width="6" height="6" rx="2" fill="#b8934a"/><rect x="49" y="53" width="6" height="6" rx="2" fill="#b8934a"/></svg>` },
    mail: { name: "Messages", icon: `<svg viewBox="0 0 72 60" aria-hidden="true"><rect x="6" y="8" width="60" height="44" rx="9" fill="#d99aa6"/><path d="M9 13l27 22 27-22a9 9 0 0 0-6-4H15a9 9 0 0 0-6 4z" fill="#fdf0f2"/><circle cx="36" cy="33" r="7" fill="#b8934a"/></svg>` }
  };
  const floorTone = ["#7f9fc4", "#8fae9a", "#d99aa6", "#a79bc9", "#c9a45c", "#46628c"];
  const floorMark = ["1F", "2F", "3F", "4F", "5F", "RT"];

  const bloom = (x, y, r, tone, heart = "#e6c472") => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((turn) => `<ellipse cx="0" cy="${-r * .58}" rx="${r * .46}" ry="${r * .6}" fill="${tone}" transform="rotate(${turn})"/>`).join("")}<circle r="${r * .34}" fill="${heart}"/></g>`;
  const leaf = (x, y, turn, size = 1) => `<ellipse cx="${x}" cy="${y}" rx="${13 * size}" ry="${6 * size}" fill="#8fae86" transform="rotate(${turn} ${x} ${y})"/>`;
  const wallpaper = () => {
    const vine = (side) => {
      let art = "";
      for (let n = 0; n < 12; n += 1) {
        const x = side < 0 ? 40 + (n % 3) * 26 : 1400 - (n % 3) * 26;
        const y = 150 + n * 58;
        art += leaf(x - 20, y + 12, 30) + leaf(x + 20, y - 6, -35, .9) + bloom(x, y, n % 2 ? 15 : 21, n % 3 === 0 ? "#f3c7cf" : "#fffdf8");
      }
      return art;
    };
    const arch = (x) => `<path d="M${x} 640V330a130 130 0 0 1 260 0v310h-26V332a104 104 0 0 0-208 0v308z" fill="#fffdf8"/><rect x="${x - 8}" y="420" width="42" height="12" rx="6" fill="#cbaa68"/><rect x="${x + 226}" y="420" width="42" height="12" rx="6" fill="#cbaa68"/><circle cx="${x + 130}" cy="196" r="12" fill="#cbaa68"/>`;
    const bush = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="120" ry="62" fill="#a9c49c"/><ellipse cx="-62" cy="18" rx="70" ry="44" fill="#97b58b"/><ellipse cx="66" cy="16" rx="76" ry="46" fill="#97b58b"/>${bloom(-54, -18, 17, "#fffdf8")}${bloom(8, -38, 20, "#f3c7cf")}${bloom(60, -10, 16, "#fffdf8")}${bloom(-8, 12, 13, "#cfe0ef")}</g>`;
    const tiles = Array.from({ length: 18 }, (_, n) => `<ellipse cx="${720 + (n % 2 ? 46 : -46) * (1 + n / 14)}" cy="${660 + n * 14}" rx="${34 + n * 3}" ry="${9 + n * .5}" fill="#fbf6e8"/>`).join("");
    return `<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect x="0" y="0" width="1440" height="900" fill="var(--dk-sky)"/><g class="dk-stars">${[[120, 90], [320, 150], [560, 70], [830, 130], [1040, 60], [1280, 120], [700, 200], [220, 250]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff6d8"/>`).join("")}</g><circle cx="1220" cy="150" r="52" fill="var(--dk-orb)"/><path d="M0 600Q360 520 720 590T1440 570V900H0z" fill="var(--dk-hill)"/><path d="M0 680Q420 620 760 680T1440 660V900H0z" fill="var(--dk-lawn)"/>${arch(200)}${arch(590)}${arch(980)}<rect x="150" y="626" width="1140" height="20" rx="10" fill="#fffdf8"/><rect x="150" y="646" width="1140" height="7" rx="3.500" fill="#cbaa68"/>${tiles}${bush(140, 760, 1.25)}${bush(1300, 770, 1.3)}${bush(420, 660, .7)}${bush(1050, 658, .7)}${vine(-1)}${vine(1)}</svg>`;
  };

  const host = el("div");
  host.id = "desk";
  host.hidden = true;
  host.setAttribute("role", "dialog");
  host.setAttribute("aria-modal", "true");
  host.setAttribute("aria-label", "Salsof Desk admin panel");
  host.innerHTML = `<div class="dk-wall">${wallpaper()}</div>
    <header class="dk-top"><b>Salsof Desk</b><span class="dk-note">Demo: changes stay in this browser and are not on the public site yet</span><span class="dk-clock"></span><button type="button" class="dk-lock">Back to the garden</button></header>
    <div class="dk-desktop"><nav class="dk-icons" aria-label="Folders and apps"></nav><section class="dk-widgets" aria-label="Today"></section></div>
    <div class="dk-windows"></div>
    <img class="dk-guard" src="img/cora-staff-guard-body.webp" alt="">
    <footer class="dk-dock" aria-label="Open windows"></footer>
    <p class="dk-toast" role="status"></p>`;
  document.body.append(host);

  const part = (selector) => host.querySelector(selector);
  const windows = new Map();
  let order = 10;
  let toastTimer = 0;
  let clockTimer = 0;

  function toast(text) {
    const bubble = part(".dk-toast");
    bubble.textContent = text;
    bubble.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => bubble.classList.remove("show"), 2600);
  }

  const save = () => {
    if (!keep("salsof-desk", data)) toast("This browser is full or blocks saving. The change stays until you reload.");
    widgets();
  };

  const name = (key) => rooms[key][0];
  const filled = (key) => data.items[key].some((item) => !item.sample && item.live);
  const notes = () => {
    const real = read("salsof-reno-notes", []).map((note, index) => ({ who: note.who, words: note.words, index }));
    const samples = [["Sample visitor", "Sample idea: add a tiny library cat."], ["Another visitor", "Sample idea: a rainy day mode."]]
      .map(([who, words], n) => ({ who, words, sample: `n${n}` }))
      .filter((note) => !data.gone.includes(note.sample));
    return [...real, ...samples];
  };
  const drop = (note) => {
    if (note.sample) data.gone.push(note.sample);
    else keep("salsof-reno-notes", read("salsof-reno-notes", []).filter((_, index) => index !== note.index));
    save();
  };

  function confirm(shell, question, yes, run) {
    shell.querySelector(".dk-ask")?.remove();
    const veil = el("div", "dk-ask");
    const card = el("div");
    card.setAttribute("role", "alertdialog");
    card.setAttribute("aria-label", question);
    const row = el("div", "dk-row");
    const no = press("Keep it", "dk-soft", () => veil.remove());
    row.append(no, press(yes, "dk-danger", () => {
      veil.remove();
      run();
    }));
    card.append(el("b", "", question), el("p", "", "This cannot be undone."), row);
    veil.append(card);
    shell.append(veil);
    no.focus();
  }

  function front(shell) {
    order += 1;
    shell.style.zIndex = order;
    windows.forEach((entry) => entry.shell.classList.toggle("on", entry.shell === shell));
    dock();
  }

  function dock() {
    part(".dk-dock").replaceChildren(...[...windows].map(([id, entry]) => {
      const button = press(entry.label, entry.shell.hidden ? "" : "open", () => {
        const top = entry.shell.classList.contains("on") && !entry.shell.hidden;
        entry.shell.hidden = top;
        if (!top) front(entry.shell);
        else dock();
      });
      button.dataset.window = id;
      return button;
    }));
  }

  function shut(id) {
    windows.get(id)?.shell.remove();
    windows.delete(id);
    dock();
  }

  function drag(shell, bar) {
    bar.addEventListener("pointerdown", (event) => {
      if (narrow.matches || event.target.closest("button")) return;
      const box = shell.getBoundingClientRect();
      const dx = event.clientX - box.left;
      const dy = event.clientY - box.top;
      bar.setPointerCapture(event.pointerId);
      const move = (next) => {
        shell.style.left = `${Math.min(Math.max(next.clientX - dx, 140 - box.width), innerWidth - 140)}px`;
        shell.style.top = `${Math.min(Math.max(next.clientY - dy, 44), innerHeight - 110)}px`;
      };
      const stop = () => {
        bar.removeEventListener("pointermove", move);
        bar.removeEventListener("pointerup", stop);
        bar.removeEventListener("pointercancel", stop);
      };
      bar.addEventListener("pointermove", move);
      bar.addEventListener("pointerup", stop);
      bar.addEventListener("pointercancel", stop);
    });
  }

  function frame(id, label) {
    let entry = windows.get(id);
    if (entry) {
      entry.shell.hidden = false;
      front(entry.shell);
      return entry;
    }
    const shell = el("article", "dk-window");
    shell.dataset.id = id;
    shell.setAttribute("aria-label", label);
    const bar = el("div", "dk-bar");
    const hide = press("", "dk-mini", () => {
      shell.hidden = true;
      dock();
    });
    hide.setAttribute("aria-label", `Minimize ${label}`);
    const close = press("", "dk-close", () => shut(id));
    close.setAttribute("aria-label", `Close ${label}`);
    bar.append(close, hide, el("b", "", label));
    const side = el("nav", "dk-side");
    const main = el("div", "dk-main");
    const body = el("div", "dk-body");
    body.append(side, main);
    shell.append(bar, body);
    const step = windows.size;
    shell.style.left = `${Math.max(12, (innerWidth - Math.min(980, innerWidth - 80)) / 2 + step * 28)}px`;
    shell.style.top = `${64 + step * 24}px`;
    shell.addEventListener("pointerdown", () => !shell.classList.contains("on") && front(shell));
    drag(shell, bar);
    part(".dk-windows").append(shell);
    entry = { shell, side, main, label };
    windows.set(id, entry);
    front(shell);
    return entry;
  }

  const tab = (label, on, badge, run) => {
    const button = press(label, "dk-tab", run);
    button.setAttribute("aria-pressed", String(on));
    if (badge) button.append(el("span", "", badge));
    return button;
  };

  const chip = (text, tone) => el("i", `dk-chip ${tone}`, text);

  function openFloor(floorId, key, editing) {
    const [, label, keys] = floors.find((floor) => floor[0] === floorId);
    const entry = frame(floorId, label);
    entry.key = key || entry.key || keys[0];
    entry.side.replaceChildren(...keys.map((other) => tab(name(other), other === entry.key, filled(other) ? "" : "sample", () => openFloor(floorId, other))));
    if (editing !== undefined) editor(entry, floorId, editing);
    else shelf(entry, floorId);
  }

  function goTo(key, editing) {
    openFloor(floors.find((floor) => floor[2].includes(key))[0], key, editing);
  }

  function shelf(entry, floorId) {
    const key = entry.key;
    const { noun } = schema[key];
    const list = data.items[key];
    const head = el("div", "dk-head");
    const words = el("div");
    words.append(el("h3", "", name(key)), el("p", "", `${list.filter((item) => item.live).length} live, ${list.filter((item) => !item.live).length} draft`));
    const buttons = el("div", "dk-row");
    buttons.append(press("Visit room", "dk-soft", () => {
      close();
      go(key);
    }), press(`Add ${noun}`, "dk-main-button", () => openFloor(floorId, key, null)));
    head.append(words, buttons);
    const grid = el("div", "dk-cards");
    list.forEach((item) => {
      const card = el("div", "dk-card");
      const face = el("div", "dk-thumb");
      if (item.file?.url) {
        const img = el("img");
        img.src = item.file.url;
        img.alt = "";
        face.append(img);
      } else face.textContent = item.title.slice(0, 1).toUpperCase();
      const info = el("div", "dk-info");
      const chips = el("div", "dk-chips");
      chips.append(chip(item.live ? "Live" : "Draft", item.live ? "green" : "gold"));
      if (item.reach) chips.append(chip(item.reach, item.reach === "Private" ? "rose" : "blue"));
      if (item.sample) chips.append(chip("Sample", "plain"));
      info.append(el("b", "", item.title), el("span", "", [item.kind, item.role, item.author, item.artist, item.city, item.date].filter(Boolean).join(" · ")), chips);
      const acts = el("div", "dk-acts");
      acts.append(press("Edit", "dk-soft", () => openFloor(floorId, key, item.id)), press("Delete", "dk-soft", () => confirm(entry.shell, `Delete “${item.title}”?`, "Delete", () => {
        data.items[key] = data.items[key].filter((other) => other.id !== item.id);
        save();
        openFloor(floorId, key);
        toast("Deleted.");
      })));
      card.append(face, info, acts);
      grid.append(card);
    });
    if (!list.length) grid.append(el("p", "dk-empty", `No ${noun} yet. Add the first one.`));
    entry.main.replaceChildren(head, grid);
    entry.main.scrollTop = 0;
  }

  const shrink = (file) => new Promise((done) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 420 / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        done(canvas.toDataURL("image/webp", .82));
      };
      img.onerror = () => done("");
      img.src = reader.result;
    };
    reader.onerror = () => done("");
    reader.readAsDataURL(file);
  });

  function dropzone(spec, draft, changed) {
    const zone = el("label", "dk-drop");
    const input = el("input");
    input.type = "file";
    const image = spec.type === "image";
    input.accept = image ? "image/*" : "application/pdf";
    const words = el("span");
    const show = () => {
      words.textContent = draft.file ? `${draft.file.name}. Drop another to replace.` : `Drop a ${image ? "photo" : "PDF"} here, or click to choose from your laptop`;
    };
    const take = async (file) => {
      if (!file) return;
      if (image ? !file.type.startsWith("image/") : file.type !== "application/pdf") return toast(image ? "That is not a photo." : "That is not a PDF.");
      const url = image ? await shrink(file) : "";
      if (image && !url) return toast("This photo cannot be read. Try a JPG or PNG.");
      draft.file = { name: file.name, url };
      show();
      changed();
    };
    input.addEventListener("change", () => take(input.files[0]));
    ["dragenter", "dragover"].forEach((type) => zone.addEventListener(type, (event) => {
      event.preventDefault();
      zone.classList.add("over");
    }));
    ["dragleave", "drop"].forEach((type) => zone.addEventListener(type, () => zone.classList.remove("over")));
    zone.addEventListener("drop", (event) => {
      event.preventDefault();
      take(event.dataTransfer.files[0]);
    });
    show();
    zone.append(input, words);
    return zone;
  }

  function preview(spot, key, draft) {
    spot.replaceChildren(el("small", "", `Preview in ${name(key)}`));
    const card = el("div", "dk-preview");
    if (draft.file?.url) {
      const img = el("img");
      img.src = draft.file.url;
      img.alt = "";
      card.append(img);
    }
    card.append(el("h4", "", draft.title || `Untitled ${schema[key].noun}`));
    const line = [draft.kind, draft.role, draft.author, draft.artist, draft.city, draft.period, draft.date, draft.rating].filter(Boolean).join(" · ");
    if (line) card.append(el("em", "", line));
    [draft.problem, draft.question, draft.story].filter(Boolean).forEach((text) => card.append(el("p", "", text)));
    if (draft.link) card.append(el("em", "", draft.link));
    if (draft.file && !draft.file.url) card.append(el("em", "", draft.file.name));
    spot.append(card);
  }

  function editor(entry, floorId, id) {
    const key = entry.key;
    const { noun, fields } = schema[key];
    const found = data.items[key].find((item) => item.id === id);
    const draft = found ? { ...found } : {};
    fields.forEach((spec) => spec.type === "select" && (draft[spec.name] ||= spec.options[0]));
    const form = el("form", "dk-form");
    const side = el("div", "dk-look");
    const changed = () => preview(side, key, draft);
    fields.forEach((spec) => {
      const row = el("div", "dk-field");
      const tag = el("span", "", spec.label);
      if (spec.type === "image" || spec.type === "pdf") {
        row.append(tag, dropzone(spec, draft, changed));
        return form.append(row);
      }
      const input = el(spec.type === "area" || spec.type === "long" ? "textarea" : spec.type === "select" ? "select" : "input");
      if (spec.type === "select") input.append(...spec.options.map((option) => new Option(option, option)));
      else if (spec.type !== "area" && spec.type !== "long") input.type = spec.type;
      if (spec.type === "area") input.rows = 3;
      if (spec.type === "long") input.rows = 9;
      input.name = spec.name;
      input.value = draft[spec.name] || "";
      input.setAttribute("aria-label", spec.label);
      input.addEventListener("input", () => {
        draft[spec.name] = input.value.trim();
        changed();
      });
      row.append(tag, input);
      form.append(row);
    });
    if (key === "bottles") form.append(el("p", "dk-hint", "The secret answer is set later, once the real server can keep it safe."));
    const put = (live) => {
      if (!draft.title) {
        toast("Give it a title first.");
        return form.querySelector("[name=title]").focus();
      }
      const item = { ...draft, id: found?.id || `${key}-${Date.now()}`, live, sample: false };
      data.items[key] = found ? data.items[key].map((other) => (other.id === item.id ? item : other)) : [item, ...data.items[key]];
      (live ? Sound.cheer : Sound.ding)();
      save();
      openFloor(floorId, key);
      toast(live ? "Published in this demo." : "Saved as a draft.");
    };
    const row = el("div", "dk-row");
    row.append(press("Cancel", "dk-soft", () => openFloor(floorId, key)), press("Save draft", "dk-soft", () => put(false)), press("Publish", "dk-main-button", () => put(true)));
    form.append(row);
    form.addEventListener("submit", (event) => event.preventDefault());
    const head = el("div", "dk-head");
    head.append(el("h3", "", `${found ? "Edit" : "New"} ${noun}`));
    const split = el("div", "dk-split");
    split.append(form, side);
    entry.main.replaceChildren(head, split);
    entry.main.scrollTop = 0;
    changed();
    form.querySelector("input, textarea, select")?.focus({ preventScroll: true });
  }

  const bows = { maroon: "#8c3341", navy: "#3b4a78", sage: "#9fb596", mustard: "#d3a23f", pink: "#e4a7ae", sky: "#a9c4de", lilac: "#c3b4e2", black: "#38373e", cream: "#efe2cc", mocha: "#a88b76" };

  function openWardrobe(key) {
    const entry = frame("wardrobe", apps.wardrobe.name);
    entry.key = key || entry.key || "cafe";
    const at = entry.key;
    const draft = { ...Closet.valid(data.looks[at]), cora: data.looks[at]?.cora || "maroon" };
    entry.side.replaceChildren(...all.map((other) => tab(name(other), other === at, data.looks[other] ? "set" : "", () => openWardrobe(other))));
    const stage = el("div", "dk-model");
    const controls = el("div", "dk-form");
    const paint = () => {
      stage.innerHTML = `${Closet.portrait(draft)}<img src="img/dg-cora-${draft.cora}.webp" alt="Cora with a ${draft.cora} bow">`;
    };
    const selects = new Map();
    Object.entries(Closet.slots).forEach(([slot, info]) => {
      const row = el("div", "dk-field");
      const input = el("select");
      input.setAttribute("aria-label", info.name);
      input.addEventListener("change", () => {
        draft[slot] = input.value;
        Closet.tidy(draft, slot);
        sync();
        paint();
      });
      selects.set(slot, input);
      row.append(el("span", "", info.name), input);
      controls.append(row);
    });
    const sync = () => selects.forEach((input, slot) => {
      input.replaceChildren(...Closet.slots[slot].items.filter((item) => item.id !== "match" || draft.bottom.startsWith("low-")).map((item) => new Option(item.name, item.id)));
      input.value = draft[slot];
    });
    const bowRow = el("div", "dk-field");
    const dots = el("div", "dk-dots");
    Object.entries(bows).forEach(([tone, code]) => {
      const dot = press("", "", () => {
        draft.cora = tone;
        dots.querySelectorAll("button").forEach((other) => other.setAttribute("aria-pressed", String(other === dot)));
        paint();
      });
      dot.style.background = code;
      dot.setAttribute("aria-label", `${tone} bow`);
      dot.setAttribute("aria-pressed", String(tone === draft.cora));
      dots.append(dot);
    });
    bowRow.append(el("span", "", "Cora's bow"), dots);
    const row = el("div", "dk-row");
    row.append(press("Use my closet look", "dk-soft", () => {
      Object.assign(draft, Closet.valid(read("salsof-closet-look", null)));
      sync();
      paint();
    }), press("Save outfit", "dk-main-button", () => {
      data.looks[at] = { ...draft, face: { ...draft.face } };
      Sound.cheer();
      save();
      openWardrobe(at);
      toast(`Outfit saved for ${name(at)}.`);
    }));
    controls.append(bowRow, row, el("p", "dk-hint", "The window pictures on the hotel are separate drawings, so they do not change in this demo."));
    const head = el("div", "dk-head");
    head.append(el("h3", "", `Outfit for ${name(at)}`));
    const split = el("div", "dk-split wardrobe");
    split.append(stage, controls);
    entry.main.replaceChildren(head, split);
    sync();
    paint();
  }

  const boxes = {
    public: ["Public notes", "Visitors see these right away. Delete anything you do not want."],
    letters: ["Letters to Salsof", "Only you can read these."],
    questions: ["Class questions", "Only you can read these."],
    quiz: ["Quiz podium", "Scores from the About Me quiz in this browser."]
  };

  function openMail(which) {
    const entry = frame("mail", apps.mail.name);
    entry.key = which || entry.key || "public";
    const at = entry.key;
    const lists = {
      public: notes().map((note) => [note.who, note.words, note.sample, () => drop(note)]),
      letters: data.letters.map(([who, words], n) => [who, words, true, () => data.letters.splice(n, 1)]),
      questions: data.questions.map(([who, words], n) => [who, words, true, () => data.questions.splice(n, 1)]),
      quiz: read("salsof-about-quiz", []).map((score, n) => [String(score.name || score.player || "Player"), `${score.score ?? score.points ?? 0} out of 5`, false, () => keep("salsof-about-quiz", read("salsof-about-quiz", []).filter((_, index) => index !== n))])
    };
    entry.side.replaceChildren(...Object.entries(boxes).map(([id, [label]]) => tab(label, id === at, String(lists[id].length || ""), () => openMail(id))));
    const head = el("div", "dk-head");
    const words = el("div");
    words.append(el("h3", "", boxes[at][0]), el("p", "", boxes[at][1]));
    head.append(words);
    const list = el("div", "dk-mail");
    lists[at].forEach(([who, text, sample, remove]) => {
      const row = el("div", "dk-note-card");
      const info = el("div");
      const top = el("b", "", who);
      if (sample) top.append(chip("Sample", "plain"));
      info.append(top, el("p", "", text));
      row.append(info, press("Delete", "dk-soft", () => confirm(entry.shell, `Delete the note from ${who}?`, "Delete", () => {
        remove();
        save();
        openMail(at);
        toast("Deleted.");
      })));
      list.append(row);
    });
    if (!lists[at].length) list.append(el("p", "dk-empty", "Nothing here yet."));
    entry.main.replaceChildren(head, list);
  }

  const card = (heading, ...children) => {
    const box = el("div", "dk-widget");
    box.append(el("h4", "", heading), ...children);
    return box;
  };

  const small = (placeholder, label, extra, run) => {
    const form = el("form", "dk-inline");
    const input = el("input");
    input.placeholder = placeholder;
    input.maxLength = 60;
    input.setAttribute("aria-label", placeholder);
    const send = el("button", "dk-soft", label);
    send.type = "submit";
    form.append(input);
    if (extra) form.append(extra);
    form.append(send);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!input.value.trim()) return input.focus();
      run(input.value.trim());
      Sound.ding();
      widgets();
    });
    return form;
  };

  function widgets() {
    const spot = part(".dk-widgets");
    const garden = Staff.data();
    const quick = el("div", "dk-quick");
    [["New memory", "memory"], ["New book", "reading"], ["New film", "screening"], ["New project", "workshop"], ["New trophy", "trophy"], ["New dream", "rooftop"]].forEach(([label, key]) => quick.append(press(label, "dk-soft", () => goTo(key, null))));

    const goals = el("div", "dk-goals");
    garden.goals.forEach((goal) => {
      const row = el("div");
      const bar = el("i");
      bar.style.setProperty("--full", `${goal[1]}%`);
      const plus = press("+10", "dk-soft", () => {
        goal[1] = Math.min(100, goal[1] + 10);
        Staff.commit();
        widgets();
      });
      plus.setAttribute("aria-label", `Add 10 percent to ${goal[0]}`);
      plus.disabled = goal[1] >= 100;
      row.append(el("span", "", `${goal[0]} · ${goal[1]}%`), bar, plus);
      goals.append(row);
    });
    const addGoal = small("New goal", "Add", null, (text) => {
      garden.goals.push([text, 0]);
      Staff.commit();
    });

    const due = el("ul", "dk-due");
    garden.cake.forEach(([task, when], n) => {
      const row = el("li");
      const done = press("Done", "dk-soft", () => {
        garden.cake.splice(n, 1);
        Staff.commit();
        widgets();
      });
      row.append(el("b", "", when), el("span", "", task), done);
      due.append(row);
    });
    const when = el("input");
    when.type = "date";
    when.setAttribute("aria-label", "Deadline date");
    const addDue = small("New deadline", "Add", when, (text) => {
      const date = when.value ? new Date(`${when.value}T00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : "Soon";
      garden.cake.push([text, date]);
      Staff.commit();
    });

    const count = all.filter(filled).length;
    const meter = el("i", "dk-meter");
    meter.style.setProperty("--full", `${(count / all.length) * 100}%`);
    const todo = el("div", "dk-todo");
    todo.append(...all.filter((key) => !filled(key)).map((key) => press(name(key), "", () => goTo(key))));

    const recent = el("div", "dk-recent");
    notes().slice(0, 3).forEach((note) => {
      const row = press("", "", () => openMail("public"));
      row.append(el("b", "", note.who), el("span", "", note.words));
      recent.append(row);
    });
    if (!recent.children.length) recent.append(el("p", "dk-empty", "No visitor notes yet."));

    const scroll = todo.scrollTop;
    spot.replaceChildren(
      card("Quick add", quick),
      card("Goals", goals, addGoal),
      card("Deadlines", due, addDue),
      card("Still showing samples", el("p", "", `${count} of ${all.length} rooms have your own content`), meter, todo),
      card("Latest visitor notes", recent)
    );
  }

  function icons() {
    const spot = part(".dk-icons");
    const make = (label, art, run) => {
      const button = press("", "dk-icon", run);
      button.innerHTML = `${art}<span>${label}</span>`;
      return button;
    };
    spot.replaceChildren(
      ...floors.map(([id, label], n) => make(label, folder(floorTone[n], floorMark[n]), () => openFloor(id))),
      make(apps.wardrobe.name, apps.wardrobe.icon, () => openWardrobe()),
      make(apps.mail.name, apps.mail.icon, () => openMail())
    );
  }

  const tick = () => {
    part(".dk-clock").textContent = new Date().toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  };

  function close() {
    if (host.hidden) return;
    host.hidden = true;
    clearInterval(clockTimer);
    clearTimeout(toastTimer);
    Sound.swish();
  }

  function open() {
    host.hidden = false;
    host.scrollTop = 0;
    icons();
    widgets();
    dock();
    tick();
    clockTimer = setInterval(tick, 20000);
    part(".dk-lock").focus({ preventScroll: true });
  }

  part(".dk-lock").addEventListener("click", close);
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || host.hidden) return;
    event.stopImmediatePropagation();
    const ask = host.querySelector(".dk-ask");
    if (ask) return ask.remove();
    const top = [...windows].find(([, entry]) => entry.shell.classList.contains("on") && !entry.shell.hidden);
    if (top) shut(top[0]);
    else close();
  }, true);

  return { open, close };
})();
