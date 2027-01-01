"use client";

import { useEffect, useRef, useState } from "react";
import { sound } from "../lib/sound";
import "./goldenKey.css";

const places = ["cafe", "lobby", "study", "mixtape", "trophy", "reading", "clay", "classroom", "rooftop", "yoga", "bites"];

const read = (storage, name) => {
  try {
    return window[storage].getItem(name);
  } catch {
    return null;
  }
};

const write = (storage, name, value) => {
  try {
    window[storage].setItem(name, value);
  } catch {}
};

function hidingPlace() {
  const now = read("sessionStorage", "salsof-key-now");
  if (now) return now;
  const last = read("localStorage", "salsof-key-place");
  const choices = places.filter((key) => key !== last);
  const next = choices[Math.floor(Math.random() * choices.length)];
  write("sessionStorage", "salsof-key-now", next);
  write("localStorage", "salsof-key-place", next);
  return next;
}

const art = `<svg viewBox="0 0 116 100" aria-hidden="true"><ellipse cx="55" cy="92" rx="40" ry="6" fill="rgb(70 40 80 / .16)"></ellipse><g class="st-hidden"><svg x="56" y="62" width="50" height="22" viewBox="0 0 80 34" aria-hidden="true"><path fill-rule="evenodd" d="M17 2a15 15 0 1 1 0 30a15 15 0 0 1 0-30zm0 8a7 7 0 1 0 0 14a7 7 0 0 0 0-14z" fill="#d4ad5a"></path><rect x="28" y="13.500" width="50" height="7" rx="3" fill="#d4ad5a"></rect><rect x="60" y="19" width="6" height="11" rx="2" fill="#d4ad5a"></rect><rect x="70" y="19" width="6" height="8" rx="2" fill="#d4ad5a"></rect><circle cx="12" cy="10" r="3" fill="#ecd08a"></circle></svg></g><g class="st-jar"><ellipse cx="40" cy="40" rx="11" ry="5.5" fill="#93ab84" transform="rotate(-40 40 40)"></ellipse><ellipse cx="68" cy="38" rx="11" ry="5.5" fill="#93ab84" transform="rotate(40 68 38)"></ellipse><ellipse cx="54" cy="30" rx="11" ry="5.5" fill="#93ab84" transform="rotate(90 54 30)"></ellipse><circle cx="42.0" cy="20.0" r="5.8" fill="#fffdf8"></circle><circle cx="49.6" cy="25.5" r="5.8" fill="#fffdf8"></circle><circle cx="46.7" cy="34.5" r="5.8" fill="#fffdf8"></circle><circle cx="37.3" cy="34.5" r="5.8" fill="#fffdf8"></circle><circle cx="34.4" cy="25.5" r="5.8" fill="#fffdf8"></circle><circle cx="42" cy="28" r="4.4" fill="#d4ad5a"></circle><circle cx="66.0" cy="15.0" r="6.5" fill="#cfe0ef"></circle><circle cx="74.6" cy="21.2" r="6.5" fill="#cfe0ef"></circle><circle cx="71.3" cy="31.3" r="6.5" fill="#cfe0ef"></circle><circle cx="60.7" cy="31.3" r="6.5" fill="#cfe0ef"></circle><circle cx="57.4" cy="21.2" r="6.5" fill="#cfe0ef"></circle><circle cx="66" cy="24" r="5.0" fill="#d4ad5a"></circle><circle cx="56.0" cy="33.0" r="5.0" fill="#fffdf8"></circle><circle cx="62.7" cy="37.8" r="5.0" fill="#fffdf8"></circle><circle cx="60.1" cy="45.7" r="5.0" fill="#fffdf8"></circle><circle cx="51.9" cy="45.7" r="5.0" fill="#fffdf8"></circle><circle cx="49.3" cy="37.8" r="5.0" fill="#fffdf8"></circle><circle cx="56" cy="40" r="3.9" fill="#d4ad5a"></circle><path d="M32 52h46l-7 40H39z" fill="#fffdf8"></path><rect x="28" y="46" width="54" height="11" rx="5.500" fill="#d4ad5a"></rect><circle cx="55.0" cy="67.0" r="3.6" fill="#a9c4de"></circle><circle cx="59.8" cy="70.5" r="3.6" fill="#a9c4de"></circle><circle cx="57.9" cy="76.0" r="3.6" fill="#a9c4de"></circle><circle cx="52.1" cy="76.0" r="3.6" fill="#a9c4de"></circle><circle cx="50.2" cy="70.5" r="3.6" fill="#a9c4de"></circle><circle cx="55" cy="72" r="2.8" fill="#d4ad5a"></circle></g><circle class="st-glint" cx="98" cy="58" r="3.500" fill="#ecc766"></circle></svg>`;

export default function GoldenKey({ room }) {
  const [spot, setSpot] = useState(false);
  const [tipped, setTipped] = useState(false);
  const [note, setNote] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    setSpot(hidingPlace() === room && read("sessionStorage", "salsof-key-found") !== "yes");
  }, [room]);

  useEffect(() => {
    if (note) box.current.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [note]);

  useEffect(() => {
    if (!tipped) return;
    const timer = setTimeout(() => setNote(true), 500);
    return () => clearTimeout(timer);
  }, [tipped]);

  if (!spot) return null;

  const tip = () => {
    write("sessionStorage", "salsof-key-found", "yes");
    setTipped(true);
    sound.ding();
  };

  return (
    <div id="keynook">
      <button
        type="button"
        className={tipped ? "st-pot tipped" : "st-pot"}
        aria-label="Something shiny behind the flower pot"
        disabled={tipped}
        onClick={tip}
        dangerouslySetInnerHTML={{ __html: art }}
      />
      {note && (
        <div className="st-gotit" ref={box}>
          <b>You found the golden key!</b>
          <a className="st-main" href="/rooms/staff">Take it to Cora</a>
        </div>
      )}
    </div>
  );
}
