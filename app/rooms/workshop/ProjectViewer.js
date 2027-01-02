"use client";

import { Fragment, useLayoutEffect, useRef, useState } from "react";
import { sound } from "../../lib/sound";
import Model from "./Model";
import { fadeOut, flyBack, flyIn, stopAll, unveil } from "./motion";

export default function ProjectViewer({ projects, view, items, onNext, onClose }) {
  const dialog = useRef(null);
  const run = useRef(0);

  const reset = () => {
    run.current += 1;
    stopAll(dialog.current);
    dialog.current.classList.remove("leaving");
  };

  const shut = () => {
    reset();
    if (dialog.current.open) dialog.current.close();
    onClose();
  };

  useLayoutEffect(() => {
    const node = dialog.current;
    if (!view) {
      if (node.open) node.close();
      return;
    }
    if (view.from) {
      if (!node.open) node.showModal();
      node.scrollTop = 0;
      node.querySelector(".ws-close").focus({ preventScroll: true });
      sound.pop();
      flyIn(node, view.from);
      unveil(node, 560);
    } else {
      node.scrollTop = 0;
      node.querySelector(".ws-next")?.focus({ preventScroll: true });
      unveil(node, 80);
    }
    return () => stopAll(node);
  }, [view]);

  const dismiss = async () => {
    const node = dialog.current;
    if (!node.open || node.classList.contains("leaving")) return;
    reset();
    const mine = run.current;
    const item = items.current[view.index];
    node.classList.add("leaving");
    sound.zoomOut();
    fadeOut(node);
    try {
      await flyBack(node, item.querySelector("svg"));
    } catch {
      return;
    }
    if (mine !== run.current) return;
    shut();
    item.focus({ preventScroll: true });
  };

  const leave = () => {
    sound.click();
    dismiss();
  };

  const next = () => {
    sound.click();
    reset();
    onNext((view.index + 1) % projects.length, null);
  };

  return (
    <dialog
      className="ws-dialog"
      aria-labelledby="ws-name"
      ref={dialog}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClose={() => !dialog.current.open && view && onClose()}
      onClick={(event) => event.target.matches(".ws-dialog, .ws-stage, .ws-view") && dismiss()}
    >
      {view && <Sheet key={view.id} project={projects[view.index]} onLeave={leave} onNext={projects.length > 1 ? next : null} />}
    </dialog>
  );
}

function Sheet({ project, onLeave, onNext }) {
  const [apart, setApart] = useState(false);

  const take = () => {
    sound.click();
    setApart((value) => !value);
  };

  return (
    <>
      <button type="button" className="ws-close" onClick={onLeave}>Put it back</button>
      <div className="ws-stage">
        <div className="ws-view">
          <button
            type="button"
            className={apart ? "ws-model apart" : "ws-model"}
            aria-label={apart ? "Put the pieces back" : "Take the model apart"}
            aria-pressed={apart}
            onClick={take}
          >
            <Model shape={project.shape} />
          </button>
          <p className="ws-hint">{apart ? "tap again to snap it back" : "tap the model to take it apart"}</p>
        </div>
        <article className="ws-sheet">
          <h3 id="ws-name">{project.name}</h3>
          <p className="ws-stamps">
            <span className="purpose">{project.purpose}</span>
            {project.stack.map((tool) => <span key={tool}>{tool}</span>)}
            {project.sample && <span className="sample">Sample</span>}
          </p>
          {[["The problem", project.problem], ["What I built", project.solution], ["My role and team", project.role]]
            .filter(([, text]) => text)
            .map(([heading, text]) => (
              <Fragment key={heading}>
                <h4>{heading}</h4>
                <p>{text}</p>
              </Fragment>
            ))}
          {(project.demo || project.github) && (
            <p className="ws-links">
              {[["Open demo", project.demo], ["GitHub", project.github]]
                .filter(([, url]) => url)
                .map(([label, url]) => (
                  <a key={label} href={url} target="_blank" rel="noopener noreferrer" onClick={() => sound.click()}>{label}</a>
                ))}
            </p>
          )}
        </article>
      </div>
      {onNext && <button type="button" className="ws-next" onClick={onNext}>Next model</button>}
    </>
  );
}
