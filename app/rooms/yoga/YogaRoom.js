"use client";

import { useEffect, useRef, useState } from "react";
import { dress } from "../../lib/dress";
import { sound } from "../../lib/sound";
import { watchSoft } from "../../lib/soften";
import { scenery } from "./art";
import CalmCard from "./CalmCard";
import { poses, rounds, steps } from "./data";
import Mixer from "./Mixer";
import { paint } from "./paint";
import { pieces } from "./pieces";
import "./yoga.css";

const idle = "Pick a lotus from the pond, or breathe with Cora.";

const skies = { dawn: "a soft morning", day: "a clear day", dusk: "a golden evening", night: "a quiet night" };

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function YogaRoom() {
  const section = useRef(null);
  const defs = useRef(null);
  const stage = useRef(null);
  const scene = useRef(null);
  const timers = useRef({ breath: 0, say: 0, pick: 0 });
  const [pose, setPose] = useState(0);
  const [words, setWords] = useState(idle);
  const [clock, setClock] = useState("");
  const [breathing, setBreathing] = useState(false);
  const [beat, setBeat] = useState(null);
  const [draw, setDraw] = useState(0);

  useEffect(() => {
    paint(scene.current, defs.current);
    dress(scene.current, pieces);
    const now = new Date();
    const hour = now.getHours();
    const time = hour >= 5 && hour < 9 ? "dawn" : hour >= 9 && hour < 16 ? "day" : hour >= 16 && hour < 19 ? "dusk" : "night";
    stage.current.dataset.time = time;
    scene.current.querySelector(".yg-sky").setAttribute("fill", `url(#yg-sky-${time})`);
    setClock(`It is ${now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })} where you are, so it is ${skies[time]} on the deck.`);
    const running = timers.current;
    const stop = watchSoft(section.current);
    return () => {
      stop();
      Object.values(running).forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    scene.current.querySelectorAll(".yg-girl, .yg-pup").forEach((figure) => figure.classList.toggle("on", Number(figure.dataset.index) === pose));
  }, [pose]);

  const speak = (text, time = 4200) => {
    clearTimeout(timers.current.say);
    setWords(text);
    timers.current.say = setTimeout(() => setWords(idle), time);
  };

  const strike = (index) => {
    setPose(index);
    sound.pop();
    speak(poses[index].tip, 6000);
  };

  const rest = (text) => {
    clearTimeout(timers.current.breath);
    stage.current.classList.remove("breathing");
    stage.current.style.removeProperty("--breath");
    delete stage.current.dataset.phase;
    setBreathing(false);
    if (text) speak(text, 6000);
  };

  const count = (round, step, number) => {
    if (round >= rounds) {
      sound.ding();
      rest("Four rounds done. Cora is proud of you.");
      return;
    }
    const [key, label, length] = steps[step];
    stage.current.dataset.phase = key;
    stage.current.style.setProperty("--breath", `${length}s`);
    setBeat({ label, number, round });
    timers.current.breath = setTimeout(() => {
      if (number < length) return count(round, step, number + 1);
      if (step < steps.length - 1) return count(round, step + 1, 1);
      count(round + 1, 0, 1);
    }, 1000);
  };

  const inhale = () => {
    if (breathing) return rest("All good. Breathe however you like.");
    setBreathing(true);
    setPose(0);
    clearTimeout(timers.current.say);
    setWords("Follow the circle. Stop any time if you feel dizzy.");
    stage.current.classList.add("breathing");
    sound.click();
    stage.current.getBoundingClientRect();
    count(0, 0, 1);
  };

  const ring = () => {
    const bell = scene.current.querySelector(".yg-chime");
    bell.classList.remove("ringing");
    void bell.getBoundingClientRect();
    bell.classList.add("ringing");
    sound.furin(1);
    speak(sound.muted() ? "Sound is off. Turn it on to hear the chime." : "Ting. The wind says hello.");
  };

  const open = (bloom) => {
    sound.pop();
    bloom.classList.add("picked");
    clearTimeout(timers.current.pick);
    timers.current.pick = setTimeout(() => {
      bloom.classList.remove("picked");
      setDraw((number) => number + 1);
    }, calm() ? 0 : 600);
  };

  const act = (event) => {
    const bloom = event.target.closest(".yg-lotus");
    if (bloom) return open(bloom);
    if (event.target.closest(".yg-chime")) return ring();
    if (event.target.closest(".yg-girls") && !breathing) strike((pose + 1) % poses.length);
  };

  return (
    <section id="yoga" aria-label="Yoga Deck" ref={section}>
      <svg className="yg-defs" width="0" height="0" aria-hidden="true"><defs ref={defs} /></svg>
      <div className="yg-stage" ref={stage}>
        <svg
          className="yg-scene"
          viewBox="0 -60 900 580"
          preserveAspectRatio="xMidYMax slice"
          role="group"
          aria-label="Salsa and Cora doing yoga on a wooden deck beside a lotus pond with a mountain far away"
          ref={scene}
          onClick={act}
          onKeyDown={(event) => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            act(event);
          }}
          dangerouslySetInnerHTML={scenery}
        />
        <div className="yg-breath" hidden={!breathing}>
          <p className="yg-phase" aria-live="polite">
            {beat && <><b>{beat.label}</b><span>{beat.number}</span><small>Round {beat.round + 1} of {rounds}</small></>}
          </p>
        </div>
      </div>
      <p className="yg-clock">{clock}</p>
      <div className="yg-controls">
        <button type="button" className="yg-start" onClick={inhale}>{breathing ? "Stop breathing exercise" : "Start 4-7-8 breathing"}</button>
      </div>
      <div className="yg-controls yg-poses" role="group" aria-label="Yoga poses">
        {poses.map((item, index) => (
          <button
            key={item.key}
            type="button"
            aria-pressed={index === pose}
            onClick={() => {
              if (breathing) rest();
              strike(index);
            }}
          >
            {item.name}
          </button>
        ))}
      </div>
      <p className="yg-say" aria-live="polite">{words}</p>
      <Mixer />
      <p className="demo-note">The calm cards are placeholder words until I write my own.</p>
      <CalmCard draw={draw} />
    </section>
  );
}
