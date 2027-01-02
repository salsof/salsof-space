import { sound } from "../../lib/sound";
import { coraSay } from "../../lib/cora";
import { blend, icons, stickers, lessons, swing } from "./art";

export function createLessons(life, real = []) {
  const { setTimeout, requestAnimationFrame, listen } = life;
  const box = document.querySelector("#classroom");
  const host = document.querySelector("#room");
  const bell = box.querySelector(".cl-bell");
  const canvas = box.querySelector(".cl-chalk");
  const spoken = box.querySelector(".cl-spoken");
  const eraser = box.querySelector(".cl-eraser");
  const say = box.querySelector(".cl-say");
  const row = box.querySelector(".cl-lockers");
  const mail = box.querySelector(".cl-mail");
  const send = box.querySelector(".cl-form button");
  const teacher = box.querySelector(".cl-teacher");
  const count = box.querySelector(".cl-count");
  const form = box.querySelector(".cl-form");
  const thanks = box.querySelector(".cl-thanks");
  const dialog = box.querySelector(".cl-dialog");
  const pen = canvas.getContext("2d");
  const defs = box.querySelector(".cl-defs defs");
  function paint(root) {
    root.querySelectorAll('svg [fill^="#"]').forEach((node) => {
      if (node.closest("[data-flat]") || node.closest("defs")) return;
      const hex = node.getAttribute("fill").toLowerCase();
      const id = `cl-fill-${hex.slice(1)}`;
      if (!defs.querySelector(`#${id}`)) defs.insertAdjacentHTML("beforeend", `<linearGradient id="${id}" x1=".2" y1="0" x2=".75" y2="1"><stop offset="0" stop-color="${blend(hex, "#ffffff", .28)}"/><stop offset=".48" stop-color="${hex}"/><stop offset="1" stop-color="${blend(hex, "#5a3524", .24)}"/></linearGradient>`);
      node.setAttribute("fill", `url(#${id})`);
    });
  }
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const lockers = [
    { name: "Study Group", door: "#9db393", stick: [["snap", 14, 38, 46, -8], ["star", 62, 52, 30, 12], ["heart", 20, 68, 24, -10], ["rainbow", 54, 74, 34, 6]], items: [
      ["notes", "Lesson notes", "Sample: the one page summary I write before we meet, so nobody starts from a blank page."],
      ["jar", "Question jar", "Sample: every question goes in here first. We pull them out one by one, no judging."],
      ["photo", "Group photo", "Sample: the night everyone finally got the hard chapter."]
    ] },
    { name: "Lab Session", door: "#ee9f8a", stick: [["smile", 16, 40, 34, -12], ["pals", 46, 54, 48, 7], ["star", 20, 72, 26, 14], ["flower", 58, 76, 30, 0]], items: [
      ["checklist", "Session checklist", "Sample: what has to be ready before the class walks in."],
      ["mug", "Debugging mug", "Sample: refilled twice whenever an error refuses to leave."],
      ["pen", "Grading pen", "Sample: I write one thing that worked before anything that needs fixing."]
    ] },
    { name: "Tutorial Class", door: "#f3e1c8", stick: [["flower", 18, 40, 34, 0], ["snap", 40, 52, 48, 9], ["rainbow", 14, 72, 36, -8], ["heart", 60, 76, 24, 12]], items: [
      ["slides", "Slides", "Sample: fewer words, more pictures, one example everyone knows."],
      ["marker", "Board marker", "Sample: drawing it out usually works better than saying it again."],
      ["letter", "Thank you note", "Sample: a short message after an exam. I kept it."]
    ] },
    { name: "Next Class", door: "#bccdb0", stick: [["star", 24, 46, 30, -10], ["smile", 52, 62, 34, 10]], items: [] }
  ];
  if (real.length) lockers.forEach((locker) => {
    locker.items = real.filter((item) => item.kind === locker.name).map((item) => [item.mark || "notes", item.title, item.story || "", item.photo || ""]);
  });
  let lesson = 0;
  let trip = 0;
  let letters = 0;
  let inked = 0;
  let drag = null;
  let frame = 0;
  let wait = 0;
  let sayTimer = 0;
  let thanksTimer = 0;
  row.insertAdjacentHTML("afterbegin", lockers.map((locker, index) => `
  <div class="cl-locker" style="--door:${locker.door}">
    <div class="cl-inside" inert>
      ${locker.items.length
        ? locker.items.map((item, at) => `<button type="button" class="cl-item" data-locker="${index}" data-item="${at}"${at > 2 ? " hidden" : ""}><svg viewBox="0 0 80 80" aria-hidden="true">${icons[item[0]]}</svg><span>${item[1]}</span></button>`).join("") + (locker.items.length > 3 ? `<button type="button" class="cl-shut cl-more" data-page="0">Next ones</button>` : "")
        : `<p class="cl-soon">Coming soon</p>`}
      <button type="button" class="cl-shut">Close</button>
    </div>
    <button type="button" class="cl-door" aria-expanded="false" aria-label="Open the ${locker.name} locker">
      <span class="cl-num">0${index + 1}</span>
      <span class="cl-vents"></span>
      <b>${locker.name}</b>
      ${locker.stick.map(([art, x, y, width, turn]) => `<svg class="cl-sticker" viewBox="0 0 40 ${art === "snap" || art === "pals" ? 42 : 40}" style="left:${x}%;top:${y}%;width:${width}px;rotate:${turn}deg" aria-hidden="true">${stickers[art]}</svg>`).join("")}
      <span class="cl-lock"></span>
      <span class="cl-vents low"></span>
    </button>
  </div>`).join(""));
  paint(box);
  function speak(words, time = 2800) {
    clearTimeout(sayTimer);
    say.textContent = words;
    sayTimer = setTimeout(() => (say.textContent = "Drag on the board to erase it, ring the bell, open a locker."), time);
  }
  function wrap(text, width) {
    return text.split(" ").reduce((lines, word) => {
      const next = `${lines[lines.length - 1]} ${word}`.trim();
      if (pen.measureText(next).width > width && lines[lines.length - 1]) lines.push(word);
      else lines[lines.length - 1] = next;
      return lines;
    }, [""]);
  }
  function chalk(share = 1) {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const [heading, words] = lessons[lesson];
    const size = Math.min(34, width / 13);
    pen.globalCompositeOperation = "source-over";
    pen.clearRect(0, 0, width, height);
    pen.save();
    pen.beginPath();
    pen.rect(0, 0, width * share, height);
    pen.clip();
    pen.textAlign = "center";
    pen.textBaseline = "middle";
    pen.fillStyle = "#f6d97a";
    pen.font = `700 ${size * .72}px Gaegu, cursive`;
    pen.fillText(heading, width / 2, height * .2);
    pen.fillStyle = "#fbf7ea";
    pen.font = `700 ${size}px Gaegu, cursive`;
    wrap(words, width * .78).forEach((line, index, lines) => pen.fillText(line, width / 2, height * .54 + (index - (lines.length - 1) / 2) * size * 1.1));
    [[.1, .2, "#ee9f8a"], [.9, .78, "#bcd8ee"]].forEach(([x, y, color]) => {
      pen.fillStyle = color;
      pen.beginPath();
      for (let point = 0; point < 10; point += 1) {
        const reach = point % 2 ? 6 : 14;
        pen.lineTo(width * x + Math.sin((point * Math.PI) / 5) * reach, height * y - Math.cos((point * Math.PI) / 5) * reach);
      }
      pen.fill();
    });
    pen.restore();
    spoken.textContent = `${heading}. ${words}`;
  }
  function coverage() {
    const data = pen.getImageData(0, 0, canvas.width, canvas.height).data;
    let total = 0;
    for (let at = 3; at < data.length; at += 64) if (data[at] > 60) total += 1;
    return total;
  }
  function size() {
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    chalk();
    inked = coverage();
  }
  function write() {
    cancelAnimationFrame(frame);
    lesson = (lesson + 1) % lessons.length;
    teacher.classList.remove("pointing");
    void teacher.offsetWidth;
    teacher.classList.add("pointing");
    const began = performance.now();
    const step = (now) => {
      const share = still.matches ? 1 : Math.min(1, Math.max(0, now - began) / 1100);
      chalk(share);
      if (share < 1) frame = requestAnimationFrame(step);
      else {
        frame = 0;
        inked = coverage();
      }
    };
    frame = requestAnimationFrame(step);
  }
  function rub(from, to) {
    pen.globalCompositeOperation = "destination-out";
    pen.lineCap = "round";
    pen.lineWidth = 54;
    pen.beginPath();
    pen.moveTo(from.x, from.y);
    pen.lineTo(to.x + .1, to.y);
    pen.stroke();
  }
  function check() {
    if (frame || wait || coverage() > inked * .25) return;
    pen.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    wait = setTimeout(() => {
      wait = 0;
      write();
    }, 500);
  }
  function sweep() {
    if (frame || wait) return;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const path = [0, 1, 2, 3, 4, 5, 6].map((turn) => ({ x: turn % 2 ? width - 10 : 10, y: (height / 6) * turn }));
    const began = performance.now();
    let last = path[0];
    sound.click();
    const step = (now) => {
      const share = still.matches ? 1 : Math.min(1, Math.max(0, now - began) / 900);
      const reach = share * (path.length - 1);
      for (let turn = 1; turn <= Math.floor(reach); turn += 1) rub(path[turn - 1], path[turn]);
      const from = path[Math.floor(reach)];
      const to = path[Math.min(path.length - 1, Math.floor(reach) + 1)];
      const next = { x: from.x + (to.x - from.x) * (reach % 1), y: from.y + (to.y - from.y) * (reach % 1) };
      rub(from, next);
      last = next;
      if (share < 1) frame = requestAnimationFrame(step);
      else {
        frame = 0;
        pen.clearRect(0, 0, width, height);
        check();
      }
    };
    frame = requestAnimationFrame(step);
  }
  const point = (event) => {
    const area = canvas.getBoundingClientRect();
    return { x: event.clientX - area.left, y: event.clientY - area.top };
  };
  listen(canvas, "pointerdown", (event) => {
    if (frame || wait) return;
    drag = point(event);
    canvas.setPointerCapture(event.pointerId);
    rub(drag, drag);
  });
  listen(canvas, "pointermove", (event) => {
    if (!drag) return;
    const next = point(event);
    rub(drag, next);
    drag = next;
  });
  ["pointerup", "pointercancel"].forEach((kind) => listen(canvas, kind, () => {
    if (!drag) return;
    drag = null;
    check();
  }));
  listen(eraser, "click", sweep);
  listen(bell, "click", () => {
    sound.bell();
    bell.classList.remove("ringing");
    void bell.getBoundingClientRect();
    bell.classList.add("ringing");
    speak(sound.muted() ? "Sound is off. Turn it on to hear the bell." : "Ring ring! Class is starting.");
  });
  listen(row, "click", (event) => {
    const door = event.target.closest(".cl-door");
    const shut = event.target.closest(".cl-shut");
    const item = event.target.closest(".cl-item");
    if (door) {
      const locker = door.parentElement;
      const open = !locker.classList.contains("open");
      swing(locker, open);
      if (open) sound.pop();
      else sound.click();
    }
    if (shut) {
      swing(shut.closest(".cl-locker"), false);
      shut.closest(".cl-locker").querySelector(".cl-door").focus();
      sound.click();
    }
    if (item) {
      const locker = lockers[Number(item.dataset.locker)];
      const [icon, title, text, photo] = locker.items[Number(item.dataset.item)];
      dialog.querySelector(".cl-picture").innerHTML = photo ? `<img src="${photo}" alt="">` : icons[icon];
      dialog.querySelector(".cl-kind").textContent = locker.name;
      dialog.querySelector("h3").textContent = title;
      dialog.querySelector(".cl-text").textContent = text;
      paint(dialog);
      dialog.showModal();
      sound.pop();
    }
  });
  listen(row, "click", (event) => {
    const more = event.target.closest(".cl-more");
    if (!more) return;
    const tiles = [...more.closest(".cl-inside").querySelectorAll(".cl-item")];
    const page = (Number(more.dataset.page) + 1) % Math.ceil(tiles.length / 3);
    more.dataset.page = page;
    tiles.forEach((tile, at) => (tile.hidden = Math.floor(at / 3) !== page));
    paint(row);
    sound.click();
  });
  listen(box.querySelector(".cl-close"), "click", () => dialog.close());
  listen(dialog, "click", (event) => event.target === dialog && dialog.close());
  listen(box.querySelector(".cl-maildoor"), "click", () => speak(letters ? `${letters} paper ${letters > 1 ? "planes are" : "plane is"} waiting. Only Salsa opens this locker.` : "Salsa's mail locker. Fold a question and send it here."));
  function land() {
    letters += 1;
    count.textContent = letters;
    count.hidden = false;
    thanks.textContent = "Folded and delivered. Only Salsa reads this.";
    thanks.hidden = false;
    clearTimeout(thanksTimer);
    thanksTimer = setTimeout(() => (thanks.hidden = true), 4500);
    send.disabled = false;
    sound.ding();
    coraSay("Special delivery!");
  }
  const pause = (time) => new Promise((done) => setTimeout(done, time));
  async function fold(words) {
    const area = box.getBoundingClientRect();
    const from = form.getBoundingClientRect();
    const x = from.left + from.width / 2 - area.left - 75;
    const y = from.top - area.top + 30;
    const paper = document.createElement("span");
    paper.className = "cl-fold";
    paper.setAttribute("aria-hidden", "true");
    paper.style.left = `${x}px`;
    paper.style.top = `${y}px`;
    paper.innerHTML = `<span class="cl-sheet"></span><i class="cl-flap"></i><i class="cl-flap right"></i><svg viewBox="0 0 64 48"><path d="M2 22L62 2 40 46 28 30z" fill="#fffdf4"/><path d="M28 30L62 2 22 26z" fill="#e8dcc0"/><path d="M22 26l6 4-4 12z" fill="#d3bf97"/></svg>`;
    const sheet = paper.querySelector(".cl-sheet");
    sheet.textContent = words;
    box.append(paper);
    paint(paper);
    const half = "50% 0%, 50% 0%, 50% 0%, 100% 40%, 100% 100%, 50% 100%, 0% 100%, 0% 40%";
    const dart = "50% 0%, 50% 0%, 50% 0%, 70% 68%, 82% 100%, 50% 86%, 18% 100%, 30% 68%";
    await pause(420);
    sound.click();
    sheet.style.clipPath = `polygon(${half})`;
    sheet.style.color = "transparent";
    paper.querySelectorAll(".cl-flap").forEach((flap) => {
      const side = flap.classList.contains("right") ? 1 : -1;
      flap.animate([
        { opacity: 1, transform: "rotate3d(1, 0, 0, 0deg)" },
        { opacity: 1, transform: `rotate3d(${75 * side}, 72, 0, ${180 * side}deg)` }
      ], { duration: 600, easing: "ease-in-out", fill: "forwards" });
    });
    await pause(850);
    sound.click();
    paper.querySelectorAll(".cl-flap").forEach((flap) => flap.remove());
    await sheet.animate([{ clipPath: `polygon(${half})` }, { clipPath: `polygon(${dart})` }], { duration: 520, easing: "ease-in-out", fill: "forwards" }).finished;
    await pause(180);
    sheet.animate([{ opacity: 1 }, { opacity: 0, transform: "rotate(-60deg) scale(.6)" }], { duration: 300, fill: "forwards" });
    await paper.querySelector("svg").animate([{ opacity: 0, transform: "rotate(40deg) scale(.6)" }, { opacity: 1, transform: "rotate(0deg) scale(1)" }], { duration: 320, fill: "forwards" }).finished;
    await pause(150);
    paper.remove();
    return { x: x + 43, y: y + 66 };
  }
  async function fly(words) {
    const mine = trip;
    send.disabled = true;
    if (still.matches) return land();
    const start = await fold(words);
    if (mine !== trip) return;
    mail.scrollIntoView({ behavior: "smooth", block: "center" });
    const area = box.getBoundingClientRect();
    const to = mail.getBoundingClientRect();
    const end = { x: to.left + to.width / 2 - area.left - 32, y: to.top + to.height / 2 - area.top - 24 };
    const plane = document.createElement("span");
    plane.className = "cl-plane";
    plane.setAttribute("aria-hidden", "true");
    plane.innerHTML = `<svg viewBox="0 0 64 48"><path d="M2 22L62 2 40 46 28 30z" fill="#fffdf4"/><path d="M28 30L62 2 22 26z" fill="#e8dcc0"/><path d="M22 26l6 4-4 12z" fill="#d3bf97"/></svg>`;
    box.append(plane);
    paint(plane);
    sound.zoomIn();
    const flight = plane.animate([
      { transform: `translate(${start.x}px, ${start.y}px) rotate(0deg) scale(1.3)` },
      { transform: `translate(${start.x - 130}px, ${(start.y + end.y) / 2}px) rotate(-45deg) scale(1.2)`, offset: .35 },
      { transform: `translate(${end.x + 80}px, ${end.y - 110}px) rotate(12deg) scale(1.05)`, offset: .7 },
      { transform: `translate(${end.x}px, ${end.y}px) rotate(-8deg) scale(.8)` }
    ], { duration: 1900, easing: "ease-in-out", fill: "forwards" });
    await pause(1250);
    if (mine !== trip) return;
    mail.classList.add("open");
    sound.pop();
    await flight.finished;
    await plane.animate([{ opacity: 1 }, { opacity: 0, transform: `translate(${end.x}px, ${end.y + 30}px) rotate(-8deg) scale(.2)` }], { duration: 450, fill: "forwards" }).finished;
    plane.remove();
    await pause(650);
    if (mine !== trip) return;
    mail.classList.remove("open");
    sound.click();
    land();
  }
  listen(form, "submit", (event) => {
    event.preventDefault();
    const words = form.elements.question.value.trim();
    if (!words) return form.elements.question.focus();
    if (send.disabled) return;
    form.reset();
    fly(words);
  });
  listen(window, "resize", () => {
    if (!box.hidden && canvas.clientWidth && Math.abs(canvas.width - canvas.clientWidth * (window.devicePixelRatio || 1)) > 2) size();
  });
  return {
    open(key) {
      box.hidden = key !== "classroom";
      if (dialog.open) dialog.close();
      cancelAnimationFrame(frame);
      clearTimeout(wait);
      clearTimeout(sayTimer);
      frame = 0;
      wait = 0;
      drag = null;
      box.querySelectorAll(".cl-plane, .cl-fold").forEach((plane) => plane.remove());
      trip += 1;
      send.disabled = false;
      mail.classList.remove("open");
      row.querySelectorAll(".cl-locker").forEach((locker) => swing(locker, false));
      if (box.hidden) return;
      thanks.hidden = true;
      form.reset();
      speak("Drag on the board to erase it, ring the bell, open a locker.");
      requestAnimationFrame(() => document.fonts.load("700 30px Gaegu").then(size, size));
    }
  };
}
