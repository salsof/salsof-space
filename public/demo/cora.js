const lines = {
  rooftop: "Make a wish up here!",
  memory: "I am the curator tonight.",
  bottles: "Shh, some are secrets.",
  renovation: "Careful, wet paint!",
  trophy: "Shiny! Ask for the stories.",
  about: "All about my human!",
  classroom: "Class is in session.",
  screening: "Did someone say popcorn?",
  reading: "Quiet zone. I might nap.",
  mixtape: "Pick a song with me!",
  clay: "I fit in the box. I am the gift.",
  bites: "All aboard. Wake me for snacks.",
  yoga: "Breathe in, breathe out.",
  trail: "Walkies!",
  work: "Passport, please!",
  study: "Pull a drawer. I'll supervise.",
  workshop: "Lift a dome, peek inside!",
  team: "Meet the teams!",
  cafe: "What can I get you?",
  lobby: "Welcome, welcome!",
  staff: "Do you have a key?"
};

const Cora = (() => {
  const box = document.querySelector("#cora");
  const pet = document.querySelector("#pet");
  const image = document.querySelector("#cora-image");
  const tail = document.querySelector("#cora-tail");
  const bubble = document.querySelector("#bubble");
  const chat = document.querySelector("#chat");
  const words = document.querySelector("#chat-text");
  const choices = document.querySelector("#chat-options");
  const treats = {
    "Bone biscuit": ['<path d="M15 19h18a7 7 0 1 1 8 8a7 7 0 1 1-8 8H15a7 7 0 1 1-8-8a7 7 0 1 1 8-8z" fill="#d99a5b"/>', "Crunchy! Ten out of ten."],
    "Strawberry": ['<path d="M24 45C10 36 6 26 8 19c3-7 12-6 16-2c4-4 13-5 16 2c2 7-2 17-16 26z" fill="#e8607a"/><path d="M13 12l8 2l3-9l3 9l8-2l-5 8H18z" fill="#76a36f"/>', "Juicy! My tail can't stop wagging."],
    "Salmon bite": ['<path d="M6 30q4-18 24-17q14 2 12 14q-4 14-22 11Q8 36 6 30z" fill="#f59a7a"/><path d="M15 22q9 8 8 16M25 17q9 9 8 20" fill="none" stroke="#ffd9c7" stroke-width="3" stroke-linecap="round"/>', "Fancy! You really know me."]
  };
  let fed = 0;
  const poses = { sit: "cora-body", tilt: "cora-tilt", run: "cora-jump", sleep: "cora-sleep" };
  const night = () => document.documentElement.dataset.theme === "night";
  let speechTimer = 0;
  let poseTimer = 0;
  let idleTimer = 0;
  let asleep = false;
  let barks = 0;

  function pose(name) {
    image.src = `img/${poses[name]}.webp`;
    tail.hidden = name !== "sit";
    box.dataset.pose = name;
  }

  function say(text, time = 2600) {
    clearTimeout(speechTimer);
    if (!chat.hidden) return;
    bubble.textContent = text;
    bubble.hidden = false;
    speechTimer = setTimeout(() => (bubble.hidden = true), time);
  }

  function act(name, time) {
    clearTimeout(poseTimer);
    pose(name);
    poseTimer = setTimeout(() => pose("sit"), time);
  }

  function idle() {
    if (night()) {
      asleep = true;
      pose("sleep");
      say("zzz", 4000);
      return;
    }
    Sound.bark();
    say("Woof!", 1800);
    barks += 1;
    idleTimer = setTimeout(idle, Math.min(30000 * barks, 120000));
  }

  function wake() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(idle, 10000);
    barks = 0;
    if (!asleep) return;
    asleep = false;
    bubble.hidden = true;
    pose("sit");
  }

  function hearts() {
    for (let i = 0; i < 4; i += 1) {
      const heart = document.createElement("span");
      heart.className = "heart";
      heart.textContent = "♥";
      heart.style.left = `${15 + i * 22}%`;
      heart.style.animationDelay = `${i * 0.12}s`;
      heart.addEventListener("animationend", () => heart.remove());
      box.append(heart);
    }
  }

  function jump() {
    box.classList.remove("jump");
    void box.offsetWidth;
    box.classList.add("jump");
  }

  function talk(text, options, links = []) {
    words.textContent = text;
    const list = links.map(([label, value, href]) => {
      const link = document.createElement("a");
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener";
      const name = document.createElement("strong");
      name.textContent = label;
      link.append(name, value);
      return link;
    });
    const buttons = options.map(([label, run, tone]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      if (tone) button.dataset.tone = tone;
      button.addEventListener("click", () => {
        wake();
        Sound.click();
        run();
      });
      return button;
    });
    choices.replaceChildren(...list, ...buttons);
    chat.scrollTop = 0;
  }

  function visit(key) {
    shut();
    const open = document.querySelector("#room");
    if (open.hidden) enter(document.querySelector(`.spot[data-room="${key}"]`));
    else go(key);
  }

  const back = ["Back", () => menu("Anything else I can help with?"), "quiet"];

  function menu(text) {
    talk(text, [
      ["Explore with me", explore],
      ["Find something fast", find],
      ["Give Cora a treat", () => snack("Snack time?! Pick one for me.")]
    ]);
  }

  function explore() {
    talk("Yay! What are you in the mood for?", [
      ["Get to know Salsa", () => suggest(["about", "cafe", "journey"])],
      ["See what she has done", () => suggest(["work", "workshop", "trophy", "team", "study"])],
      ["Something chill and fun", () => suggest(["mixtape", "screening", "rooftop", "trail", "clay", "bites"])],
      back
    ]);
  }

  function suggest(keys, index = Math.floor(Math.random() * keys.length)) {
    const key = keys[index % keys.length];
    talk(`How about ${rooms[key][0]}? ${rooms[key][1]}`, [
      ["Take me there", () => visit(key)],
      ["Show me another", () => suggest(keys, index + 1)],
      back
    ]);
  }

  function find() {
    talk("Sure! What do you need?", [
      ["Contact Salsa", contact],
      ["Projects", () => visit("workshop")],
      ["Work experience", () => visit("work")],
      ["Organisations", () => visit("team")],
      ["Book a chat with her", () => visit("treehouse")],
      back
    ]);
  }

  function contact() {
    talk("Here you go. Say hi to her!", [back], [
      ["Email", "salsabilashofiyaaa@gmail.com", "mailto:salsabilashofiyaaa@gmail.com"],
      ["LinkedIn", "salsabilashofiyah", "https://id.linkedin.com/in/salsabilashofiyah"],
      ["LINE ID", "salsabilashofiyaa", "https://line.me/ti/p/~salsabilashofiyaa"]
    ]);
  }

  function snack(text) {
    talk(text, [
      ...Object.keys(treats).map((name) => [name, () => feed(name)]),
      back
    ]);
  }

  function feed(name) {
    const treat = document.createElement("span");
    treat.className = "treat";
    treat.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true">${treats[name][0]}</svg>`;
    treat.addEventListener("animationend", () => {
      treat.remove();
      act("tilt", 1600);
      jump();
      hearts();
      Sound.bark();
    });
    box.append(treat);
    fed += 1;
    snack(fed > 4 ? "I am so full now. A tiny nap sounds perfect." : treats[name][1]);
  }

  function greet() {
    bubble.hidden = true;
    chat.hidden = false;
    menu("Hehe, that tickles! Hi, nice to meet you. I'm Cora, your guide around here.");
  }

  function shut() {
    chat.hidden = true;
  }

  pet.addEventListener("click", (event) => {
    wake();
    act("tilt", 1600);
    Sound.bark();
    hearts();
    if (!chat.hidden) return shut();
    greet();
    if (event.detail === 0) choices.querySelector("button").focus();
  });
  document.querySelector("#chat-close").addEventListener("click", () => {
    shut();
    pet.focus({ preventScroll: true });
  });
  addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || chat.hidden) return;
    event.stopImmediatePropagation();
    shut();
  }, true);
  addEventListener("pointerdown", (event) => {
    if (!event.target.closest("#chat, #cora")) shut();
  }, { passive: true });

  addEventListener("pointermove", wake, { passive: true });
  addEventListener("pointerdown", wake, { passive: true });
  addEventListener("keydown", wake);
  addEventListener("scroll", wake, { passive: true });

  pose("sit");
  wake();

  return {
    peek() {
      wake();
      act("tilt", 1800);
      bubble.hidden = true;
      shut();
    },
    enter(key) {
      wake();
      shut();
      act("run", 700);
      jump();
      setTimeout(() => say(lines[key], 3200), 720);
    },
    reset() {
      clearTimeout(poseTimer);
      bubble.hidden = true;
      shut();
      pose("sit");
    },
    say(text) {
      wake();
      act("tilt", 1600);
      say(text);
    },
    greet() {
      say("Tap me, I can show you around!", 4500);
    }
  };
})();
