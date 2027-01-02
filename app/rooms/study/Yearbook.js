import { useLayoutEffect, useRef, useState } from "react";
import { sound } from "../../lib/sound";
import { turnPage } from "./motion";

export default function Yearbook({ stages }) {
  const leaf = useRef(null);
  const [turn, setTurn] = useState({ page: 0, from: null, step: 0 });

  useLayoutEffect(() => {
    if (turn.from === null) return;
    const sheets = leaf.current.children;
    turnPage(sheets[turn.from], sheets[turn.page], turn.step);
  }, [turn]);

  const flip = (step) => {
    [...leaf.current.children].forEach((sheet) => sheet.getAnimations().forEach((motion) => motion.finish()));
    setTurn(({ page }) => ({ page: (page + step + stages.length) % stages.length, from: page, step }));
    sound.click();
  };

  return (
    <>
      <button type="button" className="st-close">Close the yearbook</button>
      <div className="st-year">
        <h3 id="st-title">My yearbook</h3>
        <div className="st-leaf" aria-live="polite" ref={leaf}>
          {stages.map(([name, years, memory, photo], at) => (
            <article key={name} className={at === turn.page ? "st-sheet current" : "st-sheet"} aria-hidden={at !== turn.page}>
              <figure>
                {photo && <img src={photo} alt="" />}
                <figcaption>{name}</figcaption>
              </figure>
              <div>
                <p className="st-code">{years}</p>
                <h4><span>{name}</span></h4>
                {photo.startsWith("/demo/") && <p className="st-school">School name soon</p>}
                <p>{memory}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="st-turns">
          <button type="button" onClick={() => flip(-1)}>Previous page</button>
          <span>{`${turn.page + 1} of ${stages.length}`}</span>
          <button type="button" onClick={() => flip(1)}>Next page</button>
        </p>
      </div>
    </>
  );
}
