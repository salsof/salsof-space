const Cafe = (() => {
  const cups = {
    matcha: '<svg viewBox="0 0 64 72" aria-hidden="true"><path d="M40 4 L34 30" stroke="#e8789a" stroke-width="5" stroke-linecap="round"/><path d="M12 18 H52 L46 66 Q45 70 40 70 H24 Q19 70 18 66 Z" fill="#f6fbfd"/><path d="M15 32 H49 L45 64 Q44 67 40 67 H24 Q20 67 19 64 Z" fill="#a9cd8f"/><path d="M15 32 H49 L47 46 Q32 54 17 46 Z" fill="#f4f7e4"/><rect x="21" y="26" width="10" height="10" rx="3" fill="#fff" opacity=".85" transform="rotate(-12 26 31)"/><rect x="34" y="30" width="9" height="9" rx="3" fill="#fff" opacity=".7" transform="rotate(16 38 34)"/></svg>',
    chamomile: '<svg viewBox="0 0 64 72" aria-hidden="true"><path d="M24 24 q-6 -8 0 -16 M36 24 q-6 -8 0 -16" stroke="#d9c6b4" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="30" cy="66" rx="28" ry="5" fill="#e3d6f4"/><path d="M50 40 q14 0 8 12 q-4 6 -12 6" stroke="#cdbbf0" stroke-width="5" fill="none"/><path d="M8 32 H52 Q52 64 30 64 Q8 64 8 32 Z" fill="#cdbbf0"/><ellipse cx="30" cy="32" rx="22" ry="5" fill="#f6dd8d"/><g fill="#fff"><circle cx="30" cy="44" r="4"/><circle cx="30" cy="54" r="4"/><circle cx="25" cy="49" r="4"/><circle cx="35" cy="49" r="4"/></g><circle cx="30" cy="49" r="3.5" fill="#f3bd4a"/></svg>',
    chocolate: '<svg viewBox="0 0 64 72" aria-hidden="true"><path d="M22 22 q-6 -8 0 -16 M38 22 q-6 -8 0 -16" stroke="#d9c6b4" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M48 40 q14 0 10 12 q-3 8 -13 7" stroke="#f2a9bd" stroke-width="6" fill="none"/><path d="M8 30 H50 V60 Q50 68 40 68 H18 Q8 68 8 60 Z" fill="#f2a9bd"/><ellipse cx="29" cy="30" rx="21" ry="6" fill="#8a5644"/><rect x="18" y="24" width="10" height="8" rx="3" fill="#fff7ee" transform="rotate(-14 23 28)"/><rect x="31" y="25" width="10" height="8" rx="3" fill="#ffe3ea" transform="rotate(12 36 29)"/></svg>'
  };

  const drinks = {
    matcha: {
      name: "Iced Matcha",
      format: "card",
      kind: "A fun fact about me",
      stories: [
        { title: "The matcha order", beats: ["I can plan a whole group project in ten minutes.", "Picking a drink takes me twenty.", "Then I order matcha anyway."] },
        { title: "A tiny habit", beats: ["I name my folders very carefully.", "I sort them by year, then by course.", "Then I save everything to Downloads."] }
      ]
    },
    chamomile: {
      name: "Chamomile Tea",
      format: "postcard",
      kind: "A story that built me",
      stories: [
        { title: "The first time I led", beats: ["I thought a leader had to have every answer.", "Halfway through, I started asking, “What do you need?”", "That question took us further than any plan of mine."] },
        { title: "The one we didn’t win", beats: ["We practiced for weeks and missed the final.", "It stung for a whole evening.", "Then we wrote down what to change, and the next try felt lighter."] }
      ]
    },
    chocolate: {
      name: "Hot Chocolate",
      format: "postcard",
      kind: "A short story",
      stories: [
        { title: "Rain and a deadline", beats: ["It was pouring, the Wi-Fi gave up, and the file was due at midnight.", "Four of us shared one phone hotspot.", "We sent it with two minutes left and laughed all the way home."] },
        { title: "The wrong room", beats: ["I once walked confidently into the wrong class.", "I was too shy to leave, so I took notes.", "Honestly, they were pretty good notes."] }
      ]
    }
  };

  const reactions = [["🥰", "Love it"], ["😂", "Funny"], ["🥺", "Touching"], ["👏", "Proud of you"], ["☕", "Same here"]];
  const spots = { matcha: "left", chamomile: "middle", chocolate: "right" };

  const section = document.querySelector("#cafe");
  const menu = document.querySelector("#menu");
  const brewing = document.querySelector("#brewing");
  const served = document.querySelector("#served");
  const initials = document.querySelector("#initials");
  const guest = document.querySelector("#receipt-guest");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const bar = document.querySelector("#reactions");
  const burst = document.querySelector("#burst");
  const noteForm = document.querySelector("#note-form");
  const note = document.querySelector("#note");
  const pinned = document.querySelector("#receipt-note");
  const reacted = document.querySelector("#receipt-reactions");
  const turns = {};
  let current = null;
  let timer = 0;
  let dealTimer = 0;

  function make(tag, name, text) {
    const node = document.createElement(tag);
    if (name) node.className = name;
    if (text) node.textContent = text;
    return node;
  }

  const renderers = {
    card({ title, beats }) {
      const flip = make("button", "flip-card");
      const inner = make("span", "flip-inner");
      const front = make("span", "face front");
      const back = make("span", "face back", beats.join(" "));
      flip.type = "button";
      flip.setAttribute("aria-pressed", "false");
      front.innerHTML = cups[current.key];
      front.append(make("strong", "", title), make("em", "", "Tap to flip"));
      inner.append(front, back);
      flip.append(inner);
      flip.addEventListener("click", () => flip.setAttribute("aria-pressed", String(flip.getAttribute("aria-pressed") !== "true")));
      return [flip];
    },
    postcard({ title, beats }) {
      const post = make("div", "postcard");
      const photo = make("div", "photo");
      const words = make("div", "words");
      photo.innerHTML = cups[current.key];
      photo.append(make("em", "", "Your photo goes here"));
      words.append(make("strong", "", title), make("p", "", beats.join(" ")), make("span", "stamp", "Salsof"));
      post.append(photo, words);
      return [post];
    }
  };

  function paint() {
    const story = document.querySelector("#story");
    const { format } = drinks[current.key];
    story.dataset.drink = current.key;
    story.replaceChildren(make("span", "sample", "Sample story"), ...renderers[format](current.story));
  }

  function count() {
    let orders = 0;
    try {
      orders = Number(localStorage.getItem("salsof-orders")) || 0;
    } catch {}
    orders += 1;
    try {
      localStorage.setItem("salsof-orders", String(orders));
    } catch {}
    return String(orders).padStart(2, "0");
  }

  function sign() {
    guest.textContent = initials.value.trim().toUpperCase() || "Anonymous";
  }

  function tally() {
    const chosen = [...bar.querySelectorAll('[aria-pressed="true"]')].map((button) => button.textContent);
    reacted.textContent = `Reactions: ${chosen.join(" ")}`;
    reacted.hidden = !chosen.length;
  }

  function float(emoji) {
    if (calm) return;
    for (let i = 0; i < 6; i += 1) {
      const bit = make("span", "", emoji);
      bit.style.left = `${10 + Math.random() * 80}%`;
      bit.style.animationDelay = `${i * 0.08}s`;
      bit.addEventListener("animationend", () => bit.remove());
      burst.append(bit);
    }
  }

  function clearFeedback() {
    bar.querySelectorAll("button").forEach((button) => button.setAttribute("aria-pressed", "false"));
    burst.replaceChildren();
    note.value = "";
    pinned.hidden = true;
    reacted.hidden = true;
  }

  function serve(key) {
    const drink = drinks[key];
    const turn = turns[key] ?? 0;
    turns[key] = turn + 1;
    current = { key, story: drink.stories[turn % drink.stories.length] };
    clearFeedback();
    document.querySelector("#receipt-number").textContent = `Paw No. ${count()}`;
    document.querySelector("#receipt-time").textContent = new Date().toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
    document.querySelector("#receipt-item").textContent = `1 × ${drink.name}`;
    document.querySelector("#receipt-kind").textContent = drink.kind;
    sign();
    brewing.hidden = true;
    served.hidden = false;
    paint();
    Sound.click();
    Cora.say("Here you go. Enjoy!");
    served.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
  }

  function mark(key) {
    menu.querySelectorAll("button").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.drink === key)));
    menu.classList.toggle("picked", Boolean(key));
  }

  function order(key) {
    clearTimeout(timer);
    served.hidden = true;
    brewing.hidden = false;
    document.querySelector("#brewing-cup").innerHTML = cups[key];
    document.querySelector("#brewing-text").textContent = `Making your ${drinks[key].name.toLowerCase()}…`;
    mark(key);
    Sound.click();
    brewing.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
    timer = setTimeout(() => serve(key), calm ? 0 : 1400);
  }

  function deal(wait) {
    clearTimeout(dealTimer);
    menu.classList.add("stacked");
    dealTimer = setTimeout(() => menu.classList.remove("stacked"), calm ? 0 : wait);
  }

  function lean(button, event) {
    if (calm || event.pointerType !== "mouse") return;
    const box = button.getBoundingClientRect();
    button.style.setProperty("--tilt-x", `${((event.clientY - box.top) / box.height - 0.5) * -16}deg`);
    button.style.setProperty("--tilt-y", `${((event.clientX - box.left) / box.width - 0.5) * 16}deg`);
  }

  Object.entries(drinks).forEach(([key, drink]) => {
    const button = make("button", `pick ${spots[key]}`);
    button.type = "button";
    button.dataset.drink = key;
    button.setAttribute("aria-pressed", "false");
    button.innerHTML = `<span class="paper">${cups[key]}<strong>${drink.name}</strong><span>${drink.kind}</span></span>`;
    button.addEventListener("click", () => order(key));
    button.addEventListener("pointermove", (event) => lean(button, event));
    button.addEventListener("pointerleave", () => button.removeAttribute("style"));
    menu.append(button);
  });

  reactions.forEach(([emoji, label]) => {
    const button = make("button", "", emoji);
    button.type = "button";
    button.title = label;
    button.setAttribute("aria-label", label);
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      const on = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", String(on));
      tally();
      Sound.click();
      if (on) {
        float(emoji);
        Cora.say("Aww, noted!");
      }
    });
    bar.append(button);
  });

  document.querySelector("#shuffle").addEventListener("click", () => {
    clearTimeout(timer);
    brewing.hidden = true;
    served.hidden = true;
    mark("");
    [...menu.children].sort(() => Math.random() - 0.5).forEach((button, i) => {
      button.classList.remove("left", "middle", "right");
      button.classList.add(["left", "middle", "right"][i]);
    });
    Sound.click();
    deal(550);
  });

  initials.addEventListener("input", sign);
  noteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = note.value.trim();
    pinned.textContent = `Comment: ${text}`;
    pinned.hidden = !text;
    if (text) Cora.say("Pinned to your receipt!");
  });

  return {
    open(key) {
      clearTimeout(timer);
      section.hidden = key !== "cafe";
      brewing.hidden = true;
      served.hidden = true;
      initials.value = "";
      current = null;
      clearFeedback();
      mark("");
      if (key === "cafe") deal(900);
    }
  };
})();
