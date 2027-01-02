"use client";

import { useEffect, useRef, useState } from "react";
import Pages from "../../components/Pages";
import Scene from "../../components/Scene";
import { coraGreet } from "../../lib/cora";
import { roomUrl, rooms } from "../../lib/rooms";
import { sound } from "../../lib/sound";
import { watchSoft } from "../../lib/soften";
import { floors } from "./data";
import Guestbook from "./Guestbook";
import Hotspots from "./Hotspots";
import KeyCard from "./KeyCard";
import KeyHooks from "./KeyHooks";
import "./lobby.css";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function LobbyRoom({ items }) {
  const section = useRef(null);
  const ringNote = useRef(null);
  const [rung, setRung] = useState(false);

  useEffect(() => watchSoft(section.current), []);

  const ring = () => {
    sound.ding();
    coraGreet();
    setRung(true);
    const note = ringNote.current;
    note.classList.remove("chime");
    void note.offsetWidth;
    note.classList.add("chime");
  };

  const reveal = (id) => {
    if (id === "ring") return ring();
    sound.click();
    section.current.querySelector(`#${id}`).scrollIntoView({ block: "center", behavior: calm() ? "auto" : "smooth" });
  };

  return (
    <>
      <Scene image="lobby-room" alt={rooms.lobby.name}>
        <Hotspots onReveal={reveal} />
      </Scene>
      <section id="lobby" aria-label="Front desk" ref={section}>
        <p className="pick-hint">Tap a gold dot in the picture to peek</p>
        <button id="ring" type="button" onClick={ring}>Ring the bell</button>
        <p id="ring-note" aria-live="polite" ref={ringNote}>{rung && "Ding! Welcome to Salsof Space."}</p>
        {items.length > 0 && <div id="notices">
          <h3>Notice board</h3>
          <Pages list={items} size={2}>
            {(page) => page.map((notice) => (
              <article key={notice.id}>
                {notice.photo && <img src={notice.photo} alt="" />}
                <h4>{notice.title}</h4>
                <p>{notice.story}</p>
              </article>
            ))}
          </Pages>
        </div>}
        <div id="directory">
          <h3>Floor directory</h3>
          <p className="about">See every room, sorted by floor in this hotel.</p>
          <ul id="floors">
            {floors.map(([label, keys]) => (
              <li key={label}>
                <strong>{label}</strong>
                <span className="doors">
                  {keys.map((key) => (
                    <button key={key} type="button" disabled={key === "lobby"} onClick={() => location.assign(roomUrl(key))}>
                      {key === "lobby" ? "Lobby (you are here)" : rooms[key].name}
                    </button>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <KeyHooks />
        <Guestbook />
        <KeyCard />
      </section>
    </>
  );
}
