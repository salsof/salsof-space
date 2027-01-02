"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Pages from "../../components/Pages";
import { sound } from "../../lib/sound";
import { count as number } from "../../lib/text";
import { watchSoft } from "../../lib/soften";
import { projector } from "./art";
import { art, reels, tones } from "./data";
import { Credits, Motif } from "./Reel";
import Suggest from "./Suggest";
import "./screening.css";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const toneStyle = (number) => {
  const [dark, light] = tones[number % tones.length];
  return { "--dark": dark, "--light": light };
};

const marks = Object.keys(art);

const programme = (items) => reels.map((reel, at) => ({
  ...reel,
  shows: items.length
    ? items.filter((item) => item.kind === reel.name).map((item, index) => [item.title, reel.key === "watch" ? 0 : number(item.rating), item.story || "", marks[(index + at) % marks.length]])
    : reel.shows
})).filter((reel) => reel.shows.length);

export default function ScreeningRoom({ items }) {
  const listing = programme(items);
  if (!listing.length) return null;
  return <Screen reels={listing} real={items.length > 0} />;
}

function Screen({ reels, real }) {
  const section = useRef(null);
  const picture = useRef(null);
  const credits = useRef(null);
  const strip = useRef(null);
  const now = useRef({ at: 0, frame: 0, rolling: false });
  const drag = useRef(null);
  const dragged = useRef(false);
  const settle = useRef(0);
  const intro = useRef([]);
  const [show, setShow] = useState({ at: 0, frame: 0, run: 0 });
  const [rolling, setRolling] = useState(false);
  const [dark, setDark] = useState(false);
  const [count, setCount] = useState(null);
  now.current.rolling = rolling;

  const project = useCallback((next) => {
    const list = reels[now.current.at].shows;
    const frame = (next + list.length) % list.length;
    now.current.frame = frame;
    setShow((last) => ({ at: now.current.at, frame, run: last.run + 1 }));
    return frame;
  }, [reels]);

  const center = useCallback((index, smooth = true) => {
    const cell = strip.current.children[index];
    strip.current.scrollTo({ left: cell.offsetLeft - (strip.current.clientWidth - cell.offsetWidth) / 2, behavior: smooth && !calm() ? "smooth" : "auto" });
  }, []);

  const choose = useCallback((next) => center(project(next)), [center, project]);

  const nearest = () => {
    const middle = strip.current.scrollLeft + strip.current.clientWidth / 2;
    const gaps = [...strip.current.children].map((cell) => Math.abs(cell.offsetLeft + cell.offsetWidth / 2 - middle));
    return gaps.indexOf(Math.min(...gaps));
  };

  const halt = () => {
    now.current.rolling = false;
    setRolling(false);
  };

  useEffect(() => watchSoft(section.current), []);

  useEffect(() => {
    center(0, false);
  }, [show.at, center]);

  useEffect(() => {
    if (calm()) return;
    picture.current.animate([{ opacity: 0, filter: "brightness(2)" }, { opacity: 1, filter: "brightness(1)" }], { duration: 380 });
    credits.current.firstElementChild.animate([{ opacity: 0, translate: "0 40px" }, { opacity: 1, translate: "0 0" }], { duration: 900, easing: "cubic-bezier(.2,.8,.2,1)" });
  }, [show.run]);

  useEffect(() => {
    if (!rolling) return;
    const timer = setInterval(() => choose(now.current.frame + 1), 3600);
    return () => clearInterval(timer);
  }, [rolling, choose]);

  useEffect(() => {
    const host = section.current.closest("#room");
    host.classList.toggle("sc-dark", dark);
    return () => host.classList.remove("sc-dark");
  }, [dark]);

  useEffect(() => {
    const move = (event) => {
      if (!drag.current) return;
      const moved = event.clientX - drag.current.x;
      if (Math.abs(moved) > 6) {
        dragged.current = true;
        halt();
        strip.current.classList.add("held");
      }
      if (dragged.current) strip.current.scrollLeft = drag.current.left - moved;
    };
    const drop = () => {
      if (!drag.current) return;
      drag.current = null;
      strip.current.classList.remove("held");
      if (dragged.current) center(nearest());
    };
    addEventListener("pointermove", move);
    addEventListener("pointerup", drop);
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", drop);
      clearTimeout(settle.current);
      intro.current.forEach(clearTimeout);
    };
  }, [center]);

  const load = (index) => {
    sound.pop();
    halt();
    now.current.at = index;
    project(0);
    if (index === show.at) center(0, false);
    intro.current.forEach(clearTimeout);
    if (calm()) return;
    setCount(3);
    intro.current = [setTimeout(() => setCount(2), 300), setTimeout(() => setCount(1), 600), setTimeout(() => setCount(null), 900)];
  };

  const pick = (index) => {
    if (dragged.current) return;
    sound.click();
    halt();
    choose(index);
  };

  const step = (event) => {
    const move = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!move) return;
    event.preventDefault();
    halt();
    choose(now.current.frame + move);
    strip.current.children[now.current.frame].focus({ preventScroll: true });
  };

  const turn = (move) => {
    sound.click();
    halt();
    choose(now.current.frame + move);
  };

  const toggle = () => {
    sound.click();
    if (rolling) {
      halt();
      setDark(false);
      return;
    }
    setDark(true);
    setRolling(true);
  };

  const scrolled = () => {
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      if (drag.current || now.current.rolling) return;
      const index = nearest();
      if (index !== now.current.frame) project(index);
    }, 160);
  };

  const reel = reels[show.at];
  const current = reel.shows[show.frame];
  const [title, , , mark] = current;

  return (
    <section id="screening" aria-label="Screening room" className={rolling ? "rolling" : undefined} ref={section}>
      <div className="sc-stage">
        <div className="sc-machine">
          <svg className="sc-projector" viewBox="0 0 280 300" aria-hidden="true" dangerouslySetInnerHTML={projector} />
          <span className="sc-beam" aria-hidden="true" />
        </div>
        <div className="sc-screen" style={toneStyle(show.frame + show.at)}>
          <span className="sc-valance" aria-hidden="true" />
          <div className="sc-picture" ref={picture}>
            <Motif name={mark} />
            <small>{reel.note}</small>
            <strong>{title}</strong>
          </div>
          <div className="sc-count" aria-hidden="true" hidden={count === null}><b>{count ?? 3}</b></div>
        </div>
      </div>
      <div className="sc-buttons">
        <button type="button" className="sc-roll" onClick={toggle}>{rolling ? "Pause" : "Roll the film"}</button>
        <button
          type="button"
          className="sc-lights"
          aria-pressed={dark}
          onClick={() => {
            sound.click();
            setDark((on) => !on);
          }}
        >
          {dark ? "Lights on" : "Lights off"}
        </button>
      </div>
      <div className="sc-tins" role="group" aria-label="Choose a reel">
        {reels.map((item, index) => (
          <button key={item.key} type="button" aria-pressed={index === show.at} onClick={() => load(index)}>
            <span className="sc-tin" aria-hidden="true"><i /></span>
            {item.name}
          </button>
        ))}
      </div>
      <div className="sc-reelbar">
        <button type="button" className="sc-arrow" aria-label="Previous title" onClick={() => turn(-1)}>&#8249;</button>
        <div className="sc-film">
          <div
            className="sc-strip"
            ref={strip}
            onScroll={scrolled}
            onKeyDown={step}
            onPointerDown={(event) => {
              dragged.current = false;
              if (event.pointerType !== "mouse") return;
              drag.current = { x: event.clientX, left: strip.current.scrollLeft };
            }}
          >
            {reel.shows.map(([name, , , icon], index) => (
              <button
                key={`${reel.key}-${index}`}
                type="button"
                style={toneStyle(index + show.at)}
                aria-current={index === show.frame}
                onClick={() => pick(index)}
              >
                <Motif name={icon} />
                <span>{name}</span>
              </button>
            ))}
          </div>
        </div>
        <button type="button" className="sc-arrow" aria-label="Next title" onClick={() => turn(1)}>&#8250;</button>
      </div>
      <p className="sc-hint">slide the film to change what is on screen</p>
      <div className="sc-credits" aria-live="polite" ref={credits}>
        <Credits key={show.run} show={current} />
      </div>
      <Suggest />
      <p className="demo-note">{real ? "Nothing you type here is sent yet." : "Ratings, reviews and the watchlist are samples, and nothing you type is sent."}</p>
    </section>
  );
}
