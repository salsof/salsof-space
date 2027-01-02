"use client";

import { useEffect, useRef, useState } from "react";
import { coraSay } from "../../lib/cora";
import { sound } from "../../lib/sound";
import { lines } from "../../lib/text";
import { watchSoft } from "../../lib/soften";
import Cup from "./Cup";
import { drinks, places } from "./data";
import Reactions from "./Reactions";
import Receipt from "./Receipt";
import Story from "./Story";
import "./cafe.css";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const count = () => {
  let orders = 0;
  try {
    orders = Number(localStorage.getItem("salsof-orders")) || 0;
  } catch {}
  orders += 1;
  try {
    localStorage.setItem("salsof-orders", String(orders));
  } catch {}
  return String(orders).padStart(2, "0");
};

const glide = (node) => node.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });

const shuffled = () => Object.fromEntries(Object.keys(drinks).sort(() => Math.random() - 0.5).map((key, at) => [key, places[at]]));

const waiting = { title: "Still brewing", beats: ["This cup is waiting for its story."], real: true };

const brew = (items) => {
  if (!items.length) return drinks;
  return Object.fromEntries(Object.entries(drinks).map(([key, drink]) => {
    const stories = items.filter((item) => item.drink === drink.name).map((item) => ({ title: item.title, beats: lines(item.story), real: true }));
    return [key, { ...drink, stories: stories.length ? stories : [waiting] }];
  }));
};

export default function CafeRoom({ items }) {
  const section = useRef(null);
  const brewing = useRef(null);
  const served = useRef(null);
  const turns = useRef({});
  const timers = useRef({ serve: 0, deal: 0 });
  const [spots, setSpots] = useState({ matcha: "left", chamomile: "middle", chocolate: "right" });
  const [stacked, setStacked] = useState(true);
  const [picked, setPicked] = useState("");
  const [making, setMaking] = useState(null);
  const [cup, setCup] = useState(null);
  const [order, setOrder] = useState(null);
  const [shown, setShown] = useState(false);
  const [chosen, setChosen] = useState([]);
  const [comment, setComment] = useState("");
  const [pinned, setPinned] = useState("");
  const [initials, setInitials] = useState("");

  const deal = (wait) => {
    clearTimeout(timers.current.deal);
    setStacked(true);
    timers.current.deal = setTimeout(() => setStacked(false), calm() ? 0 : wait);
  };

  useEffect(() => {
    const state = timers.current;
    deal(900);
    const stop = watchSoft(section.current);
    return () => {
      stop();
      clearTimeout(state.serve);
      clearTimeout(state.deal);
    };
  }, []);

  useEffect(() => {
    if (making) glide(brewing.current);
  }, [making]);

  useEffect(() => {
    if (order) glide(served.current);
  }, [order]);

  const serve = (key) => {
    const drink = brew(items)[key];
    const turn = turns.current[key] ?? 0;
    turns.current[key] = turn + 1;
    setChosen([]);
    setComment("");
    setPinned("");
    setOrder({
      key,
      id: Date.now(),
      story: drink.stories[turn % drink.stories.length],
      number: `Paw No. ${count()}`,
      time: new Date().toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })
    });
    setMaking(null);
    setShown(true);
    sound.click();
    coraSay("Here you go. Enjoy!");
  };

  const choose = (key) => {
    clearTimeout(timers.current.serve);
    setShown(false);
    setCup(key);
    setMaking({ key });
    setPicked(key);
    sound.click();
    timers.current.serve = setTimeout(() => serve(key), calm() ? 0 : 1400);
  };

  const shuffle = () => {
    clearTimeout(timers.current.serve);
    setMaking(null);
    setShown(false);
    setPicked("");
    setSpots(shuffled());
    sound.click();
    deal(550);
  };

  const lean = (event) => {
    if (calm() || event.pointerType !== "mouse") return;
    const button = event.currentTarget;
    const box = button.getBoundingClientRect();
    button.style.setProperty("--tilt-x", `${((event.clientY - box.top) / box.height - 0.5) * -16}deg`);
    button.style.setProperty("--tilt-y", `${((event.clientX - box.left) / box.width - 0.5) * 16}deg`);
  };

  const level = (event) => {
    event.currentTarget.style.removeProperty("--tilt-x");
    event.currentTarget.style.removeProperty("--tilt-y");
  };

  return (
    <section id="cafe" aria-label="Café menu" ref={section}>
      <h3>What would you like today?</h3>
      <p className="pick-hint">Pick a postcard from the table</p>
      <div className="table">
        <div id="menu" className={[picked && "picked", stacked && "stacked"].filter(Boolean).join(" ") || undefined}>
          {Object.entries(drinks).map(([key, drink]) => (
            <button
              key={key}
              type="button"
              className={`pick ${spots[key]}`}
              data-drink={key}
              aria-pressed={picked === key}
              onClick={() => choose(key)}
              onPointerMove={lean}
              onPointerLeave={level}
            >
              <span className="paper">
                <Cup drink={key} />
                <strong>{drink.name}</strong>
                <span>{drink.kind}</span>
              </span>
            </button>
          ))}
        </div>
        <button id="shuffle" type="button" onClick={shuffle}>Shuffle the cards</button>
      </div>
      <div id="brewing" ref={brewing} hidden={!making}>
        <div id="brewing-cup">{cup && <Cup drink={cup} />}</div>
        <p id="brewing-text" aria-live="polite">{cup && `Making your ${drinks[cup].name.toLowerCase()}…`}</p>
      </div>
      <div id="served" ref={served} hidden={!shown}>
        <div id="story-side">
          <article id="story" aria-live="polite" data-drink={order?.key}>
            {order && <Story key={order.id} drink={order.key} story={order.story} />}
          </article>
          <Reactions chosen={chosen} onChange={setChosen} orderId={order?.id} />
          <form
            id="note-form"
            onSubmit={(event) => {
              event.preventDefault();
              const text = comment.trim();
              setPinned(text);
              if (text) coraSay("Pinned to your receipt!");
            }}
          >
            <label htmlFor="note">Leave a comment, emoji welcome (optional)</label>
            <textarea id="note" rows="2" maxLength="120" value={comment} onChange={(event) => setComment(event.target.value)} />
            <button type="submit">Pin to my receipt</button>
            <p>In this demo reactions and comments stay on your screen and aren’t sent yet.</p>
          </form>
        </div>
        <Receipt order={order} chosen={chosen} comment={pinned} initials={initials} onInitials={setInitials} />
      </div>
    </section>
  );
}
