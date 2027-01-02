"use client";

import { useEffect, useRef } from "react";
import { createCloset } from "../../lib/closet/engine";
import { watchDress } from "../../lib/dress";
import { lifecycle } from "../../lib/lifecycle";
import { pristine } from "../../lib/pristine";
import { watchSoft } from "../../lib/soften";
import { createVanity } from "./engine";
import Markup from "./Markup";
import * as pieces from "./pieces";
import "../../lib/closet/closet.css";
import "./about.css";

const stages = [
  { selector: ".vn-shop", pieces: pieces.wide, query: "(max-width: 759px)", want: false },
  { selector: ".vn-shop", pieces: pieces.narrow, query: "(max-width: 759px)", want: true }
];

export default function AboutRoom({ items }) {
  const section = useRef(null);

  useEffect(() => {
    const restore = pristine(section.current);
    const life = lifecycle();
    createVanity(section.current, life, createCloset(life), items).open("about");
    const unsoft = watchSoft(section.current);
    const undress = watchDress(section.current, stages);
    return () => {
      life.end();
      unsoft();
      undress();
      restore();
    };
  }, [items]);

  return <Markup root={section} />;
}
