"use client";

import { useEffect, useRef } from "react";
import { watchDress } from "../../lib/dress";
import { lifecycle } from "../../lib/lifecycle";
import { pristine } from "../../lib/pristine";
import { watchSoft } from "../../lib/soften";
import { createCloset } from "../../lib/closet/engine";
import { isOwner } from "../../lib/owner";
import { goRoom, leaveRoom } from "../../lib/go";
import { createDesk } from "./desk";
import { createGarden } from "./garden";
import Markup from "./Markup";
import * as pieces from "./pieces";
import "../../lib/closet/closet.css";
import "./staff.css";
import "./desk.css";

const stages = [
  { selector: "#secret svg", pieces: pieces.garden }
];

export default function StaffRoom() {
  const section = useRef(null);

  useEffect(() => {
    const restore = pristine(section.current);
    const life = lifecycle();
    let garden;
    const desk = createDesk(life, createCloset(life), { data: () => garden.data(), commit: () => garden.commit() });
    garden = createGarden(life, desk, goRoom, leaveRoom);
    garden.open("staff");
    const unsoft = [watchSoft(section.current)];
    const undress = watchDress(section.current, stages);
    let mounted = true;
    if (location.hash === "#desk") isOwner().then((owner) => {
      if (!mounted) return;
      history.replaceState(history.state, "", location.pathname);
      if (owner) desk.open();
    });
    return () => {
      mounted = false;
      life.end();
      unsoft.forEach((stop) => stop());
      undress();
      restore();
    };
  }, []);

  return <Markup root={section} />;
}
