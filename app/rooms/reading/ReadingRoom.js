"use client";

import { useEffect, useRef } from "react";
import { watchDress } from "../../lib/dress";
import { lifecycle } from "../../lib/lifecycle";
import { pristine } from "../../lib/pristine";
import { watchSoft } from "../../lib/soften";
import { createAttic } from "./attic";
import { createGlasshouse } from "./glasshouse";
import Markup from "./Markup";
import * as pieces from "./pieces";
import "./writer.css";
import "./reading.css";

const stages = {
  nook: [{ selector: ".rn-scene", pieces: pieces.scene }],
  attic: [
    { selector: ".wr-cushions", pieces: pieces.cushions },
    { selector: ".wr-corner", pieces: pieces.lamp }
  ]
};

export default function ReadingRoom() {
  const nook = useRef(null);
  const attic = useRef(null);

  useEffect(() => {
    const restore = pristine(nook.current, attic.current);
    const life = lifecycle();
    const writer = createAttic(life);
    const reader = createGlasshouse(life);
    writer.open("reading");
    reader.open("reading");
    const unsoft = [watchSoft(nook.current), watchSoft(attic.current)];
    const undress = [watchDress(nook.current, stages.nook), watchDress(attic.current, stages.attic)];
    return () => {
      life.end();
      unsoft.forEach((stop) => stop());
      undress.forEach((stop) => stop());
      restore();
    };
  }, []);

  return <Markup nook={nook} attic={attic} />;
}
