import { useEffect, useRef, useState } from "react";
import { sound } from "../../lib/sound";
import { lantern } from "./art";
import { drops, label, lanterns } from "./data";

const lamp = { __html: lantern };

export default function Lanterns({ onOpen }) {
  const dialog = useRef(null);
  const [lit, setLit] = useState([]);
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (open !== null && !dialog.current.open) dialog.current.showModal();
  }, [open]);

  const show = (index) => {
    setOpen(index);
    setLit((list) => [...list, index]);
    onOpen();
    sound.ding();
  };

  const [kind, name, text] = open === null ? [] : lanterns[open];

  return (
    <>
      <div className="jn-lanterns">
        {lanterns.map(([type, title], index) => (
          <button
            key={title}
            type="button"
            className={["jn-lantern", type, lit.includes(index) && "lit"].filter(Boolean).join(" ")}
            style={{ "--drop": `${drops[index]}px`, "--delay": `-${index * .6}s` }}
            onClick={() => show(index)}
          >
            <span className="jn-hang" aria-hidden="true" dangerouslySetInnerHTML={lamp} />
            <span className="jn-name">{title}</span>
            <span className="jn-tag">{label[type]}</span>
          </button>
        ))}
      </div>
      <p className="demo-note">The stories in these lanterns are samples until I write my own.</p>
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
