"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { sound } from "../../lib/sound";
import { pretty } from "../../lib/text";
import { watchSoft } from "../../lib/soften";
import { deckArt } from "./art";
import { gigs, tapes } from "./data";
import Player, { length } from "./Player";
import Shelf from "./Shelf";
import SongForm from "./SongForm";
import "./mixtape.css";

const gentle = "cubic-bezier(.3,.9,.3,1)";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const move = (node, frames, duration, delay = 0, fill = "backwards") =>
  node.animate(frames, { duration: calm() ? 1 : duration, delay: calm() ? 0 : delay, easing: gentle, fill });

const blank = ["Nothing on this tape yet", ""];

const record = (items) => {
  if (!items.length) return { tapes, gigs, real: false };
  return {
    real: true,
    tapes: tapes.map((tape) => {
      const songs = items.filter((item) => item.kind === tape.name);
      return { ...tape, when: "", story: "", tracks: songs.length ? songs.map((item) => [item.title, item.artist || "", item.story || "", item.id]) : [blank], count: songs.length };
    }),
    gigs: items.filter((item) => item.kind === "Concert I went to").map((item) => [item.title, item.artist || "", item.venue || "", pretty(item.date), item.story || "", item.moment || "", item.id])
  };
};

export default function MixtapeRoom({ items }) {
  const { tapes, gigs, real } = record(items);
  const section = useRef(null);
  const float = useRef(null);
  const dial = useRef(null);
  const deck = useRef(null);
  const stage = useRef(null);
  const big = useRef(null);
  const angle = useRef({ turn: 0, tilt: 0 });
  const drag = useRef(null);
  const from = useRef(null);
  const busy = useRef(false);
  const shown = useRef(false);
  const returning = useRef(false);
  const timers = useRef({ dial: 0, open: 0 });
  const [open, setOpen] = useState(false);
  const [held, setHeld] = useState(0);
  const [visit, setVisit] = useState(0);
  const [station, setStation] = useState(0);
  const [lit, setLit] = useState(-1);
  const [track, setTrack] = useState({ song: 0, time: 0 });
  const [playing, setPlaying] = useState(false);

  const tape = tapes[held];
  const total = tape.tracks.length;

  const rotate = () => {
    const { turn, tilt } = angle.current;
    big.current.firstElementChild.style.transform = `perspective(1100px) rotateX(${tilt}deg) rotateY(${turn}deg)`;
  };

  const tune = (index, glow) => {
    const next = (index + tapes.length) % tapes.length;
    setStation(next);
    setLit(glow ? next : -1);
  };

  const cue = (next) => setTrack({ song: (next + total) % total, time: 0 });

  const select = (index) => {
    if (busy.current || shown.current) return;
    busy.current = true;
    const slots = [...float.current.children];
    const slot = slots[index];
    const shell = slot.querySelector(".mx-tape");
    from.current = { box: shell.getBoundingClientRect(), width: shell.offsetWidth };
    sound.pop();
    slots.forEach((other, at) => other !== slot && move(other, [{ opacity: 1, translate: "0 0" }, { opacity: 0, translate: `${(at - index) * 90}px ${(at - index) * 30}px` }], 320, 0, "forwards"));
    move(dial.current, [{ opacity: 1 }, { opacity: 0 }], 260, 0, "forwards");
    timers.current.open = setTimeout(() => {
      busy.current = false;
      shown.current = true;
      setHeld(index);
      setVisit((count) => count + 1);
      setLit(-1);
      setTrack({ song: 0, time: 0 });
      setOpen(true);
    }, calm() ? 0 : 340);
  };

  const back = () => {
    returning.current = true;
    shown.current = false;
    clearTimeout(timers.current.dial);
    drag.current = null;
    setPlaying(false);
    setLit(-1);
    setOpen(false);
    sound.click();
  };

  useEffect(() => {
    const running = timers.current;
    const stop = watchSoft(section.current);
    return () => {
      stop();
      clearTimeout(running.dial);
      clearTimeout(running.open);
      busy.current = false;
    };
  }, []);

  useLayoutEffect(() => {
    const host = section.current.closest("#room");
    const slots = [...float.current.children];
    if (!open) {
      if (!returning.current) return;
      returning.current = false;
      host.classList.remove("mx-open");
      [...slots, dial.current].forEach((node) => node.getAnimations().forEach((animation) => animation.cancel()));
      host.scrollTop = 0;
      slots.forEach((slot, at) => move(slot, [{ opacity: 0, translate: "0 30px" }, { opacity: 1, translate: "0 0" }], 460, at * 60));
      slots[held].focus({ preventScroll: true });
      return;
    }
    host.classList.add("mx-open");
    host.scrollTop = 0;
    const node = big.current;
    const to = node.getBoundingClientRect();
    const { box, width } = from.current;
    const dx = box.left + box.width / 2 - (to.left + to.width / 2);
    const dy = box.top + box.height / 2 - (to.top + to.height / 2);
    move(node, [{ transform: `translate(${dx}px, ${dy}px) scale(${width / node.offsetWidth})` }, { transform: "none" }], 800);
    const inner = node.firstElementChild;
    inner.style.transition = "none";
    angle.current = { turn: 40, tilt: 4 };
    rotate();
    void inner.offsetWidth;
    inner.style.transition = "";
    angle.current = { turn: 344, tilt: -6 };
    rotate();
    [...deck.current.querySelectorAll(".mx-rise")].forEach((rise, at) => move(rise, [{ opacity: 0, translate: "0 26px" }, { opacity: 1, translate: "0 0" }], 520, 420 + at * 90));
    stage.current.focus({ preventScroll: true });
    return () => host.classList.remove("mx-open");
  }, [open]);

  useEffect(() => {
    if (!playing) return;
    const clock = setInterval(() => {
      setTrack(({ song, time }) => (time + 0.25 >= length ? { song: (song + 1) % total, time: 0 } : { song, time: time + 0.25 }));
    }, 250);
    return () => clearInterval(clock);
  }, [playing, total]);

  useEffect(() => {
    if (!open) return;
    const escape = (event) => {
      if (event.key !== "Escape" || event.target.matches?.("input, textarea")) return;
      event.stopPropagation();
      back();
    };
    addEventListener("keydown", escape, true);
    return () => removeEventListener("keydown", escape, true);
  }, [open]);

  const grab = (event) => {
    drag.current = { x: event.clientX, y: event.clientY, ...angle.current };
    stage.current.setPointerCapture(event.pointerId);
    stage.current.classList.add("held");
  };

  const swing = (event) => {
    const start = drag.current;
    if (!start) return;
    angle.current = {
      turn: start.turn + (event.clientX - start.x) * 0.7,
      tilt: Math.max(-35, Math.min(35, start.tilt - (event.clientY - start.y) * 0.3))
    };
    rotate();
  };

  const drop = () => {
    drag.current = null;
    stage.current.classList.remove("held");
  };

  const nudge = (event) => {
    const step = { ArrowLeft: [-30, 0], ArrowRight: [30, 0], ArrowUp: [0, 10], ArrowDown: [0, -10] }[event.key];
    if (!step) return;
    event.preventDefault();
    const { turn, tilt } = angle.current;
    angle.current = { turn: turn + step[0], tilt: Math.max(-35, Math.min(35, tilt + step[1])) };
    rotate();
  };

  return (
    <section id="mixtape" aria-label="Mixtape room" ref={section}>
      <Shelf
        tapes={tapes}
        hidden={open}
        station={station}
        lit={lit}
        float={float}
        dial={dial}
        onSelect={select}
        onTune={tune}
        onLeave={() => setLit(-1)}
        onStep={(step) => {
          clearTimeout(timers.current.dial);
          sound.click();
          tune(station + step, true);
        }}
        onDial={(index) => {
          clearTimeout(timers.current.dial);
          tune(index, true);
          timers.current.dial = setTimeout(() => select(index), calm() ? 0 : 450);
        }}
      />
      <div className={playing ? "mx-deck playing" : "mx-deck"} hidden={!open} style={{ "--tone": tape.shell }} ref={deck}>
        <button type="button" className="mx-back" onClick={back}>All tapes</button>
        <div
          className="mx-stage"
          tabIndex={0}
          role="img"
          aria-label={`${tape.name} cassette. Drag or use the arrow keys to turn it.`}
          ref={stage}
          onPointerDown={grab}
          onPointerMove={swing}
          onPointerUp={drop}
          onPointerCancel={drop}
          onKeyDown={nudge}
        >
          <div key={visit} className="mx-big" ref={big} dangerouslySetInnerHTML={deckArt[held]} />
          <p className="mx-drag">drag to rotate 360°</p>
        </div>
        <div className="mx-rise">
          <h3 className="mx-name">{tape.name}</h3>
          <p className="mx-line">{tape.line}</p>
        </div>
        <Player
          held={held}
          tape={tape}
          track={track}
          playing={playing}
          onPlay={() => {
            sound.click();
            setPlaying((on) => !on);
          }}
          onSkip={(step) => cue(track.song + step)}
          onSeek={(time) => setTrack(({ song }) => ({ song, time }))}
        />
        <div className="mx-story mx-rise">
          <p className="mx-why">{real ? tape.tracks[track.song]?.[2] : tape.story}</p>
          <dl className="mx-facts">
            {[["Mood", tape.name], ["When I play it", tape.when], ["Songs", tape.count ?? total], ["Sides", "A and B"]].filter(([, value]) => value !== "").map(([term, value]) => (
              <div key={term}><dt>{term}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <ol className="mx-tracks">
            {tape.tracks.map(([title, artist, , id], at) => (
              <li key={`${held}-${id || title}`}>
                <button
                  type="button"
                  aria-current={at === track.song}
                  onClick={() => {
                    sound.click();
                    cue(at);
                    setPlaying(true);
                  }}
                >
                  <span>{String(at + 1).padStart(2, "0")}</span><strong>{title}</strong><em>{artist}</em>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="mx-gigs mx-rise" hidden={tape.icon !== "concert" || !gigs.length}>
          <h4>Concerts I have been to</h4>
          <ul className="mx-stubs">
            {gigs.map(([artist, tour, venue, date, story, moment, id]) => (
              <li key={id || artist} className="mx-ticket">
                <div className="mx-pass">
                  <small>{tour}</small>
                  <strong>{artist}</strong>
                  <span>{venue}</span>
                  <p>{story}</p>
                  {moment && <em>Best moment: {moment}</em>}
                </div>
                <div className="mx-tear"><b>Admit one</b><i aria-hidden="true" /><span>{date}</span></div>
              </li>
            ))}
          </ul>
        </div>
        <p className="mx-huge" aria-hidden="true">{tape.name}</p>
        <SongForm key={visit} tape={tape.name} />
      </div>
      <p className="demo-note">{real ? "The player has no audio yet and nothing you type is sent." : "Stories and songs here are samples. The player has no audio yet and nothing you type is sent."}</p>
    </section>
  );
}
