"use client";

import { useEffect, useRef } from "react";
import { watchDress } from "../../lib/dress";
import { lifecycle } from "../../lib/lifecycle";
import { pristine } from "../../lib/pristine";
import { watchSoft } from "../../lib/soften";
import { count } from "../../lib/text";
import { swap } from "../../lib/swap";
import { projects } from "./art";
import { createSite } from "./site";
import Markup from "./Markup";
import * as pieces from "./pieces";
import "./renovation.css";

const stages = [
  { selector: ".rv-ledge[data-ledge=tower]", pieces: pieces.tower },
  { selector: ".rv-ledge[data-ledge=plan]", pieces: pieces.plan },
  { selector: ".rv-ledge[data-ledge=idea]", pieces: pieces.idea }
];

const samples = [...projects];
const tones = ["blue", "yellow", "cream"];

const plan = (items) => {
  const list = [...items].reverse().map((item, at) => ({ name: item.title, share: count(item.share), note: item.story || "", tone: tones[at % tones.length] }));
  return Array.from({ length: Math.ceil(list.length / samples.length) }, (_, at) => list.slice(at * samples.length, (at + 1) * samples.length));
};

export default function RenovationRoom({ items }) {
  const section = useRef(null);

  useEffect(() => {
    const restore = pristine(section.current);
    const life = lifecycle();
    const batches = items.length ? plan(items) : null;
    const undo = batches && swap(projects, batches[0]);
    createSite(life, batches).open("renovation");
    const unsoft = [watchSoft(section.current)];
    const undress = watchDress(section.current, stages);
    return () => {
      life.end();
      unsoft.forEach((stop) => stop());
      undress();
      restore();
      undo?.();
    };
  }, [items]);

  return <Markup root={section} real={items.length > 0} />;
}
