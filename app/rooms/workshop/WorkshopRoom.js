"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { soften } from "../../lib/soften";
import { sound } from "../../lib/sound";
import Model from "./Model";
import ProjectViewer from "./ProjectViewer";
import Tools from "./Tools";
import "./workshop.css";

export default function WorkshopRoom({ projects }) {
  const section = useRef(null);
  const items = useRef([]);
  const serial = useRef(0);
  const [perShelf, setPerShelf] = useState(null);
  const [view, setView] = useState(null);

  useEffect(() => {
    const narrow = matchMedia("(max-width: 640px)");
    const fit = () => {
      setView(null);
      setPerShelf(narrow.matches ? 2 : 3);
    };
    fit();
    narrow.addEventListener("change", fit);
    return () => narrow.removeEventListener("change", fit);
  }, []);

  useEffect(() => {
    if (!perShelf) return;
    const frame = requestAnimationFrame(() => soften(section.current));
    return () => cancelAnimationFrame(frame);
  }, [perShelf]);

  const show = useCallback((index, from) => {
    serial.current += 1;
    setView({ index, from, id: serial.current });
  }, []);

  const open = (index) => show(index, items.current[index].querySelector("svg").getBoundingClientRect());

  const shelves = perShelf ? Array.from({ length: Math.ceil(projects.length / perShelf) }, (_, row) => row * perShelf) : [];

  return (
    <section id="workshop" aria-label="Project models" ref={section}>
      <div className="ws-room">
        <div className="ws-sign"><em>The</em><span>Workshop</span></div>
        <Tools />
        <p className="ws-note">lift a glass dome<br />to open a project</p>
        <div className="ws-shelves">
          {shelves.map((start) => (
            <div key={`${perShelf}-${start}`} className="ws-shelf">
              {projects.slice(start, start + perShelf).map((project, at) => (
                <button
                  key={project.id ?? project.name}
                  type="button"
                  className="ws-item"
                  aria-label={`Open ${project.name}`}
                  ref={(node) => { items.current[start + at] = node; }}
                  onClick={() => !view && open(start + at)}
                >
                  <span className="ws-thumb" style={view?.index === start + at ? { visibility: "hidden" } : undefined}>
                    <Model shape={project.shape} />
                  </span>
                  <span className="ws-label">{project.name}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      {projects.some((project) => project.sample) && <p className="demo-note">Salsof Space text is a draft. The other five projects are made-up samples.</p>}
      <ProjectViewer projects={projects} view={view} items={items} onNext={show} onClose={() => setView(null)} />
    </section>
  );
}
