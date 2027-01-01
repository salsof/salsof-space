"use client";

import { useEffect, useRef, useState } from "react";
import { dress } from "../../lib/dress";
import { sound } from "../../lib/sound";
import { watchSoft } from "../../lib/soften";
import { lamp, laptop, topper } from "./art";
import { pieces, terms } from "./data";
import Icon from "./Icon";
import StudyDialog from "./StudyDialog";
import "./study.css";

export default function StudyRoom() {
  const section = useRef(null);
  const art = useRef(null);
  const serial = useRef(0);
  const [dim, setDim] = useState(false);
  const [view, setView] = useState(null);

  useEffect(() => {
    dress(art.current, pieces);
    return watchSoft(section.current);
  }, []);

  const present = (term, source) => {
    if (view) return;
    serial.current += 1;
    setView({ term, source, id: serial.current });
  };

  return (
    <section id="study" aria-label="Card catalog and yearbook" ref={section}>
      <div className={dim ? "st-room dim" : "st-room"}>
        <p className="st-note first">pull a drawer,<br />any semester</p>
        <div className="st-sign"><em>the</em><span>Study</span></div>
        <p className="st-note second">you've got this!</p>
        <div className="st-cabinet">
          <svg className="st-topper" viewBox="0 0 600 232" aria-hidden="true" ref={art} dangerouslySetInnerHTML={topper} />
          <div className="st-drawers">
            {terms.map((term, index) => (
              <button
                key={index}
                type="button"
                className="st-drawer"
                aria-label={`Open the semester ${index + 1} drawer`}
                onClick={(event) => present(index, event.currentTarget)}
              >
                <span className="st-label"><Icon name={term.mark} /><em>sem</em><strong>{index + 1}</strong></span>
                <span className="st-knob" />
              </button>
            ))}
          </div>
          <span className="st-feet" aria-hidden="true" />
        </div>
        <div className="st-desk">
          <button
            type="button"
            className="st-lamp"
            aria-label="Moon lamp"
            aria-pressed={!dim}
            onClick={() => {
              setDim((off) => !off);
              sound.click();
            }}
          >
            <svg viewBox="0 0 110 140" aria-hidden="true" dangerouslySetInnerHTML={lamp} />
          </button>
          <span className="st-laptop"><svg viewBox="0 0 140 108" aria-hidden="true" dangerouslySetInnerHTML={laptop} /></span>
          <button type="button" className="st-book" aria-label="Open my yearbook" onClick={(event) => present(null, event.currentTarget)}>
            <strong>Yearbook</strong>
            <em>my school journey</em>
          </button>
          <p className="st-hint">tap the lamp, or open the yearbook</p>
        </div>
      </div>
      <p className="demo-note">Courses, impressions, reviews and school pages here are samples.</p>
      <StudyDialog view={view} onClose={() => setView(null)} />
    </section>
  );
}
