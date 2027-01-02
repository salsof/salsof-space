import { dress } from "../../lib/dress";
import { sound } from "../../lib/sound";
import { blend, chart, label, landmark, suitcase, train } from "./art";
import { chatter, cities, places } from "./data";
import * as pieces from "./pieces";

const key = "salsof-bites-stamps";

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function createTrip(box, ui, { finds, real }) {
  const sheet = box.querySelector(".bt-sheet");
  const map = box.querySelector(".bt-map");
  const scene = box.querySelector(".bt-scene");
  const trunk = box.querySelector(".bt-trunk");
  const tag = box.querySelector(".bt-tag-dialog");
  const post = box.querySelector(".bt-post-dialog");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let stamps = load();
  let here = 2;
  let shown = 0;
  let riding = false;
  let moving = 0;
  let letters = 0;
  let sayTimer;
  let napTimer;
  let rideTimer;

  const idle = () => (riding ? "Tap a station, the postcard, or sleepy Cora." : "Pick a station and hop on.");

  function keep() {
    try {
      localStorage.setItem(key, JSON.stringify(stamps));
    } catch {}
  }

  function speak(words, time = 4200) {
    clearTimeout(sayTimer);
    ui.say(words);
    sayTimer = setTimeout(() => ui.say(idle()), time);
  }

  function paint(root) {
    const defs = box.querySelector(".bt-defs defs");
    root.querySelectorAll('[fill^="#"]').forEach((node) => {
      if (node.closest("[data-flat]") || node.closest("defs")) return;
      const hex = node.getAttribute("fill").toLowerCase();
      const id = `bt-fill-${hex.slice(1)}`;
      if (!defs.querySelector(`#${id}`)) defs.insertAdjacentHTML("beforeend", `<linearGradient id="${id}" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="${blend(hex, "#ffffff", .26)}"/><stop offset=".5" stop-color="${hex}"/><stop offset="1" stop-color="${blend(hex, "#2a130c", .26)}"/></linearGradient>`);
      node.setAttribute("fill", `url(#${id})`);
    });
  }

  function park([x, y], facing) {
    map.querySelector(".bt-loco").setAttribute("transform", `translate(${x + 18} ${y - 13}) scale(.82)`);
    map.querySelector(".bt-face").setAttribute("transform", `scale(${facing} 1)`);
  }

  function center(x, smooth) {
    if (sheet.scrollWidth <= sheet.clientWidth) return;
    sheet.scrollTo({ left: x * (sheet.scrollWidth / 910) - sheet.clientWidth / 2, behavior: smooth && !still.matches ? "smooth" : "auto" });
  }

  function drive(target, done) {
    const step = target >= here ? 1 : -1;
    const stops = [];
    for (let at = here; at !== target + step; at += step) stops.push(cities[places[at].id]);
    const spans = stops.slice(1).map((stop, index) => Math.hypot(stop[0] - stops[index][0], stop[1] - stops[index][1]));
    const total = spans.reduce((sum, span) => sum + span, 0);
    if (!total || still.matches) return done();
    const length = Math.min(2200, 500 + total * 3);
    const began = performance.now();
    const frame = (now) => {
      const share = Math.min(1, Math.max(0, (now - began) / length));
      let left = total * (share * share * (3 - 2 * share));
      let at = 0;
      while (at < spans.length - 1 && left > spans[at]) left -= spans[at++];
      const part = spans[at] ? left / spans[at] : 1;
      const spot = [stops[at][0] + (stops[at + 1][0] - stops[at][0]) * part, stops[at][1] + (stops[at + 1][1] - stops[at][1]) * part];
      park(spot, stops[at + 1][0] < stops[at][0] ? -1 : 1);
      center(spot[0]);
      if (share < 1) moving = requestAnimationFrame(frame);
      else done();
    };
    moving = requestAnimationFrame(frame);
  }

  function mark() {
    ui.line(here, stamps);
    map.querySelectorAll(".bt-pin").forEach((pin) => {
      const index = Number(pin.dataset.index);
      pin.classList.toggle("on", index === here);
      pin.classList.toggle("seen", stamps.includes(places[index].id));
    });
  }

  function view(toRide) {
    riding = toRide;
    ui.view(toRide);
    if (!toRide) center(cities[places[here].id][0]);
  }

  function sight() {
    const place = places[here];
    scene.querySelector(".bt-mark").innerHTML = `<g class="bt-arrive">${landmark(place.id)}</g>`;
    scene.querySelector(".bt-station").textContent = place.city;
  }

  function rush(rate) {
    scene.querySelectorAll(".bt-near, .bt-poles, .bt-far").forEach((layer) => layer.getAnimations().forEach((animation) => (animation.playbackRate = rate)));
  }

  function stick(fresh) {
    trunk.innerHTML = suitcase(stamps, fresh);
    paint(trunk);
    dress(trunk, pieces.trunk);
    const got = places.filter((place) => stamps.includes(place.id)).length;
    ui.count(got === places.length ? "The suitcase is full! Cora says you owe her a croissant." : `${got} of ${places.length} stickers`);
  }

  function arrive() {
    const place = places[here];
    const fresh = !stamps.includes(place.id);
    if (fresh) {
      stamps.push(place.id);
      keep();
      sound.ding();
      speak(`${place.city}! A new sticker is on the suitcase.`, 6000);
    } else speak(`Back in ${place.city}.`);
    stick(fresh ? place.id : "");
    mark();
  }

  function travel(index) {
    cancelAnimationFrame(moving);
    clearTimeout(rideTimer);
    sound.toot();
    if (!riding) {
      drive(index, () => {
        here = index;
        park(cities[places[here].id], 1);
        mark();
        rideTimer = setTimeout(() => {
          view(true);
          rush(1);
          sight();
          arrive();
          box.querySelector(".bt-ride").scrollIntoView({ behavior: still.matches ? "auto" : "smooth", block: "nearest" });
        }, still.matches ? 0 : 350);
      });
      return;
    }
    if (index === here) return arrive();
    here = index;
    park(cities[places[here].id], 1);
    mark();
    speak(`Next stop: ${places[here].city}.`);
    if (still.matches) {
      sight();
      return arrive();
    }
    rush(7);
    scene.querySelector(".bt-arrive")?.classList.add("bt-depart");
    rideTimer = setTimeout(() => {
      sight();
      rush(1);
      arrive();
    }, 1200);
  }

  function open(index) {
    const place = places[index];
    if (!stamps.includes(place.id)) {
      ui.count(`Ride to ${place.city} to earn this sticker.`);
      sound.click();
      return;
    }
    shown = index;
    leaf(0);
    if (!tag.open) tag.showModal();
    sound.pop();
  }

  function leaf(page) {
    const place = places[shown];
    const list = finds[place.id] || [];
    ui.tag(label(place.city, list[page], real, page, list.length));
  }

  function flip(event) {
    const button = event.target.closest("[data-find]");
    if (!button) return;
    sound.click();
    leaf(Number(button.dataset.find));
  }

  function write() {
    if (!post.open) post.showModal();
    sound.click();
  }

  function doze() {
    scene.querySelector(".bt-pup image").setAttribute("href", "/demo/img/cora-nap.webp");
    scene.classList.remove("bt-awake");
  }

  function wake() {
    const image = scene.querySelector(".bt-pup image");
    clearTimeout(napTimer);
    image.setAttribute("href", "/demo/img/cora-yawn.webp");
    scene.classList.add("bt-awake");
    sound.yawn();
    speak("Cora yawns... and goes right back to sleep.");
    napTimer = setTimeout(doze, 2200);
  }

  function act(event) {
    if (event.target.closest(".bt-mail")) return write();
    if (event.target.closest(".bt-pup")) return wake();
    if (event.target.closest(".bt-girl")) {
      sound.pour();
      return speak(chatter[Math.floor(Math.random() * chatter.length)]);
    }
    if (event.target.closest(".bt-luggage")) {
      sound.pop();
      return box.querySelector(".bt-case").scrollIntoView({ behavior: still.matches ? "auto" : "smooth", block: "center" });
    }
    const pin = event.target.closest(".bt-pin");
    if (pin) return travel(Number(pin.dataset.index));
    const sticker = event.target.closest(".bt-sticker");
    if (sticker) open(Number(sticker.dataset.index));
  }

  function press(event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    act(event);
  }

  scene.innerHTML = train();
  new Image().src = "/demo/img/cora-yawn.webp";
  map.innerHTML = chart();
  park(cities[places[here].id], 1);
  paint(scene);
  paint(map);
  dress(map, pieces.map);
  dress(scene, pieces.scene);
  sight();
  stick("");
  mark();
  const areas = [scene, map, trunk];
  areas.forEach((area) => {
    area.addEventListener("click", act);
    area.addEventListener("keydown", press);
  });
  tag.addEventListener("click", flip);
  const opening = requestAnimationFrame(() => center(cities[places[here].id][0]));

  return {
    travel,
    write,
    back() {
      cancelAnimationFrame(moving);
      clearTimeout(rideTimer);
      sound.click();
      view(false);
      ui.say(idle());
    },
    clear() {
      stamps = [];
      keep();
      stick("");
      mark();
      sound.click();
      speak("Suitcase cleared. Ready for a new trip.");
    },
    send() {
      letters += 1;
      post.close();
      const letter = scene.querySelector(".bt-letter");
      letter.classList.remove("sent");
      void letter.getBoundingClientRect();
      letter.classList.add("sent");
      sound.toot();
      speak(`Posted! Postcards on the way: ${letters}.`, 6000);
    },
    destroy() {
      cancelAnimationFrame(moving);
      cancelAnimationFrame(opening);
      [sayTimer, napTimer, rideTimer].forEach(clearTimeout);
      areas.forEach((area) => {
        area.removeEventListener("click", act);
        area.removeEventListener("keydown", press);
      });
      tag.removeEventListener("click", flip);
      if (tag.open) tag.close();
      if (post.open) post.close();
    }
  };
}
