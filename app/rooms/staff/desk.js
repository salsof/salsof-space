import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { goRoom } from "../../lib/go";
import { isOwner, signOut } from "../../lib/owner";
import { supabase } from "../../lib/supabase";
import Model from "../workshop/Model";
import { shapes, purposes } from "../workshop/data";
import { sound } from "../../lib/sound";
import { schema as fields } from "./schema";
import { floors, all, folder, apps, floorTone, floorMark, wallpaper, windows, name, bows, boxes } from "./deskArt";

export function createDesk(life, Closet, Staff) {
  const { setTimeout, setInterval, listen, cleanup } = life;
  const narrow = matchMedia("(max-width: 860px)");
  const schema = fields(shapes, purposes);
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
    listen(button, "click", (event) => {
      sound.click();
      run(event);
    });
    return button;
  };
  const host = el("div");
  host.id = "desk";
  host.hidden = true;
  host.setAttribute("role", "dialog");
  host.setAttribute("aria-modal", "true");
  host.setAttribute("aria-label", "Salsof Desk admin panel");
  host.innerHTML = `<div class="dk-wall">${wallpaper()}</div>
  <header class="dk-top"><b>Salsof Desk</b><span class="dk-note">Demo: changes stay in this browser and are not on the public site yet</span><span class="dk-clock"></span><button type="button" class="dk-out" hidden>Sign out</button><button type="button" class="dk-lock">Back to the garden</button></header>
  <div class="dk-desktop"><nav class="dk-icons" aria-label="Folders and apps"></nav><section class="dk-widgets" aria-label="Today"></section></div>
  <div class="dk-windows"></div>
  <img class="dk-guard" src="/demo/img/cora-staff-guard-body.webp" alt="">
  <footer class="dk-dock" aria-label="Open windows"></footer>
  <p class="dk-toast" role="status"></p>`;
  document.body.append(host);
  cleanup(() => host.remove());
  const part = (selector) => host.querySelector(selector);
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
  let mine = null;
  let checks = 0;
  let stock = null;
  const things = (key) => {
    if (key === "workshop") return mine || data.items.workshop;
    return stock ? stock[key] : data.items[key];
  };
  const online = (key) => (key === "workshop" ? !!mine : !!stock);
  const filled = (key) => things(key).some((item) => !item.sample && !item.starter && item.live);
  const fromRow = (row) => ({ id: row.id, title: row.name, shape: row.shape, purpose: row.purpose, stack: row.stack.join(", "), problem: row.problem, solution: row.solution, role: row.role, demo: row.demo_url, github: row.github_url, live: row.published, starter: row.starter, sample: false });
  async function pull() {
    const answer = await supabase.from("projects").select("*").order("starter", { ascending: false }).order("created_at", { ascending: false });
    if (answer.error) return false;
    mine = answer.data.map(fromRow);
    const rows = await supabase.from("items").select("*").order("created_at", { ascending: false });
    stock = rows.error ? null : Object.fromEntries(all.map((key) => [key, rows.data.filter((row) => row.room === key).map(fromItem)]));
    return true;
  }
  const fromItem = (row) => ({
    ...row.data,
    id: row.id,
    title: row.title,
    live: row.published,
    sample: false,
    photo: row.data.photo ? { name: "Your photo", url: row.data.photo } : undefined,
    pdf: row.data.pdf ? { name: row.data.pdfName || "Notes.pdf", url: row.data.pdf } : undefined
  });
  const paths = (values) => values.map((value) => (value || "").split("/object/public/uploads/")[1]).filter(Boolean);
  const discard = async (list) => {
    if (list.length) await supabase.storage.from("uploads").remove(list);
  };
  async function publishItem(key, draft, found, live) {
    if (key === "bottles" && live && !(draft.question && draft.answer)) return "A bottle needs a secret question and answer before it goes out.";
    if (key === "memory" && live && !draft.photo) return "A memory needs a photo before it goes out.";
    const info = {};
    const added = [];
    for (const spec of schema[key].fields) {
      const value = draft[spec.name];
      if (spec.name === "title" || !value) continue;
      if (spec.type !== "image" && spec.type !== "pdf") {
        info[spec.name] = value;
        continue;
      }
      if (value.blob) {
        const kind = value.blob.type.split("/")[1];
        const path = `${key}/${crypto.randomUUID()}.${kind === "jpeg" ? "jpg" : kind}`;
        const sent = await supabase.storage.from("uploads").upload(path, value.blob, { contentType: value.blob.type });
        if (sent.error) {
          await discard(added);
          return "Could not upload the file. Check your connection and try again.";
        }
        added.push(path);
        info[spec.name] = supabase.storage.from("uploads").getPublicUrl(path).data.publicUrl;
      } else info[spec.name] = value.url;
      if (spec.type === "pdf") info.pdfName = value.name;
    }
    const row = { room: key, title: draft.title, data: info, published: live };
    const table = supabase.from("items");
    const answer = await (found ? table.update(row).eq("id", found.id) : table.insert(row)).select();
    if (answer.error || !answer.data.length) {
      await discard(added);
      return "Could not save. Check your connection or sign in again.";
    }
    if (found) await discard(paths([found.photo?.url, found.pdf?.url].filter((url) => url && url !== info.photo && url !== info.pdf)));
    await pull();
    return "";
  }
  async function removeItem(item) {
    const answer = await supabase.from("items").delete().eq("id", item.id).select();
    if (answer.error || !answer.data.length) return "Could not delete. Check your connection or sign in again.";
    await discard(paths([item.photo?.url, item.pdf?.url]));
    await pull();
    return "";
  }
  const web = (value) => {
    const text = (value || "").trim();
    if (!text) return "";
    const full = /^[a-z][a-z0-9+.-]*:/i.test(text) ? text : `https://${text}`;
    return /^https?:\/\/[^\s]+\.[^\s]+$/i.test(full) ? full : null;
  };
  async function publish(draft, found, live) {
    const demo = web(draft.demo);
    const github = web(draft.github);
    if (demo === null || github === null) return "That link does not look right. Try one that starts with https://";
    const row = {
      name: draft.title,
      shape: draft.shape,
      purpose: draft.purpose,
      stack: [...new Set((draft.stack || "").split(",").map((tool) => tool.trim()).filter(Boolean))],
      problem: draft.problem || "",
      solution: draft.solution || "",
      role: draft.role || "",
      demo_url: demo,
      github_url: github,
      published: live
    };
    const table = supabase.from("projects");
    const answer = await (found ? table.update(row).eq("id", found.id) : table.insert(row)).select();
    if (answer.error || !answer.data.length) return "Could not save. Check your connection or sign in again.";
    await pull();
    return "";
  }
  async function remove(id) {
    const answer = await supabase.from("projects").delete().eq("id", id).select();
    if (answer.error || !answer.data.length) return "Could not delete. Check your connection or sign in again.";
    await pull();
    return "";
  }
  function refresh() {
    part(".dk-note").textContent = mine && stock ? "Everything in these folders saves to your live site." : mine ? "Workshop saves live. Run supabase/rooms.sql to connect the other folders." : "Demo: changes stay in this browser and are not on the public site yet";
    part(".dk-out").hidden = !mine;
    widgets();
    floors.forEach(([id]) => {
      const entry = windows.get(id);
      if (entry && !entry.main.querySelector("form")) openFloor(id, entry.key);
    });
  }
  async function connect() {
    const turn = ++checks;
    const owner = await isOwner();
    const ready = owner === true && (await pull());
    if (turn !== checks) return;
    if (!ready) {
      mine = null;
      stock = null;
    }
    refresh();
    if (owner === null || (owner && !ready)) toast("Cannot reach the database. Showing the demo.");
  }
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
    listen(bar, "pointerdown", (event) => {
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
      listen(bar, "pointermove", move);
      listen(bar, "pointerup", stop);
      listen(bar, "pointercancel", stop);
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
    listen(shell, "pointerdown", () => !shell.classList.contains("on") && front(shell));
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
    const list = things(key);
    const head = el("div", "dk-head");
    const words = el("div");
    words.append(el("h3", "", name(key)), el("p", "", `${list.filter((item) => item.live).length} live, ${list.filter((item) => !item.live).length} draft`));
    const buttons = el("div", "dk-row");
    buttons.append(press("Visit room", "dk-soft", () => {
      close();
      goRoom(key);
    }), press(`Add ${noun}`, "dk-main-button", () => openFloor(floorId, key, null)));
    head.append(words, buttons);
    const grid = el("div", "dk-cards");
    list.forEach((item) => {
      const card = el("div", "dk-card");
      const face = el("div", "dk-thumb");
      if (item.photo?.url) {
        const img = el("img");
        img.src = item.photo.url;
        img.alt = "";
        face.append(img);
      } else face.textContent = item.title.slice(0, 1).toUpperCase();
      const info = el("div", "dk-info");
      const chips = el("div", "dk-chips");
      chips.append(chip(item.live ? "Live" : "Draft", item.live ? "green" : "gold"));
      if (item.reach) chips.append(chip(item.reach, item.reach === "Private" ? "rose" : "blue"));
      if (item.sample) chips.append(chip("Sample", "plain"));
      info.append(el("b", "", item.title), el("span", "", [item.kind, item.drink, item.purpose, item.purpose ? "" : item.role, item.group, item.label, item.author, item.artist, item.city, item.date].filter(Boolean).join(" · ")), chips);
      const acts = el("div", "dk-acts");
      acts.append(press("Edit", "dk-soft", () => openFloor(floorId, key, item.id)), press("Delete", "dk-soft", () => confirm(entry.shell, `Delete “${item.title}”?`, "Delete", async () => {
        if (online(key)) {
          const problem = await (key === "workshop" ? remove(item.id) : removeItem(item));
          if (problem) return toast(problem);
          widgets();
        } else {
          data.items[key] = data.items[key].filter((other) => other.id !== item.id);
          save();
        }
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
  const load = (file) => new Promise((done) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => done(img);
      img.onerror = () => done(null);
      img.src = reader.result;
    };
    reader.onerror = () => done(null);
    reader.readAsDataURL(file);
  });
  const draw = (img, max, paper) => {
    const scale = Math.min(1, max / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    const ink = canvas.getContext("2d");
    if (paper) {
      ink.fillStyle = paper;
      ink.fillRect(0, 0, canvas.width, canvas.height);
    }
    ink.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas;
  };
  const pack = (canvas, type) => new Promise((done) => canvas.toBlob(done, type, .85));
  async function shrink(file) {
    const img = await load(file);
    if (!img) return null;
    let blob = await pack(draw(img, 1400), "image/webp");
    if (blob?.type !== "image/webp") blob = await pack(draw(img, 1400, "#fff"), "image/jpeg");
    return blob && { url: draw(img, 420).toDataURL("image/webp", .82), blob };
  }
  function dropzone(spec, draft, changed) {
    const holder = el("div", "dk-files");
    const zone = el("label", "dk-drop");
    const input = el("input");
    input.type = "file";
    const image = spec.type === "image";
    input.accept = image ? "image/*" : "application/pdf";
    const words = el("span");
    const drop = press("Remove this file", "dk-soft", () => {
      delete draft[spec.name];
      input.value = "";
      show();
      changed();
    });
    const show = () => {
      const file = draft[spec.name];
      words.textContent = file ? `${file.name}. Drop another to replace.` : `Drop a ${image ? "photo" : "PDF"} here, or click to choose from your laptop`;
      drop.hidden = !file;
    };
    const take = async (file) => {
      if (!file) return;
      if (image ? !file.type.startsWith("image/") : file.type !== "application/pdf") return toast(image ? "That is not a photo." : "That is not a PDF.");
      if (!image && file.size > 5 * 1024 * 1024) return toast("This PDF is over 5 MB. Try a smaller one.");
      const ready = image ? await shrink(file) : { url: "", blob: file };
      if (!ready) return toast("This photo cannot be read. Try a JPG or PNG.");
      draft[spec.name] = { name: file.name, ...ready };
      show();
      changed();
    };
    listen(input, "change", () => take(input.files[0]));
    ["dragenter", "dragover"].forEach((type) => listen(zone, type, (event) => {
      event.preventDefault();
      zone.classList.add("over");
    }));
    ["dragleave", "drop"].forEach((type) => listen(zone, type, () => zone.classList.remove("over")));
    listen(zone, "drop", (event) => {
      event.preventDefault();
      take(event.dataTransfer.files[0]);
    });
    show();
    zone.append(input, words);
    holder.append(zone, drop);
    return holder;
  }
  function preview(spot, key, draft) {
    spot.replaceChildren(el("small", "", `Preview in ${name(key)}`));
    const card = el("div", "dk-preview");
    if (key === "workshop" && draft.shape) {
      const maket = el("div", "dk-maket");
      maket.innerHTML = renderToStaticMarkup(createElement(Model, { shape: draft.shape }));
      card.append(maket);
    }
    if (draft.photo?.url) {
      const img = el("img");
      img.src = draft.photo.url;
      img.alt = "";
      card.append(img);
    }
    card.append(el("h4", "", draft.title || `Untitled ${schema[key].noun}`));
    const line = [draft.kind, draft.drink, draft.purpose, draft.purpose ? "" : draft.role, draft.group, draft.label, draft.author, draft.artist, draft.city, draft.date].filter(Boolean).join(" · ");
    if (line) card.append(el("em", "", line));
    [draft.problem, draft.solution, draft.question, draft.line, draft.dish, draft.result, draft.story].filter(Boolean).forEach((text) => card.append(el("p", "", text)));
    if (draft.link) card.append(el("em", "", draft.link));
    if (draft.pdf) card.append(el("em", "", draft.pdf.name));
    spot.append(card);
  }
  function editor(entry, floorId, id) {
    const key = entry.key;
    const { noun, fields } = schema[key];
    const found = things(key).find((item) => item.id === id);
    const draft = found ? { ...found } : {};
    const hints = {
      bottles: "The answer stays in your database and is checked there. Capital letters and spaces at the ends do not matter.",
      memory: "Albums and the photo wall show memories with a photo, so add one before publishing.",
      journey: "Private reflections and private goals never show to visitors.",
      yoga: "Private entries never show to visitors. The deck does not display entries yet.",
      rooftop: "Private dreams never show to visitors."
    };
    fields.forEach((spec) => spec.type === "select" && (draft[spec.name] ||= [spec.options[0]].flat()[0]));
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
      if (spec.type === "select") input.append(...spec.options.map((option) => [option].flat()).map(([value, label = value]) => new Option(label, value)));
      else if (spec.type !== "area" && spec.type !== "long") input.type = spec.type;
      if (spec.type === "area") input.rows = 3;
      if (spec.type === "long") input.rows = 9;
      input.name = spec.name;
      if (spec.max || spec.type === "area" || spec.type === "long" || spec.type === "text") input.maxLength = spec.max || (spec.type === "long" ? 8000 : spec.type === "area" ? 1200 : 120);
      input.value = draft[spec.name] || "";
      input.setAttribute("aria-label", spec.label);
      listen(input, "input", () => {
        draft[spec.name] = input.value.trim();
        changed();
      });
      row.append(tag, input);
      form.append(row);
    });
    if (hints[key]) form.append(el("p", "dk-hint", hints[key]));
    let busy = false;
    const put = async (live) => {
      if (busy) return;
      if (!draft.title) {
        toast("Give it a title first.");
        return form.querySelector("[name=title]").focus();
      }
      if (online(key)) {
        busy = true;
        toast("Saving...");
        const problem = await (key === "workshop" ? publish(draft, found, live) : publishItem(key, draft, found, live));
        busy = false;
        if (problem) return toast(problem);
        (live ? sound.cheer : sound.ding)();
        widgets();
        openFloor(floorId, key);
        return toast(live ? "Published. It is on your site now." : "Saved as a draft.");
      }
      const item = { ...draft, id: found?.id || `${key}-${Date.now()}`, live, sample: false };
      data.items[key] = found ? data.items[key].map((other) => (other.id === item.id ? item : other)) : [item, ...data.items[key]];
      (live ? sound.cheer : sound.ding)();
      save();
      openFloor(floorId, key);
      toast(live ? "Published in this demo." : "Saved as a draft.");
    };
    const row = el("div", "dk-row");
    row.append(press("Cancel", "dk-soft", () => openFloor(floorId, key)), press("Save draft", "dk-soft", () => put(false)), press("Publish", "dk-main-button", () => put(true)));
    form.append(row);
    listen(form, "submit", (event) => event.preventDefault());
    const head = el("div", "dk-head");
    head.append(el("h3", "", `${found ? "Edit" : "New"} ${noun}`));
    const split = el("div", "dk-split");
    split.append(form, side);
    entry.main.replaceChildren(head, split);
    entry.main.scrollTop = 0;
    changed();
    form.querySelector("input, textarea, select")?.focus({ preventScroll: true });
  }
  function openWardrobe(key) {
    const entry = frame("wardrobe", apps.wardrobe.name);
    entry.key = key || entry.key || "cafe";
    const at = entry.key;
    const draft = { ...Closet.valid(data.looks[at]), cora: data.looks[at]?.cora || "maroon" };
    entry.side.replaceChildren(...all.map((other) => tab(name(other), other === at, data.looks[other] ? "set" : "", () => openWardrobe(other))));
    const stage = el("div", "dk-model");
    const controls = el("div", "dk-form");
    const paint = () => {
      stage.innerHTML = `${Closet.portrait(draft)}<img src="/demo/img/dg-cora-${draft.cora}.webp" alt="Cora with a ${draft.cora} bow">`;
    };
    const selects = new Map();
    Object.entries(Closet.slots).forEach(([slot, info]) => {
      const row = el("div", "dk-field");
      const input = el("select");
      input.setAttribute("aria-label", info.name);
      listen(input, "change", () => {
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
      sound.cheer();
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
    listen(form, "submit", (event) => {
      event.preventDefault();
      if (!input.value.trim()) return input.focus();
      run(input.value.trim());
      sound.ding();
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
    sound.swish();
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
    connect();
  }
  listen(part(".dk-lock"), "click", close);
  listen(part(".dk-out"), "click", async () => {
    sound.click();
    checks += 1;
    await signOut();
    windows.forEach((entry, id) => shut(id));
    mine = null;
    stock = null;
    refresh();
    toast("Signed out. This is the demo now.");
  });
  listen(document, "keydown", (event) => {
    if (event.key !== "Escape" || host.hidden) return;
    event.stopImmediatePropagation();
    const ask = host.querySelector(".dk-ask");
    if (ask) return ask.remove();
    const top = [...windows].find(([, entry]) => entry.shell.classList.contains("on") && !entry.shell.hidden);
    if (top) shut(top[0]);
    else close();
  }, true);
  return { open, close };
}
