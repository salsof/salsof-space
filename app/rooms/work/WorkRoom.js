"use client";

import { memo, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { dress } from "../../lib/dress";
import { goRoom } from "../../lib/go";
import { sound } from "../../lib/sound";
import { watchSoft } from "../../lib/soften";
import { terminal } from "./art";
import { flights, tools } from "./data";
import { pieces } from "./pieces";
import "./work.css";

const markup = { __html: terminal };
const store = "salsof-stamps";
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const words = ["Welcome aboard!", "Ready for takeoff", "Pick a flight below"];
const plane = "M22 12q0 1.6-2 1.6h-5L10 22H7.6l2.6-8.4H6l-2 2.6H2l1.2-4.2L2 7.8h2l2 2.6h4.2L7.6 2H10l5 8.4h5q2 0 2 1.6z";
const rows = [...flights, { code: "SS999", place: "DREAM JOB", year: "SOON", status: "WAITING" }];

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function Cells({ name, text }) {
  return (
    <span className={`wk-${name} c3-skip`} aria-hidden="true">
      {[...text].map((letter, n) => (letter === " " ? <i key={n} className="gap">&nbsp;</i> : <i key={n} data-letter={letter}>{letter}</i>))}
    </span>
  );
}

const Board = memo(function Board({ on, onPick, list }) {
  return (
    <div className="wk-rows" ref={list}>
      {rows.map((flight, n) => (
        <button
          key={flight.code}
          type="button"
          className={n === on ? "wk-row on" : "wk-row"}
          aria-label={`Flight ${flight.code}, ${flight.place.toLowerCase()}, ${flight.year.toLowerCase()}, ${flight.status.toLowerCase()}`}
          onClick={() => onPick(n)}
        >
          <Cells name="code" text={flight.code} />
          <Cells name="place" text={flight.place} />
          <Cells name="year" text={flight.year} />
          <Cells name="status" text={flight.status} />
        </button>
      ))}
    </div>
  );
});

const Terminal = memo(function Terminal({ scene, onAct }) {
  return (
    <svg
      className="wk-scene"
      viewBox="0 0 1200 620"
      preserveAspectRatio="xMidYMax meet"
      role="group"
      aria-label="An airport terminal with a big window"
      ref={scene}
      onClick={onAct}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        onAct(event);
      }}
      dangerouslySetInnerHTML={markup}
    />
  );
});

function Picture({ caption, n }) {
  return (
    <figure style={{ "--turn": `${n ? 4 : -4}deg` }}>
      <svg viewBox="0 0 120 90" aria-hidden="true">
        <rect width="120" height="90" fill={n ? "#f3dcc4" : "#cfe0f4"} />
        <circle cx={n ? 30 : 90} cy="24" r="12" fill="#f4cf6a" />
        <path d="M0 90V66q30-28 62 0q26-18 58 0v24z" fill={n ? "#8fa67a" : "#2d4374"} />
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Story({ flight }) {
  const [note, setNote] = useState("");
  return (
    <>
      <section>
        <h4>What I did</h4>
        <ul>{flight.role.map((line) => <li key={line}>{line}</li>)}</ul>
      </section>
      <section>
        <h4>What changed</h4>
        <div className="wk-numbers">{flight.result.map(([big, small]) => <p key={small}><b>{big}</b><span>{small}</span></p>)}</div>
      </section>
      <section>
        <h4>What stayed with me</h4>
        <p className="wk-lesson">{flight.lesson}</p>
      </section>
      <section>
        <h4>Photos and links</h4>
        <div className="wk-photos">{flight.photos.map((caption, n) => <Picture key={caption} caption={caption} n={n} />)}</div>
        <div className="wk-links">
          {flight.links.map((link) => (
            <button
              key={link}
              type="button"
              onClick={() => {
                sound.click();
                setNote(`The ${link.toLowerCase()} link is coming soon.`);
              }}
            >
              {link}
            </button>
          ))}
        </div>
        <p className="wk-linknote" role="status">{note}</p>
      </section>
    </>
  );
}

export default function WorkRoom() {
  const section = useRef(null);
  const scene = useRef(null);
  const list = useRef(null);
  const passBox = useRef(null);
  const stub = useRef(null);
  const soon = useRef(null);
  const carry = useRef(null);
  const timers = useRef([]);
  const drag = useRef(null);
  const chatter = useRef(0);
  const torn = useRef(false);
  const chosen = useRef(null);
  const saved = useRef([]);
  const [row, setRow] = useState(null);
  const [pass, setPass] = useState(null);
  const [ripped, setRipped] = useState(false);
  const [story, setStory] = useState({ flight: null, run: 0, open: false });
  const [stamped, setStamped] = useState([]);
  const [fresh, setFresh] = useState(null);
  const [unpacked, setUnpacked] = useState(false);
  const [clock, setClock] = useState("");
  const pick = useRef(null);

  const later = (run, time) => timers.current.push(setTimeout(run, still() ? 0 : time));

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    scene.current?.classList.remove("pressing");
  };

  const flip = (line) => {
    if (still()) return;
    line.querySelectorAll("[data-letter]").forEach((tile, n) => {
      const goal = tile.dataset.letter;
      let turns = 4 + (n % 9);
      const spin = () => {
        if (turns-- <= 0) {
          tile.textContent = goal;
          return;
        }
        tile.textContent = letters[(n * 7 + turns * 11) % letters.length];
        tile.animate([{ transform: "rotateX(-80deg)" }, { transform: "rotateX(0)" }], 60);
        later(spin, 62);
      };
      spin();
    });
  };

  useEffect(() => {
    const node = scene.current;
    const narrow = matchMedia("(max-width: 700px)");
    const frame = () => node.setAttribute("viewBox", narrow.matches ? "300 0 600 620" : "0 0 1200 620");
    const tick = () => setClock(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }));
    frame();
    narrow.addEventListener("change", frame);
    dress(node, pieces);
    tick();
    const clocked = setInterval(tick, 10000);
    try {
      saved.current = JSON.parse(localStorage.getItem(store) || "[]").filter((code) => flights.some((flight) => flight.code === code));
    } catch {}
    setStamped(saved.current);
    const stop = watchSoft(section.current);
    [...list.current.children].forEach((line, n) => later(() => flip(line), 250 + n * 160));
    return () => {
      narrow.removeEventListener("change", frame);
      clearInterval(clocked);
      clearTimers();
      stop();
    };
  }, []);

  const press = () => {
    scene.current.classList.add("pressing");
    sound.pop();
    later(() => scene.current.classList.remove("pressing"), 900);
  };

  const stamp = (flight) => {
    if (saved.current.includes(flight.code)) return;
    saved.current = [...saved.current, flight.code];
    try {
      localStorage.setItem(store, JSON.stringify(saved.current));
    } catch {}
    press();
    setStamped(saved.current);
    setFresh(flight.code);
  };

  const rip = () => {
    const flight = chosen.current;
    if (!flight || torn.current) return;
    torn.current = true;
    passBox.current.classList.add("torn");
    setRipped(true);
    sound.click();
    later(() => {
      setStory((last) => ({ flight, run: last.run + 1, open: true }));
      stamp(flight);
      sound.ding();
    }, 560);
  };

  pick.current = (n) => {
    clearTimers();
    list.current.querySelectorAll("[data-letter]").forEach((tile) => (tile.textContent = tile.dataset.letter));
    setRow(n);
    flip(list.current.children[n]);
    sound.click();
    setStory((last) => ({ ...last, open: false }));
    const flight = flights[n];
    chosen.current = flight || null;
    if (!flight) {
      passBox.current.hidden = true;
      soon.current.hidden = false;
      later(() => soon.current.scrollIntoView({ block: "nearest", behavior: "smooth" }), 80);
      return;
    }
    soon.current.hidden = true;
    passBox.current.hidden = false;
    setPass(flight);
    torn.current = false;
    setRipped(false);
    stub.current.style.transform = "";
    passBox.current.classList.remove("torn", "in");
    void passBox.current.offsetWidth;
    passBox.current.classList.add("in");
    later(() => passBox.current.scrollIntoView({ block: "nearest", behavior: "smooth" }), 120);
  };

  const choose = useRef((n) => pick.current(n)).current;

  const act = useRef(null);
  const onAct = useRef((event) => act.current(event)).current;
  act.current = (event) => {
    if (event.target.closest(".wk-officer")) press();
    else if (event.target.closest(".wk-pilot")) {
      const bubble = scene.current.querySelector(".wk-say");
      bubble.querySelector("text").textContent = words[chatter.current++ % words.length];
      bubble.setAttribute("opacity", "1");
      scene.current.classList.remove("saluting");
      void scene.current.getBoundingClientRect();
      scene.current.classList.add("saluting");
      sound.ding();
      later(() => bubble.setAttribute("opacity", "0"), 2200);
    } else if (event.target.closest(".wk-suitcase")) {
      sound.pop();
      flushSync(() => setUnpacked(true));
      carry.current.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  };

  const pull = (event) => {
    if (!drag.current) return;
    const far = Math.hypot(event.clientX - drag.current[0], event.clientY - drag.current[1]);
    stub.current.style.transform = `rotate(${Math.min(8, far / 9)}deg) translateY(${Math.min(20, far / 4)}px)`;
    if (far > 70) {
      drag.current = null;
      stub.current.style.transform = "";
      rip();
    }
  };

  const release = () => {
    if (!drag.current) return;
    drag.current = null;
    stub.current.style.transform = "";
  };


  return (
    <section id="work" aria-label="Work Diary" ref={section}>
      <div className="wk-stage">
        <Terminal scene={scene} onAct={onAct} />
      </div>
      <div className="wk-board">
        <div className="wk-head">
          <h3>Departures</h3>
          <span className="wk-clock">{clock}</span>
        </div>
        <div className="wk-cols" aria-hidden="true"><span>Flight</span><span>Destination</span><span>Year</span><span>Status</span></div>
        <Board on={row} onPick={choose} list={list} />
      </div>
      <div className="wk-pass" ref={passBox} style={pass ? { "--ink": pass.color } : undefined} hidden>
        <div className="wk-main c3-skip">
          <div className="wk-band"><span>Boarding pass</span><span>Salsof Air</span></div>
          <div className="wk-route">
            <p className="wk-from">{pass?.from}</p>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={plane} /></svg>
            <p className="wk-to">{pass?.to}</p>
          </div>
          <dl>
            <div><dt>Passenger</dt><dd>Salsa S.</dd></div>
            <div><dt>Flight</dt><dd>{pass?.code}</dd></div>
            <div><dt>Gate</dt><dd>{pass?.gate}</dd></div>
            <div><dt>Seat</dt><dd>{pass?.seat}</dd></div>
            <div><dt>Year</dt><dd>{pass?.year}</dd></div>
          </dl>
        </div>
        <div
          className="wk-stub c3-skip"
          ref={stub}
          onPointerDown={(event) => {
            if (torn.current || event.target.closest("button")) return;
            drag.current = [event.clientX, event.clientY];
            stub.current.setPointerCapture(event.pointerId);
          }}
          onPointerMove={pull}
          onPointerUp={release}
          onPointerCancel={release}
        >
          <b>{pass?.code}</b>
          <small>Pull me or press the button</small>
          <button type="button" className="wk-tear" disabled={ripped} onClick={rip}>{ripped ? "Enjoy your flight" : "Tear here"}</button>
        </div>
      </div>
      <div className="wk-story" aria-live="polite" hidden={!story.open}>
        {story.flight && <Story key={story.run} flight={story.flight} />}
      </div>
      <div className="wk-soon" ref={soon} hidden>
        <h3>Not boarded yet</h3>
        <p>This seat is still open. If you think we would fit, say hi.</p>
        <button type="button" className="wk-team" onClick={() => goRoom("team")}>Find me in the Team Room</button>
      </div>
      <div className="wk-passport">
        <h3>Passport</h3>
        <ul className="wk-slots">
          {flights.map((flight, n) => {
            const marked = stamped.includes(flight.code);
            return (
              <li
                key={`${flight.code}-${marked}`}
                className={[marked && "done", fresh === flight.code && "fresh"].filter(Boolean).join(" ")}
                style={{ "--ink": flight.color, "--turn": `${[-9, 7, -4, 10][n]}deg` }}
              >
                {marked ? (
                  <span>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={plane} /></svg>
                    <b>{flight.stamp}</b>
                    <small>{flight.code}</small>
                  </span>
                ) : (
                  <em>{flight.code}</em>
                )}
              </li>
            );
          })}
        </ul>
        <div className="wk-passfoot">
          <span className="wk-count" role="status">{stamped.length === flights.length ? "All stamped. Frequent flyer!" : `${stamped.length} of ${flights.length} stamped`}</span>
          <button
            type="button"
            className="wk-reset"
            onClick={() => {
              sound.click();
              saved.current = [];
              try {
                localStorage.removeItem(store);
              } catch {}
              setStamped([]);
              setFresh(null);
            }}
          >
            Start over
          </button>
        </div>
      </div>
      <div className="wk-carry" ref={carry}>
        <div className={unpacked ? "wk-bag open" : "wk-bag"}>
          <h3>Carry-on</h3>
          <button
            type="button"
            className="wk-unpack"
            aria-expanded={unpacked}
            onClick={() => {
              sound.pop();
              setUnpacked((open) => !open);
            }}
          >
            {unpacked ? "Pack it up" : "Unpack the carry-on"}
          </button>
          <ul className="wk-items">
            {tools.map(([name, text], n) => (
              <li key={name} style={{ "--delay": `${n * 70}ms`, "--turn": `${[-3, 2, 3, -2][n % 4]}deg` }}><b>{name}</b><span>{text}</span></li>
            ))}
          </ul>
        </div>
      </div>
      <p className="demo-note wk-note">These flights are samples until I add my real ones.</p>
    </section>
  );
}
