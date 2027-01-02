"use client";

import { useEffect, useRef } from "react";
import { watchDress } from "../../lib/dress";
import { lifecycle } from "../../lib/lifecycle";
import { pristine } from "../../lib/pristine";
import { watchSoft } from "../../lib/soften";
import { createSea } from "./engine";
import Markup from "./Markup";
import * as pieces from "./pieces";
import "./bottles.css";

const stages = [
  { selector: ".bq-sea", pieces: pieces.sea },
  { selector: ".bq-props", pieces: pieces.props }
];

const circles = ["Friends", "Family", "Someone special"];
const ribbons = ["#a96674", "#7b7736", "#541329"];

const shore = (items) =>
  circles
    .map((to) => ({
      to,
      people: [...items]
        .reverse()
        .filter((item) => item.circle === to)
        .map((item, at) => ({ id: item.id, name: item.title, question: item.question, ribbon: ribbons[at % ribbons.length] }))
    }))
    .filter((group) => group.people.length);

export default function BottlesRoom({ items }) {
  const section = useRef(null);

  useEffect(() => {
    const restore = pristine(section.current);
    const life = lifecycle();
    createSea(life, items.length ? shore(items) : null).open("bottles");
    const unsoft = [watchSoft(section.current)];
    const undress = watchDress(section.current, stages);
    return () => {
      life.end();
      unsoft.forEach((stop) => stop());
      undress();
      restore();
    };
  }, [items]);

  return <Markup root={section} real={items.length > 0} />;
}
