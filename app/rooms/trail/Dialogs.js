import { useRef } from "react";
import { shape } from "./art";
import { finds, peaks } from "./data";

const dismiss = (event) => {
  if (event.target === event.currentTarget || event.target.closest(".tl-close")) event.currentTarget.close();
};

export function Board({ post, onClose }) {
  return (
    <dialog data-name="board" aria-label="Hike story" onClick={dismiss} onClose={onClose}>
      <div className="tl-board">
        <div key={post.run} className="tl-page" dangerouslySetInnerHTML={{ __html: post.html }} />
        <div className="tl-door left" aria-hidden="true" />
        <div className="tl-door right" aria-hidden="true" />
      </div>
      <button type="button" className="tl-close">Back to the trail</button>
    </dialog>
  );
}

export function Pocket({ slots }) {
  return (
    <dialog data-name="pocket" aria-label="Pocket" onClick={dismiss}>
      <div className="tl-sheet">
        <h3>My pocket</h3>
        <ul className="tl-slots">
          {slots.map((state, index) => {
            const find = finds[index];
            if (state === "kept") {
              return (
                <li key={find.name}>
                  <svg viewBox="-24 -24 48 48" aria-hidden="true" dangerouslySetInnerHTML={{ __html: shape(find) }} />
                  <b>{find.name}</b>
                  <small>{find.line}</small>
                </li>
              );
            }
            return (
              <li key={`${find.name}-empty`} className="empty">
                <i>?</i>
                <b>Not found yet</b>
                <small>{state === "seen" ? "It is still lying on the trail." : "Cora is still sniffing."}</small>
              </li>
            );
          })}
        </ul>
        <button type="button" className="tl-close">Close</button>
      </div>
    </dialog>
  );
}

export function Scope({ lens, onTurn, onArrow, onSwipe }) {
  const swipe = useRef(null);
  const peak = lens === null ? null : peaks[lens];

  function lift(event) {
    if (swipe.current !== null && Math.abs(event.clientX - swipe.current) > 30) onSwipe(event.clientX < swipe.current ? 1 : -1);
    swipe.current = null;
  }

  return (
    <dialog data-name="scope" aria-label="Telescope" onClick={dismiss} onKeyDown={onArrow}>
      <div className="tl-glass" onPointerDown={(event) => (swipe.current = event.clientX)} onPointerUp={lift}>
        <div className="tl-pan" />
      </div>
      <h3>{peak?.name}</h3>
      <p className="tl-wish" aria-live="polite">{peak?.wish}</p>
      <p className="tl-count">{peak && `${lens + 1} of ${peaks.length}`}</p>
      <div className="tl-turns">
        <button type="button" className="tl-turn" aria-label="Previous mountain" onClick={() => onTurn(-1)}>&#8249;</button>
        <button type="button" className="tl-close">Close</button>
        <button type="button" className="tl-turn" aria-label="Next mountain" onClick={() => onTurn(1)}>&#8250;</button>
      </div>
    </dialog>
  );
}
