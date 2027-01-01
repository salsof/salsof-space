"use client";

import { useEffect, useRef } from "react";
import { watchDress } from "../../lib/dress";
import { lifecycle } from "../../lib/lifecycle";
import { pristine } from "../../lib/pristine";
import { watchSoft } from "../../lib/soften";
import { createSite } from "./site";
import Markup from "./Markup";
import * as pieces from "./pieces";
import "./renovation.css";

const stages = [
  { selector: ".rv-ledge[data-ledge=tower]", pieces: pieces.tower },
  { selector: ".rv-ledge[data-ledge=plan]", pieces: pieces.plan },
  { selector: ".rv-ledge[data-ledge=idea]", pieces: pieces.idea }
];

export default function RenovationRoom() {
  const section = useRef(null);

  useEffect(() => {
    const restore = pristine(section.current);
    const life = lifecycle();
    createSite(life).open("renovation");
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
