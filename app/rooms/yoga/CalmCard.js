"use client";

import { useEffect, useRef, useState } from "react";
import { sound } from "../../lib/sound";
import { bud } from "./art";
import { lines } from "./data";

export default function CalmCard({ draw }) {
  const dialog = useRef(null);
  const paper = useRef(null);
  const last = useRef(-1);
  const [line, setLine] = useState("");

  const pick = () => {
    let next = Math.floor(Math.random() * lines.length);
    if (next === last.current) next = (next + 1) % lines.length;
    last.current = next;
    setLine(lines[next]);
    if (!dialog.current.open) dialog.current.showModal();
    paper.current.classList.remove("in");
    void paper.current.offsetWidth;
    paper.current.classList.add("in");
  };

  useEffect(() => {
    if (draw) pick();
  }, [draw]);

  return (
    <dialog className="yg-card-dialog" aria-label="Calm card" ref={dialog} onClick={(event) => event.target === dialog.current && dialog.current.close()}>
      <div className="yg-paper-card" ref={paper}>
        <svg viewBox="-46 -44 92 56" aria-hidden="true" dangerouslySetInnerHTML={bud} />
        <p className="yg-line">{line}</p>
        <div className="yg-buttons">
          <button
            type="button"
            className="yg-again"
            onClick={() => {
              sound.pop();
              pick();
            }}
          >
            Another one
          </button>
          <button type="button" className="yg-close" onClick={() => dialog.current.close()}>Back to the pond</button>
        </div>
      </div>
    </dialog>
  );
}
