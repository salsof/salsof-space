import { useLayoutEffect, useRef, useState } from "react";
import { sound } from "../../lib/sound";
import { moods } from "./art";
import Icon from "./Icon";
import { animate } from "./motion";

const code = (term, at) => `DEMO ${term + 1}0${at + 1}`;

export default function Drawer({ term, terms, real }) {
  const card = useRef(null);
  const first = useRef(true);
  const [at, setAt] = useState(0);
  const { courses } = terms[term];
  const page = Math.floor(at / 4);
  const total = Math.ceil(courses.length / 4);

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
            {courses.slice(page * 4, page * 4 + 4).map(([name, mark], slot) => {
              const index = page * 4 + slot;
              return (
              <button key={`${index}-${name}`} type="button" className="st-course" aria-pressed={index === at} onClick={() => pick(index)}>
                <b>{real ? `Course ${index + 1}` : code(term, index)}</b>
                <span><Icon name={mark} /><i>{name}</i></span>
              </button>
              );
            })}
          </div>
          <div className="st-front">
            <h3 id="st-title">Semester {term + 1}</h3>
            <span className="st-knob" />
          </div>
        </div>
        <div className="st-card" aria-live="polite" ref={card}>
          {courses.length ? <Detail term={term} at={at} course={courses[at]} real={real} /> : <p>Nothing filed in this drawer yet.</p>}
          {total > 1 && <p className="st-pages">
            <button type="button" disabled={page === 0} onClick={() => pick((page - 1) * 4)}>Earlier files</button>
            <span>{page + 1} of {total}</span>
            <button type="button" disabled={page === total - 1} onClick={() => pick((page + 1) * 4)}>More files</button>
          </p>}
        </div>
      </div>
    </>
  );
}

function Detail({ term, at, course, real }) {
  const [name, mark, notes] = course;
  const mood = moods[(term * 3 + at * 2) % moods.length];
  return (
    <>
      <p className="st-code">{real ? `Semester ${term + 1}` : code(term, at)}</p>
      <h4><Icon name={mark} /><span>{name}</span></h4>
      {real ? <Notes notes={notes} /> : <>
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
      </>}
    </>
  );
}

function Notes({ notes }) {
  return (
    <>
      {notes.review && <>
        <h5>Course review</h5>
        <p className="st-review">{notes.review}</p>
      </>}
      {notes.modules.length > 0 && <>
        <h5>My modules</h5>
        <ol>
          {notes.modules.map((module, index) => <li key={index}><span>{module}</span></li>)}
        </ol>
      </>}
      {notes.pdf && <p><a className="st-pdf" href={notes.pdf} target="_blank" rel="noreferrer">Open my notes (PDF)</a></p>}
    </>
  );
}
