"use client";

import { useEffect, useRef, useState } from "react";
import { sound } from "../../lib/sound";
import { scenery } from "./art";
import Booking from "./Booking";
import { notes } from "./data";
import Letter from "./Letter";
import { carryLetter, popNote, pose, settle } from "./motion";
import "./treehouse.css";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function TreehouseRoom({ items }) {
  const jar = items.length ? items.filter((item) => item.kind !== "Open slot").map((item) => item.story || item.title) : notes;
  const section = useRef(null);
  const stage = useRef(null);
  const scene = useRef(null);
  const dialog = useRef(null);
  const words = useRef(null);
  const last = useRef(-1);
  const greeting = useRef(0);
  const popping = useRef(false);
  const stops = useRef({ flight: null, slip: null });
  const waits = useRef([]);
  const [note, setNote] = useState("");

  const later = (run, time) => waits.current.push(setTimeout(run, calm() ? 0 : time));

  useEffect(() => {
    const view = scene.current;
    const narrow = matchMedia("(max-width: 700px)");
    const frame = () => view.setAttribute("viewBox", narrow.matches ? "290 0 620 700" : "0 0 1200 700");
    narrow.addEventListener("change", frame);
    frame();
    pose(view, "wave");
    greeting.current = setTimeout(() => pose(view, "hug"), 2800);
    const running = stops.current;
    const pending = waits.current;
    return () => {
      narrow.removeEventListener("change", frame);
      clearTimeout(greeting.current);
      running.flight?.();
      running.slip?.();
      pending.splice(0).forEach(clearTimeout);
      popping.current = false;
      settle(view);
    };
  }, []);

  const shuffle = () => {
    if (!jar.length) return setNote("The jar is empty for now.");
    last.current = jar.length === 1 ? 0 : (last.current + 1 + Math.floor(Math.random() * (jar.length - 1))) % jar.length;
    setNote(jar[last.current]);
  };

  const openNote = () => {
    shuffle();
    sound.ding();
    dialog.current.showModal();
    popping.current = false;
    scene.current.querySelector(".th-pop").setAttribute("opacity", "0");
  };

  const pull = () => {
    if (popping.current || dialog.current.open) return;
    const jar = scene.current.querySelector(".th-jiggle");
    jar.classList.remove("shake");
    void jar.getBoundingClientRect();
    jar.classList.add("shake");
    sound.click();
    const box = stage.current.getBoundingClientRect();
    const seen = box.bottom > 120 && box.top < innerHeight - 200;
    if (!seen || calm()) {
      openNote();
      return;
    }
    popping.current = true;
    stops.current.slip = popNote(scene.current, openNote);
  };

  const closeNote = () => {
    const node = dialog.current;
    if (!node.open || node.classList.contains("leaving")) return;
    node.classList.add("leaving");
    later(() => {
      node.classList.remove("leaving");
      node.close();
    }, 260);
  };

  const another = () => {
    words.current.classList.add("turning");
    later(() => {
      shuffle();
      words.current.classList.remove("turning");
      sound.click();
    }, 240);
  };

  const reveal = (node) => node.scrollIntoView({ block: "start", behavior: calm() ? "auto" : "smooth" });

  const part = (name) => section.current.querySelector(`.th-part.${name}`);

  const deliver = (done) => {
    reveal(stage.current);
    later(() => {
      clearTimeout(greeting.current);
      pose(scene.current, "hug");
      if (calm()) return done();
      sound.pop();
      stops.current.flight = carryLetter(scene.current, done);
    }, 500);
  };

  const act = (event) => {
    const hit = event.target.closest("[role=button]");
    if (!hit) return;
    if (hit.classList.contains("th-jar")) pull();
    else if (hit.classList.contains("th-mail") || hit.classList.contains("th-cora")) reveal(part("write"));
    else if (hit.classList.contains("th-salsa")) {
      clearTimeout(greeting.current);
      pose(scene.current, scene.current.dataset.pose === "wave" ? "hug" : "wave");
      sound.click();
    } else if (hit.classList.contains("th-lamp")) {
      hit.classList.toggle("off");
      sound.click();
    } else if (hit.classList.contains("th-owl")) {
      hit.classList.toggle("awake");
      sound.pop();
    }
  };

  return (
    <section id="treehouse" aria-label="The Listening Treehouse" ref={section}>
      <div className="th-stage" ref={stage}>
        <svg
          className="th-scene"
          viewBox="0 0 1200 700"
          preserveAspectRatio="xMidYMax meet"
          role="group"
          aria-label="A lantern-lit treehouse at night, where Salsa waits to listen and Cora carries the letters"
          ref={scene}
          onClick={act}
          onKeyDown={(event) => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            act(event);
          }}
          dangerouslySetInnerHTML={scenery}
        />
      </div>
      <p className="th-care"><strong>I listen as a friend, not a psychologist.</strong>If you are in crisis or thinking about hurting yourself, please call <a href="tel:119">119 ext 8</a> or visit <a href="https://healing119.id" target="_blank" rel="noopener">healing119.id</a>. You deserve real help, right away.</p>
      <div className="th-ways">
        <button type="button" onClick={() => reveal(part("write"))}>Write me a letter</button>
        <button type="button" onClick={() => reveal(part("meet"))}>Book 30 minutes</button>
        <button type="button" className="th-pull" onClick={pull}>Pull a little note</button>
      </div>
      <Letter onSend={deliver} />
      <Booking slots={items.length ? items.filter((item) => item.kind === "Open slot") : null} />
      <p className="demo-note">This is a demo: letters and requests stay on your screen and never reach me.{!items.length && " The times and jar notes are samples."}</p>
      <dialog
        className="th-dialog"
        aria-label="A little note"
        ref={dialog}
        onClick={(event) => event.target === dialog.current && closeNote()}
        onCancel={(event) => {
          event.preventDefault();
          closeNote();
        }}
      >
        <p className="th-note" ref={words}>{note}</p>
        <button type="button" className="th-another" onClick={another}>Another one</button>{" "}
        <button type="button" className="th-close" onClick={closeNote}>Keep it</button>
      </dialog>
    </section>
  );
}
