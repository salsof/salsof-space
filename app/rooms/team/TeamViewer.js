"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { sound } from "../../lib/sound";
import { Icon } from "./Badge";
import { moments, teams } from "./data";
import { hangBack, stopAll, swing, takeDown, zoom } from "./motion";

export default function TeamViewer({ view, items, onClose }) {
  const dialog = useRef(null);
  const run = useRef(0);
  const held = useRef(null);

  const rest = () => {
    if (held.current) held.current.querySelector(".tm-badge").style.visibility = "";
    held.current = null;
  };

  const reset = () => {
    run.current += 1;
    stopAll(dialog.current);
    dialog.current.classList.remove("leaving");
  };

  const shut = () => {
    reset();
    if (dialog.current.open) dialog.current.close();
    rest();
    onClose();
  };

  useLayoutEffect(() => {
    const node = dialog.current;
    if (!view) {
      reset();
      if (node.open) node.close();
      rest();
      return;
    }
    const mine = run.current;
    held.current = items.current[view.index];
    const badge = held.current.querySelector(".tm-badge");
    if (!node.open) node.showModal();
    node.scrollTop = 0;
    node.querySelector(".tm-turn").focus({ preventScroll: true });
    sound.pop();
    takeDown(node, badge).catch(() => {});
    return () => {
      if (mine === run.current) stopAll(node);
    };
  }, [view]);

  const dismiss = async () => {
    const node = dialog.current;
    if (!node.open || node.classList.contains("leaving")) return;
    node.querySelectorAll(".tm-pola.big").forEach((pola) => pola.classList.remove("big"));
    reset();
    const mine = run.current;
    const item = held.current;
    node.classList.add("leaving");
    sound.zoomOut();
    try {
      await hangBack(node, item.querySelector(".tm-badge"));
    } catch {
      return;
    }
    if (mine !== run.current) return;
    shut();
    item.focus({ preventScroll: true });
    swing(item.querySelector(".tm-hang"));
  };

  const leave = () => {
    sound.click();
    dismiss();
  };

  const enlarge = (pola) => {
    sound.click();
    zoom(dialog.current, pola);
  };

  const back = () => {
    const big = dialog.current.querySelector(".tm-pola.big");
    if (big) zoom(dialog.current, big);
    else dismiss();
  };

  return (
    <dialog
      className="tm-dialog"
      aria-labelledby="tm-name"
      ref={dialog}
      onCancel={(event) => {
        event.preventDefault();
        back();
      }}
      onClose={() => {
        if (dialog.current.open || !view) return;
        rest();
        onClose();
      }}
      onClick={(event) => event.target.matches(".tm-dialog, .tm-stage, .tm-polas") && back()}
    >
      {view && <Card key={view.id} team={teams[view.index]} onLeave={leave} onZoom={enlarge} />}
    </dialog>
  );
}

function Card({ team, onLeave, onZoom }) {
  const [flipped, setFlipped] = useState(false);

  const turn = () => {
    sound.click();
    setFlipped((value) => !value);
  };

  return (
    <>
      <button type="button" className="tm-close" onClick={onLeave}>Hang it back</button>
      <div className="tm-stage">
        <div className="tm-hold">
          <svg className={`tm-ribbon ${team.strap}-strap`} viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M18 0C22 26 40 42 48 60" />
            <path d="M82 0C78 26 60 42 52 60" />
          </svg>
          <span className="tm-clip" />
          <div className={flipped ? "tm-card flipped" : "tm-card"} onClick={turn}>
            <div className="tm-inner">
              <div className={`tm-face tm-front ${team.tone}`} inert={flipped}>
                <span className="tm-slot" />
                <div className="tm-head">
                  <Icon mark={team.mark} />
                  <h3 id="tm-name">{team.name}</h3>
                </div>
                <span className="tm-photo"><img src="/demo/img/salsa-badge.webp" alt="Salsof" /></span>
                <p className="tm-me">Salsof</p>
                <ul className="tm-roles">
                  {team.roles.map(([role, period]) => <li key={role}><strong>{role}</strong><span>{period}</span></li>)}
                </ul>
              </div>
              <div className={`tm-face tm-back ${team.tone}`} inert={!flipped}>
                <h4>What I did</h4>
                <ul>
                  <li>A sample of something I worked on here.</li>
                  <li>Another sample task, in my own words later.</li>
                  <li>One more line for a small win.</li>
                </ul>
                <h4>A story I keep</h4>
                <p>A sample story about the people I met in {team.name} and one lesson I took home.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="tm-polas">
          {moments.map(([source, caption], index) => (
            <button key={source} type="button" className={`tm-pola p${index + 1}`} aria-label={`Photo: ${caption}`} onClick={(event) => onZoom(event.currentTarget)}>
              <img src={source} alt="" />
              <span>{caption}</span>
            </button>
          ))}
        </div>
      </div>
      <button type="button" className="tm-turn" onClick={turn}>{flipped ? "Turn it back" : "Turn it over"}</button>
    </>
  );
}
