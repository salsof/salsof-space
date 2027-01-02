"use client";

import { useEffect, useRef } from "react";
import { watchDress } from "../../lib/dress";
import { lifecycle } from "../../lib/lifecycle";
import { pristine } from "../../lib/pristine";
import { watchSoft } from "../../lib/soften";
import { swap } from "../../lib/swap";
import { dreams, reacted, tones } from "./art";
import { createCampfire } from "./campfire";
import Markup from "./Markup";
import * as pieces from "./pieces";
import "./rooftop.css";

const stages = [
  { selector: ".rt-camp", pieces: pieces.wide, query: "(max-width: 640px)", want: false },
  { selector: ".rt-camp", pieces: pieces.narrow, query: "(max-width: 640px)", want: true }
];

const samples = [...dreams];

const wish = (items) => {
  const list = [...items].reverse().map((item, at) => ({ kind: item.kind || "Bucket list", title: item.title, why: item.story || "", tone: tones[at % tones.length], spot: samples[at % samples.length].spot }));
  return Array.from({ length: Math.ceil(list.length / samples.length) }, (_, at) => list.slice(at * samples.length, (at + 1) * samples.length));
};

export default function RooftopRoom({ items }) {
  const section = useRef(null);

  useEffect(() => {
    const restore = pristine(section.current);
    const life = lifecycle();
    const batches = items.length ? wish(items) : null;
    const undo = batches ? [swap(dreams, batches[0]), swap(reacted, batches[0].map(() => new Set()))] : [];
    createCampfire(life, batches).open("rooftop");
    const unsoft = [watchSoft(section.current)];
    const undress = watchDress(section.current, stages);
    return () => {
      life.end();
      unsoft.forEach((stop) => stop());
      undress();
      restore();
      undo.forEach((stop) => stop());
    };
  }, [items]);

  return <Markup root={section} real={items.length > 0} />;
}
