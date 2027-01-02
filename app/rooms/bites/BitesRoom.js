"use client";

import { memo, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { watchSoft } from "../../lib/soften";
import { count as number } from "../../lib/text";
import { places } from "./data";
import { createTrip } from "./engine";
import "./bites.css";

const RailMap = memo(function RailMap() {
  return <svg className="bt-map" viewBox="0 0 910 374" role="group" aria-label="Rail route across Indonesia with a station for each city" />;
});

const Train = memo(function Train() {
  return <svg className="bt-scene" viewBox="0 -60 900 620" preserveAspectRatio="xMidYMid slice" role="group" aria-label="Inside an old steam train: Salsa drinks coffee by the window while Cora naps on a croissant pillow" />;
});

const Trunk = memo(function Trunk() {
  return <svg className="bt-trunk" viewBox="0 0 600 360" role="group" aria-label="Suitcase with one sticker for each city visited" />;
});

const dismiss = (event) => {
  if (event.target === event.currentTarget || event.target.closest(".bt-close")) event.currentTarget.close();
};

const collect = (items) => ({
  real: items.length > 0,
  finds: Object.fromEntries(places.map((place) => [place.id, items.length
    ? items.filter((item) => item.city === place.city).map((item) => ({ name: item.title, dish: item.dish || "", story: item.story || "", scores: [number(item.taste), number(item.vibes), number(item.photos)] }))
    : [place]]))
});

export default function BitesRoom({ items }) {
  const section = useRef(null);
  const trip = useRef(null);
  const [riding, setRiding] = useState(false);
  const [words, setWords] = useState("Pick a station and hop on.");
  const [line, setLine] = useState({ here: -1, stamps: [] });
  const [count, setCount] = useState("");
  const [tag, setTag] = useState("");

  useEffect(() => {
    const api = createTrip(section.current, {
      say: setWords,
      count: setCount,
      line: (here, stamps) => setLine({ here, stamps: [...stamps] }),
      view: (next) => flushSync(() => setRiding(next)),
      tag: (html) => flushSync(() => setTag(html))
    }, collect(items));
    trip.current = api;
    const unwatch = watchSoft(section.current);
    return () => {
      unwatch();
      api.destroy();
    };
  }, [items]);

  function send(event) {
    event.preventDefault();
    event.currentTarget.reset();
    trip.current.send();
  }

  return (
    <section id="bites" aria-label="Bites and Miles" ref={section}>
      <svg className="bt-defs" width="0" height="0" aria-hidden="true"><defs /></svg>
      <div className="bt-route" hidden={riding}>
        <div className="bt-board">
          <h3>Bites &amp; Miles</h3>
          <div className="bt-sheet"><RailMap /></div>
        </div>
      </div>
      <div className="bt-ride" hidden={!riding}>
        <div className="bt-stage">
          <Train />
        </div>
      </div>
      <p className="bt-say" aria-live="polite">{words}</p>
      <ol className="bt-line" aria-label="Stations">
        {places.map((place, index) => (
          <li key={place.id}>
            <button type="button" data-index={index} aria-pressed={index === line.here} className={line.stamps.includes(place.id) ? "seen" : ""} onClick={() => trip.current.travel(index)}>
              <i />
              <span>{place.city}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="bt-controls">
        <button type="button" className="bt-back" onClick={() => trip.current.back()}>Route map</button>
        <button type="button" className="bt-write" onClick={() => trip.current.write()}>Send me a postcard</button>
      </div>
      <div className="bt-case">
        <h3>The sticker suitcase</h3>
        <Trunk />
        <p className="bt-count" aria-live="polite">{count}</p>
        <button type="button" className="bt-clear" onClick={() => trip.current.clear()}>Empty the suitcase</button>
      </div>
      {!items.length && <p className="demo-note">All places, ratings and stories are sample data until I add my own.</p>}
      <dialog className="bt-tag-dialog" aria-label="Luggage tag" onClick={dismiss}>
        <div className="bt-tag">
          <svg className="bt-hole" viewBox="0 0 80 60" aria-hidden="true">
            <path d="M38 40C10 22 16 2 34 6c14 4 12 22 6 34l-4-1c5-11 7-27-3-29c-11-2-14 12 8 27z" fill="#c99a57" />
            <circle cx="40" cy="42" r="13" fill="#c99a57" />
            <circle cx="40" cy="42" r="7" fill="#4a2a20" />
          </svg>
          <div className="bt-label" dangerouslySetInnerHTML={{ __html: tag }} />
          <button type="button" className="bt-close">Close</button>
        </div>
      </dialog>
      <dialog className="bt-post-dialog" aria-label="Postcard" onClick={dismiss}>
        <form className="bt-form" onSubmit={send}>
          <svg className="bt-stamp" viewBox="0 0 60 70" aria-hidden="true">
            <rect x="4" y="4" width="52" height="62" rx="3" fill="#f2cfc6" />
            <rect x="10" y="10" width="40" height="50" rx="2" fill="#7a2f45" />
            <path d="M30 46q-18-11-13-22q6-9 13 1q7-10 13-1q5 11-13 22z" fill="#fbf0e4" />
          </svg>
          <h3>Postcard for me</h3>
          <label>Place name<input name="place" maxLength={40} required /></label>
          <label>City<input name="city" maxLength={30} required /></label>
          <label>Why should I go?<textarea name="why" rows={2} maxLength={120} /></label>
          <button type="submit" className="bt-submit">Post it</button>
          <button type="button" className="bt-close">Close</button>
          <p className="demo-note">Demo only: nothing is sent yet.</p>
        </form>
      </dialog>
    </section>
  );
}
