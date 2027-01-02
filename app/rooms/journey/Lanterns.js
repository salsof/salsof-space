import { useEffect, useRef, useState } from "react";
import Pages from "../../components/Pages";
import { sound } from "../../lib/sound";
import { lantern } from "./art";
import { drops, label, lanterns } from "./data";

const lamp = { __html: lantern };

const samples = lanterns.map(([type, title, text]) => ({ id: title, type, title, text }));

export default function Lanterns({ items, onOpen }) {
  const list = items.length
    ? [...items].reverse().map((item) => ({ id: item.id, type: item.kind === "Umrah" ? "umrah" : "miracle", title: item.title, text: item.story || "" }))
    : samples;
  const dialog = useRef(null);
  const [lit, setLit] = useState([]);
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (open !== null && !dialog.current.open) dialog.current.showModal();
  }, [open]);

  const show = (item) => {
    setOpen(item);
    setLit((ids) => [...ids, item.id]);
    onOpen();
    sound.ding();
  };

  const { type: kind, title: name, text } = open || {};

  return (
    <>
      <Pages list={list} size={6}>
        {(slice) => (
          <div className="jn-lanterns">
            {slice.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={["jn-lantern", item.type, lit.includes(item.id) && "lit"].filter(Boolean).join(" ")}
                style={{ "--drop": `${drops[index]}px`, "--delay": `-${index * .6}s` }}
                onClick={() => show(item)}
              >
                <span className="jn-hang" aria-hidden="true" dangerouslySetInnerHTML={lamp} />
                <span className="jn-name">{item.title}</span>
                <span className="jn-tag">{label[item.type]}</span>
              </button>
            ))}
          </div>
        )}
      </Pages>
      {!items.length && <p className="demo-note">The stories in these lanterns are samples until I write my own.</p>}
      <dialog
        className="jn-dialog"
        aria-labelledby="jn-heading"
        data-kind={kind}
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
      >
        <img className="jn-praying" src="/demo/img/salsa-journey-pray.webp" alt="" />
        <p className="jn-kind">{kind && label[kind]}</p>
        <h3 id="jn-heading">{name}</h3>
        <p className="jn-story">{text}</p>
        <button type="button" className="jn-close" onClick={() => dialog.current.close()}>Close</button>
      </dialog>
    </>
  );
}
