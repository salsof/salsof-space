"use client";

import { useEffect, useRef } from "react";
import { watchDress } from "../../lib/dress";
import { lifecycle } from "../../lib/lifecycle";
import { pristine } from "../../lib/pristine";
import { watchSoft } from "../../lib/soften";
import { createLessons } from "./lessons";
import Markup from "./Markup";
import * as pieces from "./pieces";
import "./classroom.css";

const stages = [
  { selector: ".cl-desk", pieces: pieces.desk }
];

export default function ClassroomRoom() {
  const section = useRef(null);

  useEffect(() => {
    const restore = pristine(section.current);
    const life = lifecycle();
    createLessons(life).open("classroom");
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
