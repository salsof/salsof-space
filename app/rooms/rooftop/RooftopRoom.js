"use client";

import { useEffect, useRef } from "react";
import { watchDress } from "../../lib/dress";
import { lifecycle } from "../../lib/lifecycle";
import { pristine } from "../../lib/pristine";
import { watchSoft } from "../../lib/soften";
import { createCampfire } from "./campfire";
import Markup from "./Markup";
import * as pieces from "./pieces";
import "./rooftop.css";

const stages = [
  { selector: ".rt-camp", pieces: pieces.wide, query: "(max-width: 640px)", want: false },
  { selector: ".rt-camp", pieces: pieces.narrow, query: "(max-width: 640px)", want: true }
];

export default function RooftopRoom() {
  const section = useRef(null);

  useEffect(() => {
    const restore = pristine(section.current);
    const life = lifecycle();
    createCampfire(life).open("rooftop");
    const unsoft = [watchSoft(section.current)];
    const undress = watchDress(section.current, stages);
    return () => {
      life.end();
      unsoft.forEach((stop) => stop());
      undress();
      restore();
    };
  }, []);

  return <Markup root={section} />;
}
