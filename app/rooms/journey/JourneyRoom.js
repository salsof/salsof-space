"use client";

import { useEffect, useRef, useState } from "react";
import { dress } from "../../lib/dress";
import { sound } from "../../lib/sound";
import { watchSoft } from "../../lib/soften";
import { courtyard } from "./art";
import Lanterns from "./Lanterns";
import { canopy } from "./motion";
import { pieces } from "./pieces";
import "./journey.css";

const markup = { __html: courtyard };

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function JourneyRoom({ items }) {
  const section = useRef(null);
  const scene = useRef(null);
  const umbrellas = useRef(null);
  const flying = useRef(0);
  const [narrow, setNarrow] = useState(false);
  const [shaded, setShaded] = useState(false);

  const pose = (next) => {
    scene.current.querySelectorAll(".jn-pose").forEach((image) => image.classList.toggle("on", image.dataset.pose === next));
  };

  useEffect(() => {
    const query = matchMedia("(max-width: 700px)");
    const frame = () => setNarrow(query.matches);
    frame();
    query.addEventListener("change", frame);
    return () => query.removeEventListener("change", frame);
  }, []);

  useEffect(() => {
    const node = scene.current;
    umbrellas.current = canopy(node);
    umbrellas.current.settle(0, true);
    pose("read");
    dress(node, pieces);
    const stop = watchSoft(section.current);
    return () => {
      stop();
      umbrellas.current.stop();
      clearTimeout(flying.current);
      flying.current = 0;
      node.classList.remove("flying", "fed", "shaded");
    };
  }, []);

  const toggle = () => {
    sound.click();
    const next = !shaded;
    setShaded(next);
    scene.current.classList.toggle("shaded", next);
    umbrellas.current.settle(next ? 1 : 0);
    pose("look");
  };

  const fly = () => {
    if (flying.current || still()) return;
    sound.pop();
    scene.current.classList.add("flying");
    flying.current = setTimeout(() => {
      flying.current = 0;
      scene.current.classList.remove("flying");
    }, 4600);
  };

  const feed = () => {
    const node = scene.current;
    node.classList.remove("fed");
    void node.getBoundingClientRect();
    node.classList.add("fed");
    pose("read");
    fly();
  };

  const act = (event) => {
    if (event.target.closest(".jn-umbrella")) toggle();
    else if (event.target.closest(".jn-dove")) fly();
  };

  return (
    <section id="journey" aria-label="My Way Home" ref={section}>
      <div className="jn-stage">
        <svg
          className="jn-scene"
          viewBox={narrow ? "300 0 600 620" : "0 0 1200 620"}
          preserveAspectRatio="xMidYMax meet"
          role="group"
          aria-label="A mosque courtyard in Madinah"
          ref={scene}
          dangerouslySetInnerHTML={markup}
          onClick={act}
          onKeyDown={(event) => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            act(event);
          }}
        />
      </div>
      <div className="jn-actions">
        <button type="button" className="jn-shade" aria-pressed={shaded} onClick={toggle}>{shaded ? "Close the umbrellas" : "Open the umbrellas"}</button>
        <button type="button" className="jn-feed" onClick={feed}>Feed the doves</button>
      </div>
      <h3 className="jn-title">Lanterns along the way</h3>
      <p className="jn-legend"><span className="umrah">Umrah</span><span className="miracle">Miracle stories</span></p>
      <div className="jn-rail" aria-hidden="true" />
      <Lanterns items={items} onOpen={() => pose("pray")} />
    </section>
  );
}
