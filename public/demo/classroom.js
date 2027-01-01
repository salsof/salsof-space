const Classroom = (() => {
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

  function blend(hex, other, share) {
    const full = (value) => (value.length === 4 ? value.replace(/[0-9a-f]/gi, "$&$&") : value);
    const from = full(hex);
    const to = full(other);
    return "#" + [1, 3, 5].map((at) => Math.round(parseInt(from.slice(at, at + 2), 16) * (1 - share) + parseInt(to.slice(at, at + 2), 16) * share).toString(16).padStart(2, "0")).join("");
  }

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

  const icons = {
    notes: `<rect x="16" y="10" width="50" height="62" rx="7" fill="#8a5d45"/><rect x="20" y="12" width="44" height="56" rx="5" fill="#fff8e7"/><g fill="#9db393"><rect x="30" y="24" width="28" height="4" rx="2"/><rect x="30" y="34" width="26" height="4" rx="2"/><rect x="30" y="44" width="28" height="4" rx="2"/><rect x="30" y="54" width="18" height="4" rx="2"/></g><rect x="29" y="32" width="24" height="8" rx="3" fill="#f6d97a" opacity=".6"/><g fill="#8a5d45"><circle cx="18" cy="20" r="4"/><circle cx="18" cy="32" r="4"/><circle cx="18" cy="44" r="4"/><circle cx="18" cy="56" r="4"/></g><path d="M50 8h10v22l-5-6-5 6z" fill="#ee9f8a"/>`,
    jar: `<rect x="17" y="22" width="46" height="52" rx="15" fill="#cfe3e0"/><rect x="23" y="12" width="34" height="14" rx="5" fill="#8a5d45"/><rect x="21" y="22" width="38" height="6" rx="3" fill="#b8d3cf"/><rect x="24" y="52" width="17" height="15" rx="3" fill="#f6d97a" transform="rotate(-12 32 60)"/><rect x="40" y="54" width="16" height="14" rx="3" fill="#ee9f8a" transform="rotate(10 48 61)"/><rect x="32" y="45" width="15" height="13" rx="3" fill="#fff8e7" transform="rotate(5 40 51)"/><rect x="27" y="32" width="26" height="12" rx="4" fill="#fff8e7"/><g fill="#dc7c68"><circle cx="34" cy="38" r="2.500"/><circle cx="40" cy="38" r="2.500"/><circle cx="46" cy="38" r="2.500"/></g><rect x="22" y="30" width="4" height="30" rx="2" fill="#fff" opacity=".7"/>`,
    photo: `<rect x="12" y="14" width="56" height="60" rx="4" fill="#fff"/><rect x="17" y="19" width="46" height="40" fill="#bcd8ee"/><circle cx="52" cy="29" r="6" fill="#f6d97a"/><path d="M17 59V48q14-12 26-2 10-8 20-1v14z" fill="#9db393"/><g fill="#4a352c"><circle cx="29" cy="42" r="6"/><circle cx="43" cy="40" r="6"/></g><g fill="#f2cda0"><circle cx="29" cy="43" r="3.500"/><circle cx="43" cy="41" r="3.500"/></g><path d="M22 59q0-12 7-12t7 12z" fill="#ee9f8a"/><path d="M36 59q0-14 7-14t7 14z" fill="#dc7c68"/><rect x="27" y="65" width="26" height="4" rx="2" fill="#cbb89e"/><circle cx="40" cy="14" r="6" fill="#718b6d"/>`,
    mug: `<ellipse cx="38" cy="71" rx="30" ry="6" fill="#8a5d45"/><path d="M16 32h40v26q0 12-12 12H28q-12 0-12-12z" fill="#ee9f8a"/><path d="M54 38h5q12 0 12 11t-16 13v-8q9-1 9-6t-5-4h-5z" fill="#ee9f8a"/><ellipse cx="36" cy="32" rx="20" ry="5" fill="#fff8e7"/><ellipse cx="36" cy="33" rx="16" ry="3" fill="#8a5d45"/><path d="M29 44l-9 8 9 8v-5l-4-3 4-3zM43 44l9 8-9 8v-5l4-3-4-3zM37 43h4l-5 19h-4z" fill="#fff8e7"/><path d="M27 8q7 8 0 17h5q8-9 0-17zM41 6q7 9 0 19h5q8-10 0-19z" fill="#fff8e7"/>`,
    checklist: `<rect x="15" y="12" width="50" height="62" rx="7" fill="#8a5d45"/><rect x="20" y="18" width="40" height="51" rx="3" fill="#fff8e7"/><rect x="29" y="7" width="22" height="14" rx="5" fill="#e2b36a"/><circle cx="40" cy="12" r="3" fill="#8a5d45"/>${[28, 41, 54].map((y) => `<rect x="25" y="${y}" width="10" height="10" rx="3" fill="#718b6d"/><path d="M27 ${y + 5}l2-2 1.500 1.500 3.500-4 2 2-5.500 6z" fill="#fff"/><rect x="39" y="${y + 1}" width="17" height="3.500" rx="1.700" fill="#8a5d45"/><rect x="39" y="${y + 6.500}" width="11" height="3" rx="1.500" fill="#e0ccb0"/>`).join("")}`,
    pen: `<rect x="12" y="14" width="42" height="56" rx="4" fill="#fff8e7" transform="rotate(-8 33 42)"/><g fill="#cbb89e" transform="rotate(-8 33 42)"><rect x="19" y="26" width="28" height="3.500" rx="1.700"/><rect x="19" y="35" width="24" height="3.500" rx="1.700"/><rect x="19" y="44" width="28" height="3.500" rx="1.700"/></g><path d="M31 50l5 11 12 1-9 8 3 12-11-7-11 7 3-12-9-8 12-1z" fill="#f6d97a" transform="translate(-2 -6) scale(.9)"/><g transform="rotate(38 56 42)"><rect x="49" y="8" width="14" height="50" rx="5" fill="#dc7c68"/><rect x="49" y="17" width="14" height="6" fill="#fff8e7"/><rect x="60" y="11" width="5" height="22" rx="2.500" fill="#e2b36a"/><path d="M49 58h14l-7 15z" fill="#f2cda0"/><path d="M53.500 68h5L56 74z" fill="#4a352c"/></g>`,
    slides: `<rect x="10" y="14" width="60" height="42" rx="6" fill="#8a5d45"/><rect x="14" y="18" width="52" height="34" rx="3" fill="#fff8e7"/><rect x="19" y="23" width="20" height="4" rx="2" fill="#8a5d45"/><rect x="20" y="38" width="7" height="10" rx="1.500" fill="#9db393"/><rect x="30" y="33" width="7" height="15" rx="1.500" fill="#e2b36a"/><rect x="40" y="29" width="7" height="19" rx="1.500" fill="#ee9f8a"/><circle cx="56" cy="34" r="8" fill="#bcd8ee"/><path d="M56 34v-8q8 0 8 8z" fill="#dc7c68"/><path d="M4 58h72q-1 9-9 9H13q-8 0-9-9z" fill="#8a5d45"/><rect x="32" y="58" width="16" height="3" rx="1.500" fill="#8a5d45"/>`,
    marker: `<rect x="8" y="50" width="64" height="24" rx="7" fill="#fff8e7"/><path d="M16 66q6-12 12-4t12-2q6-8 12 0t12-4v5q-6 12-12 4t-12 2q-6 8-12 0t-12 4z" fill="#718b6d"/><g transform="rotate(-30 36 26)"><rect x="8" y="18" width="40" height="15" rx="5" fill="#718b6d"/><rect x="48" y="18" width="16" height="15" rx="5" fill="#5d755a"/><rect x="15" y="18" width="8" height="15" fill="#fff8e7"/></g><g transform="rotate(20 52 34)"><rect x="34" y="34" width="32" height="12" rx="4" fill="#ee9f8a"/><rect x="66" y="34" width="11" height="12" rx="4" fill="#dc7c68"/></g>`,
    letter: `<rect x="10" y="32" width="60" height="42" rx="7" fill="#f2dfc0"/><rect x="18" y="10" width="44" height="46" rx="4" fill="#fff" transform="rotate(-5 40 33)"/><g fill="#cbb89e" transform="rotate(-5 40 33)"><rect x="25" y="20" width="30" height="3.500" rx="1.700"/><rect x="25" y="28" width="26" height="3.500" rx="1.700"/><rect x="25" y="36" width="30" height="3.500" rx="1.700"/></g><path d="M10 40l30 20 30-20v27q0 7-7 7H17q-7 0-7-7z" fill="#fff8e7"/><path d="M40 71c-15-9-10-22 0-13 10-9 15 4 0 13z" fill="#dc7c68"/>`
  };

  const stickers = {
    star: `<path d="M20 2l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1z" fill="#f6d97a"/>`,
    heart: `<path d="M20 36C-8 18 6-4 20 11 34-4 48 18 20 36z" fill="#dc7c68"/>`,
    flower: `<g fill="#fff8e7"><circle cx="20" cy="9" r="8"/><circle cx="31" cy="17" r="8"/><circle cx="27" cy="30" r="8"/><circle cx="13" cy="30" r="8"/><circle cx="9" cy="17" r="8"/></g><circle cx="20" cy="21" r="7" fill="#e2b36a"/>`,
    smile: `<circle cx="20" cy="20" r="18" fill="#f6d97a"/><circle cx="14" cy="16" r="2.500" fill="#4a352c"/><circle cx="26" cy="16" r="2.500" fill="#4a352c"/><path d="M11 23q9 14 18 0z" fill="#4a352c"/>`,
    rainbow: `<path d="M2 32a18 18 0 0 1 36 0h-6a12 12 0 0 0-24 0z" fill="#ee9f8a"/><path d="M8 32a12 12 0 0 1 24 0h-6a6 6 0 0 0-12 0z" fill="#f6d97a"/><path d="M14 32a6 6 0 0 1 12 0z" fill="#bcd8ee"/>`,
    snap: `<rect x="3" y="4" width="34" height="36" rx="3" fill="#fff"/><rect x="6" y="7" width="28" height="24" fill="#bcd8ee"/><path d="M6 31v-7q9-8 16-1 6-5 12 0v8z" fill="#718b6d"/><circle cx="26" cy="14" r="4" fill="#f6d97a"/><circle cx="20" cy="4" r="4" fill="#dc7c68"/>`,
    pals: `<rect x="3" y="4" width="34" height="36" rx="3" fill="#fff"/><rect x="6" y="7" width="28" height="24" fill="#f7d9c4"/><circle cx="15" cy="17" r="6" fill="#4a352c"/><circle cx="26" cy="19" r="5" fill="#8a5d45"/><path d="M7 31q0-11 8-11t8 11z" fill="#718b6d"/><path d="M20 31q0-9 6-9t7 9z" fill="#ee9f8a"/><circle cx="20" cy="4" r="4" fill="#718b6d"/>`
  };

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

  const lessons = [
    ["Today's lesson", "Nobody asks a silly question."],
    ["Reminder", "Try first, then ask. Both count."],
    ["Note to self", "If I can explain it simply, I got it."],
    ["Homework", "Teach one thing to one friend."]
  ];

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
          ? locker.items.map((item, at) => `<button type="button" class="cl-item" data-locker="${index}" data-item="${at}"><svg viewBox="0 0 80 80" aria-hidden="true">${icons[item[0]]}</svg><span>${item[1]}</span></button>`).join("")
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

  function swing(locker, open) {
    locker.classList.toggle("open", open);
    locker.querySelector(".cl-door").setAttribute("aria-expanded", String(open));
    locker.querySelector(".cl-inside").inert = !open;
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
    Sound.click();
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

  canvas.addEventListener("pointerdown", (event) => {
    if (frame || wait) return;
    drag = point(event);
    canvas.setPointerCapture(event.pointerId);
    rub(drag, drag);
  });
  canvas.addEventListener("pointermove", (event) => {
    if (!drag) return;
    const next = point(event);
    rub(drag, next);
    drag = next;
  });
  ["pointerup", "pointercancel"].forEach((kind) => canvas.addEventListener(kind, () => {
    if (!drag) return;
    drag = null;
    check();
  }));
  eraser.addEventListener("click", sweep);

  bell.addEventListener("click", () => {
    Sound.bell();
    bell.classList.remove("ringing");
    void bell.getBoundingClientRect();
    bell.classList.add("ringing");
    speak(Sound.muted ? "Sound is off. Turn it on to hear the bell." : "Ring ring! Class is starting.");
  });

  row.addEventListener("click", (event) => {
    const door = event.target.closest(".cl-door");
    const shut = event.target.closest(".cl-shut");
    const item = event.target.closest(".cl-item");
    if (door) {
      const locker = door.parentElement;
      const open = !locker.classList.contains("open");
      swing(locker, open);
      if (open) Sound.pop();
      else Sound.click();
    }
    if (shut) {
      swing(shut.closest(".cl-locker"), false);
      shut.closest(".cl-locker").querySelector(".cl-door").focus();
      Sound.click();
    }
    if (item) {
      const locker = lockers[Number(item.dataset.locker)];
      const [icon, title, text] = locker.items[Number(item.dataset.item)];
      dialog.querySelector(".cl-picture").innerHTML = icons[icon];
      dialog.querySelector(".cl-kind").textContent = locker.name;
      dialog.querySelector("h3").textContent = title;
      dialog.querySelector(".cl-text").textContent = text;
      paint(dialog);
      dialog.showModal();
      Sound.pop();
    }
  });
  box.querySelector(".cl-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => event.target === dialog && dialog.close());
  box.querySelector(".cl-maildoor").addEventListener("click", () => speak(letters ? `${letters} paper ${letters > 1 ? "planes are" : "plane is"} waiting. Only Salsa opens this locker.` : "Salsa's mail locker. Fold a question and send it here."));

  function land() {
    letters += 1;
    count.textContent = letters;
    count.hidden = false;
    thanks.textContent = "Folded and delivered. Only Salsa reads this.";
    thanks.hidden = false;
    clearTimeout(thanksTimer);
    thanksTimer = setTimeout(() => (thanks.hidden = true), 4500);
    send.disabled = false;
    Sound.ding();
    Cora.say("Special delivery!");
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
    Sound.click();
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
    Sound.click();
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
    Sound.zoomIn();
    const flight = plane.animate([
      { transform: `translate(${start.x}px, ${start.y}px) rotate(0deg) scale(1.3)` },
      { transform: `translate(${start.x - 130}px, ${(start.y + end.y) / 2}px) rotate(-45deg) scale(1.2)`, offset: .35 },
      { transform: `translate(${end.x + 80}px, ${end.y - 110}px) rotate(12deg) scale(1.05)`, offset: .7 },
      { transform: `translate(${end.x}px, ${end.y}px) rotate(-8deg) scale(.8)` }
    ], { duration: 1900, easing: "ease-in-out", fill: "forwards" });
    await pause(1250);
    if (mine !== trip) return;
    mail.classList.add("open");
    Sound.pop();
    await flight.finished;
    await plane.animate([{ opacity: 1 }, { opacity: 0, transform: `translate(${end.x}px, ${end.y + 30}px) rotate(-8deg) scale(.2)` }], { duration: 450, fill: "forwards" }).finished;
    plane.remove();
    await pause(650);
    if (mine !== trip) return;
    mail.classList.remove("open");
    Sound.click();
    land();
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const words = form.elements.question.value.trim();
    if (!words) return form.elements.question.focus();
    if (send.disabled) return;
    form.reset();
    fly(words);
  });

  addEventListener("resize", () => {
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
})();
