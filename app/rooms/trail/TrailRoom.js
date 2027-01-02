"use client";

import { memo, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Pages from "../../components/Pages";
import { watchSoft } from "../../lib/soften";
import { swap } from "../../lib/swap";
import { badge, leaf, wind } from "./art";
import { finds, hikes, peaks } from "./data";
import { Board, Pocket, Scope } from "./Dialogs";
import { createHike } from "./engine";
import "./trail.css";

const breeze = { __html: wind };

const Sky = memo(function Sky() {
  return (
    <>
      <svg className="tl-scene" role="group" aria-label="A pine forest trail: Salsa hikes uphill with Cora, past four story boards to the summit" />
      <div className="tl-rays" aria-hidden="true" />
      <div className="tl-wind" aria-hidden="true" dangerouslySetInnerHTML={breeze} />
    </>
  );
});

function Stamp({ got, label, mark, empty }) {
  const name = `${label} ${got ? "collected" : "missing"}`;
  if (mark) return <li className={got ? "got" : ""} aria-label={name} dangerouslySetInnerHTML={{ __html: mark }} />;
  return <li className="" aria-label={name}>{empty}</li>;
}

const gather = (items) => {
  if (!items.length) return [{ hikes: [...hikes], peaks: [...peaks] }];
  const climbed = items.filter((item) => item.kind !== "Wishlist peak").reverse();
  const wished = items.filter((item) => item.kind === "Wishlist peak").reverse();
  const total = Math.max(1, Math.ceil(climbed.length / 4), Math.ceil(wished.length / 4));
  return Array.from({ length: total }, (_, page) => ({
    mark: `-${climbed.slice(page * 4, page * 4 + 4).map((item) => item.id).join("-")}`,
    hikes: climbed.slice(page * 4, page * 4 + 4).map((item, at) => ({ ...hikes[at], peak: item.title, height: item.height || "", when: item.when || "", story: item.story || "" })),
    peaks: wished.slice(page * 4, page * 4 + 4).map((item, at) => ({ ...peaks[at], name: item.title, wish: item.story || "" }))
  }));
};

export default function TrailRoom({ items }) {
  const [pages] = useState(() => gather(items));
  return (
    <Pages list={pages} size={1}>
      {([page]) => <Climb page={page} real={items.length > 0} />}
    </Pages>
  );
}

function Climb({ page, real }) {
  const section = useRef(null);
  const hike = useRef(null);
  const runs = useRef(0);
  const [hud, setHud] = useState({ stamps: [], cleared: false, pocket: 0 });
  const [nav, setNav] = useState({ label: "Climb to post 1", turn: false, down: false });
  const [say, setSay] = useState({ words: "", on: false });
  const [noisy, setNoisy] = useState(null);
  const [post, setPost] = useState({ run: 0, html: "" });
  const [slots, setSlots] = useState([]);
  const [lens, setLens] = useState(null);

  useEffect(() => {
    const restore = [swap(hikes, page.hikes), swap(peaks, page.peaks)];
    const api = createHike(section.current, {
      hud: setHud,
      nav: setNav,
      say: (words, on) => setSay({ words, on }),
      noisy: setNoisy,
      board(index, fresh) {
        runs.current += 1;
        flushSync(() => setPost({ run: runs.current, html: leaf(index, fresh) }));
      },
      slots: (next) => flushSync(() => setSlots(next)),
      lens: (next) => flushSync(() => setLens(next))
    }, page.mark);
    hike.current = api;
    const unwatch = watchSoft(section.current);
    return () => {
      unwatch();
      api.destroy();
      restore.forEach((undo) => undo());
    };
  }, [page]);

  return (
    <section id="trail" aria-label="The Little Trail" ref={section}>
      <div className="tl-climb">
        <div className="tl-view">
          <Sky />
          <div className="tl-hud">
            <ul className="tl-stamps" aria-label="Stamp card">
              {page.hikes.map((item, index) => {
                const got = hud.stamps.includes(index);
                return <Stamp key={`${index}-${got}`} got={got} label={`Post ${index + 1} stamp`} mark={got && badge(item.icon)} empty={index + 1} />;
              })}
              <Stamp key={`summit-${hud.cleared}`} got={hud.cleared} label="Summit stamp" mark={hud.cleared ? badge("flag", "#3f7259") : badge("flag", "#b9b6a4")} />
            </ul>
            <button type="button" className="tl-bag" onClick={() => hike.current.openPocket()}>Pocket <b>{hud.pocket}/{finds.length}</b></button>
            <button type="button" className="tl-voice" aria-pressed={noisy ?? undefined} onClick={() => hike.current.toggleSound()}>{noisy === false ? "Forest sounds off" : "Forest sounds on"}</button>
          </div>
          <p className={say.on ? "tl-say on" : "tl-say"} aria-live="polite">{say.words}</p>
          <div className="tl-walk">
            <button type="button" className="tl-down" aria-label="Walk down to the last stop" hidden={!nav.down} onClick={() => hike.current.walkDown()}>&#8595;</button>
            <button type="button" className={nav.turn ? "tl-up turn" : "tl-up"} onClick={() => hike.current.climbUp()}><span>{nav.label}</span><i aria-hidden="true">&#8593;</i></button>
          </div>
        </div>
      </div>
      <p className="demo-note">{real ? "Finds are samples until I add my own." : "Hikes, peaks and finds are samples until I add my own."}</p>
      <Board post={post} onClose={() => hike.current.closeBoard()} />
      <Pocket slots={slots} />
      <Scope peaks={page.peaks} lens={lens} onTurn={(way) => hike.current.turn(way)} onArrow={(event) => hike.current.arrow(event)} onSwipe={(way) => hike.current.swipe(way)} />
    </section>
  );
}
