"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { blurbs, roomUrl, rooms } from "../lib/rooms";
import { sound } from "../lib/sound";
import { contacts, moods, treats } from "./coraContent";
import "./cora.css";

const poses = { sit: "cora-body", tilt: "cora-tilt", run: "cora-jump", sleep: "cora-sleep" };
const hearts = [0, 1, 2, 3];

export default function Cora({ greeting, still, tucked, onVisit }) {
  const [pose, setPose] = useState("sit");
  const [bubble, setBubble] = useState("");
  const [screen, setScreen] = useState(null);
  const [jumps, setJumps] = useState(0);
  const [love, setLove] = useState(0);
  const [treat, setTreat] = useState(null);
  const fed = useRef(0);
  const timers = useRef({ speech: 0, pose: 0, idle: 0, barks: 0, asleep: false });
  const chatOpen = useRef(false);
  const petButton = useRef(null);
  const options = useRef(null);
  const focusChoice = useRef(false);
  chatOpen.current = screen !== null;

  const say = useCallback((text, time = 2600) => {
    clearTimeout(timers.current.speech);
    if (chatOpen.current) return;
    setBubble(text);
    timers.current.speech = setTimeout(() => setBubble(""), time);
  }, []);

  const act = useCallback((name, time) => {
    clearTimeout(timers.current.pose);
    setPose(name);
    timers.current.pose = setTimeout(() => setPose("sit"), time);
  }, []);

  const wake = useCallback(() => {
    const state = timers.current;
    const idle = () => {
      if (document.documentElement.dataset.theme === "night") {
        state.asleep = true;
        setPose("sleep");
        say("zzz", 4000);
        return;
      }
      sound.bark();
      say("Woof!", 1800);
      state.barks += 1;
      state.idle = setTimeout(idle, Math.min(30000 * state.barks, 120000));
    };
    clearTimeout(state.idle);
    state.idle = setTimeout(idle, 10000);
    state.barks = 0;
    if (!state.asleep) return;
    state.asleep = false;
    setBubble("");
    setPose("sit");
  }, [say]);

  useEffect(() => {
    const state = timers.current;
    const events = ["pointermove", "pointerdown", "keydown", "scroll"];
    const outside = (event) => {
      if (!event.target.closest("#chat, #cora")) setScreen(null);
    };
    events.forEach((type) => addEventListener(type, wake, { passive: true, capture: type === "scroll" }));
    addEventListener("pointerdown", outside, { passive: true });
    wake();
    let hello = 0;
    if (still) say(greeting, 4500);
    else {
      act("run", 700);
      setJumps((count) => count + 1);
      hello = setTimeout(() => say(greeting, 3200), 720);
    }
    return () => {
      events.forEach((type) => removeEventListener(type, wake, { capture: type === "scroll" }));
      removeEventListener("pointerdown", outside);
      clearTimeout(hello);
      clearTimeout(state.speech);
      clearTimeout(state.pose);
      clearTimeout(state.idle);
    };
  }, [act, greeting, say, still, wake]);

  useEffect(() => {
    let hello = 0;
    const speak = (event) => say(event.detail);
    const greet = () => {
      wake();
      setScreen(null);
      act("run", 700);
      setJumps((count) => count + 1);
      clearTimeout(hello);
      hello = setTimeout(() => say(greeting, 3200), 720);
    };
    const peek = () => {
      wake();
      act("tilt", 1800);
      setBubble("");
      setScreen(null);
    };
    addEventListener("salsof-cora-peek", peek);
    addEventListener("salsof-cora-say", speak);
    addEventListener("salsof-cora-greet", greet);
    return () => {
      clearTimeout(hello);
      removeEventListener("salsof-cora-peek", peek);
      removeEventListener("salsof-cora-say", speak);
      removeEventListener("salsof-cora-greet", greet);
    };
  }, [act, greeting, say, wake]);

  useEffect(() => {
    if (!screen) return;
    const escape = (event) => {
      if (event.key !== "Escape") return;
      event.stopImmediatePropagation();
      setScreen(null);
    };
    addEventListener("keydown", escape, true);
    return () => removeEventListener("keydown", escape, true);
  }, [screen]);

  useEffect(() => {
    if (!screen || !focusChoice.current) return;
    focusChoice.current = false;
    options.current.querySelector("button").focus();
  }, [screen]);

  const open = (next) => {
    wake();
    sound.click();
    setScreen(next);
  };

  const close = () => {
    setScreen(null);
    petButton.current.focus({ preventScroll: true });
  };

  const pet = (event) => {
    wake();
    act("tilt", 1600);
    sound.bark();
    setLove((count) => count + 1);
    if (screen) {
      setScreen(null);
      return;
    }
    setBubble("");
    focusChoice.current = event.detail === 0;
    setScreen({ name: "menu", text: "Hehe, that tickles! Hi, nice to meet you. I'm Cora, your guide around here." });
  };

  const feed = (name) => {
    open(screen);
    setTreat({ name, id: Date.now() });
    fed.current += 1;
    setScreen({ name: "snack", text: fed.current > 4 ? "I am so full now. A tiny nap sounds perfect." : treats[name].reply });
  };

  const eaten = () => {
    setTreat(null);
    act("tilt", 1600);
    setJumps((count) => count + 1);
    setLove((count) => count + 1);
    sound.bark();
  };

  const suggest = (keys, index = Math.floor(Math.random() * keys.length)) => open({ name: "suggest", keys, index });

  const visit = (key) => {
    wake();
    sound.click();
    if (!onVisit) return location.assign(roomUrl(key));
    setScreen(null);
    onVisit(key);
  };

  const back = { label: "Back", run: () => open({ name: "menu", text: "Anything else I can help with?" }), tone: "quiet" };

  const view = () => {
    switch (screen.name) {
      case "explore":
        return {
          text: "Yay! What are you in the mood for?",
          options: [...moods.map(([label, keys]) => ({ label, run: () => suggest(keys) })), back]
        };
      case "suggest": {
        const key = screen.keys[screen.index % screen.keys.length];
        return {
          text: `How about ${rooms[key].name}? ${blurbs[key]}`,
          options: [
            { label: "Take me there", run: () => visit(key) },
            { label: "Show me another", run: () => suggest(screen.keys, screen.index + 1) },
            back
          ]
        };
      }
      case "find":
        return {
          text: "Sure! What do you need?",
          options: [
            { label: "Contact Salsa", run: () => open({ name: "contact" }) },
            { label: "Projects", run: () => visit("workshop") },
            { label: "Work experience", run: () => visit("work") },
            { label: "Organisations", run: () => visit("team") },
            { label: "Book a chat with her", run: () => visit("treehouse") },
            back
          ]
        };
      case "contact":
        return { text: "Here you go. Say hi to her!", links: contacts, options: [back] };
      case "snack":
        return {
          text: screen.text,
          options: [...Object.keys(treats).map((name) => ({ label: name, run: () => feed(name) })), back]
        };
      default:
        return {
          text: screen.text,
          options: [
            { label: "Explore with me", run: () => open({ name: "explore" }) },
            { label: "Find something fast", run: () => open({ name: "find" }) },
            { label: "Give Cora a treat", run: () => open({ name: "snack", text: "Snack time?! Pick one for me." }) }
          ]
        };
    }
  };

  const chat = screen && view();

  return (
    <>
      {chat && (
        <section id="chat" role="dialog" aria-label="Chat with Cora">
          <header>
            <img src="/demo/img/cora-face.webp" alt="" />
            <strong>Cora</strong>
            <button id="chat-close" type="button" aria-label="Close chat" onClick={close}>&#10005;</button>
          </header>
          <p id="chat-text" aria-live="polite">{chat.text}</p>
          <div id="chat-options" ref={options}>
            {chat.links?.map(({ label, value, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener">
                <strong>{label}</strong>
                {value}
              </a>
            ))}
            {chat.options.map(({ label, run, tone }) => (
              <button key={label} type="button" data-tone={tone} onClick={run}>{label}</button>
            ))}
          </div>
        </section>
      )}
      <div id="cora" data-pose={pose} className={[jumps && (jumps % 2 ? "jump" : "jump again"), tucked && "tucked"].filter(Boolean).join(" ") || undefined}>
        {bubble && <span id="bubble" aria-live="polite">{bubble}</span>}
        <button id="pet" type="button" aria-label="Pet Cora" ref={petButton} onClick={pet}>
          <img id="cora-tail" src="/demo/img/cora-tail.webp" alt="" hidden={pose !== "sit"} />
          <img id="cora-image" src={`/demo/img/${poses[pose]}.webp`} alt="" />
        </button>
        {love > 0 && hearts.map((index) => (
          <span key={`${love}-${index}`} className="heart" style={{ left: `${15 + index * 22}%`, animationDelay: `${index * 0.12}s` }}>&#9829;</span>
        ))}
        {treat && (
          <span key={treat.id} className="treat" onAnimationEnd={eaten}>
            <svg viewBox="0 0 48 48" aria-hidden="true">{treats[treat.name].art}</svg>
          </span>
        )}
      </div>
    </>
  );
}
