"use client";

import { memo, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { watchSoft } from "../../lib/soften";
import { swap } from "../../lib/swap";
import { journals } from "./journals";
import { art } from "./picnic";
import { createTable } from "./table";

const Picnic = memo(function Picnic() {
  return <svg className="cf-scene" viewBox="0 0 900 520" preserveAspectRatio="xMidYMax slice" role="group" aria-label="A morning picnic in a flower garden: Salsa writes in her journal on a blanket while Cora is tangled in a blue ribbon" />;
});

const covers = journals.map((journal) => ({ __html: art(journal.pages[0].art) }));

const write = (items) => {
  if (!items.length) return journals.map((journal) => journal.pages);
  const pages = [...items].reverse().filter((item) => item.kind === "Journal page");
  return journals.map((journal, index) => pages
    .filter((item) => (item.book || journals[0].name) === journal.name)
    .map((item, at) => ({ art: journal.pages[at % journal.pages.length].art, title: item.title, note: item.line || "", more: item.story || "", photo: item.photo || "", real: true })));
};

export default function Journal({ items }) {
  const [written] = useState(() => write(items));
  const section = useRef(null);
  const table = useRef(null);
  const [words, setWords] = useState("Pick a journal, or say hi to us on the blanket.");
  const [pressed, setPressed] = useState(-1);
  const [leaf, setLeaf] = useState("");

  useEffect(() => {
    const restore = journals.map((journal, index) => swap(journal.pages, written[index]));
    const api = createTable(section.current, {
      say: setWords,
      press: setPressed,
      leaf: (html) => flushSync(() => setLeaf(html))
    });
    table.current = api;
    const unwatch = watchSoft(section.current);
    return () => {
      unwatch();
      api.destroy();
      restore.forEach((undo) => undo());
    };
  }, [written]);

  return (
    <section id="craft" aria-label="The journal table" ref={section}>
      <h3 className="cf-head">The journal table</h3>
      <svg className="cf-defs" width="0" height="0" aria-hidden="true"><defs /></svg>
      <div className="cf-stage">
        <Picnic />
      </div>
      <p className="cf-say" aria-live="polite">{words}</p>
      <div className="cf-books" role="group" aria-label="Journals">
        {journals.map((journal, index) => (
          <button key={journal.name} type="button" data-book={index} aria-pressed={index === pressed} style={{ "--tone": journal.tone }} onClick={() => table.current.unfold(index)}>
            <span dangerouslySetInnerHTML={covers[index]} />
            <b>{journal.name}</b>
            <small>{written[index].length} {written[index].length === 1 ? "page" : "pages"}</small>
          </button>
        ))}
      </div>
      <div className="cf-shelf" hidden>
        <h3 />
        <ol className="cf-strip" />
        <div className="cf-tools">
          <button type="button" aria-label="Slide back" onClick={() => table.current.slide(-1)}>&#8249;</button>
          <button type="button" className="cf-fold" onClick={() => table.current.fold()}>Fold it back</button>
          <button type="button" aria-label="Slide forward" onClick={() => table.current.slide(1)}>&#8250;</button>
        </div>
      </div>
      {!items.length && <p className="demo-note">All journal pages are samples until I add my own.</p>}
      <dialog className="cf-dialog" aria-label="Journal page" onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}>
        <div className="cf-leaf" dangerouslySetInnerHTML={{ __html: leaf }} />
        <div className="cf-turn">
          <button type="button" aria-label="Previous page" onClick={() => table.current.turn(-1)}>&#8249;</button>
          <button type="button" className="cf-close" onClick={(event) => event.currentTarget.closest("dialog").close()}>Close</button>
          <button type="button" aria-label="Next page" onClick={() => table.current.turn(1)}>&#8250;</button>
        </div>
      </dialog>
    </section>
  );
}
