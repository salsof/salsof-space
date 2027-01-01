import { sound } from "../sound";
import { item, slots, tones, core, views, makeup, themes, fresh, outfits, dresses, tidy, picture, none, scenery, stars } from "./art";

export function createCloset(life) {
  const { setTimeout, listen, cleanup } = life;
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = matchMedia("(max-width: 760px)");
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
    } catch {}
  };
  const valid = (look) => {
    const safe = fresh();
    Object.keys(slots).forEach((slot) => {
      if (slots[slot].items.some((entry) => entry.id === look?.[slot])) safe[slot] = look[slot];
    });
    makeup.forEach((product) => {
      const shade = look?.face?.[product.id];
      if (product.shades[shade]) safe.face[product.id] = shade;
    });
    return tidy(safe);
  };
  const look = valid(read("salsof-closet-look"));
  let saved = read("salsof-closet-book", []).slice(0, 8).map(valid);
  let tab = "hijab";
  let mode = "free";
  let mission = null;
  let verdict = null;
  let sayTimer = 0;
  let serial = 0;
  let listener = () => {};
  const root = document.createElement("div");
  root.id = "closet";
  root.hidden = true;
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-modal", "true");
  root.setAttribute("aria-label", "Dress up game");
  const layers = (worn) => {
    const [kind, tone] = worn.bottom.split("-");
    const low = kind === "low";
    const full = outfits.has(worn.top);
    const long = dresses.has(worn.top);
    const slippers = worn.top === "pajama";
    const paired = worn.shoes === "match";
    const shoes = worn.shoes === "maryjane" ? "brown" : long && paired ? (worn.top === "satin" ? "black" : "white") : worn.shoes;
    const names = [full || low ? "bare" : "body"];
    if (!long) {
      if (full || low) names.push(`waist-${worn.bottom}`);
      if (low) names.push(worn.bottom);
      else names.push(`pants-${kind === "pants" ? tone : "cream"}`);
    }
    if (!slippers) names.push(paired && !long ? `foot-${tone}` : `shoes-${shoes}`);
    if (!long) {
      if (kind === "skirt") names.push(worn.bottom);
      if (worn.shoes === "maryjane") names.push("maryjane");
    }
    if (full) names.push(`wear-${worn.top}`);
    else {
      names.push(`top-${worn.top === "blouse" ? "butter" : worn.top}`);
      if (worn.top === "blouse") names.push("blouse");
      if (worn.outer !== "none") names.push(`cardigan-${worn.outer}`);
    }
    if (worn.bag === "backpack" || worn.bag === "cross") names.push(`acc-${worn.bag}`);
    names.push(`hijab-${worn.hijab === "ivory" ? "cream" : worn.hijab}`);
    if (worn.hijab === "ivory") names.push("ivory");
    if (worn.neck === "scarf") names.push(`acc-scarf-${worn.neckTone}`);
    if (worn.bag === "handbag") names.push("acc-handbag");
    return names;
  };
  const paint = (face) => {
    const id = (serial += 1);
    const parts = [];
    const shade = (key) => makeup.find((product) => product.id === key).shades[face[key]][1];
    const soft = (key, tone, peak) => `<radialGradient id="dg-${key}-${id}"><stop offset="0" stop-color="${tone}" stop-opacity="${peak}"/><stop offset=".6" stop-color="${tone}" stop-opacity="${peak * .65}"/><stop offset="1" stop-color="${tone}" stop-opacity="0"/></radialGradient>`;
    const oval = (key, x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#dg-${key}-${id})"/>`;
    if (face.concealer !== undefined) parts.push(soft("c", shade("concealer"), .8) + oval("c", 184, 298, 24, 7) + oval("c", 334, 298, 24, 7) + oval("c", 259, 172, 30, 17));
    if (face.blush !== undefined) parts.push(soft("b", shade("blush"), .85) + oval("b", 157, 325, 31, 18) + oval("b", 362, 325, 31, 18));
    if (face.lip !== undefined) parts.push(`<path d="M236 322q12-5 23 1q11-6 23-1q-6 16-23 16q-17 0-23-16z" fill="${shade("lip")}"/><ellipse cx="260" cy="331" rx="7" ry="2.4" fill="#fff" opacity=".5"/>`);
    if (face.mascara !== undefined) parts.push(`<g fill="${shade("mascara")}"><path d="M148 246q-12-4-19-15q12 4 24 7zM146 257q-12 0-21-8q13 0 23 1zM155 236q-9-8-12-19q9 9 20 13z"/><path d="M370 246q12-4 19-15q-12 4-24 7zM372 257q12 0 21-8q-13 0-23 1zM363 236q9-8 12-19q-9 9-20 13z"/></g>`);
    if (face.glow !== undefined) {
      const tone = shade("glow");
      const spark = (x, y, r) => `<path fill="#fff" d="M${x} ${y - r}q${r * .2} ${r * .8} ${r} ${r}q-${r * .8} ${r * .2}-${r} ${r}q-${r * .2}-${r * .8}-${r}-${r}q${r * .8}-${r * .2} ${r}-${r}z"/>`;
      parts.push(soft("g", tone, .9) + oval("g", 150, 321, 13, 6) + oval("g", 370, 321, 13, 6) + oval("g", 259, 289, 7, 8) + spark(143, 327, 5) + spark(378, 327, 6) + spark(262, 286, 4));
    }
    return parts.join("");
  };
  const inside = (worn) => layers(worn).map((name) => picture(name)).join("") + paint(worn.face) + `<g class="dg-lids">${picture("blink")}</g>` + (worn.head && worn.head !== "none" ? picture(`acc-${worn.head}-${worn.headTone}`) : "");
  const portrait = (worn = look) => `<svg class="dg-portrait" viewBox="${worn.head && worn.head !== "none" ? "0 -90 520 910" : "0 0 520 820"}" aria-hidden="true">${inside(worn)}</svg>`;
  const pupName = (worn = look) => {
    const key = worn.outer !== "none" ? worn.outer : slots.hijab.items.find((entry) => entry.id === worn.hijab).color;
    return `dg-cora-${key}`;
  };
  const thumb = (slot, id) => {
    let names;
    let view = slots[slot].view;
    if (dresses.has(id)) view = "80 390 360 360";
    if (slot === "head" || slot === "neck" || slot === "bag") {
      if (id === "none") return none;
      const tone = slot === "head" ? look.headTone : look.neckTone;
      return `<svg viewBox="${views[id]}" aria-hidden="true">${picture(slot === "bag" ? `acc-${id}` : `acc-${id}-${tone}`)}</svg>`;
    }
    if (slot === "hijab") names = id === "ivory" ? ["body", "hijab-cream", "ivory"] : ["body", `hijab-${id}`];
    else if (slot === "top") names = id === "blouse" ? ["top-butter", "blouse"] : [outfits.has(id) ? `wear-${id}` : `top-${id}`];
    else if (slot === "outer") names = id === "none" ? [] : [`cardigan-${id}`];
    else if (slot === "bottom") names = [id];
    else if (id === "match") names = [`foot-${look.bottom.slice(4)}`];
    else names = [id === "maryjane" ? "maryjane" : `shoes-${id}`];
    if (!names.length) return none;
    return `<svg viewBox="${view}" aria-hidden="true">${names.map((name) => picture(name)).join("")}</svg>`;
  };
  function judge() {
    const theme = mission.theme;
    const covered = (slot) => (slot === "bottom" && dresses.has(look.top)) || (slot === "shoes" && look.top === "pajama");
    const picks = core.map((slot) => (covered(slot) ? item("none", "", "campus cafe party chill") : slots[slot].items.find((entry) => entry.id === look[slot])));
    const hits = picks.filter((entry) => entry.tags.includes(theme)).length;
    const calm = ["cream", "black", "navy", "mocha", ""];
    const visible = [picks[0], look.outer === "none" ? picks[1] : picks[2], picks[3]];
    const accents = new Set(visible.map((entry) => entry.color).filter((color) => !calm.includes(color)));
    const calmed = accents.size <= 1;
    const count = hits >= 4 && calmed ? 3 : hits >= 3 ? 2 : 1;
    const misses = core.filter((slot, n) => !picks[n].tags.includes(theme)).map((slot) => slots[slot].name.toLowerCase());
    let text = "Cora is spinning in circles. Perfect look!";
    if (count < 3 && hits >= 4) text = "Right mood. Try fewer strong colors together.";
    else if (count < 3 && misses.length) text = `Cora would try another pick for ${misses.slice(0, 2).join(" and ")}.`;
    else if (count < 3) text = "Lovely. Try fewer strong colors together.";
    return { count, text };
  }
  const newMission = () => {
    const keys = Object.keys(themes).filter((key) => key !== mission?.theme);
    const theme = keys[Math.floor(Math.random() * keys.length)];
    const asks = themes[theme].asks;
    mission = { theme, ask: asks[Math.floor(Math.random() * asks.length)] };
    verdict = null;
  };
  function board() {
    const card = root.querySelector(".dg-mission");
    card.hidden = mode !== "mission";
    if (card.hidden) return;
    card.innerHTML = verdict
      ? `<div class="dg-stars" role="img" aria-label="${verdict.count} of 3 stars">${stars(verdict.count)}</div><p>${verdict.text}</p><div><button type="button" data-act="again">Keep styling</button><button type="button" class="dg-main" data-act="next">Next mission</button></div>`
      : `<b>${themes[mission.theme].name}</b><p>${mission.ask}</p><div><button type="button" data-act="next">Another one</button><button type="button" class="dg-main" data-act="show">Show Cora</button></div>`;
  }
  function dressFigure(bounce) {
    const figure = root.querySelector(".dg-figure");
    figure.querySelector(".dg-clothes").innerHTML = inside(look);
    root.querySelector(".dg-pup image").setAttribute("href", `/demo/img/${pupName()}.webp`);
    if (!bounce || still.matches) return;
    figure.classList.remove("bounce");
    void figure.getBoundingClientRect();
    figure.classList.add("bounce");
    const spot = root.querySelector(".dg-sparks");
    spot.classList.remove("go");
    void spot.getBoundingClientRect();
    spot.classList.add("go");
  }
  function grid() {
    const list = root.querySelector(".dg-grid");
    root.querySelectorAll("[data-tab]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.tab === tab)));
    list.dataset.kind = tab;
    if (tab === "face") {
      list.innerHTML = makeup.map((product) => `<div class="dg-product"><b>${product.name}</b><span>${product.shades.map(([label, tone], n) => `<button type="button" data-make="${product.id}" data-shade="${n}" aria-label="${product.name} ${label}" title="${label}" aria-pressed="${look.face[product.id] === n}" style="--tone:${tone}"></button>`).join("")}</span></div>`).join("") + '<button type="button" class="dg-wipe" data-act="wipe">Wipe it all off</button>';
      return;
    }
    if (tab === "extra") {
      const tile = (slot, entry) => `<button type="button" class="dg-item" data-slot="${slot}" data-id="${entry.id}" aria-pressed="${look[slot] === entry.id}">${thumb(slot, entry.id)}<span>${entry.name}</span></button>`;
      const dots = (slot) => `<div class="dg-tones">${tones.map(([id, name, code]) => `<button type="button" data-slot="${slot}" data-id="${id}" aria-label="${slots[slot].name} ${name}" title="${name}" aria-pressed="${look[slot] === id}" style="--tone:${code}"></button>`).join("")}</div>`;
      const group = (slot) => `<b class="dg-group">${slots[slot].name}</b>${slots[slot].items.map((entry) => tile(slot, entry)).join("")}`;
      list.innerHTML = group("head") + (["none", undefined].includes(look.head) ? "" : dots("headTone")) + group("neck") + (look.neck === "scarf" ? dots("neckTone") : "") + group("bag");
      return;
    }
    if (tab === "book") {
      list.innerHTML = saved.length
        ? saved.map((entry, n) => `<div class="dg-page"><button type="button" data-wear="${n}" aria-label="Wear saved look ${n + 1}">${portrait(entry)}</button><button type="button" class="dg-remove" data-remove="${n}">Remove</button></div>`).join("")
        : '<p class="dg-empty">No saved looks yet. Tap “Save look” and it lands here.</p>';
      return;
    }
    list.innerHTML = slots[tab].items.filter((entry) => entry.id !== "match" || look.bottom.startsWith("low-")).map((entry) => `<button type="button" class="dg-item" data-slot="${tab}" data-id="${entry.id}" aria-pressed="${look[tab] === entry.id}">${thumb(tab, entry.id)}<span>${entry.name}</span></button>`).join("");
  }
  function say(text) {
    clearTimeout(sayTimer);
    const bubble = root.querySelector(".dg-say");
    bubble.textContent = text;
    bubble.classList.add("show");
    sayTimer = setTimeout(() => bubble.classList.remove("show"), 2600);
  }
  const commit = () => {
    keep("salsof-closet-look", look);
    listener();
  };
  const wear = (next, changed) => {
    Object.assign(look, next, { face: { ...(next.face || look.face) } });
    tidy(look, changed);
    sound.swish();
    verdict = null;
    commit();
    dressFigure(true);
    board();
    grid();
  };
  const frame = () => {
    root.querySelector(".dg-scene").setAttribute("viewBox", narrow.matches ? "190 100 640 820" : "0 130 1000 800");
  };
  const build = () => {
    const tabs = [...core.map((key) => [key, slots[key].name]), ["extra", "Accessories"], ["face", "Makeup"], ["book", "Lookbook"]];
    root.innerHTML = `
    <div class="dg-stage">
      <svg class="dg-scene" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Salsa and Cora in the walk-in closet">
        <g aria-hidden="true">${scenery()}</g>
        <ellipse cx="500" cy="874" rx="104" ry="13" fill="#5b4630" opacity=".18"/>
        <ellipse cx="716" cy="876" rx="66" ry="10" fill="#5b4630" opacity=".18"/>
        <g transform="translate(310 280) scale(.7308)"><g class="dg-figure"><g class="dg-clothes"></g></g></g>
        <g class="dg-pup" transform="translate(618 672)"><image width="196" height="205"/></g>
        <g transform="translate(500 560)"><g class="dg-sparks">${[[-170, -190], [160, -150], [-140, 40], [180, 60], [-60, -300], [90, -290], [-190, -60], [150, 190]].map(([x, y], n) => `<path style="--x:${x}px;--y:${y}px;--n:${n}" d="M0-14Q3-3 14 0Q3 3 0 14Q-3 3-14 0Q-3-3 0-14z"/>`).join("")}</g></g>
      </svg>
      <div class="dg-bar">
        <button type="button" class="dg-back" data-act="close">Back to boutique</button>
        <div class="dg-modes">
          <button type="button" data-mode="free">Free play</button>
          <button type="button" data-mode="mission">Cora's mission</button>
        </div>
      </div>
      <div class="dg-mission" aria-live="polite" hidden></div>
      <p class="dg-say" aria-live="polite"></p>
    </div>
    <div class="dg-panel">
      <h3>Walk-in closet</h3>
      <div class="dg-tabs">${tabs.map(([key, name]) => `<button type="button" data-tab="${key}">${name}</button>`).join("")}</div>
      <div class="dg-grid"></div>
      <div class="dg-foot">
        <button type="button" data-act="shuffle">Surprise me</button>
        <button type="button" class="dg-main" data-act="save">Save look</button>
      </div>
      <small>Mix, match and save your favorite looks.</small>
    </div>`;
  };
  const actions = {
    close: () => close(),
    next: () => {
      sound.click();
      newMission();
      board();
    },
    show: () => {
      verdict = judge();
      (verdict.count === 3 ? sound.cheer : sound.ding)();
      board();
    },
    again: () => {
      sound.click();
      verdict = null;
      board();
    },
    wipe: () => {
      sound.swish();
      look.face = {};
      commit();
      dressFigure();
      grid();
    },
    shuffle: () => {
      const next = {};
      Object.keys(slots).forEach((slot) => {
        const items = slots[slot].items;
        const bare = slots[slot].extra && !slots[slot].swatch && Math.random() < .6;
        next[slot] = bare ? "none" : items[Math.floor(Math.random() * items.length)].id;
      });
      wear(next);
    },
    save: () => {
      const entry = JSON.stringify(look);
      if (saved.some((other) => JSON.stringify(other) === entry)) return say("That one is already in the lookbook.");
      saved = [JSON.parse(entry), ...saved].slice(0, 8);
      keep("salsof-closet-book", saved);
      sound.ding();
      say("Saved to the lookbook!");
      if (tab === "book") grid();
    }
  };
  listen(root, "click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const data = button.dataset;
    if (data.act) actions[data.act]();
    else if (data.tab) {
      sound.click();
      tab = data.tab;
      root.querySelector(".dg-grid").scrollTop = 0;
      grid();
    } else if (data.slot) wear({ [data.slot]: data.id }, data.slot);
    else if (data.make) {
      const shade = Number(data.shade);
      if (look.face[data.make] === shade) delete look.face[data.make];
      else look.face[data.make] = shade;
      sound.pop();
      commit();
      dressFigure();
      grid();
    } else if (data.wear !== undefined) wear(saved[Number(data.wear)]);
    else if (data.remove !== undefined) {
      sound.pop();
      saved.splice(Number(data.remove), 1);
      keep("salsof-closet-book", saved);
      grid();
    } else if (data.mode) {
      sound.click();
      mode = data.mode;
      root.querySelectorAll("[data-mode]").forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
      if (mode === "mission" && !mission) newMission();
      board();
    }
  });
  const close = () => {
    if (root.hidden) return;
    root.hidden = true;
    clearTimeout(sayTimer);
    sound.click();
    listener();
  };
  listen(document, "keydown", (event) => {
    if (event.key !== "Escape" || root.hidden) return;
    event.stopImmediatePropagation();
    close();
  }, true);
  listen(narrow, "change", () => !root.hidden && frame());
  build();
  document.body.append(root);
  cleanup(() => root.remove());
  return {
    portrait,
    inner: (worn = look) => inside(worn),
    pupName,
    close,
    watch(callback) {
      listener = callback;
    },
    slots,
    tidy,
    valid,
    open() {
      root.hidden = false;
      tab = "hijab";
      mode = "free";
      mission = null;
      verdict = null;
      root.querySelectorAll("[data-mode]").forEach((other) => other.setAttribute("aria-pressed", String(other.dataset.mode === mode)));
      frame();
      dressFigure();
      board();
      grid();
      say("Dress me up! Cora will match her bow.");
      root.querySelector(".dg-back").focus({ preventScroll: true });
    }
  };
}
