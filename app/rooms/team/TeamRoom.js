"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { soften } from "../../lib/soften";
import Badge from "./Badge";
import Charm from "./Charm";
import { teams } from "./data";
import Invite from "./Invite";
import TeamViewer from "./TeamViewer";
import "./team.css";

const layout = (narrow) => {
  let next = 0;
  return (narrow ? [3, 3, 3, 2] : [3, 4, 4]).map((size) => Array.from({ length: size }, () => next++));
};

export default function TeamRoom() {
  const section = useRef(null);
  const items = useRef([]);
  const serial = useRef(0);
  const [narrow, setNarrow] = useState(null);
  const [view, setView] = useState(null);

  useEffect(() => {
    const query = matchMedia("(max-width: 640px)");
    const fit = () => {
      setView(null);
      setNarrow(query.matches);
    };
    fit();
    query.addEventListener("change", fit);
    return () => query.removeEventListener("change", fit);
  }, []);

  useEffect(() => {
    if (narrow === null) return;
    const frame = requestAnimationFrame(() => soften(section.current));
    return () => cancelAnimationFrame(frame);
  }, [narrow]);

  const show = (index) => {
    if (view) return;
    serial.current += 1;
    setView({ index, id: serial.current });
  };

  const close = useCallback(() => setView(null), []);

  return (
    <section id="team" aria-label="Team lanyards" ref={section}>
      <div className="tm-room">
        <p className="tm-sign"><span>Team</span><em>Room</em></p>
        <p className="tm-note">take a lanyard down,<br />then turn it over</p>
        <p className="tm-chalk hello" aria-hidden="true">hello,<br />teammates!</p>
        <div className="tm-wall">
          {narrow !== null && layout(narrow).map((row, at) => (
            <div key={`${narrow}-${at}`} className="tm-rail">
              {row.map((index) => (
                <button
                  key={index}
                  type="button"
                  className={`tm-item ${teams[index].strap}-strap${at === 0 && index === 1 ? " main" : ""}`}
                  aria-label={`Open the ${teams[index].name} card`}
                  ref={(node) => { items.current[index] = node; }}
                  onClick={() => show(index)}
                >
                  <span className="tm-hang">
                    <svg className="tm-strap" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M45 4C35 8 36 34 48 60" />
                      <path d="M55 4C65 8 64 34 52 60" />
                    </svg>
                    <span className="tm-clip" />
                    <Badge team={teams[index]} />
                  </span>
                  <span className="tm-peg" />
                </button>
              ))}
            </div>
          ))}
        </div>
        <span className="tm-tray" aria-hidden="true"><i /><i /><i /></span>
        <Charm side="left" />
        <Charm side="right" />
      </div>
      <p className="demo-note">All roles, stories and photos here are samples.</p>
      <Invite />
      <TeamViewer view={view} items={items} onClose={close} />
    </section>
  );
}
