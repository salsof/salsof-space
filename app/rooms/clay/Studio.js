"use client";

import { memo, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { watchSoft } from "../../lib/soften";
import { raw } from "./data";
import { Beads, Boxes, Kiln, Note, Shelf, Wheel, Wishes } from "./Dialogs";
import { createStudio } from "./engine";

const Scene = memo(function Scene() {
  return <svg className="cy-scene" viewBox="0 0 900 520" role="group" aria-label="A warm pottery studio in the late afternoon: Salsa paints a little mug on a stool while Cora peeks out of a gift box" />;
});

const first = { shape: "lump", tone: raw, motif: "plain", made: "", blank: undefined, count: null, tagged: "", tags: [], pots: null, worked: null, found: null, fresh: "", prize: "", opening: false };

export default function Studio() {
  const section = useRef(null);
  const studio = useRef(null);
  const [words, setWords] = useState("Tap anything in the studio. The wheel is warm and ready.");
  const [view, setView] = useState(first);
  const [name, setName] = useState("");
  const api = () => studio.current;

  useEffect(() => {
    const made = createStudio(section.current, {
      say: setWords,
      set: (patch) => setView((old) => ({ ...old, ...patch })),
      now: (job) => flushSync(job)
    });
    studio.current = made;
    const unwatch = watchSoft(section.current);
    return () => {
      unwatch();
      made.destroy();
    };
  }, []);

  function retype(event) {
    setName(event.target.value);
    api().retype();
  }

  function tie(event) {
    event.preventDefault();
    if (api().tie(name.trim().slice(0, 18))) setName("");
  }

  return (
    <section id="clay" aria-label="Clay and Beads" ref={section}>
      <svg className="cy-defs" width="0" height="0" aria-hidden="true"><defs /></svg>
      <div className="cy-stage">
        <Scene />
      </div>
      <p className="cy-say" aria-live="polite">{words}</p>
      <p className="demo-note">Works, stories and wishes are samples until I add my own.</p>
      <Wheel view={view} api={api} />
      <Beads view={view} api={api} name={name} onName={retype} onTie={tie} />
      <Shelf view={view} api={api} />
      <Boxes view={view} api={api} />
      <Kiln view={view} api={api} />
      <Note />
      <Wishes />
    </section>
  );
}
