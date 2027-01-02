"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Pages from "../../components/Pages";
import { soften } from "../../lib/soften";
import { lines } from "../../lib/text";
import Badge from "./Badge";
import Charm from "./Charm";
import { moments, teams as samples } from "./data";
import Invite from "./Invite";
import TeamViewer from "./TeamViewer";
import "./team.css";

const layout = (narrow, count) => {
  let next = 0;
  return (narrow ? [3, 3, 3, 2] : [3, 4, 4]).map((size) => Array.from({ length: size }, () => next++).filter((index) => index < count)).filter((row) => row.length);
};

const sample = (team) => ({
  ...team,
  did: ["A sample of something I worked on here.", "Another sample task, in my own words later.", "One more line for a small win."],
  story: `A sample story about the people I met in ${team.name} and one lesson I took home.`,
  photos: moments
});

const join = (items) => items.length
  ? [...items].reverse().map((item, index) => ({
    id: item.id,
    name: item.title,
    mark: item.mark || "flag",
    tone: samples[index % samples.length].tone,
    strap: samples[index % samples.length].strap,
    roles: lines(item.roles).map((row) => row.split("|").map((part) => part.trim())).map(([role, period]) => [role, period || ""]),
    did: lines(item.did),
    story: item.story || "",
    photos: item.photo ? [[item.photo, ""]] : []
  }))
  : samples.map(sample);

function Rails({ teams, narrow, holders, onShow }) {
  const wall = useRef(null);

  useEffect(() => {
    if (narrow === null) return;
    const frame = requestAnimationFrame(() => soften(wall.current.closest("#team")));
    return () => cancelAnimationFrame(frame);
  }, [narrow]);

  return (
    <div className="tm-wall" ref={wall}>
      {narrow !== null && layout(narrow, teams.length).map((row, at) => (
        <div key={`${narrow}-${at}`} className="tm-rail">
          {row.map((index) => (
            <button
              key={index}
              type="button"
              className={`tm-item ${teams[index].strap}-strap${at === 0 && index === 1 ? " main" : ""}`}
              aria-label={`Open the ${teams[index].name} card`}
              ref={(node) => { holders.current[index] = node; }}
              onClick={() => onShow(index, teams[index])}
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
  );
}

export default function TeamRoom({ items: rows }) {
  const teams = join(rows);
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

  const show = (index, team) => {
    if (view) return;
    serial.current += 1;
    setView({ index, team, id: serial.current });
  };

  const close = useCallback(() => setView(null), []);

  return (
    <section id="team" aria-label="Team lanyards" ref={section}>
      <div className="tm-room">
        <p className="tm-sign"><span>Team</span><em>Room</em></p>
        <p className="tm-note">take a lanyard down,<br />then turn it over</p>
        <p className="tm-chalk hello" aria-hidden="true">hello,<br />teammates!</p>
        <Pages list={teams} size={11}>
          {(page) => <Rails teams={page} narrow={narrow} holders={items} onShow={show} />}
        </Pages>
        <span className="tm-tray" aria-hidden="true"><i /><i /><i /></span>
        <Charm side="left" />
        <Charm side="right" />
      </div>
      {!rows.length && <p className="demo-note">All roles, stories and photos here are samples.</p>}
      <Invite />
      <TeamViewer view={view} items={items} onClose={close} />
    </section>
  );
}
