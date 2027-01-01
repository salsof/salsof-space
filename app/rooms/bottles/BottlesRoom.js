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

export default function BottlesRoom() {
  const section = useRef(null);

  useEffect(() => {
    const restore = pristine(section.current);
    const life = lifecycle();
    createSea(life).open("bottles");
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
