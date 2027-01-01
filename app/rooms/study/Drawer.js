import { useLayoutEffect, useRef, useState } from "react";
import { sound } from "../../lib/sound";
import { moods } from "./art";
import { terms } from "./data";
import Icon from "./Icon";
import { animate } from "./motion";

const code = (term, at) => `DEMO ${term + 1}0${at + 1}`;

export default function Drawer({ term }) {
  const card = useRef(null);
  const first = useRef(true);
  const [at, setAt] = useState(0);
  const { courses } = terms[term];

  useLayoutEffect(() => {
    if (first.current) return;
    const motion = animate(card.current, [{ transform: "translateY(26px)", opacity: 0 }, { transform: "none", opacity: 1 }], 380);
    return () => motion.cancel();
  }, [at]);

  const pick = (next) => {
    if (next === at) return;
    first.current = false;
    setAt(next);
    sound.click();
  };

  return (
    <>
      <button type="button" className="st-close">Close the drawer</button>
      <div className="st-open">
        <div className="st-box">
          <div className="st-files">
            {courses.map(([name, mark], index) => (
              <button key={name} type="button" className="st-course" aria-pressed={index === at} onClick={() => pick(index)}>
                <b>{code(term, index)}</b>
                <span><Icon name={mark} /><i>{name}</i></span>
              </button>
            ))}
          </div>
          <div className="st-front">
            <h3 id="st-title">Semester {term + 1}</h3>
            <span className="st-knob" />
          </div>
        </div>
        <div className="st-card" aria-live="polite" ref={card}>
          <Detail term={term} at={at} />
        </div>
      </div>
    </>
  );
}

function Detail({ term, at }) {
  const [name, mark] = terms[term].courses[at];
  const mood = moods[(term * 3 + at * 2) % moods.length];
  return (
    <>
      <p className="st-code">{code(term, at)}</p>
      <h4><Icon name={mark} /><span>{name}</span></h4>
      <h5>Course review</h5>
      <p>A sample review of {name}: what I enjoyed, what was hard, and one tip for the next student.</p>
      <h5>My modules</h5>
      <ol>
        {["The big picture", "Core ideas", "Worked examples"].map((chapter, index) => (
          <li key={chapter}>
            <span>Chapter {index + 1}. {chapter}</span>
            <button type="button" disabled>PDF soon</button>
          </li>
        ))}
      </ol>
      <div className="st-feel">
        <svg className="st-mood" viewBox="0 0 64 64" aria-hidden="true" dangerouslySetInnerHTML={mood.art} />
        <p><strong>{mood.name}</strong><span>{mood.line}</span></p>
      </div>
    </>
  );
}
